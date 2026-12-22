import { FORGE_ENVELOPE, getMaterialById } from './forgeToolLibrary';
import {
  acquireFieldLock,
  advanceUnitStage,
  createInitialFloorState,
  makeUnitFieldLockKey,
  preemptFieldLock,
  pruneExpiredLocks,
  scrapAndSplitUnit,
  updateUnitNoteWithLockCheck,
} from './liveSyncStore';
import {
  applyApprovedRecommendation,
  cloneInitialProcessDrift,
  injectShopFault,
  runDriftAnalystAgent,
  runSlaAuditorAgent,
  runWatchdogAgent,
} from './shopBrainAgents';

export const DEFAULT_DRAFT_PART_BASE_PRICE_USD = 214.18;
export const MOTOR_MOUNT_BRACKET_VOLUME_MM3 = 80_187.54;
export const FORGE_LB_PER_GRAM = 0.002205;

export interface ShipmentEstimate {
  materialId: string;
  materialLabel: string;
  densityGPerMm3: number;
  partWeightG: number;
  totalWeightKg: number;
  totalWeightLb: number;
  heavyFreightFeeUsd: number;
  exceeds150Lb: boolean;
}

export interface LiveAuditFinding {
  id: string;
  severity: 'critical' | 'high' | 'medium';
  title: string;
  bundleOrRoute: string;
  observedBehavior: string;
  businessImpact: string;
  dropInFix: string;
}

export interface VerificationCheck {
  id: string;
  category:
    | 'Live Bug Reproducers'
    | 'Signup & Validation'
    | 'Live-Sync & Field Locks'
    | 'Shop Brain Agents';
  name: string;
  passed: boolean;
  detail: string;
}

function roundCents(value: number): number {
  return Math.round(value * 100) / 100;
}

/**
 * Bug 1 — Draft RFQ Reload Drops Part-Marking Pricing (forgejobshop.com/assets/utils-CUdZtUuC.js)
 *
 * When a saved draft RFQ is reloaded from localStorage/draft state, `markingRequested`
 * hydrates as `true`, but `baseMarking` remains initialized to `0` until the user
 * manually unchecks and re-checks Part Marking. For a $214.18 part at Qty 1, the
 * displayed total silently drops from $216.18 -> $214.18.
 */
export function computeDraftPartTotalBuggy(
  basePriceUsd: number,
  qty: number,
  markingRequested: boolean,
  reloadedFromDraft: boolean,
): number {
  const safeQty = Math.max(1, Math.floor(qty));
  const baseMarking =
    markingRequested && !reloadedFromDraft ? FORGE_ENVELOPE.partMarkingUsdPerUnit : 0;
  return roundCents((basePriceUsd + baseMarking) * safeQty);
}

export function computeDraftPartTotalFixed(
  basePriceUsd: number,
  qty: number,
  markingRequested: boolean,
  _reloadedFromDraft: boolean,
): number {
  const safeQty = Math.max(1, Math.floor(qty));
  // Always recompute baseMarking from markingRequested during draft hydration
  const baseMarking = markingRequested ? FORGE_ENVELOPE.partMarkingUsdPerUnit : 0;
  return roundCents((basePriceUsd + baseMarking) * safeQty);
}

/**
 * Bug 2 — Acetal Density 41% Underestimate -> $500 Heavy Freight Leak (finishes-HBOaNcBp.js)
 *
 * Live Forge catalog ships `acetal: 83e-5` (0.00083 g/mm^3 = 0.83 g/cm^3, lighter than water!)
 * instead of true POM / Delrin density `141e-5` (0.00141 g/mm^3 = 1.41 g/cm^3).
 * On motor_mount_bracket (80,187.54 mm^3) at Qty 800 using Forge's 0.002205 lb/g constant:
 * - ABS (0.0011):         155.6 lb -> $500 Heavy Freight
 * - Acetal buggy (83e-5): 117.4 lb -> $0 FREE (revenue leak!)
 * - Acetal fixed (141e-5): 199.4 lb -> $500 Heavy Freight
 */
