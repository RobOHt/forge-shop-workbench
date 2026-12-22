import { describe, expect, it } from 'vitest';
import {
  DEFAULT_DRAFT_PART_BASE_PRICE_USD,
  LIVE_AUDIT_FINDINGS,
  MOTOR_MOUNT_BRACKET_VOLUME_MM3,
  computeDraftPartTotalBuggy,
  computeDraftPartTotalFixed,
  computeShipmentEstimate,
  formatNameBuggy,
  formatNameFixed,
  runVerificationChecks,
  validateEmailBuggy,
  validateEmailFixed,
} from '../liveAudit';
import {
  LOCK_TTL_MS,
  acquireFieldLock,
  advanceUnitStage,
  createInitialFloorState,
  makeUnitFieldLockKey,
  preemptFieldLock,
  pruneExpiredLocks,
  releaseFieldLock,
  scrapAndSplitUnit,
  updateUnitNoteWithLockCheck,
} from '../liveSyncStore';
import {
  INITIAL_PROCESS_DRIFT,
  applyApprovedRecommendation,
  cloneInitialProcessDrift,
  injectShopFault,
  runDriftAnalystAgent,
  runSlaAuditorAgent,
  runWatchdogAgent,
} from '../shopBrainAgents';

const BASE_TS = 1_766_443_200_000;

