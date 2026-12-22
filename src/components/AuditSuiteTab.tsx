import {
  AlertTriangle,
  CheckCircle2,
  FileCode2,
  Play,
  RefreshCw,
  Scale,
  ShieldCheck,
  XCircle,
} from 'lucide-solid';
import { For, Show, createMemo, createSignal, onMount } from 'solid-js';
import {
  ACETAL_DENSITY_PATCH_DIFF,
  DEFAULT_DRAFT_PART_BASE_PRICE_USD,
  DRAFT_MARKING_PATCH_DIFF,
  LIVE_AUDIT_FINDINGS,
  MOTOR_MOUNT_BRACKET_VOLUME_MM3,
  SIGNUP_PATCH_DIFF,
  type VerificationCheck,
  computeDraftPartTotalBuggy,
  computeDraftPartTotalFixed,
  computeShipmentEstimate,
  formatNameBuggy,
  formatNameFixed,
  runVerificationChecks,
  validateEmailBuggy,
  validateEmailFixed,
} from '../domain/liveAudit';

type CategoryFilter = 'ALL' | VerificationCheck['category'];

const CATEGORY_FILTERS: readonly CategoryFilter[] = [
  'ALL',
  'Live Bug Reproducers',
  'Signup & Validation',
  'Live-Sync & Field Locks',
  'Shop Brain Agents',
] as const;