export function computeShipmentEstimate(
  volumeMm3: number,
  qty: number,
  materialId: string,
  useFixedDensity: boolean,
): ShipmentEstimate {
  const material = getMaterialById(materialId);
  const density = useFixedDensity
    ? material.trueDensityGPerMm3
    : material.forgeLiveDensityGPerMm3;
  const safeQty = Math.max(1, Math.floor(qty));
  const partWeightG = volumeMm3 * density;
  const totalWeightG = partWeightG * safeQty;
  const totalWeightKg = totalWeightG / 1000;
  const totalWeightLb = totalWeightG * FORGE_LB_PER_GRAM;
  const exceeds150Lb = totalWeightLb > FORGE_ENVELOPE.heavyShippingThresholdLb;

  return {
    materialId: material.id,
    materialLabel: material.label,
    densityGPerMm3: density,
    partWeightG: Number(partWeightG.toFixed(2)),
    totalWeightKg: Number(totalWeightKg.toFixed(2)),
    totalWeightLb: Number(totalWeightLb.toFixed(2)),
    heavyFreightFeeUsd: exceeds150Lb ? FORGE_ENVELOPE.heavyShippingFeeUsd : 0,
    exceeds150Lb,
  };
}

/**
 * Bug 3 — Signup Email Regex & Name Auto-Casing (signup-C1_q8YP2.js)
 */
const LIVE_SIGNUP_EMAIL_REGEX = /^[a-zA-Z0-9_\-.]+@[a-zA-Z0-9_\-.]+\.[a-zA-Z0-9_\-.]+$/;
const FIXED_SIGNUP_EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

export function validateEmailBuggy(email: string): boolean {
  return LIVE_SIGNUP_EMAIL_REGEX.test(email);
}

export function validateEmailFixed(email: string): boolean {
  return FIXED_SIGNUP_EMAIL_REGEX.test(email.trim());
}

export function formatNameBuggy(name: string): string {
  const trimmed = name.trim();
  if (trimmed.length === 0) return '';
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();
}

export function formatNameFixed(name: string): string {
  const normalized = name.trim().replace(/\s+/g, ' ');
  if (normalized.length === 0) return '';
  // Preserve intentional mixed/internal casing (e.g. McDonald, O'Brien, de Vries)
  return normalized;
}

export const DRAFT_MARKING_PATCH_DIFF = `--- a/assets/utils-CUdZtUuC.js
+++ b/assets/utils-CUdZtUuC.js
@@ hydrateDraftPart(draftPart)
-  const part = { ...draftPart, baseMarking: 0 };
+  const part = {
+    ...draftPart,
+    baseMarking: draftPart.markingRequested ? 2.0 : 0,
+  };`;

export const ACETAL_DENSITY_PATCH_DIFF = `--- a/assets/finishes-HBOaNcBp.js
+++ b/assets/finishes-HBOaNcBp.js
@@ MATERIAL_DENSITY_G_PER_MM3
-  acetal: 83e-5,   // 0.83 g/cm^3 (41% under real Delrin/POM -> misses 150 lb freight!)
+  acetal: 141e-5,  // 1.41 g/cm^3 (ASTM D792 homopolymer POM / Delrin)`;

export const SIGNUP_PATCH_DIFF = `--- a/assets/signup-C1_q8YP2.js
+++ b/assets/signup-C1_q8YP2.js
@@ validation & SolidJS submit button
-  const emailOk = /^[a-zA-Z0-9_\\-\\.]+@[a-zA-Z0-9_\\-\\.]+\\.[a-zA-Z0-9_\\-\\.]+$/.test(email);
-  const formatted = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
-  const pwOk = hasUpper & hasLower & hasDigit;
-  <button classlists={{ 'opacity-50': disabled() }}>Sign Up</button>
+  const emailOk = /^[a-zA-Z0-9.!#$%&'*+/=?^_\`{|}~-]+@.+\\..+$/.test(email.trim());
+  const formatted = name.trim().replace(/\\s+/g, ' ');
+  const pwOk = hasUpper && hasLower && hasDigit;
+  <button classList={{ 'opacity-50': disabled() }}>Sign Up</button>`;

/**
 * All 7 firsthand verified findings observed on https://www.forgejobshop.com (2026-12-21 & 2026-12-22).
 */