describe('liveSyncStore — Order -> Part -> Unit & /locks engine', () => {
  it('hydrates initial floor state with 3 Forge orders and 12 serialized units', () => {
    const state = createInitialFloorState(BASE_TS);
    expect(state.orders.map((o) => o.orderId)).toEqual(['ORD-412', 'ORD-418', 'ORD-421']);
    expect(state.orders.reduce((sum, o) => sum + o.units.length, 0)).toBe(12);

    const ord412 = state.orders[0];
    expect(ord412.customer).toBe('Boston Dynamics');
    expect(ord412.reservedMachineId).toBe('RM-2');
    expect(ord412.finishVendor).toBe('ISO Anodizing');
    expect(ord412.slaHoursRemaining).toBe(14);
    expect(ord412.units.find((u) => u.unitId === 'U4')?.machineId).toBe('MILL-03 (RM-2)');
    expect(ord412.units.find((u) => u.unitId === 'U5')?.stage).toBe('CMM_INSPECTION');
  });

  it('grants pessimistic field lock and denies concurrent second client', () => {
    const key = makeUnitFieldLockKey('ORD-412', 'U4', 'operatorNote');
    const first = acquireFieldLock({}, key, 'scheduler-1', 'Scheduler', BASE_TS);
    expect(first.granted).toBe(true);
    expect(first.conflictOwner).toBeNull();
    expect(first.event?.type).toBe('LOCK_ACQUIRED');

    const second = acquireFieldLock(first.locks, key, 'kiosk-mill-03', 'Kiosk MILL-03', BASE_TS + 5_000);
    expect(second.granted).toBe(false);
    expect(second.conflictOwner?.ownerClientId).toBe('scheduler-1');
    expect(second.event).toBeNull();
  });

  it('allows same client to re-entrantly renew its own field lock', () => {
    const key = makeUnitFieldLockKey('ORD-412', 'U4', 'operatorNote');
    const first = acquireFieldLock({}, key, 'scheduler-1', 'Scheduler', BASE_TS);
    const renewed = acquireFieldLock(first.locks, key, 'scheduler-1', 'Scheduler', BASE_TS + 10_000);

    expect(renewed.granted).toBe(true);
    expect(renewed.locks[key].acquiredAt).toBe(BASE_TS);
    expect(renewed.locks[key].expiresAt).toBe(BASE_TS + 10_000 + LOCK_TTL_MS);
  });

  it('grants lock to second client once previous lease expires', () => {
    const key = makeUnitFieldLockKey('ORD-412', 'U4', 'operatorNote');
    const first = acquireFieldLock({}, key, 'scheduler-1', 'Scheduler', BASE_TS, 5_000);
    const afterExpiry = acquireFieldLock(
      first.locks,
      key,
      'kiosk-mill-03',
      'Kiosk MILL-03',
      BASE_TS + 5_001,
    );

    expect(afterExpiry.granted).toBe(true);
    expect(afterExpiry.locks[key].ownerClientId).toBe('kiosk-mill-03');
  });

  it('releases lock only for the current owner and rejects release by non-owner', () => {
    const key = makeUnitFieldLockKey('ORD-412', 'U4', 'operatorNote');
    const first = acquireFieldLock({}, key, 'scheduler-1', 'Scheduler', BASE_TS);

    const wrongRelease = releaseFieldLock(first.locks, key, 'kiosk-mill-03', BASE_TS + 1_000);
    expect(wrongRelease.released).toBe(false);
    expect(wrongRelease.locks[key]).toBeDefined();

    const okRelease = releaseFieldLock(first.locks, key, 'scheduler-1', BASE_TS + 2_000);
    expect(okRelease.released).toBe(true);
    expect(okRelease.locks[key]).toBeUndefined();
    expect(okRelease.event?.type).toBe('LOCK_RELEASED');
  });

  it('preempts an active lock, revokes prior owner, and emits LOCK_PREEMPTED', () => {
    const key = makeUnitFieldLockKey('ORD-412', 'U4', 'operatorNote');
    const first = acquireFieldLock({}, key, 'scheduler-1', 'Scheduler', BASE_TS);
    const preempted = preemptFieldLock(
      first.locks,
      key,
      'kiosk-mill-03',
      'Kiosk MILL-03',
      BASE_TS + 2_000,
    );

    expect(preempted.previousOwner?.ownerClientId).toBe('scheduler-1');
    expect(preempted.locks[key].ownerClientId).toBe('kiosk-mill-03');
    expect(preempted.event.type).toBe('LOCK_PREEMPTED');
    expect(preempted.event.summary).toContain('activeElement.blur()');
  });

  it('prunes expired locks while keeping live leases', () => {
    const k1 = makeUnitFieldLockKey('ORD-412', 'U1', 'operatorNote');
    const k2 = makeUnitFieldLockKey('ORD-412', 'U2', 'operatorNote');
    const a1 = acquireFieldLock({}, k1, 'c1', 'Client 1', BASE_TS, 1_000);
    const a2 = acquireFieldLock(a1.locks, k2, 'c2', 'Client 2', BASE_TS, 20_000);

    const pruned = pruneExpiredLocks(a2.locks, BASE_TS + 5_000);
    expect(pruned[k1]).toBeUndefined();
    expect(pruned[k2]?.ownerClientId).toBe('c2');
  });

  it('enforces stale-write guard in updateUnitNoteWithLockCheck', () => {
    const floor = createInitialFloorState(BASE_TS);
    const key = makeUnitFieldLockKey('ORD-412', 'U4', 'operatorNote');
    const locked = acquireFieldLock(floor.locks, key, 'scheduler-1', 'Scheduler', BASE_TS);

    const rejected = updateUnitNoteWithLockCheck(
      floor.orders,
      locked.locks,
      'ORD-412',
      'U4',
      'Stale kiosk edit',
      'kiosk-mill-03',
      BASE_TS + 500,
    );
    expect(rejected.ok).toBe(false);
    expect(rejected.reason).toBe('LOCKED_BY_OTHER_CLIENT');
    expect(rejected.orders[0].units.find((u) => u.unitId === 'U4')?.operatorNote).not.toBe(
      'Stale kiosk edit',
    );

    const accepted = updateUnitNoteWithLockCheck(
      floor.orders,
      locked.locks,
      'ORD-412',
      'U4',
      'Verified bore tolerance with CMM',
      'scheduler-1',
      BASE_TS + 600,
    );
    expect(accepted.ok).toBe(true);
    expect(accepted.event?.type).toBe('FIELD_UPDATED');
    expect(accepted.orders[0].units.find((u) => u.unitId === 'U4')?.operatorNote).toBe(
      'Verified bore tolerance with CMM',
    );
  });

  it('monotonically bumps unit.version on advanceUnitStage and updates order status', () => {
    const floor = createInitialFloorState(BASE_TS);
    const initialU1 = floor.orders[0].units.find((u) => u.unitId === 'U1')!;

    const step = advanceUnitStage(
      floor.orders,
      'ORD-412',
      'U1',
      'FINISHING_VENDOR',
      'Scheduler',
      BASE_TS + 1_000,
    );
    expect(step.updatedUnit?.version).toBe(initialU1.version + 1);
    expect(step.updatedUnit?.stage).toBe('FINISHING_VENDOR');
    expect(step.updatedUnit?.vendor).toBe('ISO Anodizing');
    expect(step.event?.type).toBe('UNIT_STAGE_CHANGED');
  });

  it('transitions order status to COMPLETE once all active units reach PACKED', () => {
    const floor = createInitialFloorState(BASE_TS);
    let orders = floor.orders;
    for (const unit of orders[1].units) {
      orders = advanceUnitStage(orders, 'ORD-418', unit.unitId, 'PACKED', 'Scheduler', BASE_TS + 100)
        .orders;
    }
    expect(orders[1].status).toBe('COMPLETE');
  });

  it('scraps U4, spawns U4-R1 with parentScrapUnitId, routes U3 to ISO Anodizing, and deducts SLA', () => {
    const floor = createInitialFloorState(BASE_TS);
    const split = scrapAndSplitUnit(
      floor.orders,
      'ORD-412',
      'U4',
      'Chatter gouge on Ø12mm bore',
      'Kiosk MILL-03',
      BASE_TS + 2_000,
    );

    expect(split.splitCreated).toBe(true);
    expect(split.scrappedUnit?.stage).toBe('SCRAPPED');
    expect(split.replacementUnit?.unitId).toBe('U4-R1');
    expect(split.replacementUnit?.stage).toBe('STOCK_CUT');
    expect(split.replacementUnit?.parentScrapUnitId).toBe('U4');
    expect(split.routedSiblingUnitIds).toEqual(['U3']);
    expect(split.slaPenaltyHours).toBe(4);
    expect(split.orders[0].slaHoursRemaining).toBe(10);
    expect(split.orders[0].units.find((u) => u.unitId === 'U3')?.stage).toBe('FINISHING_VENDOR');
    expect(split.orders[0].units.find((u) => u.unitId === 'U3')?.vendor).toBe('ISO Anodizing');
    expect(split.event?.type).toBe('UNIT_SCRAPPED_AND_SPLIT');
  });

  it('refuses double-scrapping an already scrapped unit', () => {
    const floor = createInitialFloorState(BASE_TS);
    const first = scrapAndSplitUnit(floor.orders, 'ORD-412', 'U4', 'Bore scrap', 'Kiosk', BASE_TS);
    const second = scrapAndSplitUnit(
      first.orders,
      'ORD-412',
      'U4',
      'Duplicate scrap',
      'Kiosk',
      BASE_TS + 100,
    );

    expect(second.splitCreated).toBe(false);
    expect(second.orders[0].units.length).toBe(first.orders[0].units.length);
  });
});

