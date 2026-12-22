import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Cpu,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  Wrench,
  XCircle,
  Zap,
} from 'lucide-solid';
import { For, Show, createMemo, createSignal } from 'solid-js';
import { UNIT_STAGE_LABELS, createInitialFloorState } from '../domain/liveSyncStore';
import {
  type ShopFaultKind,
  applyApprovedRecommendation,
  cloneInitialProcessDrift,
  injectShopFault,
  runDriftAnalystAgent,
  runSlaAuditorAgent,
  runWatchdogAgent,
} from '../domain/shopBrainAgents';
import type { AgentRecommendation, ProcessDriftRow, ShopPartOrder } from '../domain/types';

interface DecisionEntry {
  id: string;
  agent: AgentRecommendation['agent'];
  title: string;
  decision: 'approved' | 'rejected';
  summary: string;
  timestamp: number;
}

function severityPillClass(severity: AgentRecommendation['severity']): string {
  switch (severity) {
    case 'critical':
      return 'bg-red-100 text-red-800 border-red-300';
    case 'warn':
      return 'bg-amber-100 text-amber-900 border-amber-300';
    case 'info':
      return 'bg-blue-50 text-blue-800 border-blue-200';
  }
}

export function ShopBrainTab() {
  const initialFloor = createInitialFloorState();

  const [orders, setOrders] = createSignal<ShopPartOrder[]>(initialFloor.orders);
  const [driftRows, setDriftRows] = createSignal<ProcessDriftRow[]>(cloneInitialProcessDrift());
  const [rejectedIds, setRejectedIds] = createSignal<Record<string, boolean>>({});
  const [decisions, setDecisions] = createSignal<DecisionEntry[]>([]);
  const [totalSlaRecovered, setTotalSlaRecovered] = createSignal<number>(0);
  const [lastFaultBanner, setLastFaultBanner] = createSignal<string | null>(null);
  const [tickNow, setTickNow] = createSignal<number>(Date.now());

  const watchdogRecs = createMemo(() =>
    runWatchdogAgent(orders(), tickNow()).filter((r) => !rejectedIds()[r.id]),
  );

  const slaRecs = createMemo(() =>
    runSlaAuditorAgent(orders(), tickNow()).filter((r) => !rejectedIds()[r.id]),
  );

  const driftRecs = createMemo(() =>
    runDriftAnalystAgent(driftRows(), tickNow()).filter((r) => !rejectedIds()[r.id]),
  );

  const activeSpindles = createMemo(() => {
    const units: Array<{ orderId: string; customer: string; unit: ShopPartOrder['units'][number] }> =
      [];
    for (const order of orders()) {
      for (const unit of order.units) {
        if (
          unit.machineId &&
          (unit.stage === 'OP1_MILLING' || unit.stage === 'OP2_MILLING')
        ) {
          units.push({ orderId: order.orderId, customer: order.customer, unit });
        }
      }
    }
    return units;
  });

  const totalPendingAlerts = createMemo(
    () => watchdogRecs().length + slaRecs().length + driftRecs().length,
  );

  const criticalCount = createMemo(
    () =>
      [...watchdogRecs(), ...slaRecs(), ...driftRecs()].filter((r) => r.severity === 'critical')
        .length,
  );

  const handleInjectFault = (faultKind: ShopFaultKind) => {
    const now = Date.now();
    const res = injectShopFault(orders(), faultKind, now);
    setOrders(res.orders);
    // Clear prior rejections so newly triggered faults are always visible
    setRejectedIds({});
    setTickNow(now);
    setLastFaultBanner(res.summary);
  };

  const handleApprove = (rec: AgentRecommendation) => {
    const now = Date.now();
    const res = applyApprovedRecommendation(orders(), driftRows(), rec, now);
    setOrders(res.orders);
    setDriftRows(res.driftRows);
    setTickNow(now);

    if (res.slaHoursRecovered > 0) {
      setTotalSlaRecovered((prev) => Number((prev + res.slaHoursRecovered).toFixed(1)));
    }

    setDecisions((prev) =>
      [
        {
          id: `${rec.id}-${now}`,
          agent: rec.agent,
          title: rec.title,
          decision: 'approved' as const,
          summary: res.appliedSummary,
          timestamp: now,
        },
        ...prev,
      ].slice(0, 12),
    );
  };

  const handleReject = (rec: AgentRecommendation) => {
    const now = Date.now();
    setRejectedIds((prev) => ({ ...prev, [rec.id]: true }));
    setDecisions((prev) =>
      [
        {
          id: `${rec.id}-rej-${now}`,
          agent: rec.agent,
          title: rec.title,
          decision: 'rejected' as const,
          summary: 'Dismissed by manufacturing engineer (manual override retained)',
          timestamp: now,
        },
        ...prev,
      ].slice(0, 12),
    );
  };

  const handleResetShop = () => {
    const now = Date.now();
    const fresh = createInitialFloorState(now);
    setOrders(fresh.orders);
    setDriftRows(cloneInitialProcessDrift());
    setRejectedIds({});
    setDecisions([]);
    setTotalSlaRecovered(0);
    setLastFaultBanner(null);
    setTickNow(now);
  };

  const renderRecCard = (rec: AgentRecommendation, approveLabel: string) => (
    <article class="border border-slate-200 rounded-md p-3 bg-white shadow-sm space-y-2">
      <div class="flex items-start justify-between gap-2">
        <span
          class={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase border ${severityPillClass(rec.severity)}`}
        >
          {rec.severity}
        </span>
        <Show when={rec.actionPayload?.slaHoursRecovered}>
          {(hrs) => (
            <span class="px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
              +{hrs().toFixed(1)}h SLA
            </span>
          )}
        </Show>
      </div>

      <h4 class="text-xs font-bold text-slate-900 leading-snug">{rec.title}</h4>
      <p class="text-[11px] text-slate-600 leading-relaxed">{rec.evidence}</p>

      <div class="bg-slate-50 border border-slate-200 rounded p-2 text-[11px] space-y-1">
        <div class="font-semibold text-forge-navy">Proposed Plan:</div>
        <div class="text-slate-700">{rec.proposedAction}</div>
        <Show when={rec.actionPayload}>
          {(payload) => (
            <div class="font-mono text-[10px] text-slate-600 pt-1 border-t border-slate-200">
              DIFF: {payload().detail}
            </div>
          )}
        </Show>
      </div>

      <div class="text-[11px] text-emerald-700 font-medium">{rec.impactSummary}</div>

      <div class="flex items-center gap-2 pt-1">
        <button
          type="button"
          onClick={() => handleApprove(rec)}
          class="flex-1 px-2.5 py-1.5 rounded text-xs font-semibold bg-forge-navy text-white hover:bg-forge-navyLight inline-flex items-center justify-center gap-1 transition-colors"
        >
          <CheckCircle2 class="w-3.5 h-3.5" />
          {approveLabel}
        </button>
        <button
          type="button"
          onClick={() => handleReject(rec)}
          class="px-2.5 py-1.5 rounded text-xs font-semibold bg-white text-slate-600 border border-slate-300 hover:bg-slate-100 inline-flex items-center gap-1"
        >
          <XCircle class="w-3.5 h-3.5" />
          Reject
        </button>
      </div>
    </article>
  );

  return (
    <div class="flex flex-col gap-3">
      {/* Fault Injection Control Bar */}
      <div class="bg-white border border-forge-border rounded-md p-3 shadow-sm space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <Zap class="w-4 h-4 text-amber-600" />
            <span class="text-xs font-bold text-forge-navy uppercase tracking-wide">
              Shop Fault Injection Scenarios
            </span>
          </div>

          <div class="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
              Pending: {totalPendingAlerts()} ({criticalCount()} critical)
            </span>
            <span class="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold">
              SLA Recovered: +{totalSlaRecovered().toFixed(1)}h
            </span>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleInjectFault('spindle_chatter')}
            class="px-2.5 py-1.5 rounded text-xs font-semibold border border-red-300 bg-red-50 text-red-900 hover:bg-red-100 transition-colors"
          >
            Inject Spindle Chatter on MILL-03
          </button>
          <button
            type="button"
            onClick={() => handleInjectFault('unit_scrap_cascade')}
            class="px-2.5 py-1.5 rounded text-xs font-semibold border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 transition-colors"
          >
            Inject Unit U4 Op-2 Scrap
          </button>
          <button
            type="button"
            onClick={() => handleInjectFault('anodizing_cutoff_risk')}
            class="px-2.5 py-1.5 rounded text-xs font-semibold border border-purple-300 bg-purple-50 text-purple-900 hover:bg-purple-100 transition-colors"
          >
            Inject ISO Anodizing 3pm Cutoff Risk
          </button>
          <button
            type="button"
            onClick={() => handleInjectFault('cycle_overrun_8xd')}
            class="px-2.5 py-1.5 rounded text-xs font-semibold border border-indigo-300 bg-indigo-50 text-indigo-900 hover:bg-indigo-100 transition-colors"
          >
            Inject 8xD Overrun
          </button>
          <button
            type="button"
            onClick={handleResetShop}
            class="ml-auto px-2.5 py-1.5 rounded text-xs font-semibold border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1"
          >
            <RefreshCw class="w-3.5 h-3.5" />
            Reset Shop
          </button>
        </div>

        <Show when={lastFaultBanner()}>
          {(msg) => (
            <div class="bg-amber-50 border border-amber-200 rounded px-3 py-1.5 text-xs font-mono text-amber-900 flex items-center gap-2">
              <AlertTriangle class="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>{msg()}</span>
            </div>
          )}
        </Show>
      </div>

      {/* 3-Timescale Shop Brain Grid */}
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-3 items-start">
        {/* COLUMN 1: Watchdog Agent (Seconds - Minutes) */}
        <section class="bg-slate-50 border border-forge-border rounded-md overflow-hidden flex flex-col">
          <header class="px-3.5 py-2.5 bg-forge-navy text-white flex items-center justify-between">
            <div>
              <h3 class="text-xs font-bold flex items-center gap-1.5">
                <Activity class="w-4 h-4 text-amber-300" />
                1. Watchdog Agent
              </h3>
              <p class="text-[11px] font-mono text-slate-300">Seconds – Minutes · Live Telemetry</p>
            </div>
            <span class="px-2 py-0.5 rounded text-[11px] font-mono bg-white/15">
              {watchdogRecs().length} alerts
            </span>
          </header>

          <div class="p-3 space-y-3">
            {/* Live Machine Telemetry Mini-Cards */}
            <div class="space-y-1.5">
              <div class="text-[11px] font-semibold text-slate-600 uppercase tracking-wide flex items-center gap-1">
                <Cpu class="w-3.5 h-3.5" />
                Active CNC Spindles
              </div>
              <For each={activeSpindles()}>
                {(row) => (
                  <div class="bg-white border border-slate-200 rounded p-2 text-[11px] font-mono space-y-1">
                    <div class="flex items-center justify-between">
                      <span class="font-bold text-slate-900">{row.unit.machineId}</span>
                      <span class="text-slate-500">
                        {row.orderId} · {row.unit.unitId}
                      </span>
                    </div>
                    <div class="flex items-center gap-2">
                      <div class="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          class="h-full transition-all"
                          style={{ width: `${Math.min(100, row.unit.spindleLoadPct)}%` }}
                          classList={{
                            'bg-red-600': row.unit.spindleLoadPct >= 90,
                            'bg-amber-500':
                              row.unit.spindleLoadPct >= 82 && row.unit.spindleLoadPct < 90,
                            'bg-emerald-600': row.unit.spindleLoadPct < 82,
                          }}
                        />
                      </div>
                      <span
                        class="font-bold min-w-[34px] text-right"
                        classList={{
                          'text-red-700': row.unit.spindleLoadPct >= 90,
                          'text-amber-700':
                            row.unit.spindleLoadPct >= 82 && row.unit.spindleLoadPct < 90,
                          'text-slate-700': row.unit.spindleLoadPct < 82,
                        }}
                      >
                        {row.unit.spindleLoadPct}%
                      </span>
                    </div>
                    <div class="flex items-center justify-between text-[10px] text-slate-500">
                      <span>
                        Cycle: {row.unit.actualCycleMin.toFixed(1)}m / {row.unit.quotedCycleMin.toFixed(1)}m
                      </span>
                      <span>Holds: {row.unit.feedHoldCount}</span>
                    </div>
                  </div>
                )}
              </For>
            </div>

            {/* Watchdog Alert Cards */}
            <div class="space-y-2.5">
              <Show
                when={watchdogRecs().length > 0}
                fallback={
                  <div class="bg-emerald-50 border border-emerald-200 rounded p-3 text-xs text-emerald-800 flex items-center gap-2">
                    <ShieldCheck class="w-4 h-4 shrink-0" />
                    All active spindles within load (&lt;82%), feed-hold (&lt;2), and cycle limits.
                  </div>
                }
              >
                <For each={watchdogRecs()}>
                  {(rec) => renderRecCard(rec, 'Approve Tool Action')}
                </For>
              </Show>
            </div>
          </div>
        </section>

        {/* COLUMN 2: Schedule & SLA Auditor (Hours) */}
        <section class="bg-slate-50 border border-forge-border rounded-md overflow-hidden flex flex-col">
          <header class="px-3.5 py-2.5 bg-forge-navy text-white flex items-center justify-between">
            <div>
              <h3 class="text-xs font-bold flex items-center gap-1.5">
                <Clock class="w-4 h-4 text-cyan-300" />
                2. Schedule &amp; SLA Auditor
              </h3>
              <p class="text-[11px] font-mono text-slate-300">Hours · 4-Day &amp; RM SLA Buffers</p>
            </div>
            <span class="px-2 py-0.5 rounded text-[11px] font-mono bg-white/15">
              {slaRecs().length} plans
            </span>
          </header>

          <div class="p-3 space-y-3">
            {/* SLA Buffer Cards */}
            <div class="space-y-1.5">
              <div class="text-[11px] font-semibold text-slate-600 uppercase tracking-wide flex items-center gap-1">
                <Wrench class="w-3.5 h-3.5" />
                Live Order SLA Forecasts
              </div>
              <For each={orders()}>
                {(order) => {
                  const pctOf4Day = () => Math.min(100, Math.round((order.slaHoursRemaining / 48) * 100));
                  const reworkCount = () =>
                    order.units.filter((u) => Boolean(u.parentScrapUnitId)).length;
                  const deburrCount = () => order.units.filter((u) => u.stage === 'DEBURR').length;

                  return (
                    <div class="bg-white border border-slate-200 rounded p-2 text-[11px] space-y-1">
                      <div class="flex items-center justify-between font-mono">
                        <span class="font-bold text-forge-navy">
                          {order.orderId} · {order.customer}
                        </span>
                        <span
                          class="font-bold"
                          classList={{
                            'text-red-700': order.slaHoursRemaining <= 12,
                            'text-amber-700':
                              order.slaHoursRemaining > 12 && order.slaHoursRemaining <= 18,
                            'text-emerald-700': order.slaHoursRemaining > 18,
                          }}
                        >
                          {order.slaHoursRemaining}h left
                        </span>
                      </div>
                      <div class="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          class="h-full transition-all"
                          style={{ width: `${pctOf4Day()}%` }}
                          classList={{
                            'bg-red-600': order.slaHoursRemaining <= 12,
                            'bg-amber-500':
                              order.slaHoursRemaining > 12 && order.slaHoursRemaining <= 18,
                            'bg-emerald-600': order.slaHoursRemaining > 18,
                          }}
                        />
                      </div>
                      <div class="flex flex-wrap items-center justify-between gap-1 text-[10px] font-mono text-slate-500">
                        <span>
                          {order.reservedMachineId ? `Reserved ${order.reservedMachineId}` : 'On-Demand'} ·{' '}
                          {order.finishVendor ?? 'As-Machined'}
                        </span>
                        <span>
                          {reworkCount() > 0 ? `${reworkCount()} rework` : `${deburrCount()} in ${UNIT_STAGE_LABELS.DEBURR}`}
                        </span>
                      </div>
                    </div>
                  );
                }}
              </For>
            </div>

            {/* SLA Reschedule Diff Cards */}
            <div class="space-y-2.5">
              <Show
                when={slaRecs().length > 0}
                fallback={
                  <div class="bg-emerald-50 border border-emerald-200 rounded p-3 text-xs text-emerald-800 flex items-center gap-2">
                    <ShieldCheck class="w-4 h-4 shrink-0" />
                    All Reserved Machine &amp; 4-day ship SLAs are comfortably buffered.
                  </div>
                }
              >
                <For each={slaRecs()}>{(rec) => renderRecCard(rec, 'Approve Plan')}</For>
              </Show>
            </div>
          </div>
        </section>

        {/* COLUMN 3: Process Drift Analyst (Days - Weeks) */}
        <section class="bg-slate-50 border border-forge-border rounded-md overflow-hidden flex flex-col">
          <header class="px-3.5 py-2.5 bg-forge-navy text-white flex items-center justify-between">
            <div>
              <h3 class="text-xs font-bold flex items-center gap-1.5">
                <TrendingUp class="w-4 h-4 text-emerald-300" />
                3. Process Drift Analyst
              </h3>
              <p class="text-[11px] font-mono text-slate-300">
                Days – Weeks · Quote vs Actual Cycle
              </p>
            </div>
            <span class="px-2 py-0.5 rounded text-[11px] font-mono bg-white/15">
              {driftRecs().length} drift flags
            </span>
          </header>

          <div class="p-3 space-y-3">
            {/* Quoted vs Actual Cycle Table */}
            <div class="bg-white border border-slate-200 rounded overflow-hidden">
              <table class="w-full text-[11px] font-mono">
                <thead class="bg-slate-100 text-slate-600 border-b border-slate-200">
                  <tr>
                    <th class="text-left px-2 py-1.5 font-semibold">Mat × Tool</th>
                    <th class="text-right px-1.5 py-1.5 font-semibold">Quote</th>
                    <th class="text-right px-1.5 py-1.5 font-semibold">Actual</th>
                    <th class="text-right px-2 py-1.5 font-semibold">Drift</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  <For each={driftRows()}>
                    {(row) => (
                      <tr
                        classList={{
                          'bg-red-50/50': row.driftPct >= 15,
                          'bg-blue-50/50': row.driftPct <= -15,
                        }}
                      >
                        <td class="px-2 py-1.5 text-slate-800">
                          <span class="font-semibold">{row.material}</span>{' '}
                          <span class="text-slate-500">{row.toolClass}</span>
                        </td>
                        <td class="text-right px-1.5 py-1.5 text-slate-600">
                          {row.avgQuotedMin.toFixed(1)}m
                        </td>
                        <td class="text-right px-1.5 py-1.5 text-slate-900 font-semibold">
                          {row.avgActualMin.toFixed(1)}m
                        </td>
                        <td
                          class="text-right px-2 py-1.5 font-bold"
                          classList={{
                            'text-red-700': row.driftPct >= 15,
                            'text-blue-700': row.driftPct <= -10,
                            'text-emerald-700': row.driftPct > -10 && row.driftPct < 15,
                          }}
                        >
                          {row.driftPct > 0 ? '+' : ''}
                          {row.driftPct.toFixed(1)}%
                        </td>
                      </tr>
                    )}
                  </For>
                </tbody>
              </table>
            </div>

            {/* Drift Calibration Recommendations */}
            <div class="space-y-2.5">
              <Show
                when={driftRecs().length > 0}
                fallback={
                  <div class="bg-emerald-50 border border-emerald-200 rounded p-3 text-xs text-emerald-800 flex items-center gap-2">
                    <ShieldCheck class="w-4 h-4 shrink-0" />
                    All material × tool-class quoting multipliers calibrated within ±15%.
                  </div>
                }
              >
                <For each={driftRecs()}>
                  {(rec) => renderRecCard(rec, 'Calibrate Multiplier')}
                </For>
              </Show>
            </div>
          </div>
        </section>
      </div>

      {/* Human-in-the-Loop Decision Ledger */}
      <Show when={decisions().length > 0}>
        <section class="bg-white border border-forge-border rounded-md p-3 shadow-sm">
          <h4 class="text-xs font-bold text-forge-navy mb-2">
            Human-in-the-Loop Approval Ledger ({decisions().length})
          </h4>
          <div class="space-y-1.5">
            <For each={decisions()}>
              {(item) => (
                <div class="text-xs font-mono flex flex-wrap items-center justify-between gap-2 px-2.5 py-1.5 rounded bg-slate-50 border border-slate-200">
                  <div class="flex items-center gap-2">
                    <span
                      class="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase"
                      classList={{
                        'bg-emerald-100 text-emerald-800': item.decision === 'approved',
                        'bg-slate-200 text-slate-700': item.decision === 'rejected',
                      }}
                    >
                      {item.decision}
                    </span>
                    <span class="text-slate-500">[{item.agent}]</span>
                    <span class="text-slate-900 font-semibold">{item.summary}</span>
                  </div>
                  <span class="text-[10px] text-slate-400">
                    {new Date(item.timestamp).toLocaleTimeString('en-US', { hour12: false })}
                  </span>
                </div>
              )}
            </For>
          </div>
        </section>
      </Show>
    </div>
  );
}

export default ShopBrainTab;