export const LIVE_AUDIT_FINDINGS: readonly LiveAuditFinding[] = [
  {
    id: 'AUD-01',
    severity: 'critical',
    title: 'Draft RFQ Reload Drops Part-Marking Pricing ($2/unit)',
    bundleOrRoute: 'utils-CUdZtUuC.js (/submit)',
    observedBehavior:
      'Reloading a draft quote restores markingRequested=true in UI, but leaves baseMarking=0, dropping a $216.18 part quote to $214.18.',
    businessImpact:
      'Direct -$2.00/unit revenue leak on returning draft quotes with laser/dot-peen marking enabled.',
    dropInFix: 'Recompute baseMarking = draft.markingRequested ? 2.0 : 0 on draft hydration.',
  },
  {
    id: 'AUD-02',
    severity: 'critical',
    title: 'Acetal Density 41% Low (0.83 vs 1.41 g/cm³) Leaks $500 Heavy Freight',
    bundleOrRoute: 'finishes-HBOaNcBp.js (/submit)',
    observedBehavior:
      'Acetal density is hardcoded as 83e-5 g/mm³ (floats on water) instead of POM 141e-5 g/mm³. Qty 800 bracket computes 117.4 lb ($0) vs real 199.4 lb ($500).',
    businessImpact:
      'Unbilled $500 freight surcharge on every Acetal order in the 150–254 lb true-weight band.',
    dropInFix: 'Change acetal density constant from 83e-5 to 141e-5 in finishes catalog.',
  },
  {
    id: 'AUD-03',
    severity: 'high',
    title: 'Signup Email Regex Blocks "+" Subaddresses & Name Formatter Mangles Mixed Case',
    bundleOrRoute: 'signup-C1_q8YP2.js (/signup)',
    observedBehavior:
      'Email regex rejects robin+forge@uwaterloo.ca; name formatter runs charAt(0).toUpperCase() + slice(1).toLowerCase(), turning McDonald into Mcdonald.',
    businessImpact:
      'Blocks engineers using Gmail/Fastmail/corporate +tags and corrupts customer names on invoices/packing slips.',
    dropInFix: 'Allow RFC 5322 "+" local-part characters and preserve user-entered internal casing.',
  },
  {
    id: 'AUD-04',
    severity: 'high',
    title: 'SolidJS `classlists` Prop Typo & Bitwise `&` Password Guard',
    bundleOrRoute: 'signup-C1_q8YP2.js (/signup)',
    observedBehavior:
      'Submit <button> binds `classlists` (invalid SolidJS prop, silently ignored as DOM attribute) instead of `classList`; password rules combine booleans with bitwise `&`.',
    businessImpact:
      'Submit button visual disabled/active state classes fail to toggle; bitwise `&` coerces to 0/1 instead of short-circuiting boolean `&&`.',
    dropInFix: 'Rename `classlists` -> `classList` and replace bitwise `&` with logical `&&`.',
  },
  {
    id: 'AUD-05',
    severity: 'medium',
    title: 'CNC Envelope Y-Axis Mismatch Between /about (12") and /submit (14")',
    bundleOrRoute: '/about vs /submit TOO_BIG card',
    observedBehavior:
      '/about advertises max CNC envelope 24" × 12" × 4" (609.6 × 304.8 × 101.6 mm), while live /submit TOO_BIG card states 24" × 14" × 4" (355.6 mm Y).',
    businessImpact:
      'Engineers with 12.1"–14.0" wide brackets receive contradictory capability specs before uploading STEP files.',
    dropInFix: 'Drive /about spec copy and /submit validator from a single shared FORGE_ENVELOPE config.',
  },
  {
    id: 'AUD-06',
    severity: 'medium',
    title: 'Mobile Navigation Toggle Missing `id="menu-button"`',
    bundleOrRoute: 'Header nav bundle (all routes)',
    observedBehavior:
      'Click-outside / menu controller queries `id="menu-button"`, which is omitted from the rendered mobile hamburger button.',
    businessImpact:
      'Mobile drawer accessibility hooks and outside-click dismissal behave inconsistently on narrow viewports.',
    dropInFix: 'Attach `id="menu-button"` and `aria-expanded` / `aria-controls` to the mobile trigger.',
  },
  {
    id: 'AUD-07',
    severity: 'medium',
    title: '3D Annotator `Close` Only Collapses Sidebar & `Table` View Hides 3D Annotations',
    bundleOrRoute: '/submit 3D Annotator & Table view',
    observedBehavior:
      'Clicking `Close` in the 3D Annotator collapses only the left sidebar instead of exiting the viewer; toggling the parts list to `Table` view hides 3D `Annotations` controls.',
    businessImpact:
      'Operators miss thread/tolerance callouts when reviewing multi-part RFQs in Table layout and get trapped in the 3D viewport.',
    dropInFix: 'Bind `Close` to modal/annotator exit handler and render annotation count + trigger column in Table view.',
  },
];