describe('shopBrainAgents — 3-Timescale Agents & Fault Injection', () => {
  it('exposes realistic INITIAL_PROCESS_DRIFT including 17-4 H900 8xD (+28.4%) and Acetal 3xD (-11.2%)', () => {
    const row174 = INITIAL_PROCESS_DRIFT.find(
      (r) => r.material === '17-4 H900' && r.toolClass === '8xD',
    );
    const rowAcetal = INITIAL_PROCESS_DRIFT.find(
      (r) => r.material === 'Acetal' && r.toolClass === '3xD',
    );
    expect(row174?.driftPct).toBe(28.4);
    expect(rowAcetal?.driftPct).toBe(-11.2);
  });

  it('Watchdog flags rising spindle load on initial MILL-03 U4 and escalates on spindle_chatter fault', () => {
    const floor = createInitialFloorState(BASE_TS);
    const initialAlerts = runWatchdogAgent(floor.orders, BASE_TS);
    expect(initialAlerts.some((r) => r.actionPayload?.targetId === 'ORD-412:U4')).toBe(true);

    const faulted = injectShopFault(floor.orders, 'spindle_chatter', BASE_TS + 1_000);
    // Input orders remain unmutated
    expect(floor.orders[0].units.find((u) => u.unitId === 'U4')?.spindleLoadPct).toBe(84);
    expect(faulted.orders[0].units.find((u) => u.unitId === 'U4')?.spindleLoadPct).toBe(94);

    const escalated = runWatchdogAgent(faulted.orders, BASE_TS + 1_000);
    expect(
      escalated.some(
        (r) => r.severity === 'critical' && r.actionPayload?.targetId === 'ORD-412:U4',
      ),
    ).toBe(true);
  });

  it('Watchdog flags 8xD cycle time overrun (>1.25x quoted) when cycle_overrun_8xd is injected', () => {
    const floor = createInitialFloorState(BASE_TS);
    const faulted = injectShopFault(floor.orders, 'cycle_overrun_8xd', BASE_TS + 1_000);
    const alerts = runWatchdogAgent(faulted.orders, BASE_TS + 1_000);

    expect(
      alerts.some(
        (r) => r.id.startsWith('wd-cycle-') && r.actionPayload?.targetId === 'ORD-421:U1',
      ),
    ).toBe(true);
  });

  it('SLA Auditor flags scrap-rework cascade and proposes MILL-04 reschedule with positive SLA recovery', () => {
    const floor = createInitialFloorState(BASE_TS);
    const faulted = injectShopFault(floor.orders, 'unit_scrap_cascade', BASE_TS + 1_000);
    const slaAlerts = runSlaAuditorAgent(faulted.orders, BASE_TS + 1_000);

    const reworkPlan = slaAlerts.find((r) => r.actionPayload?.kind === 'RESCHEDULE_TO_MACHINE');
    expect(reworkPlan).toBeDefined();
    expect(reworkPlan?.actionPayload?.targetId).toBe('ORD-412:U4-R1');
    expect(reworkPlan?.actionPayload?.slaHoursRecovered).toBeGreaterThan(0);
  });

  it('SLA Auditor flags ISO Anodizing 3pm cutoff risk and expedites deburred siblings on approval', () => {
    const floor = createInitialFloorState(BASE_TS);
    const faulted = injectShopFault(floor.orders, 'anodizing_cutoff_risk', BASE_TS + 1_000);
    const slaAlerts = runSlaAuditorAgent(faulted.orders, BASE_TS + 1_000);

    const vendorPlan = slaAlerts.find((r) => r.actionPayload?.kind === 'EXPEDITE_FINISHING_BATCH');
    expect(vendorPlan).toBeDefined();

    const applied = applyApprovedRecommendation(
      faulted.orders,
      cloneInitialProcessDrift(),
      vendorPlan!,
      BASE_TS + 2_000,
    );
    expect(applied.slaHoursRecovered).toBeGreaterThan(0);
    expect(applied.orders[0].slaHoursRemaining).toBeGreaterThan(faulted.orders[0].slaHoursRemaining);
    expect(applied.orders[0].units.find((u) => u.unitId === 'U1')?.stage).toBe('FINISHING_VENDOR');
  });

  it('Drift Analyst flags |driftPct| >= 15% and leaves smaller drifts unflagged', () => {
    const rows = cloneInitialProcessDrift();
    const recs = runDriftAnalystAgent(rows, BASE_TS);

    const targets = recs.map((r) => r.actionPayload?.targetId);
    expect(targets).toContain('17-4 H900::8xD');
    expect(targets).toContain('304 SUS::5xD');
    expect(targets).toContain('7075 Aluminum::8xD');
    expect(targets).toContain('Acetal::5xD');
    expect(targets).not.toContain('6061 Aluminum::3xD');
    expect(targets).not.toContain('Acetal::3xD');
  });

  it('applyApprovedRecommendation resolves tool chatter, reschedules rework, and calibrates drift rows', () => {
    const floor = createInitialFloorState(BASE_TS);
    const drift = cloneInitialProcessDrift();

    // 1. Tool change approval clears spindle load
    const wdRec = runWatchdogAgent(floor.orders, BASE_TS)[0];
    const afterWd = applyApprovedRecommendation(floor.orders, drift, wdRec, BASE_TS + 500);
    expect(afterWd.orders[0].units.find((u) => u.unitId === 'U4')?.spindleLoadPct).toBe(54);
    expect(runWatchdogAgent(afterWd.orders, BASE_TS + 600)).toHaveLength(0);

    // 2. Reschedule approval moves U4-R1 to MILL-04 (Overflow) and boosts SLA
    const split = injectShopFault(floor.orders, 'unit_scrap_cascade', BASE_TS + 700);
    const slaRec = runSlaAuditorAgent(split.orders, BASE_TS + 700).find(
      (r) => r.actionPayload?.kind === 'RESCHEDULE_TO_MACHINE',
    )!;
    const afterSla = applyApprovedRecommendation(split.orders, drift, slaRec, BASE_TS + 800);
    const movedUnit = afterSla.orders[0].units.find((u) => u.unitId === 'U4-R1');
    expect(movedUnit?.machineId).toBe('MILL-04 (Overflow)');
    expect(movedUnit?.stage).toBe('OP1_MILLING');
    expect(afterSla.orders[0].slaHoursRemaining).toBe(15.5);

    // 3. Drift multiplier approval recalibrates 17-4 H900 8xD inside tolerance
    const driftRec = runDriftAnalystAgent(drift, BASE_TS).find(
      (r) => r.actionPayload?.targetId === '17-4 H900::8xD',
    )!;
    const afterDrift = applyApprovedRecommendation(floor.orders, drift, driftRec, BASE_TS + 900);
    const updated174 = afterDrift.driftRows.find(
      (r) => r.material === '17-4 H900' && r.toolClass === '8xD',
    )!;
    expect(Math.abs(updated174.driftPct)).toBeLessThan(2);
    expect(updated174.suggestedMultiplier).toBe(1.0);
  });
});

