import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Cpu,
  Lock,
  RefreshCw,
  ShieldAlert,
  Split,
  Terminal,
  Unlock,
  Wifi,
  WifiOff,
  Zap,
} from 'lucide-solid';
import { For, Show, createEffect, createMemo, createSignal, onCleanup } from 'solid-js';
import { getMaterialById } from '../domain/forgeToolLibrary';
import {
  UNIT_STAGE_LABELS,
  acquireFieldLock,
  advanceUnitStage,
  createInitialFloorState,
  createSyncEvent,
  getNextUnitStage,
  makeUnitFieldLockKey,
  preemptFieldLock,
  pruneExpiredLocks,
  releaseFieldLock,
  scrapAndSplitUnit,
  updateUnitNoteWithLockCheck,
} from '../domain/liveSyncStore';
import type { FieldLock, ShopPartOrder, ShopUnit, SyncEvent, UnitStage } from '../domain/types';

const SCHEDULER_CLIENT_ID = 'scheduler-web-01';
const SCHEDULER_LABEL = 'Scheduler (Web)';
const KIOSK_CLIENT_ID = 'kiosk-mill-03';
const KIOSK_LABEL = 'Kiosk MILL-03 (RM-2)';

function formatTime(ts: number): string {
  const d = new Date(ts);
  return d.toLocaleTimeString('en-US', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function stageBadgeClass(stage: UnitStage): string {
  switch (stage) {
    case 'STOCK_CUT':
      return 'bg-slate-100 text-slate-700 border-slate-300';
    case 'OP1_MILLING':
      return 'bg-blue-50 text-blue-800 border-blue-200';
    case 'OP2_MILLING':
      return 'bg-indigo-50 text-indigo-800 border-indigo-200';
    case 'DEBURR':
      return 'bg-amber-50 text-amber-800 border-amber-200';
    case 'FINISHING_VENDOR':
      return 'bg-purple-50 text-purple-800 border-purple-200';
    case 'CMM_INSPECTION':
      return 'bg-cyan-50 text-cyan-800 border-cyan-200';
    case 'PACKED':
      return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    case 'SCRAPPED':
      return 'bg-red-50 text-red-700 border-red-300 line-through';
  }
}

export function LiveSyncFloorTab() {
  const initial = createInitialFloorState();

  const [orders, setOrders] = createSignal<ShopPartOrder[]>(initial.orders);
  const [locks, setLocks] = createSignal<Record<string, FieldLock>>(initial.locks);
  const [events, setEvents] = createSignal<SyncEvent[]>(initial.events);
  const [expandedOrders, setExpandedOrders] = createSignal<Record<string, boolean>>({
    'ORD-412': true,
    'ORD-418': true,
    'ORD-421': true,
  });
  const [selectedTarget, setSelectedTarget] = createSignal<{ orderId: string; unitId: string }>({
    orderId: 'ORD-412',
    unitId: 'U4',
  });
  const [isOnline, setIsOnline] = createSignal<boolean>(true);
  const [lastActivityAt, setLastActivityAt] = createSignal<number>(Date.now());
  const [heartbeatCount, setHeartbeatCount] = createSignal<number>(1);
  const [heartbeatIdle, setHeartbeatIdle] = createSignal<boolean>(false);
  const [toast, setToast] = createSignal<{ tone: 'info' | 'warn' | 'err' | 'ok'; text: string } | null>(
    null,
  );

  let schedulerNoteRef: HTMLTextAreaElement | undefined;
  let kioskNoteRef: HTMLTextAreaElement | undefined;
  let toastTimer: ReturnType<typeof setTimeout> | undefined;

  const pushToast = (tone: 'info' | 'warn' | 'err' | 'ok', text: string) => {
    setToast({ tone, text });
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => setToast(null), 5500);
  };

  const appendEvent = (evt: SyncEvent | null) => {
    if (!evt) return;
    setEvents((prev) => [evt, ...prev].slice(0, 40));
  };

  const recordActivity = () => {
    setLastActivityAt(Date.now());
    if (heartbeatIdle()) {
      setHeartbeatIdle(false);
    }
  };

  // Activity-gated heartbeat matching Forge's /sync/{scope} architecture
  const heartbeatInterval = setInterval(() => {
    const now = Date.now();
    setLocks((prev) => pruneExpiredLocks(prev, now));

    if (!isOnline()) {
      return;
    }

    const idleMs = now - lastActivityAt();
    if (idleMs > 15_000) {
      setHeartbeatIdle(true);
      return;
    }

    setHeartbeatIdle(false);
    setHeartbeatCount((c) => c + 1);
    appendEvent(
      createSyncEvent(
        '/sync/floor',
        'sync-gateway',
        'HEARTBEAT',
        `Activity-gated heartbeat #${heartbeatCount()} (active locks: ${Object.keys(locks()).length})`,
        now,
      ),
    );
  }, 5_000);

  onCleanup(() => {
    clearInterval(heartbeatInterval);
    if (toastTimer) clearTimeout(toastTimer);
  });

  const selectedOrder = createMemo(
    () => orders().find((o) => o.orderId === selectedTarget().orderId) ?? orders()[0],
  );

  const selectedUnit = createMemo<ShopUnit | undefined>(() => {
    const ord = selectedOrder();
    if (!ord) return undefined;
    return ord.units.find((u) => u.unitId === selectedTarget().unitId) ?? ord.units[0];
  });

  // Active unit shown in Kiosk MILL-03 panel: prefers ORD-412 U4 (or selected unit if on ORD-412)
  const kioskUnit = createMemo<ShopUnit | undefined>(() => {
    const sel = selectedUnit();
    if (sel) return sel;
    const ord412 = orders().find((o) => o.orderId === 'ORD-412');
    return (
      ord412?.units.find((u) => u.machineId?.includes('MILL-03')) ??
      ord412?.units.find((u) => u.unitId === 'U4') ??
      ord412?.units[0]
    );
  });

  const activeLockKey = createMemo(() => {
    const unit = selectedUnit();
    if (!unit) return makeUnitFieldLockKey('ORD-412', 'U4', 'operatorNote');
    return makeUnitFieldLockKey(unit.orderId, unit.unitId, 'operatorNote');
  });

  const activeNoteLock = createMemo<FieldLock | null>(() => {
    return locks()[activeLockKey()] ?? null;
  });

  // Safeguard: if active DOM input belongs to a client whose lock was preempted, immediately blur()
  createEffect(() => {
    const currentLock = activeNoteLock();
    const activeEl = typeof document !== 'undefined' ? document.activeElement : null;
    if (
      activeEl &&
      activeEl === schedulerNoteRef &&
      currentLock &&
      currentLock.ownerClientId !== SCHEDULER_CLIENT_ID
    ) {
      schedulerNoteRef.blur();
    }
    if (
      activeEl &&
      activeEl === kioskNoteRef &&
      currentLock &&
      currentLock.ownerClientId !== KIOSK_CLIENT_ID
    ) {
      kioskNoteRef.blur();
    }
  });

  const toggleOrderExpanded = (orderId: string) => {
    recordActivity();
    setExpandedOrders((prev) => ({ ...prev, [orderId]: !prev[orderId] }));
  };

  const handleToggleOffline = () => {
    recordActivity();
    const now = Date.now();
    const nextOnline = !isOnline();
    setIsOnline(nextOnline);
    appendEvent(
      createSyncEvent(
        '/sync/floor',
        'sync-gateway',
        nextOnline ? 'RECONNECTED' : 'DISCONNECTED',
        nextOnline
          ? 'WebSocket /sync/floor + /locks reconnected — state delta reconciled'
          : 'Simulated network drop on /sync/floor — Stale Data Banner active',
        now,
      ),
    );
    pushToast(
      nextOnline ? 'ok' : 'warn',
      nextOnline
        ? 'Reconnected to /sync/floor and /locks — floor state fresh.'
        : 'Offline mode active: Stale Data Banner displayed; writes blocked until reconnect.',
    );
  };

  const handleAcquireNoteLock = (clientId: string, label: string) => {
    recordActivity();
    if (!isOnline()) {
      pushToast('warn', 'Cannot acquire field lock while offline (/locks unreachable).');
      return;
    }
    const now = Date.now();
    const res = acquireFieldLock(locks(), activeLockKey(), clientId, label, now);
    setLocks(res.locks);
    if (res.granted) {
      appendEvent(res.event);
    } else if (res.conflictOwner) {
      pushToast(
        'warn',
        `Field locked by ${res.conflictOwner.ownerLabel}. Use Preempt to take over cleanly.`,
      );
    }
  };

  const handleReleaseNoteLock = (clientId: string) => {
    recordActivity();
    const now = Date.now();
    const res = releaseFieldLock(locks(), activeLockKey(), clientId, now);
    setLocks(res.locks);
    if (res.released) {
      appendEvent(res.event);
    }
  };

  const handleUpdateNote = (clientId: string, nextValue: string) => {
    recordActivity();
    const unit = selectedUnit();
    if (!unit) return;
    if (!isOnline()) {
      pushToast('err', 'Write blocked while offline — reconnect /sync/floor first.');
      return;
    }

    const now = Date.now();
    const res = updateUnitNoteWithLockCheck(
      orders(),
      locks(),
      unit.orderId,
      unit.unitId,
      nextValue,
      clientId,
      now,
    );

    if (!res.ok) {
      pushToast(
        'err',
        `Stale-write rejected: ${res.conflictOwner?.ownerLabel ?? 'another client'} owns ${activeLockKey()}`,
      );
      return;
    }

    setOrders(res.orders);
    appendEvent(res.event);
  };

  const handlePreemptLock = (targetNewClient?: { id: string; label: string }) => {
    recordActivity();
    const now = Date.now();
    const key = activeLockKey();
    const existing = locks()[key] ?? null;

    let newClientId = targetNewClient?.id;
    let newLabel = targetNewClient?.label;

    if (!newClientId || !newLabel) {
      if (existing?.ownerClientId === SCHEDULER_CLIENT_ID) {
        newClientId = KIOSK_CLIENT_ID;
        newLabel = KIOSK_LABEL;
      } else if (existing?.ownerClientId === KIOSK_CLIENT_ID) {
        newClientId = SCHEDULER_CLIENT_ID;
        newLabel = SCHEDULER_LABEL;
      } else {
        // Demonstrate preemption cleanly even if no lock was held yet:
        // first establish Kiosk lock, then immediately preempt from Scheduler!
        const seed = acquireFieldLock(locks(), key, KIOSK_CLIENT_ID, KIOSK_LABEL, now - 500);
        setLocks(seed.locks);
        appendEvent(seed.event);
        newClientId = SCHEDULER_CLIENT_ID;
        newLabel = SCHEDULER_LABEL;
      }
    }

    const res = preemptFieldLock(locks(), key, newClientId, newLabel, now);
    setLocks(res.locks);
    appendEvent(res.event);

    // Explicitly invoke document.activeElement.blur() to guarantee zero stale edits
    if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }

    pushToast(
      'warn',
      `Lock preempted by ${newLabel} — revoked ${res.previousOwner?.ownerLabel ?? 'prior owner'} and called activeElement.blur() for zero stale edits.`,
    );
  };

  const handleTestStaleWriteGuard = () => {
    recordActivity();
    const unit = selectedUnit();
    if (!unit) return;
    const now = Date.now();
    const key = activeLockKey();

    let currentLocks = locks();
    if (!currentLocks[key] || currentLocks[key].ownerClientId === KIOSK_CLIENT_ID) {
      const acq = acquireFieldLock(currentLocks, key, SCHEDULER_CLIENT_ID, SCHEDULER_LABEL, now);
      currentLocks = acq.locks;
      setLocks(currentLocks);
      appendEvent(acq.event);
    }

    const intruderId =
      currentLocks[key].ownerClientId === SCHEDULER_CLIENT_ID
        ? KIOSK_CLIENT_ID
        : SCHEDULER_CLIENT_ID;

    const attempt = updateUnitNoteWithLockCheck(
      orders(),
      currentLocks,
      unit.orderId,
      unit.unitId,
      'Unauthorized stale overwrite attempt',
      intruderId,
      now + 10,
    );

    if (!attempt.ok) {
      pushToast(
        'ok',
        `Invariant verified: stale write from ${intruderId} REJECTED (lock held by ${attempt.conflictOwner?.ownerLabel ?? 'owner'}).`,
      );
    }
  };

  const handleAdvanceUnit = (orderId: string, unitId: string, actor: string) => {
    recordActivity();
    if (!isOnline()) {
      pushToast('warn', 'Reconnect /sync/floor before advancing unit stage.');
      return;
    }
    const order = orders().find((o) => o.orderId === orderId);
    const unit = order?.units.find((u) => u.unitId === unitId);
    if (!unit) return;
    const nextStage = getNextUnitStage(unit.stage);
    if (!nextStage) return;

    const res = advanceUnitStage(orders(), orderId, unitId, nextStage, actor, Date.now());
    setOrders(res.orders);
    appendEvent(res.event);
    pushToast('ok', `${orderId} ${unitId} advanced to ${UNIT_STAGE_LABELS[nextStage]} (v${res.updatedUnit?.version ?? unit.version}).`);
  };

  const handleScrapAndSplit = (orderId: string, unitId: string, actor: string) => {
    recordActivity();
    if (!isOnline()) {
      pushToast('warn', 'Reconnect /sync/floor before recording scrap & split.');
      return;
    }

    const res = scrapAndSplitUnit(
      orders(),
      orderId,
      unitId,
      'Op 2 finish chatter gouged Ø12mm bearing bore out of tolerance',
      actor,
      Date.now(),
    );

    if (!res.splitCreated) {
      pushToast('warn', `${orderId} ${unitId} is already scrapped. Click Reset Floor to replay.`);
      return;
    }

    setOrders(res.orders);
    appendEvent(res.event);
    if (res.replacementUnit) {
      setSelectedTarget({ orderId, unitId: res.replacementUnit.unitId });
    }
    const siblingNote =
      res.routedSiblingUnitIds.length > 0
        ? ` Sibling(s) ${res.routedSiblingUnitIds.join(', ')} released to finishing vendor unblocked!`
        : '';
    pushToast(
      'warn',
      `${orderId} ${unitId} SCRAPPED -> auto-spawned ${res.replacementUnit?.unitId ?? 'rework'} in STOCK_CUT (-${res.slaPenaltyHours}h SLA).${siblingNote}`,
    );
  };

  const handleSpikeSpindleLoad = () => {
    recordActivity();
    const unit = kioskUnit();
    if (!unit || unit.stage === 'SCRAPPED') return;
    const now = Date.now();
    const nextLoad = Math.min(98, Math.max(82, unit.spindleLoadPct + 10));
    setOrders((prev) =>
      prev.map((order) =>
        order.orderId !== unit.orderId
          ? order
          : {
              ...order,
              units: order.units.map((u) =>
                u.unitId !== unit.unitId
                  ? u
                  : {
                      ...u,
                      spindleLoadPct: nextLoad,
                      feedHoldCount: u.feedHoldCount + 1,
                      updatedAt: now,
                      version: u.version + 1,
                    },
              ),
            },
      ),
    );
    appendEvent(
      createSyncEvent(
        '/sync/kiosk/MILL-03',
        KIOSK_LABEL,
        'FIELD_UPDATED',
        `${unit.orderId} ${unit.unitId} spindle load spiked to ${nextLoad}% (feed holds: ${unit.feedHoldCount + 1})`,
        now,
      ),
    );
  };

  const handleResetFloor = () => {
    recordActivity();
    const fresh = createInitialFloorState(Date.now());
    setOrders(fresh.orders);
    setLocks(fresh.locks);
    setEvents(fresh.events);
    setIsOnline(true);
    setSelectedTarget({ orderId: 'ORD-412', unitId: 'U4' });
    pushToast('info', 'Floor state reset to initial 3 Forge orders (12 serialized units).');
  };

  const ord412U4Scrapped = createMemo(() => {
    const u4 = orders()
      .find((o) => o.orderId === 'ORD-412')
      ?.units.find((u) => u.unitId === 'U4');
    return u4?.stage === 'SCRAPPED';
  });

  const schedulerOwnsLock = createMemo(
    () => activeNoteLock()?.ownerClientId === SCHEDULER_CLIENT_ID,
  );
  const kioskOwnsLock = createMemo(() => activeNoteLock()?.ownerClientId === KIOSK_CLIENT_ID);

  return (
    <div
      class="flex flex-col gap-3"
      onMouseMove={recordActivity}
      onKeyDown={recordActivity}
      onPointerDown={recordActivity}
    >
      {/* Top Architecture Control Strip */}
      <div class="bg-white border border-forge-border rounded-md p-3 shadow-sm flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-2">
          <span
            class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-mono font-semibold border"
            classList={{
              'bg-emerald-50 text-emerald-800 border-emerald-300': isOnline(),
              'bg-red-50 text-red-800 border-red-300': !isOnline(),
            }}
          >
            <Show when={isOnline()} fallback={<WifiOff class="w-3.5 h-3.5" />}>
              <Wifi class="w-3.5 h-3.5" />
            </Show>
            {isOnline() ? 'LIVE /sync/floor + /locks' : 'OFFLINE — STALE DATA'}
          </span>

          <span
            class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-mono border"
            classList={{
              'bg-slate-50 text-slate-700 border-slate-200': !heartbeatIdle(),
              'bg-amber-50 text-amber-800 border-amber-200': heartbeatIdle(),
            }}
            title="Activity-gated heartbeat pauses after 15s of inactivity"
          >
            <Activity class="w-3.5 h-3.5 text-forge-navy" />
            HB #{heartbeatCount()} · {heartbeatIdle() ? 'idle (gated)' : 'active'}
          </span>

          <span class="text-xs font-mono text-slate-500 px-2 py-1 bg-slate-50 border border-slate-200 rounded">
            Locks: {Object.keys(locks()).length}
          </span>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleToggleOffline}
            class="px-2.5 py-1.5 text-xs font-semibold rounded border transition-colors inline-flex items-center gap-1.5"
            classList={{
              'bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100': isOnline(),
              'bg-emerald-600 text-white border-emerald-700 hover:bg-emerald-700': !isOnline(),
            }}
          >
            <Show when={isOnline()} fallback={<Wifi class="w-3.5 h-3.5" />}>
              <WifiOff class="w-3.5 h-3.5" />
            </Show>
            {isOnline() ? 'Simulate Offline / Stale Banner' : 'Reconnect /sync/floor'}
          </button>

          <button
            type="button"
            onClick={() => handleScrapAndSplit('ORD-412', 'U4', KIOSK_LABEL)}
            disabled={ord412U4Scrapped()}
            class="px-2.5 py-1.5 text-xs font-semibold rounded border bg-red-600 text-white border-red-700 hover:bg-red-700 disabled:opacity-45 disabled:cursor-not-allowed inline-flex items-center gap-1.5 transition-colors"
          >
            <Split class="w-3.5 h-3.5" />
            Scrap Unit U4 on Op 2 &amp; Auto-Split
          </button>

          <button
            type="button"
            onClick={() => handlePreemptLock()}
            class="px-2.5 py-1.5 text-xs font-semibold rounded border bg-forge-navy text-white border-forge-navyDark hover:bg-forge-navyLight inline-flex items-center gap-1.5 transition-colors"
          >
            <Zap class="w-3.5 h-3.5" />
            Preempt Active Lock (blur())
          </button>

          <button
            type="button"
            onClick={handleResetFloor}
            class="px-2.5 py-1.5 text-xs font-semibold rounded border bg-white text-slate-700 border-slate-300 hover:bg-slate-50 inline-flex items-center gap-1"
            title="Reset all orders and locks"
          >
            <RefreshCw class="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Offline / Stale Banner */}
      <Show when={!isOnline()}>
        <div class="bg-red-50 border border-red-300 rounded-md px-3.5 py-2.5 flex items-center justify-between gap-3 text-red-900">
          <div class="flex items-center gap-2 text-xs sm:text-sm font-medium">
            <AlertTriangle class="w-4 h-4 text-red-600 shrink-0" />
            <span>
              <strong>STALE DATA BANNER:</strong> Connection to <code class="font-mono">/sync/floor</code> and{' '}
              <code class="font-mono">/locks</code> lost. Displayed unit stages and locks may be outdated; mutating actions are paused.
            </span>
          </div>
          <button
            type="button"
            onClick={handleToggleOffline}
            class="px-2.5 py-1 rounded text-xs font-semibold bg-red-700 text-white hover:bg-red-800 shrink-0"
          >
            Reconnect Now
          </button>
        </div>
      </Show>

      {/* Action Toast Banner */}
      <Show when={toast()}>
        {(t) => (
          <div
            class="rounded-md px-3.5 py-2 text-xs font-medium border flex items-center justify-between gap-2"
            classList={{
              'bg-blue-50 border-blue-200 text-blue-900': t().tone === 'info',
              'bg-amber-50 border-amber-300 text-amber-900': t().tone === 'warn',
              'bg-red-50 border-red-300 text-red-900': t().tone === 'err',
              'bg-emerald-50 border-emerald-300 text-emerald-900': t().tone === 'ok',
            }}
          >
            <div class="flex items-center gap-2">
              <CheckCircle2 class="w-4 h-4 shrink-0" />
              <span>{t().text}</span>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              class="text-xs opacity-70 hover:opacity-100 font-mono"
            >
              dismiss
            </button>
          </div>
        )}
      </Show>

      {/* Main Split-Screen: Scheduler (Left) + CNC Cell Kiosk (Right) */}
      <div class="grid grid-cols-1 xl:grid-cols-12 gap-3">
        {/* LEFT PANE: Shop Scheduler View */}
        <section class="xl:col-span-7 bg-white border border-forge-border rounded-md shadow-sm flex flex-col overflow-hidden">
          <header class="px-3.5 py-2.5 bg-slate-50 border-b border-forge-border flex items-center justify-between gap-2">
            <div>
              <h2 class="text-sm font-bold text-forge-navy flex items-center gap-2">
                Shop Scheduler View
                <span class="text-[11px] font-mono font-normal px-1.5 py-0.5 bg-white border border-slate-200 rounded text-slate-600">
                  Order → Part → Serialized Unit
                </span>
              </h2>
              <p class="text-[11px] text-slate-500">
                Client <code class="font-mono">{SCHEDULER_CLIENT_ID}</code> · Subscribed to{' '}
                <code class="font-mono">/sync/floor</code>
              </p>
            </div>
            <span class="text-xs font-mono text-slate-600">
              {orders().reduce((s, o) => s + o.units.length, 0)} Units Active
            </span>
          </header>

          {/* Order -> Part -> Unit Hierarchy */}
          <div class="divide-y divide-slate-200 max-h-[430px] overflow-y-auto">
            <For each={orders()}>
              {(order) => {
                const material = getMaterialById(order.materialId);
                const isExpanded = () => expandedOrders()[order.orderId] ?? true;

                return (
                  <div class="p-3">
                    <button
                      type="button"
                      onClick={() => toggleOrderExpanded(order.orderId)}
                      class="w-full flex flex-wrap items-center justify-between gap-2 text-left"
                    >
                      <div class="flex items-center gap-2">
                        <Show
                          when={isExpanded()}
                          fallback={<ChevronRight class="w-4 h-4 text-slate-400" />}
                        >
                          <ChevronDown class="w-4 h-4 text-slate-500" />
                        </Show>
                        <span class="font-mono font-bold text-xs text-forge-navy">
                          {order.orderId}
                        </span>
                        <span class="text-xs font-semibold text-slate-900">{order.customer}</span>
                        <Show
                          when={order.isReservedMachine}
                          fallback={
                            <span class="px-1.5 py-0.5 text-[10px] font-mono rounded bg-slate-100 text-slate-600 border border-slate-200">
                              On-Demand
                            </span>
                          }
                        >
                          <span class="px-1.5 py-0.5 text-[10px] font-mono font-semibold rounded bg-forge-navy text-white">
                            Reserved {order.reservedMachineId}
                          </span>
                        </Show>
                      </div>

                      <div class="flex items-center gap-2 text-[11px] font-mono">
                        <span
                          class="px-1.5 py-0.5 rounded border font-semibold"
                          classList={{
                            'bg-red-50 text-red-700 border-red-200': order.slaHoursRemaining <= 12,
                            'bg-amber-50 text-amber-800 border-amber-200':
                              order.slaHoursRemaining > 12 && order.slaHoursRemaining <= 18,
                            'bg-emerald-50 text-emerald-700 border-emerald-200':
                              order.slaHoursRemaining > 18,
                          }}
                        >
                          SLA {order.slaHoursRemaining}h
                        </span>
                        <span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                          {order.status}
                        </span>
                      </div>
                    </button>

                    <div class="mt-1 ml-6 text-[11px] text-slate-600 flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span class="font-mono text-slate-800 font-semibold">{order.partName}</span>
                      <span>{material.label}</span>
                      <span>
                        {order.finishLabel}
                        <Show when={order.finishVendor}>
                          <span class="text-slate-500"> · {order.finishVendor}</span>
                        </Show>
                      </span>
                      <span class="font-mono">Qty {order.qtyOrdered}</span>
                    </div>

                    <Show when={isExpanded()}>
                      <div class="mt-2.5 ml-6 space-y-1.5">
                        <For each={order.units}>
                          {(unit) => {
                            const isSelected = () =>
                              selectedTarget().orderId === order.orderId &&
                              selectedTarget().unitId === unit.unitId;
                            const nextStage = () => getNextUnitStage(unit.stage);
                            const unitLock = () =>
                              locks()[makeUnitFieldLockKey(order.orderId, unit.unitId, 'operatorNote')];

                            return (
                              <div
                                onClick={() => {
                                  recordActivity();
                                  setSelectedTarget({
                                    orderId: order.orderId,
                                    unitId: unit.unitId,
                                  });
                                }}
                                class="p-2 rounded border text-xs flex flex-wrap items-center justify-between gap-2 cursor-pointer transition-colors"
                                classList={{
                                  'bg-blue-50/70 border-forge-navy ring-1 ring-forge-navy/30':
                                    isSelected(),
                                  'bg-slate-50/60 border-slate-200 hover:bg-slate-100/80':
                                    !isSelected(),
                                }}
                              >
                                <div class="flex flex-wrap items-center gap-2">
                                  <span class="font-mono font-bold text-slate-900 min-w-[44px]">
                                    {unit.unitId}
                                  </span>
                                  <Show when={unit.parentScrapUnitId}>
                                    <span class="px-1.5 py-0.5 text-[10px] font-mono rounded bg-amber-100 text-amber-900 border border-amber-300">
                                      REWORK OF {unit.parentScrapUnitId}
                                    </span>
                                  </Show>
                                  <span
                                    class={`px-2 py-0.5 rounded border text-[10px] font-mono font-semibold ${stageBadgeClass(unit.stage)}`}
                                  >
                                    {UNIT_STAGE_LABELS[unit.stage]}
                                  </span>
                                  <span class="text-[11px] font-mono text-slate-500">
                                    {unit.machineId ?? unit.vendor ?? '—'}
                                  </span>
                                  <Show when={unit.spindleLoadPct >= 82}>
                                    <span class="px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-red-100 text-red-800 border border-red-200">
                                      Load {unit.spindleLoadPct}%
                                    </span>
                                  </Show>
                                  <Show when={unitLock()}>
                                    {(l) => (
                                      <span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono bg-amber-100 text-amber-900 border border-amber-300">
                                        <Lock class="w-2.5 h-2.5" />
                                        {l().ownerLabel}
                                      </span>
                                    )}
                                  </Show>
                                </div>

                                <div class="flex items-center gap-2">
                                  <span class="text-[10px] font-mono text-slate-400">
                                    v{unit.version}
                                  </span>
                                  <Show when={nextStage()}>
                                    {(ns) => (
                                      <button
                                        type="button"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleAdvanceUnit(
                                            order.orderId,
                                            unit.unitId,
                                            SCHEDULER_LABEL,
                                          );
                                        }}
                                        class="px-2 py-0.5 text-[11px] font-semibold rounded bg-white border border-slate-300 text-forge-navy hover:bg-forge-navy hover:text-white transition-colors"
                                      >
                                        → {UNIT_STAGE_LABELS[ns()]}
                                      </button>
                                    )}
                                  </Show>
                                </div>
                              </div>
                            );
                          }}
                        </For>
                      </div>
                    </Show>
                  </div>
                );
              }}
            </For>
          </div>

          {/* Scheduler Lock-Guarded Operator Note Input */}
          <div class="p-3 bg-slate-50 border-t border-forge-border">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <label
                for="scheduler-operator-note"
                class="text-xs font-semibold text-forge-navy flex items-center gap-1.5"
              >
                <span>
                  Scheduler Operator Note —{' '}
                  <code class="font-mono">
                    {selectedUnit()?.orderId} / {selectedUnit()?.unitId}
                  </code>
                </span>
              </label>

              <div class="flex items-center gap-1.5">
                <Show
                  when={kioskOwnsLock()}
                  fallback={
                    <span
                      class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono border"
                      classList={{
                        'bg-emerald-50 text-emerald-800 border-emerald-300': schedulerOwnsLock(),
                        'bg-white text-slate-500 border-slate-200': !schedulerOwnsLock(),
                      }}
                    >
                      <Show when={schedulerOwnsLock()} fallback={<Unlock class="w-3 h-3" />}>
                        <Lock class="w-3 h-3" />
                      </Show>
                      {schedulerOwnsLock() ? 'LOCKED BY SCHEDULER' : 'UNLOCKED (focus to lock)'}
                    </span>
                  }
                >
                  <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-red-100 text-red-800 border border-red-300">
                    <Lock class="w-3 h-3" />
                    LOCKED BY {activeNoteLock()?.ownerLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handlePreemptLock({ id: SCHEDULER_CLIENT_ID, label: SCHEDULER_LABEL })
                    }
                    class="px-2 py-0.5 rounded text-[10px] font-semibold bg-forge-navy text-white hover:bg-forge-navyLight"
                  >
                    Preempt
                  </button>
                </Show>
              </div>
            </div>

            <textarea
              id="scheduler-operator-note"
              ref={schedulerNoteRef}
              rows={2}
              disabled={!isOnline() || kioskOwnsLock()}
              value={selectedUnit()?.operatorNote ?? ''}
              onFocus={() => handleAcquireNoteLock(SCHEDULER_CLIENT_ID, SCHEDULER_LABEL)}
              onBlur={() => handleReleaseNoteLock(SCHEDULER_CLIENT_ID)}
              onInput={(e) => handleUpdateNote(SCHEDULER_CLIENT_ID, e.currentTarget.value)}
              class="w-full rounded border px-2.5 py-1.5 text-xs font-mono transition-colors focus:outline-none focus:ring-2 focus:ring-forge-navy"
              classList={{
                'bg-white border-emerald-400 text-slate-900': schedulerOwnsLock(),
                'bg-slate-200 border-red-300 text-slate-500 cursor-not-allowed':
                  !isOnline() || kioskOwnsLock(),
                'bg-white border-slate-300 text-slate-800':
                  isOnline() && !schedulerOwnsLock() && !kioskOwnsLock(),
              }}
              placeholder="Focus to acquire /locks lease and edit operator instructions..."
            />
          </div>
        </section>

        {/* RIGHT PANE: High-Contrast CNC Cell Kiosk — MILL-03 / Reserved RM-2 */}
        <section class="xl:col-span-5 bg-slate-900 text-slate-100 border border-slate-700 rounded-md shadow-sm flex flex-col justify-between overflow-hidden">
          <div>
            <header class="px-3.5 py-2.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-2">
              <div>
                <h2 class="text-sm font-bold text-white flex items-center gap-2">
                  <Cpu class="w-4 h-4 text-amber-400" />
                  CNC Cell Kiosk — MILL-03 (RM-2)
                </h2>
                <p class="text-[11px] font-mono text-slate-400">
                  Client {KIOSK_CLIENT_ID} · Channel /sync/kiosk/MILL-03
                </p>
              </div>
              <span class="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                SHOP FLOOR TERMINAL
              </span>
            </header>

            <Show when={kioskUnit()}>
              {(u) => {
                const parentOrder = () => orders().find((o) => o.orderId === u().orderId);
                const mat = () =>
                  parentOrder() ? getMaterialById(parentOrder()!.materialId) : null;
                const nextStage = () => getNextUnitStage(u().stage);

                return (
                  <div class="p-3.5 space-y-3.5">
                    {/* Active Job Traveler Header */}
                    <div class="bg-slate-800/90 border border-slate-700 rounded p-3">
                      <div class="flex items-start justify-between gap-2">
                        <div>
                          <div class="text-[11px] font-mono text-amber-300 uppercase tracking-wide">
                            Active Unit Traveler
                          </div>
                          <div class="text-base font-mono font-bold text-white mt-0.5">
                            {u().orderId} · {u().unitId}{' '}
                            <span class="text-xs font-normal text-slate-300">({u().partName})</span>
                          </div>
                        </div>
                        <span class="px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-slate-950 border border-slate-600 text-cyan-300">
                          {UNIT_STAGE_LABELS[u().stage]}
                        </span>
                      </div>

                      <div class="mt-2 grid grid-cols-2 gap-2 text-[11px] font-mono text-slate-300">
                        <div>
                          <span class="text-slate-500">Customer:</span> {parentOrder()?.customer}
                        </div>
                        <div>
                          <span class="text-slate-500">Material:</span> {mat()?.shortLabel}
                        </div>
                        <div>
                          <span class="text-slate-500">Cell / Vendor:</span>{' '}
                          {u().machineId ?? u().vendor ?? 'Unassigned'}
                        </div>
                        <div>
                          <span class="text-slate-500">Finish:</span> {parentOrder()?.finishLabel}
                        </div>
                      </div>
                    </div>

                    {/* Live Spindle Load Gauge + Cycle Metrics */}
                    <div class="bg-slate-800/80 border border-slate-700 rounded p-3 space-y-2.5">
                      <div class="flex items-center justify-between text-xs font-mono">
                        <span class="text-slate-300">Spindle Load Gauge</span>
                        <span
                          class="font-bold text-sm"
                          classList={{
                            'text-red-400': u().spindleLoadPct >= 90,
                            'text-amber-300':
                              u().spindleLoadPct >= 82 && u().spindleLoadPct < 90,
                            'text-emerald-400': u().spindleLoadPct < 82,
                          }}
                        >
                          {u().spindleLoadPct}%
                        </span>
                      </div>

                      <div class="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-700 relative">
                        <div
                          class="h-full transition-all duration-300"
                          style={{ width: `${Math.min(100, u().spindleLoadPct)}%` }}
                          classList={{
                            'bg-red-500': u().spindleLoadPct >= 90,
                            'bg-amber-400':
                              u().spindleLoadPct >= 82 && u().spindleLoadPct < 90,
                            'bg-emerald-500': u().spindleLoadPct < 82,
                          }}
                        />
                        {/* 82% Watchdog Threshold Marker */}
                        <div
                          class="absolute top-0 bottom-0 w-0.5 bg-white/80"
                          style={{ left: '82%' }}
                          title="Watchdog 82% threshold"
                        />
                      </div>

                      <div class="grid grid-cols-3 gap-2 pt-1 text-center font-mono">
                        <div class="bg-slate-950/70 rounded p-1.5 border border-slate-800">
                          <div class="text-[10px] text-slate-400">Quoted Cycle</div>
                          <div class="text-xs font-bold text-white">
                            {u().quotedCycleMin.toFixed(1)}m
                          </div>
                        </div>
                        <div class="bg-slate-950/70 rounded p-1.5 border border-slate-800">
                          <div class="text-[10px] text-slate-400">Actual Cycle</div>
                          <div
                            class="text-xs font-bold"
                            classList={{
                              'text-red-400': u().actualCycleMin > u().quotedCycleMin * 1.25,
                              'text-amber-300':
                                u().actualCycleMin > u().quotedCycleMin &&
                                u().actualCycleMin <= u().quotedCycleMin * 1.25,
                              'text-emerald-400': u().actualCycleMin <= u().quotedCycleMin,
                            }}
                          >
                            {u().actualCycleMin.toFixed(1)}m
                          </div>
                        </div>
                        <div class="bg-slate-950/70 rounded p-1.5 border border-slate-800">
                          <div class="text-[10px] text-slate-400">Feed Holds</div>
                          <div
                            class="text-xs font-bold"
                            classList={{
                              'text-red-400': u().feedHoldCount >= 2,
                              'text-amber-300': u().feedHoldCount === 1,
                              'text-emerald-400': u().feedHoldCount === 0,
                            }}
                          >
                            {u().feedHoldCount}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Synchronized Kiosk Lock-Guarded Operator Note */}
                    <div class="bg-slate-800/80 border border-slate-700 rounded p-3">
                      <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <label
                          for="kiosk-operator-note"
                          class="text-xs font-semibold text-white flex items-center gap-1.5"
                        >
                          Kiosk Operator Note
                          <span class="font-mono text-[10px] text-slate-400">({u().unitId})</span>
                        </label>

                        <Show
                          when={schedulerOwnsLock()}
                          fallback={
                            <span
                              class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono border"
                              classList={{
                                'bg-emerald-500/20 text-emerald-300 border-emerald-500/40':
                                  kioskOwnsLock(),
                                'bg-slate-900 text-slate-400 border-slate-700': !kioskOwnsLock(),
                              }}
                            >
                              <Show when={kioskOwnsLock()} fallback={<Unlock class="w-3 h-3" />}>
                                <Lock class="w-3 h-3" />
                              </Show>
                              {kioskOwnsLock() ? 'LOCKED BY KIOSK' : 'UNLOCKED (tap to lock)'}
                            </span>
                          }
                        >
                          <div class="flex items-center gap-1.5">
                            <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-red-500/20 text-red-300 border border-red-500/50">
                              <Lock class="w-3 h-3" />
                              LOCKED BY {activeNoteLock()?.ownerLabel}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                handlePreemptLock({ id: KIOSK_CLIENT_ID, label: KIOSK_LABEL })
                              }
                              class="px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-500 text-slate-950 hover:bg-amber-400"
                            >
                              Preempt
                            </button>
                          </div>
                        </Show>
                      </div>

                      <textarea
                        id="kiosk-operator-note"
                        ref={kioskNoteRef}
                        rows={2}
                        disabled={!isOnline() || schedulerOwnsLock()}
                        value={u().operatorNote}
                        onFocus={() => handleAcquireNoteLock(KIOSK_CLIENT_ID, KIOSK_LABEL)}
                        onBlur={() => handleReleaseNoteLock(KIOSK_CLIENT_ID)}
                        onInput={(e) => handleUpdateNote(KIOSK_CLIENT_ID, e.currentTarget.value)}
                        class="w-full rounded border px-2.5 py-1.5 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-amber-400"
                        classList={{
                          'bg-slate-950 border-emerald-500 text-white': kioskOwnsLock(),
                          'bg-slate-950/60 border-red-500/50 text-slate-500 cursor-not-allowed':
                            !isOnline() || schedulerOwnsLock(),
                          'bg-slate-950 border-slate-600 text-slate-100':
                            isOnline() && !kioskOwnsLock() && !schedulerOwnsLock(),
                        }}
                      />
                    </div>

                    {/* Kiosk Quick Floor Actions */}
                    <div class="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        disabled={!nextStage() || !isOnline()}
                        onClick={() => handleAdvanceUnit(u().orderId, u().unitId, KIOSK_LABEL)}
                        class="px-3 py-2 rounded text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                      >
                        <Show when={nextStage()} fallback="Unit Terminal">
                          {(ns) => `Complete → ${UNIT_STAGE_LABELS[ns()]}`}
                        </Show>
                      </button>

                      <button
                        type="button"
                        disabled={u().stage === 'SCRAPPED' || !isOnline()}
                        onClick={() => handleScrapAndSplit(u().orderId, u().unitId, KIOSK_LABEL)}
                        class="px-3 py-2 rounded text-xs font-semibold bg-red-600 text-white hover:bg-red-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                      >
                        Scrap {u().unitId} &amp; Split
                      </button>

                      <button
                        type="button"
                        disabled={u().stage === 'SCRAPPED'}
                        onClick={handleSpikeSpindleLoad}
                        class="px-3 py-1.5 rounded text-xs font-mono bg-slate-800 text-amber-300 border border-slate-600 hover:bg-slate-700 disabled:opacity-40"
                      >
                        +10% Spindle Spike
                      </button>

                      <button
                        type="button"
                        onClick={handleTestStaleWriteGuard}
                        class="px-3 py-1.5 rounded text-xs font-mono bg-slate-800 text-cyan-300 border border-slate-600 hover:bg-slate-700 inline-flex items-center justify-center gap-1"
                      >
                        <ShieldAlert class="w-3.5 h-3.5" />
                        Test Stale-Write Guard
                      </button>
                    </div>
                  </div>
                );
              }}
            </Show>
          </div>
        </section>
      </div>

      {/* Bottom Wire Protocol Log */}
      <section class="bg-slate-950 text-slate-200 border border-slate-800 rounded-md overflow-hidden">
        <header class="px-3 py-1.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs font-mono">
          <span class="flex items-center gap-1.5 font-semibold text-slate-100">
            <Terminal class="w-3.5 h-3.5 text-emerald-400" />
            Live /sync &amp; /locks Wire Protocol Log
          </span>
          <span class="text-[11px] text-slate-400">{events().length} recent frames</span>
        </header>
        <div class="max-h-40 overflow-y-auto divide-y divide-slate-800/80 font-mono text-[11px]">
          <For each={events()}>
            {(evt) => (
              <div class="px-3 py-1.5 flex flex-wrap items-center gap-2 hover:bg-slate-900/70">
                <span class="text-slate-500">{formatTime(evt.timestamp)}</span>
                <span
                  class="px-1.5 py-0.5 rounded text-[10px]"
                  classList={{
                    'bg-amber-500/20 text-amber-300': evt.channel === '/locks',
                    'bg-cyan-500/20 text-cyan-300': evt.channel === '/sync/kiosk/MILL-03',
                    'bg-indigo-500/20 text-indigo-300': evt.channel === '/sync/floor',
                  }}
                >
                  {evt.channel}
                </span>
                <span
                  class="px-1.5 py-0.5 rounded text-[10px] font-semibold"
                  classList={{
                    'bg-red-500/25 text-red-300':
                      evt.type === 'UNIT_SCRAPPED_AND_SPLIT' ||
                      evt.type === 'LOCK_PREEMPTED' ||
                      evt.type === 'DISCONNECTED',
                    'bg-emerald-500/20 text-emerald-300':
                      evt.type === 'LOCK_ACQUIRED' ||
                      evt.type === 'UNIT_STAGE_CHANGED' ||
                      evt.type === 'RECONNECTED',
                    'bg-slate-800 text-slate-300':
                      evt.type === 'HEARTBEAT' ||
                      evt.type === 'LOCK_RELEASED' ||
                      evt.type === 'FIELD_UPDATED',
                  }}
                >
                  {evt.type}
                </span>
                <span class="text-slate-400">[{evt.actor}]</span>
                <span class="text-slate-200">{evt.summary}</span>
              </div>
            )}
          </For>
        </div>
      </section>
    </div>
  );
}

export default LiveSyncFloorTab;