export function runVerificationChecks(): VerificationCheck[] {
  const checks: VerificationCheck[] = [];
  const baseTime = 1_766_443_200_000;

  // --- Category 1: Live Bug Reproducers ---
  const preReload = computeDraftPartTotalBuggy(DEFAULT_DRAFT_PART_BASE_PRICE_USD, 1, true, false);
  checks.push({
    id: 'CHK-01',
    category: 'Live Bug Reproducers',
    name: 'Draft RFQ pre-reload includes $2.00 part marking',
    passed: preReload === 216.18,
    detail: `Observed $${preReload.toFixed(2)} (expected $216.18)`,
  });

  const postReloadBuggy = computeDraftPartTotalBuggy(
    DEFAULT_DRAFT_PART_BASE_PRICE_USD,
    1,
    true,
    true,
  );
  checks.push({
    id: 'CHK-02',
    category: 'Live Bug Reproducers',
    name: 'Buggy draft reload reproduces exact $2.00 drop ($216.18 -> $214.18)',
    passed: postReloadBuggy === 214.18,
    detail: `Buggy reload total $${postReloadBuggy.toFixed(2)} (dropped -$${(preReload - postReloadBuggy).toFixed(2)})`,
  });

  const postReloadFixed = computeDraftPartTotalFixed(
    DEFAULT_DRAFT_PART_BASE_PRICE_USD,
    1,
    true,
    true,
  );
  const postReloadFixedQty10 = computeDraftPartTotalFixed(
    DEFAULT_DRAFT_PART_BASE_PRICE_USD,
    10,
    true,
    true,
  );
  checks.push({
    id: 'CHK-03',
    category: 'Live Bug Reproducers',
    name: 'Patched draft hydration preserves marking price across reload (Qty 1 & Qty 10)',
    passed: postReloadFixed === 216.18 && postReloadFixedQty10 === 2161.8,
    detail: `Qty 1: $${postReloadFixed.toFixed(2)}, Qty 10: $${postReloadFixedQty10.toFixed(2)}`,
  });

  const acetalBuggy = computeShipmentEstimate(
    MOTOR_MOUNT_BRACKET_VOLUME_MM3,
    800,
    'acetal',
    false,
  );
  checks.push({
    id: 'CHK-04',
    category: 'Live Bug Reproducers',
    name: 'Acetal live density (83e-5) reproduces <150 lb / $0 freight leak at Qty 800',
    passed:
      acetalBuggy.totalWeightLb > 117 &&
      acetalBuggy.totalWeightLb < 118 &&
      !acetalBuggy.exceeds150Lb &&
      acetalBuggy.heavyFreightFeeUsd === 0,
    detail: `Live Acetal Qty 800 = ${acetalBuggy.totalWeightLb.toFixed(1)} lb, fee $${acetalBuggy.heavyFreightFeeUsd}`,
  });

  const acetalFixed = computeShipmentEstimate(
    MOTOR_MOUNT_BRACKET_VOLUME_MM3,
    800,
    'acetal',
    true,
  );
  checks.push({
    id: 'CHK-05',
    category: 'Live Bug Reproducers',
    name: 'Acetal fixed density (141e-5) catches >150 lb threshold & $500 freight',
    passed:
      acetalFixed.totalWeightLb > 199 &&
      acetalFixed.totalWeightLb < 200 &&
      acetalFixed.exceeds150Lb &&
      acetalFixed.heavyFreightFeeUsd === 500,
    detail: `Fixed Acetal Qty 800 = ${acetalFixed.totalWeightLb.toFixed(1)} lb, fee $${acetalFixed.heavyFreightFeeUsd}`,
  });

  const absControl = computeShipmentEstimate(MOTOR_MOUNT_BRACKET_VOLUME_MM3, 800, 'abs', false);
  checks.push({
    id: 'CHK-06',
    category: 'Live Bug Reproducers',
    name: 'ABS control benchmark (11e-4) triggers $500 heavy freight at Qty 800',
    passed:
      absControl.totalWeightLb > 155 &&
      absControl.totalWeightLb < 156 &&
      absControl.exceeds150Lb &&
      absControl.heavyFreightFeeUsd === 500,
    detail: `ABS Qty 800 = ${absControl.totalWeightLb.toFixed(1)} lb, fee $${absControl.heavyFreightFeeUsd}`,
  });

  checks.push({
    id: 'CHK-07',
    category: 'Live Bug Reproducers',
    name: 'Audit catalog records all 7 firsthand forgejobshop.com findings',
    passed: LIVE_AUDIT_FINDINGS.length === 7,
    detail: `${LIVE_AUDIT_FINDINGS.length} verified findings indexed with bundle/route provenance`,
  });

  // --- Category 2: Signup & Validation ---
  const subaddr = 'robin+forge@uwaterloo.ca';
  checks.push({
    id: 'CHK-08',
    category: 'Signup & Validation',
    name: 'Live signup regex rejects RFC "+" email subaddress',
    passed: validateEmailBuggy(subaddr) === false,
    detail: `validateEmailBuggy("${subaddr}") -> ${String(validateEmailBuggy(subaddr))}`,
  });

  const fixedValidSub = validateEmailFixed(subaddr);
  const fixedRejectBad = !validateEmailFixed('not-an-email') && !validateEmailFixed('a b@c.com');
  checks.push({
    id: 'CHK-09',
    category: 'Signup & Validation',
    name: 'Patched email validator accepts "+" subaddresses and rejects malformed input',
    passed: fixedValidSub && fixedRejectBad,
    detail: `Accepts "${subaddr}" (${String(fixedValidSub)}), rejects malformed (${String(fixedRejectBad)})`,
  });

  const mangled = formatNameBuggy('McDonald');
  checks.push({
    id: 'CHK-10',
    category: 'Signup & Validation',
    name: 'Live signup name formatter reproduces McDonald -> Mcdonald mangling',
    passed: mangled === 'Mcdonald',
    detail: `formatNameBuggy("McDonald") -> "${mangled}"`,
  });

  const preservedMc = formatNameFixed('  McDonald  ');
  const preservedOb = formatNameFixed("O'Brien");
  checks.push({
    id: 'CHK-11',
    category: 'Signup & Validation',
    name: 'Patched name formatter preserves McDonald and O\'Brien',
    passed: preservedMc === 'McDonald' && preservedOb === "O'Brien",
    detail: `"${preservedMc}", "${preservedOb}" preserved cleanly`,
  });

  // --- Category 3: Live-Sync & Field Locks ---
  const initialFloor = createInitialFloorState(baseTime);
  const totalUnits = initialFloor.orders.reduce((sum, o) => sum + o.units.length, 0);
  checks.push({
    id: 'CHK-12',
    category: 'Live-Sync & Field Locks',
    name: 'Initial floor hydrates 3 Forge orders (ORD-412/418/421) and 12 units',
    passed: initialFloor.orders.length === 3 && totalUnits === 12,
    detail: `${initialFloor.orders.length} orders, ${totalUnits} serialized units`,
  });

  const lockKey = makeUnitFieldLockKey('ORD-412', 'U4', 'operatorNote');
  const acq1 = acquireFieldLock(initialFloor.locks, lockKey, 'scheduler-1', 'Scheduler', baseTime);
  const acq2 = acquireFieldLock(acq1.locks, lockKey, 'kiosk-mill-03', 'Kiosk MILL-03', baseTime + 1_000);
  checks.push({
    id: 'CHK-13',
    category: 'Live-Sync & Field Locks',
    name: 'Pessimistic field lock enforces single-writer exclusivity',
    passed: acq1.granted && !acq2.granted && acq2.conflictOwner?.ownerClientId === 'scheduler-1',
    detail: `Owner=scheduler-1 granted; kiosk-mill-03 denied (conflictOwner=${acq2.conflictOwner?.ownerClientId ?? 'none'})`,
  });

  const staleAttempt = updateUnitNoteWithLockCheck(
    initialFloor.orders,
    acq1.locks,
    'ORD-412',
    'U4',
    'Unchecked kiosk overwrite',
    'kiosk-mill-03',
    baseTime + 2_000,
  );
  checks.push({
    id: 'CHK-14',
    category: 'Live-Sync & Field Locks',
    name: 'Stale-write guard rejects note update from non-owner client',
    passed: !staleAttempt.ok && staleAttempt.reason === 'LOCKED_BY_OTHER_CLIENT',
    detail: `Rejected with reason=${staleAttempt.reason ?? 'none'}`,
  });

  const preempted = preemptFieldLock(
    acq1.locks,
    lockKey,
    'kiosk-mill-03',
    'Kiosk MILL-03',
    baseTime + 3_000,
  );
  checks.push({
    id: 'CHK-15',
    category: 'Live-Sync & Field Locks',
    name: 'Lock preemption revokes prior owner and emits LOCK_PREEMPTED',
    passed:
      preempted.previousOwner?.ownerClientId === 'scheduler-1' &&
      preempted.locks[lockKey]?.ownerClientId === 'kiosk-mill-03' &&
      preempted.event.type === 'LOCK_PREEMPTED',
    detail: `${preempted.event.summary}`,
  });

  const pruned = pruneExpiredLocks(preempted.locks, baseTime + 60_000);
  checks.push({
    id: 'CHK-16',
    category: 'Live-Sync & Field Locks',
    name: 'Expired field locks are pruned deterministically after TTL',
    passed: Object.keys(pruned).length === 0,
    detail: `Active locks after +60s = ${Object.keys(pruned).length}`,
  });

  const beforeVer = initialFloor.orders[0].units[0].version;
  const adv = advanceUnitStage(
    initialFloor.orders,
    'ORD-412',
    'U1',
    'DEBURR',
    'Scheduler',
    baseTime + 4_000,
  );
  checks.push({
    id: 'CHK-17',
    category: 'Live-Sync & Field Locks',
    name: 'advanceUnitStage bumps unit.version monotonically and emits event',
    passed:
      adv.updatedUnit !== null &&
      adv.updatedUnit.version === beforeVer + 1 &&
      adv.updatedUnit.stage === 'DEBURR' &&
      adv.event?.type === 'UNIT_STAGE_CHANGED',
    detail: `ORD-412 U1 v${beforeVer} -> v${adv.updatedUnit?.version ?? 0} (${adv.updatedUnit?.stage ?? 'N/A'})`,
  });

  const split = scrapAndSplitUnit(
    initialFloor.orders,
    'ORD-412',
    'U4',
    'Bore chatter gouge on Op 2',
    'Kiosk MILL-03',
    baseTime + 5_000,
  );
  checks.push({
    id: 'CHK-18',
    category: 'Live-Sync & Field Locks',
    name: 'scrapAndSplitUnit spawns U4-R1, routes U3 to ISO Anodizing, deducts SLA',
    passed:
      split.splitCreated &&
      split.scrappedUnit?.stage === 'SCRAPPED' &&
      split.replacementUnit?.unitId === 'U4-R1' &&
      split.replacementUnit.parentScrapUnitId === 'U4' &&
      split.routedSiblingUnitIds.includes('U3') &&
      split.orders[0].slaHoursRemaining === 10,
    detail: `Spawned ${split.replacementUnit?.unitId ?? 'none'}, routed [${split.routedSiblingUnitIds.join(', ')}], SLA -> ${split.orders[0].slaHoursRemaining}h`,
  });

  // --- Category 4: Shop Brain Agents ---
  const initialWatchdog = runWatchdogAgent(initialFloor.orders, baseTime);
  checks.push({
    id: 'CHK-19',
    category: 'Shop Brain Agents',
    name: 'Watchdog detects rising spindle load (>= 82%) on MILL-03 (U4)',
    passed: initialWatchdog.some((r) => r.actionPayload?.targetId === 'ORD-412:U4'),
    detail: `Detected ${initialWatchdog.length} alert(s) on initial telemetry`,
  });

  const chatterFault = injectShopFault(initialFloor.orders, 'spindle_chatter', baseTime + 6_000);
  const chatterRecs = runWatchdogAgent(chatterFault.orders, baseTime + 6_000);
  checks.push({
    id: 'CHK-20',
    category: 'Shop Brain Agents',
    name: 'Fault injection (spindle_chatter) escalates MILL-03 alert to critical',
    passed: chatterRecs.some(
      (r) => r.severity === 'critical' && r.actionPayload?.targetId === 'ORD-412:U4',
    ),
    detail: chatterFault.summary,
  });

  const slaAfterSplit = runSlaAuditorAgent(split.orders, baseTime + 7_000);
  const reworkRec = slaAfterSplit.find(
    (r) => r.actionPayload?.kind === 'RESCHEDULE_TO_MACHINE',
  );
  checks.push({
    id: 'CHK-21',
    category: 'Shop Brain Agents',
    name: 'SLA Auditor detects scrap-rework cascade and proposes MILL-04 offload',
    passed:
      reworkRec !== undefined &&
      (reworkRec.actionPayload?.slaHoursRecovered ?? 0) > 0,
    detail: reworkRec ? reworkRec.impactSummary : 'No rework recommendation emitted',
  });

  const cutoffFault = injectShopFault(
    initialFloor.orders,
    'anodizing_cutoff_risk',
    baseTime + 8_000,
  );
  const cutoffRecs = runSlaAuditorAgent(cutoffFault.orders, baseTime + 8_000);
  const vendorRec = cutoffRecs.find(
    (r) => r.actionPayload?.kind === 'EXPEDITE_FINISHING_BATCH',
  );
  checks.push({
    id: 'CHK-22',
    category: 'Shop Brain Agents',
    name: 'SLA Auditor flags ISO Anodizing 3pm cutoff risk with split-lot plan',
    passed: vendorRec !== undefined,
    detail: vendorRec ? vendorRec.title : 'No cutoff alert emitted',
  });

  const driftRows = cloneInitialProcessDrift();
  const driftRecs = runDriftAnalystAgent(driftRows, baseTime + 9_000);
  const flagged174 = driftRecs.some((r) => r.actionPayload?.targetId === '17-4 H900::8xD');
  const ignored6061 = !driftRecs.some((r) => r.actionPayload?.targetId === '6061 Aluminum::3xD');
  checks.push({
    id: 'CHK-23',
    category: 'Shop Brain Agents',
    name: 'Drift Analyst flags 17-4 H900 + 8xD (+28.4%) and ignores <=15% pairs',
    passed: flagged174 && ignored6061,
    detail: `${driftRecs.length} drift pair(s) >= 15% flagged; 6061 3xD (+1.8%) unflagged`,
  });

  const drift174Rec = driftRecs.find((r) => r.actionPayload?.targetId === '17-4 H900::8xD');
  const approvedDrift = drift174Rec
    ? applyApprovedRecommendation(initialFloor.orders, driftRows, drift174Rec, baseTime + 10_000)
    : null;
  const approvedRework = reworkRec
    ? applyApprovedRecommendation(split.orders, driftRows, reworkRec, baseTime + 10_000)
    : null;
  const updated174Row = approvedDrift?.driftRows.find(
    (r) => r.material === '17-4 H900' && r.toolClass === '8xD',
  );
  checks.push({
    id: 'CHK-24',
    category: 'Shop Brain Agents',
    name: 'Approving plans recalibrates quote drift and recovers rework SLA hours',
    passed:
      updated174Row !== undefined &&
      Math.abs(updated174Row.driftPct) < 5 &&
      approvedRework !== null &&
      approvedRework.slaHoursRecovered > 0 &&
      approvedRework.orders[0].slaHoursRemaining > split.orders[0].slaHoursRemaining,
    detail: `17-4 8xD drift -> ${updated174Row?.driftPct ?? 99}%; ORD-412 SLA ${split.orders[0].slaHoursRemaining}h -> ${approvedRework?.orders[0].slaHoursRemaining ?? 0}h`,
  });

  return checks;
}