export function AuditSuiteTab() {
  // --- Reproducer 1 state: Draft RFQ Reload Part-Marking Bug ---
  const [markingRequested, setMarkingRequested] = createSignal<boolean>(true);
  const [draftQty, setDraftQty] = createSignal<number>(1);
  const [reloadedFromDraft, setReloadedFromDraft] = createSignal<boolean>(false);
  const [applyDraftPatch, setApplyDraftPatch] = createSignal<boolean>(false);
  const [reloadCount, setReloadCount] = createSignal<number>(0);

  const preReloadTotal = createMemo(() =>
    computeDraftPartTotalBuggy(
      DEFAULT_DRAFT_PART_BASE_PRICE_USD,
      draftQty(),
      markingRequested(),
      false,
    ),
  );

  const currentDisplayedTotal = createMemo(() =>
    applyDraftPatch()
      ? computeDraftPartTotalFixed(
          DEFAULT_DRAFT_PART_BASE_PRICE_USD,
          draftQty(),
          markingRequested(),
          reloadedFromDraft(),
        )
      : computeDraftPartTotalBuggy(
          DEFAULT_DRAFT_PART_BASE_PRICE_USD,
          draftQty(),
          markingRequested(),
          reloadedFromDraft(),
        ),
  );

  const draftRevenueDelta = createMemo(
    () => Math.round((currentDisplayedTotal() - preReloadTotal()) * 100) / 100,
  );

  const handleSimulateReload = () => {
    setReloadedFromDraft(true);
    setReloadCount((c) => c + 1);
  };

  // --- Reproducer 2 state: Acetal Density & $500 Heavy Freight Leak ---
  const [freightQty, setFreightQty] = createSignal<number>(800);

  const absEstimate = createMemo(() =>
    computeShipmentEstimate(MOTOR_MOUNT_BRACKET_VOLUME_MM3, freightQty(), 'abs', false),
  );
  const acetalBuggyEstimate = createMemo(() =>
    computeShipmentEstimate(MOTOR_MOUNT_BRACKET_VOLUME_MM3, freightQty(), 'acetal', false),
  );
  const acetalFixedEstimate = createMemo(() =>
    computeShipmentEstimate(MOTOR_MOUNT_BRACKET_VOLUME_MM3, freightQty(), 'acetal', true),
  );

  const freightLeakUsd = createMemo(
    () => acetalFixedEstimate().heavyFreightFeeUsd - acetalBuggyEstimate().heavyFreightFeeUsd,
  );

  // --- Reproducer 3 state: Signup Email & Name Tester ---
  const [testEmail, setTestEmail] = createSignal<string>('robin+forge@uwaterloo.ca');
  const [testName, setTestName] = createSignal<string>('McDonald');

  const emailBuggyOk = createMemo(() => validateEmailBuggy(testEmail()));
  const emailFixedOk = createMemo(() => validateEmailFixed(testEmail()));
  const nameBuggyOut = createMemo(() => formatNameBuggy(testName()));
  const nameFixedOut = createMemo(() => formatNameFixed(testName()));

  // --- Verification Runner State ---
  const [checks, setChecks] = createSignal<VerificationCheck[]>([]);
  const [lastRunAt, setLastRunAt] = createSignal<number | null>(null);
  const [categoryFilter, setCategoryFilter] = createSignal<CategoryFilter>('ALL');

  const executeSuite = () => {
    setChecks(runVerificationChecks());
    setLastRunAt(Date.now());
  };

  onMount(() => {
    executeSuite();
  });

  const passedCount = createMemo(() => checks().filter((c) => c.passed).length);
  const filteredChecks = createMemo(() => {
    const filter = categoryFilter();
    if (filter === 'ALL') return checks();
    return checks().filter((c) => c.category === filter);
  });

  return (
    <div class="flex flex-col gap-3">
      {/* Header Summary */}
      <div class="bg-forge-navy text-white rounded-md p-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="text-sm font-bold flex items-center gap-2">
            <FileCode2 class="w-4 h-4 text-amber-300" />
            Live forgejobshop.com Bug Reproducers &amp; In-Browser Verification Suite
          </h2>
          <p class="text-xs text-slate-300 mt-0.5">
            Firsthand audit captured on <code class="font-mono">https://www.forgejobshop.com</code>{' '}
            (2026-12-21 &amp; 2026-12-22) with deterministic drop-in patches.
          </p>
        </div>

        <div class="flex items-center gap-2">
          <span
            class="px-2.5 py-1 rounded text-xs font-mono font-bold border"
            classList={{
              'bg-emerald-500/20 text-emerald-200 border-emerald-400/50':
                checks().length > 0 && passedCount() === checks().length,
              'bg-red-500/20 text-red-200 border-red-400/50':
                checks().length > 0 && passedCount() !== checks().length,
            }}
          >
            {passedCount()}/{checks().length} PASS
          </span>
          <button
            type="button"
            onClick={executeSuite}
            class="px-3 py-1.5 rounded text-xs font-semibold bg-white text-forge-navy hover:bg-slate-100 inline-flex items-center gap-1.5"
          >
            <Play class="w-3.5 h-3.5" />
            Run Verification Suite
          </button>
        </div>
      </div>

      {/* Top Row: Reproducer 1 + Reproducer 2 */}
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {/* REPRODUCER 1: Draft RFQ Reload Part-Marking Bug */}
        <section class="bg-white border border-forge-border rounded-md shadow-sm flex flex-col overflow-hidden">
          <header class="px-3.5 py-2.5 bg-slate-50 border-b border-forge-border flex items-center justify-between gap-2">
            <div>
              <h3 class="text-xs font-bold text-forge-navy">
                Reproducer 1: Draft RFQ Reload Drops Part-Marking Pricing
              </h3>
              <p class="text-[11px] font-mono text-slate-500">
                Bundle: utils-CUdZtUuC.js · Base price $214.18 + $2.00/unit marking
              </p>
            </div>
            <span class="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-red-100 text-red-800 border border-red-200">
              CRITICAL
            </span>
          </header>

          <div class="p-3.5 space-y-3 flex-1 flex flex-col justify-between">
            <div class="space-y-3">
              {/* Interactive Controls */}
              <div class="flex flex-wrap items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded p-2.5">
                <label class="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={markingRequested()}
                    onChange={(e) => {
                      setMarkingRequested(e.currentTarget.checked);
                      setReloadedFromDraft(false);
                    }}
                    class="rounded border-slate-300 text-forge-navy focus:ring-forge-navy"
                  />
                  Part Marking (+$2.00/unit)
                </label>

                <div class="flex items-center gap-1.5 text-xs font-mono">
                  <span class="text-slate-500">Qty:</span>
                  <For each={[1, 5, 10, 25]}>
                    {(preset) => (
                      <button
                        type="button"
                        onClick={() => setDraftQty(preset)}
                        class="px-2 py-0.5 rounded border text-xs"
                        classList={{
                          'bg-forge-navy text-white border-forge-navy': draftQty() === preset,
                          'bg-white text-slate-700 border-slate-300 hover:bg-slate-100':
                            draftQty() !== preset,
                        }}
                      >
                        {preset}
                      </button>
                    )}
                  </For>
                  <input
                    type="number"
                    min="1"
                    max="1000"
                    value={draftQty()}
                    onInput={(e) => setDraftQty(Math.max(1, Number(e.currentTarget.value) || 1))}
                    class="w-16 px-1.5 py-0.5 border border-slate-300 rounded text-right bg-white"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div class="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleSimulateReload}
                  class="px-3 py-1.5 rounded text-xs font-semibold bg-amber-600 text-white hover:bg-amber-700 inline-flex items-center gap-1.5"
                >
                  <RefreshCw class="w-3.5 h-3.5" />
                  Simulate Page Reload {reloadCount() > 0 ? `(#${reloadCount()})` : ''}
                </button>

                <label class="inline-flex items-center gap-2 px-3 py-1.5 rounded text-xs font-semibold border cursor-pointer transition-colors"
                  classList={{
                    'bg-emerald-50 border-emerald-400 text-emerald-900': applyDraftPatch(),
                    'bg-white border-slate-300 text-slate-700 hover:bg-slate-50': !applyDraftPatch(),
                  }}
                >
                  <input
                    type="checkbox"
                    checked={applyDraftPatch()}
                    onChange={(e) => setApplyDraftPatch(e.currentTarget.checked)}
                    class="rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
                  />
                  Apply 1-Line utils-CUdZtUuC.js Patch
                </label>
              </div>

              {/* Live Price Comparison Readout */}
              <div class="grid grid-cols-3 gap-2 font-mono">
                <div class="p-2.5 rounded border border-slate-200 bg-slate-50">
                  <div class="text-[10px] text-slate-500 uppercase">Before Reload</div>
                  <div class="text-base font-bold text-slate-900">
                    ${preReloadTotal().toFixed(2)}
                  </div>
                </div>
                <div
                  class="p-2.5 rounded border"
                  classList={{
                    'bg-red-50 border-red-300': draftRevenueDelta() < 0,
                    'bg-emerald-50 border-emerald-300':
                      reloadedFromDraft() && draftRevenueDelta() === 0,
                    'bg-slate-50 border-slate-200': !reloadedFromDraft(),
                  }}
                >
                  <div class="text-[10px] text-slate-500 uppercase">
                    {reloadedFromDraft() ? 'After Reload' : 'Current Live'}
                  </div>
                  <div
                    class="text-base font-bold"
                    classList={{
                      'text-red-700': draftRevenueDelta() < 0,
                      'text-emerald-800': reloadedFromDraft() && draftRevenueDelta() === 0,
                      'text-slate-900': !reloadedFromDraft(),
                    }}
                  >
                    ${currentDisplayedTotal().toFixed(2)}
                  </div>
                </div>
                <div class="p-2.5 rounded border border-slate-200 bg-slate-50">
                  <div class="text-[10px] text-slate-500 uppercase">Pricing Drift</div>
                  <div
                    class="text-base font-bold"
                    classList={{
                      'text-red-700': draftRevenueDelta() < 0,
                      'text-emerald-700': draftRevenueDelta() === 0,
                    }}
                  >
                    {draftRevenueDelta() < 0
                      ? `-$${Math.abs(draftRevenueDelta()).toFixed(2)}`
                      : '$0.00 OK'}
                  </div>
                </div>
              </div>
            </div>

            <pre class="bg-slate-950 text-slate-200 rounded p-2.5 text-[11px] font-mono overflow-x-auto leading-relaxed">
              {DRAFT_MARKING_PATCH_DIFF}
            </pre>
          </div>
        </section>

        {/* REPRODUCER 2: Acetal Density & $500 Heavy Freight Leak */}
        <section class="bg-white border border-forge-border rounded-md shadow-sm flex flex-col overflow-hidden">
          <header class="px-3.5 py-2.5 bg-slate-50 border-b border-forge-border flex items-center justify-between gap-2">
            <div>
              <h3 class="text-xs font-bold text-forge-navy flex items-center gap-1.5">
                <Scale class="w-3.5 h-3.5" />
                Reproducer 2: Acetal Density 41% Error &amp; $500 Heavy Freight Leak
              </h3>
              <p class="text-[11px] font-mono text-slate-500">
                Bundle: finishes-HBOaNcBp.js · motor_mount_bracket (80,187.54 mm³)
              </p>
            </div>
            <Show
              when={freightLeakUsd() > 0}
              fallback={
                <span class="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-100 text-slate-700 border border-slate-200">
                  MATCHED AT QTY {freightQty()}
                </span>
              }
            >
              <span class="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-red-100 text-red-800 border border-red-300">
                -${freightLeakUsd()} FREIGHT LEAK
              </span>
            </Show>
          </header>

          <div class="p-3.5 space-y-3 flex-1 flex flex-col justify-between">
            <div class="space-y-3">
              {/* Qty Slider */}
              <div class="bg-slate-50 border border-slate-200 rounded p-2.5 space-y-2">
                <div class="flex items-center justify-between text-xs font-mono">
                  <span class="font-semibold text-slate-700">Order Quantity: {freightQty()} pcs</span>
                  <div class="flex items-center gap-1">
                    <For each={[600, 800, 1000]}>
                      {(q) => (
                        <button
                          type="button"
                          onClick={() => setFreightQty(q)}
                          class="px-2 py-0.5 rounded border text-[11px]"
                          classList={{
                            'bg-forge-navy text-white border-forge-navy': freightQty() === q,
                            'bg-white text-slate-700 border-slate-300 hover:bg-slate-100':
                              freightQty() !== q,
                          }}
                        >
                          Qty {q}
                        </button>
                      )}
                    </For>
                  </div>
                </div>
                <input
                  type="range"
                  min="100"
                  max="1500"
                  step="25"
                  value={freightQty()}
                  onInput={(e) => setFreightQty(Number(e.currentTarget.value))}
                  class="w-full accent-forge-navy"
                />
              </div>

              {/* 3-Way Comparison Cards */}
              <div class="grid grid-cols-3 gap-2 font-mono">
                <For
                  each={[
                    {
                      title: 'ABS (Control)',
                      sub: '11e-4 g/mm³',
                      est: absEstimate,
                      tone: () => 'neutral' as const,
                    },
                    {
                      title: 'Acetal Live',
                      sub: '83e-5 (BUGGY)',
                      est: acetalBuggyEstimate,
                      tone: () => (freightLeakUsd() > 0 ? ('bug' as const) : ('neutral' as const)),
                    },
                    {
                      title: 'Acetal Fixed',
                      sub: '141e-5 (POM)',
                      est: acetalFixedEstimate,
                      tone: () => 'fixed' as const,
                    },
                  ]}
                >
                  {(card) => (
                    <div
                      class="p-2.5 rounded border space-y-1.5"
                      classList={{
                        'bg-red-50 border-red-300': card.tone() === 'bug',
                        'bg-emerald-50 border-emerald-300': card.tone() === 'fixed',
                        'bg-slate-50 border-slate-200': card.tone() === 'neutral',
                      }}
                    >
                      <div>
                        <div class="text-[11px] font-bold text-slate-900">{card.title}</div>
                        <div class="text-[10px] text-slate-500">{card.sub}</div>
                      </div>
                      <div class="text-base font-bold text-slate-900">
                        {card.est().totalWeightLb.toFixed(1)} lb
                      </div>
                      <div class="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden relative">
                        <div
                          class="h-full transition-all"
                          style={{
                            width: `${Math.min(100, (card.est().totalWeightLb / 250) * 100)}%`,
                          }}
                          classList={{
                            'bg-red-600': card.tone() === 'bug',
                            'bg-emerald-600': card.tone() === 'fixed',
                            'bg-forge-navy': card.tone() === 'neutral',
                          }}
                        />
                        <div
                          class="absolute top-0 bottom-0 w-0.5 bg-slate-900"
                          style={{ left: '60%' }}
                          title="150 lb Heavy Freight Threshold"
                        />
                      </div>
                      <div
                        class="text-[11px] font-bold"
                        classList={{
                          'text-red-700': card.tone() === 'bug',
                          'text-emerald-800': card.est().exceeds150Lb && card.tone() !== 'bug',
                          'text-slate-600': !card.est().exceeds150Lb && card.tone() !== 'bug',
                        }}
                      >
                        {card.est().exceeds150Lb ? '$500 Freight' : '$0 FREE'}
                      </div>
                    </div>
                  )}
                </For>
              </div>
            </div>

            <pre class="bg-slate-950 text-slate-200 rounded p-2.5 text-[11px] font-mono overflow-x-auto leading-relaxed">
              {ACETAL_DENSITY_PATCH_DIFF}
            </pre>
          </div>
        </section>
      </div>

      {/* Reproducer 3: Signup Validation Tester + All 7 Firsthand Findings */}
      <section class="bg-white border border-forge-border rounded-md shadow-sm overflow-hidden">
        <header class="px-3.5 py-2.5 bg-slate-50 border-b border-forge-border flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="text-xs font-bold text-forge-navy">
              Reproducer 3: Signup Regex, Name Formatter &amp; Complete 7-Finding Audit Catalog
            </h3>
            <p class="text-[11px] font-mono text-slate-500">
              Bundle: signup-C1_q8YP2.js + /about vs /submit + 3D Annotator &amp; Table View
            </p>
          </div>
          <span class="text-xs font-mono text-slate-600">
            {LIVE_AUDIT_FINDINGS.length} Verified Live Findings
          </span>
        </header>

        <div class="p-3.5 space-y-3.5">
          {/* Interactive Email & Name Testers + Diff */}
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-3">
            <div class="lg:col-span-6 space-y-2.5">
              <div class="bg-slate-50 border border-slate-200 rounded p-2.5 space-y-1.5">
                <label for="audit-email-input" class="text-xs font-semibold text-slate-700 block">
                  Test Signup Email Validator (+ Subaddressing)
                </label>
                <input
                  id="audit-email-input"
                  type="text"
                  value={testEmail()}
                  onInput={(e) => setTestEmail(e.currentTarget.value)}
                  class="w-full px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-forge-navy"
                />
                <div class="grid grid-cols-2 gap-2 text-xs font-mono pt-1">
                  <div
                    class="px-2 py-1 rounded border flex items-center justify-between"
                    classList={{
                      'bg-red-50 border-red-300 text-red-800': !emailBuggyOk(),
                      'bg-emerald-50 border-emerald-300 text-emerald-800': emailBuggyOk(),
                    }}
                  >
                    <span>Live Buggy:</span>
                    <strong>{emailBuggyOk() ? 'VALID' : 'REJECTED'}</strong>
                  </div>
                  <div
                    class="px-2 py-1 rounded border flex items-center justify-between"
                    classList={{
                      'bg-emerald-50 border-emerald-300 text-emerald-800': emailFixedOk(),
                      'bg-red-50 border-red-300 text-red-800': !emailFixedOk(),
                    }}
                  >
                    <span>Patched:</span>
                    <strong>{emailFixedOk() ? 'VALID' : 'REJECTED'}</strong>
                  </div>
                </div>
              </div>

              <div class="bg-slate-50 border border-slate-200 rounded p-2.5 space-y-1.5">
                <label for="audit-name-input" class="text-xs font-semibold text-slate-700 block">
                  Test Signup Name Auto-Formatter (Mixed-Case Surnames)
                </label>
                <input
                  id="audit-name-input"
                  type="text"
                  value={testName()}
                  onInput={(e) => setTestName(e.currentTarget.value)}
                  class="w-full px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-forge-navy"
                />
                <div class="grid grid-cols-2 gap-2 text-xs font-mono pt-1">
                  <div class="px-2 py-1 rounded border bg-amber-50 border-amber-300 text-amber-900 flex items-center justify-between">
                    <span>Live Buggy:</span>
                    <strong>{nameBuggyOut() || '""'}</strong>
                  </div>
                  <div class="px-2 py-1 rounded border bg-emerald-50 border-emerald-300 text-emerald-800 flex items-center justify-between">
                    <span>Patched:</span>
                    <strong>{nameFixedOut() || '""'}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div class="lg:col-span-6">
              <pre class="h-full bg-slate-950 text-slate-200 rounded p-2.5 text-[11px] font-mono overflow-x-auto leading-relaxed">
                {SIGNUP_PATCH_DIFF}
              </pre>
            </div>
          </div>

          {/* Verified 7-Finding Audit Table */}
          <div class="overflow-x-auto border border-slate-200 rounded">
            <table class="w-full text-xs">
              <thead class="bg-slate-100 text-slate-700 border-b border-slate-200">
                <tr>
                  <th class="text-left px-2.5 py-2 font-semibold">ID</th>
                  <th class="text-left px-2.5 py-2 font-semibold">Severity</th>
                  <th class="text-left px-2.5 py-2 font-semibold">Bundle / Route</th>
                  <th class="text-left px-2.5 py-2 font-semibold">Observed Behavior</th>
                  <th class="text-left px-2.5 py-2 font-semibold">Drop-In Fix</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200">
                <For each={LIVE_AUDIT_FINDINGS}>
                  {(finding) => (
                    <tr class="hover:bg-slate-50/70 align-top">
                      <td class="px-2.5 py-2 font-mono font-bold text-forge-navy whitespace-nowrap">
                        {finding.id}
                      </td>
                      <td class="px-2.5 py-2 whitespace-nowrap">
                        <span
                          class="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase border"
                          classList={{
                            'bg-red-100 text-red-800 border-red-200':
                              finding.severity === 'critical',
                            'bg-amber-100 text-amber-900 border-amber-200':
                              finding.severity === 'high',
                            'bg-blue-50 text-blue-800 border-blue-200':
                              finding.severity === 'medium',
                          }}
                        >
                          {finding.severity}
                        </span>
                      </td>
                      <td class="px-2.5 py-2 font-mono text-[11px] text-slate-700 whitespace-nowrap">
                        {finding.bundleOrRoute}
                      </td>
                      <td class="px-2.5 py-2 text-slate-700">
                        <div class="font-semibold text-slate-900">{finding.title}</div>
                        <div class="text-[11px] text-slate-600 mt-0.5">
                          {finding.observedBehavior}
                        </div>
                      </td>
                      <td class="px-2.5 py-2 text-[11px] font-mono text-emerald-800">
                        {finding.dropInFix}
                      </td>
                    </tr>
                  )}
                </For>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* In-Browser Automated Verification Runner */}
      <section class="bg-white border border-forge-border rounded-md shadow-sm overflow-hidden">
        <header class="px-3.5 py-2.5 bg-slate-50 border-b border-forge-border flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <ShieldCheck class="w-4 h-4 text-emerald-700" />
            <h3 class="text-xs font-bold text-forge-navy">
              In-Browser Automated Verification Runner
            </h3>
            <Show when={lastRunAt()}>
              {(ts) => (
                <span class="text-[11px] font-mono text-slate-500">
                  Last run {new Date(ts()).toLocaleTimeString('en-US', { hour12: false })}
                </span>
              )}
            </Show>
          </div>

          <div class="flex flex-wrap items-center gap-1.5">
            <For each={CATEGORY_FILTERS}>
              {(cat) => (
                <button
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  class="px-2 py-0.5 rounded text-[11px] font-mono border transition-colors"
                  classList={{
                    'bg-forge-navy text-white border-forge-navy': categoryFilter() === cat,
                    'bg-white text-slate-600 border-slate-300 hover:bg-slate-100':
                      categoryFilter() !== cat,
                  }}
                >
                  {cat}
                </button>
              )}
            </For>
          </div>
        </header>

        <div class="divide-y divide-slate-100 max-h-[340px] overflow-y-auto">
          <For each={filteredChecks()}>
            {(check) => (
              <div class="px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-xs hover:bg-slate-50">
                <div class="flex items-center gap-2 min-w-0">
                  <Show
                    when={check.passed}
                    fallback={<XCircle class="w-4 h-4 text-red-600 shrink-0" />}
                  >
                    <CheckCircle2 class="w-4 h-4 text-emerald-600 shrink-0" />
                  </Show>
                  <span class="font-mono text-[11px] text-slate-400">{check.id}</span>
                  <span class="px-1.5 py-0.5 rounded text-[10px] font-mono bg-slate-100 text-slate-600 border border-slate-200 shrink-0">
                    {check.category}
                  </span>
                  <span class="font-semibold text-slate-900">{check.name}</span>
                </div>
                <span class="font-mono text-[11px] text-slate-600 flex items-center gap-1">
                  <Show when={!check.passed}>
                    <AlertTriangle class="w-3.5 h-3.5 text-red-600" />
                  </Show>
                  {check.detail}
                </span>
              </div>
            )}
          </For>
        </div>
      </section>
    </div>
  );
}

export default AuditSuiteTab;