describe('liveAudit — Firsthand forgejobshop.com Bug Reproducers & Verification Runner', () => {
  it('Bug 1: reproduces exact $216.18 -> $214.18 part-marking drop on draft reload and verifies 1-line fix', () => {
    expect(computeDraftPartTotalBuggy(DEFAULT_DRAFT_PART_BASE_PRICE_USD, 1, true, false)).toBe(
      216.18,
    );
    expect(computeDraftPartTotalBuggy(DEFAULT_DRAFT_PART_BASE_PRICE_USD, 1, true, true)).toBe(
      214.18,
    );
    expect(computeDraftPartTotalFixed(DEFAULT_DRAFT_PART_BASE_PRICE_USD, 1, true, true)).toBe(
      216.18,
    );
    expect(computeDraftPartTotalBuggy(DEFAULT_DRAFT_PART_BASE_PRICE_USD, 10, true, true)).toBe(
      2141.8,
    );
    expect(computeDraftPartTotalFixed(DEFAULT_DRAFT_PART_BASE_PRICE_USD, 10, true, true)).toBe(
      2161.8,
    );
  });

  it('Bug 2: reproduces Acetal 41% density error & $500 heavy freight leak at Qty 800', () => {
    const abs = computeShipmentEstimate(MOTOR_MOUNT_BRACKET_VOLUME_MM3, 800, 'abs', false);
    const acetalBuggy = computeShipmentEstimate(
      MOTOR_MOUNT_BRACKET_VOLUME_MM3,
      800,
      'acetal',
      false,
    );
    const acetalFixed = computeShipmentEstimate(
      MOTOR_MOUNT_BRACKET_VOLUME_MM3,
      800,
      'acetal',
      true,
    );

    expect(abs.totalWeightLb).toBeCloseTo(155.6, 1);
    expect(abs.exceeds150Lb).toBe(true);
    expect(abs.heavyFreightFeeUsd).toBe(500);

    expect(acetalBuggy.totalWeightLb).toBeCloseTo(117.4, 1);
    expect(acetalBuggy.exceeds150Lb).toBe(false);
    expect(acetalBuggy.heavyFreightFeeUsd).toBe(0);

    expect(acetalFixed.totalWeightLb).toBeCloseTo(199.45, 1);
    expect(acetalFixed.exceeds150Lb).toBe(true);
    expect(acetalFixed.heavyFreightFeeUsd).toBe(500);
  });

  it('Bug 3a: reproduces signup email regex rejecting "+" subaddress and validates patched regex', () => {
    expect(validateEmailBuggy('robin+forge@uwaterloo.ca')).toBe(false);
    expect(validateEmailFixed('robin+forge@uwaterloo.ca')).toBe(true);
    expect(validateEmailFixed('ops.lead+rm2@boston-dynamics.com')).toBe(true);
    expect(validateEmailFixed('invalid-email')).toBe(false);
    expect(validateEmailFixed('bad space@forge.com')).toBe(false);
  });

  it('Bug 3b: reproduces McDonald -> Mcdonald name mangling and validates patched formatter', () => {
    expect(formatNameBuggy('McDonald')).toBe('Mcdonald');
    expect(formatNameBuggy("O'Brien")).toBe("O'brien");
    expect(formatNameFixed('McDonald')).toBe('McDonald');
    expect(formatNameFixed("  O'Brien  ")).toBe("O'Brien");
    expect(formatNameFixed('de   Vries')).toBe('de Vries');
  });

  it('Bug 4: indexes all 7 firsthand forgejobshop.com findings with bundle provenance', () => {
    expect(LIVE_AUDIT_FINDINGS).toHaveLength(7);
    const bundles = LIVE_AUDIT_FINDINGS.map((f) => f.bundleOrRoute).join(' ');
    expect(bundles).toContain('utils-CUdZtUuC.js');
    expect(bundles).toContain('finishes-HBOaNcBp.js');
    expect(bundles).toContain('signup-C1_q8YP2.js');
    expect(bundles).toContain('/about');
  });

  it('runVerificationChecks returns 24 deterministic checks and all 24 pass', () => {
    const results = runVerificationChecks();
    expect(results.length).toBe(24);
    const failures = results.filter((r) => !r.passed);
    expect(failures).toEqual([]);
  });
});
