import { FORGE_FINISHING_VENDORS } from './forgeToolLibrary';
import { createSyncEvent, scrapAndSplitUnit } from './liveSyncStore';
import type {
  AgentRecommendation,
  ProcessDriftRow,
  ShopPartOrder,
  ShopUnit,
  SyncEvent,
} from './types';

export type ShopFaultKind =
  | 'spindle_chatter'
  | 'unit_scrap_cascade'
  | 'anodizing_cutoff_risk'
  | 'cycle_overrun_8xd';

export interface FaultInjectionResult {
  orders: ShopPartOrder[];
  summary: string;
  event: SyncEvent;
}

export interface ApplyRecommendationResult {
  orders: ShopPartOrder[];
  driftRows: ProcessDriftRow[];
  appliedSummary: string;
  slaHoursRecovered: number;
}

export const INITIAL_PROCESS_DRIFT: readonly ProcessDriftRow[] = [
  {
    material: '17-4 H900',
    toolClass: '8xD',
    completedUnits: 34,
    avgQuotedMin: 38.0,
    avgActualMin: 48.8,
    driftPct: 28.4,
    suggestedMultiplier: 1.28,
  },
  {
    material: '304 SUS',
    toolClass: '5xD',
    completedUnits: 62,
    avgQuotedMin: 26.5,
    avgActualMin: 31.6,
    driftPct: 19.2,
    suggestedMultiplier: 1.19,
  },
  {
    material: '7075 Aluminum',
    toolClass: '8xD',
    completedUnits: 41,
    avgQuotedMin: 22.0,
    avgActualMin: 25.8,
    driftPct: 17.3,
    suggestedMultiplier: 1.17,
  },
  {
    material: '6061 Aluminum',
    toolClass: '5xD',
    completedUnits: 148,
    avgQuotedMin: 16.4,
    avgActualMin: 17.5,
    driftPct: 6.7,
    suggestedMultiplier: 1.07,
  },
  {
    material: '6061 Aluminum',
    toolClass: '3xD',
    completedUnits: 312,
    avgQuotedMin: 11.2,
    avgActualMin: 11.4,
    driftPct: 1.8,
    suggestedMultiplier: 1.02,
  },
  {
    material: 'Acetal',
    toolClass: '3xD',
    completedUnits: 89,
    avgQuotedMin: 9.8,
    avgActualMin: 8.7,
    driftPct: -11.2,
    suggestedMultiplier: 0.89,
  },
  {
    material: 'Acetal',
    toolClass: '5xD',
    completedUnits: 27,
    avgQuotedMin: 14.5,
    avgActualMin: 12.1,
    driftPct: -16.6,
    suggestedMultiplier: 0.83,
  },
];

export function cloneInitialProcessDrift(): ProcessDriftRow[] {
  return INITIAL_PROCESS_DRIFT.map((row) => ({ ...row }));
}

function getVendorCutoffHour(vendorName: ShopPartOrder['finishVendor']): number {
  const match = FORGE_FINISHING_VENDORS.find((v) => v.name === vendorName);
  return match ? match.cutoffHourLocal : 15;
}

function formatCutoffHour(hour24: number): string {
  if (hour24 === 12) return '12pm';
  if (hour24 > 12) return `${hour24 - 12}pm`;
  return `${hour24}am`;
}

export function runWatchdogAgent(
  orders: readonly ShopPartOrder[],
  now: number,
): AgentRecommendation[] {
  const recommendations: AgentRecommendation[] = [];

  for (const order of orders) {
    for (const unit of order.units) {
      if (unit.stage === 'SCRAPPED' || unit.stage === 'PACKED') {
        continue;
      }

      const machineLabel = unit.machineId ?? 'Unassigned Cell';
      const highLoad = unit.spindleLoadPct >= 82;
      const highFeedHold = unit.feedHoldCount >= 2;
      const cycleOverrun =
        unit.quotedCycleMin > 0 && unit.actualCycleMin > unit.quotedCycleMin * 1.25;

      if (highLoad || highFeedHold) {
        const isCritical = unit.spindleLoadPct >= 90 || (highLoad && highFeedHold);
        const triggers: string[] = [];
        if (highLoad) triggers.push(`spindle load ${unit.spindleLoadPct}% (>= 82%)`);
        if (highFeedHold) triggers.push(`${unit.feedHoldCount} operator feed holds`);

        recommendations.push({
          id: `wd-load-${order.orderId}-${unit.unitId}`,
          agent: 'watchdog',
          timescale: 'seconds_minutes',
          severity: isCritical ? 'critical' : 'warn',
          title: `${machineLabel}: ${highLoad && highFeedHold ? 'Chatter & Spindle Overload' : highLoad ? 'Elevated Spindle Load' : 'Repeated Feed Holds'} on ${order.orderId} ${unit.unitId}`,
          evidence: `${order.partName} (${unit.unitId}) on ${machineLabel} triggered ${triggers.join(' + ')}.`,
          proposedAction: `Pause ${machineLabel} at next safe retract, inspect/swap endmill, and verify coolant pressure before continuing ${unit.unitId}.`,
          status: 'pending',
          impactSummary: isCritical
            ? 'Prevents imminent tool breakage & bore scrap on active spindle'
            : 'Reduces surface-finish risk and unplanned downtime',
          createdAt: now,
          actionPayload: {
            kind: 'FLAG_TOOL_CHANGE',
            targetId: `${order.orderId}:${unit.unitId}`,
            detail: `Dispatch tool-change alert to ${machineLabel} kiosk for ${order.orderId} ${unit.unitId}`,
          },
        });
      }

      if (cycleOverrun) {
        const overrunPct = Math.round(
          ((unit.actualCycleMin - unit.quotedCycleMin) / unit.quotedCycleMin) * 100,
        );
        const isCritical = overrunPct >= 35;

        recommendations.push({
          id: `wd-cycle-${order.orderId}-${unit.unitId}`,
          agent: 'watchdog',
          timescale: 'seconds_minutes',
          severity: isCritical ? 'critical' : 'warn',
          title: `${machineLabel}: Cycle Time Overrun (+${overrunPct}%) on ${order.orderId} ${unit.unitId}`,
          evidence: `Actual ${unit.actualCycleMin.toFixed(1)} min vs quoted ${unit.quotedCycleMin.toFixed(1)} min (>1.25x threshold) on ${order.partName}.`,
          proposedAction: `Audit feed-rate override on ${machineLabel} and step-down toolpath parameters before running remaining units.`,
          status: 'pending',
          impactSummary: `Recovers ~${Math.max(2, Math.round(unit.actualCycleMin - unit.quotedCycleMin))} min/unit across remaining lot`,
          createdAt: now,
          actionPayload: {
            kind: 'FLAG_TOOL_CHANGE',
            targetId: `${order.orderId}:${unit.unitId}`,
            detail: `Recalibrate feed/tool condition on ${machineLabel} for ${order.orderId} ${unit.unitId}`,
          },
        });
      }
    }
  }

  return recommendations;
}

export function runSlaAuditorAgent(
  orders: readonly ShopPartOrder[],
  now: number,
): AgentRecommendation[] {
  const recommendations: AgentRecommendation[] = [];

  for (const order of orders) {
    const reworkUnits = order.units.filter(
      (u) =>
        Boolean(u.parentScrapUnitId) &&
        (u.stage === 'STOCK_CUT' || u.stage === 'OP1_MILLING'),
    );
    const scrappedCount = order.units.filter((u) => u.stage === 'SCRAPPED').length;

    if (reworkUnits.length > 0) {
      const targetRework = reworkUnits[0];
      const slaRecovered = 5.5;
      recommendations.push({
        id: `sla-rework-${order.orderId}-${targetRework.unitId}`,
        agent: 'sla_auditor',
        timescale: 'hours',
        severity: order.slaHoursRemaining <= 12 ? 'critical' : 'warn',
        title: `${order.orderId} (${order.customer}): Scrap Rework Cascade on ${targetRework.unitId}`,
        evidence: `${scrappedCount} unit scrapped; replacement ${targetRework.unitId} queued in ${targetRework.stage} with ${order.slaHoursRemaining}h SLA remaining${order.reservedMachineId ? ` (${order.reservedMachineId})` : ''}.`,
        proposedAction: `Pull ${targetRework.unitId} onto open overflow cell MILL-04 for immediate Op 1 setup while keeping ${order.reservedMachineId ?? 'primary cell'} uninterrupted.`,
        status: 'pending',
        impactSummary: `+${slaRecovered.toFixed(1)}h SLA buffer recovered; protects 4-day ship commitment`,
        createdAt: now,
        actionPayload: {
          kind: 'RESCHEDULE_TO_MACHINE',
          targetId: `${order.orderId}:${targetRework.unitId}`,
          detail: `Reassign ${order.orderId} ${targetRework.unitId} to MILL-04 (Overflow) -> OP1_MILLING`,
          slaHoursRecovered: slaRecovered,
        },
      });
    }

    const readyForVendor = order.units.filter((u) => u.stage === 'DEBURR');
    const stillMachining = order.units.filter(
      (u) => u.stage === 'STOCK_CUT' || u.stage === 'OP1_MILLING' || u.stage === 'OP2_MILLING',
    );
    const vendorCutoff = getVendorCutoffHour(order.finishVendor);

    if (
      order.finishVendor &&
      readyForVendor.length > 0 &&
      order.slaHoursRemaining <= (order.isReservedMachine ? 16 : 14)
    ) {
      const slaRecovered = 4.0;
      const unitList = readyForVendor.map((u) => u.unitId).join(', ');
      recommendations.push({
        id: `sla-vendor-${order.orderId}`,
        agent: 'sla_auditor',
        timescale: 'hours',
        severity: order.slaHoursRemaining <= 10 ? 'critical' : 'warn',
        title: `${order.orderId}: ${order.finishVendor} ${formatCutoffHour(vendorCutoff)} Carrier Cutoff Risk`,
        evidence: `${readyForVendor.length} deburred unit(s) (${unitList}) waiting on ${stillMachining.length} in-cut unit(s) with only ${order.slaHoursRemaining}h SLA left for ${order.finishLabel}.`,
        proposedAction: `Split finishing traveler and dispatch ${unitList} to ${order.finishVendor} before ${formatCutoffHour(vendorCutoff)} cutoff instead of holding full batch.`,
        status: 'pending',
        impactSummary: `+${slaRecovered.toFixed(1)}h SLA recovered; avoids overnight anodizing/plating slip`,
        createdAt: now,
        actionPayload: {
          kind: 'EXPEDITE_FINISHING_BATCH',
          targetId: order.orderId,
          detail: `Release ${unitList} to ${order.finishVendor} (${order.finishLabel}) before ${formatCutoffHour(vendorCutoff)} cutoff`,
          slaHoursRecovered: slaRecovered,
        },
      });
    }

    if (
      reworkUnits.length === 0 &&
      stillMachining.length > 0 &&
      order.slaHoursRemaining <= 12
    ) {
      const targetUnit = stillMachining[0];
      const slaRecovered = 4.5;
      recommendations.push({
        id: `sla-buffer-${order.orderId}`,
        agent: 'sla_auditor',
        timescale: 'hours',
        severity: 'critical',
        title: `${order.orderId}: Tight SLA Buffer (${order.slaHoursRemaining}h Remaining)`,
        evidence: `${stillMachining.length} unit(s) remain in machining on ${order.reservedMachineId ?? 'On-Demand queue'} with < 12h remaining.`,
        proposedAction: `Parallel-load ${targetUnit.unitId} onto MILL-04 (Overflow) to double spindle throughput.`,
        status: 'pending',
        impactSummary: `+${slaRecovered.toFixed(1)}h SLA buffer recovered via parallel spindle`,
        createdAt: now,
        actionPayload: {
          kind: 'RESCHEDULE_TO_MACHINE',
          targetId: `${order.orderId}:${targetUnit.unitId}`,
          detail: `Parallel-schedule ${order.orderId} ${targetUnit.unitId} onto MILL-04 (Overflow)`,
          slaHoursRecovered: slaRecovered,
        },
      });
    }
  }

  return recommendations;
}

export function runDriftAnalystAgent(
  driftRows: readonly ProcessDriftRow[],
  now: number,
): AgentRecommendation[] {
  const recommendations: AgentRecommendation[] = [];

  for (const row of driftRows) {
    if (Math.abs(row.driftPct) < 15) {
      continue;
    }

    const isOverQuote = row.driftPct > 0;
    const sign = isOverQuote ? '+' : '';

    recommendations.push({
      id: `drift-${row.material.replace(/\s+/g, '_')}-${row.toolClass}`,
      agent: 'drift_analyst',
      timescale: 'days_weeks',
      severity: Math.abs(row.driftPct) >= 25 ? 'critical' : 'warn',
      title: `${row.material} × ${row.toolClass}: ${sign}${row.driftPct.toFixed(1)}% Cycle Drift`,
      evidence: `Across ${row.completedUnits} completed units: avg actual ${row.avgActualMin.toFixed(1)} min vs quoted ${row.avgQuotedMin.toFixed(1)} min.`,
      proposedAction: `Update ${row.material} (${row.toolClass}) quoting cycle multiplier to ${row.suggestedMultiplier.toFixed(2)}x so instant quotes match floor reality.`,
      status: 'pending',
      impactSummary: isOverQuote
        ? `Eliminates ~${(row.avgActualMin - row.avgQuotedMin).toFixed(1)} min/part margin leak on quotes`
        : `Improves quote competitiveness by ${Math.abs(row.driftPct).toFixed(1)}% without risking margin`,
      createdAt: now,
      actionPayload: {
        kind: 'UPDATE_QUOTE_MULTIPLIER',
        targetId: `${row.material}::${row.toolClass}`,
        detail: `Set ${row.material} (${row.toolClass}) quote multiplier to ${row.suggestedMultiplier.toFixed(2)}x`,
      },
    });
  }

  return recommendations;
}

export function injectShopFault(
  orders: readonly ShopPartOrder[],
  faultKind: ShopFaultKind,
  now: number = Date.now(),
): FaultInjectionResult {
  if (faultKind === 'spindle_chatter') {
    let targetUnitId = 'U4';
    const nextOrders = orders.map((order) => {
      if (order.orderId !== 'ORD-412') return order;
      const candidate =
        order.units.find((u) => u.unitId === 'U4' && u.stage !== 'SCRAPPED') ??
        order.units.find((u) => u.stage === 'OP2_MILLING' || u.stage === 'OP1_MILLING');
      if (!candidate) return order;
      targetUnitId = candidate.unitId;

      return {
        ...order,
        units: order.units.map((unit) =>
          unit.unitId === candidate.unitId
            ? {
                ...unit,
                machineId: 'MILL-03 (RM-2)',
                spindleLoadPct: 94,
                feedHoldCount: 3,
                actualCycleMin: Number((unit.quotedCycleMin * 1.34).toFixed(1)),
                operatorNote:
                  'ALERT: Severe 5xD flute chatter detected on MILL-03 (94% spindle load, 3 feed holds)',
                updatedAt: now,
                version: unit.version + 1,
              }
            : unit,
        ),
      };
    });

    const summary = `Injected spindle chatter on MILL-03 (ORD-412 ${targetUnitId}: 94% load, 3 feed holds)`;
    return {
      orders: nextOrders,
      summary,
      event: createSyncEvent('/sync/kiosk/MILL-03', 'fault-injector', 'FIELD_UPDATED', summary, now),
    };
  }

  if (faultKind === 'unit_scrap_cascade') {
    const ord412 = orders.find((o) => o.orderId === 'ORD-412');
    const candidate =
      ord412?.units.find((u) => u.unitId === 'U4' && u.stage !== 'SCRAPPED') ??
      ord412?.units.find((u) => u.stage !== 'SCRAPPED' && u.stage !== 'PACKED');
    const targetId = candidate?.unitId ?? 'U4';

    const split = scrapAndSplitUnit(
      orders,
      'ORD-412',
      targetId,
      'Op 2 finish chatter gouged Ø12mm bearing bore beyond +0.015mm limit',
      'Kiosk MILL-03',
      now,
    );

    const summary = split.splitCreated
      ? `Scrapped ORD-412 ${targetId} -> auto-split ${split.replacementUnit?.unitId ?? 'rework'} & unblocked siblings (-${split.slaPenaltyHours}h SLA)`
      : 'ORD-412 has no active machining unit left to scrap (reset shop to replay)';

    return {
      orders: split.orders,
      summary,
      event:
        split.event ??
        createSyncEvent('/sync/kiosk/MILL-03', 'fault-injector', 'FIELD_UPDATED', summary, now),
    };
  }

  if (faultKind === 'anodizing_cutoff_risk') {
    const nextOrders = orders.map((order) => {
      if (order.orderId !== 'ORD-412') return order;
      return {
        ...order,
        slaHoursRemaining: 8,
        units: order.units.map((unit) => {
          if (unit.unitId === 'U1' || unit.unitId === 'U3') {
            return {
              ...unit,
              stage: 'DEBURR' as const,
              machineId: 'BENCH-02',
              vendor: undefined,
              spindleLoadPct: 0,
              operatorNote: 'Waiting in deburr tray — ISO Anodizing 3pm carrier cutoff in 45 min',
              updatedAt: now,
              version: unit.version + 1,
            };
          }
          return unit;
        }),
      };
    });

    const summary =
      'Injected ISO Anodizing 3pm cutoff risk on ORD-412 (U1 & U3 staged in DEBURR, 8h SLA left)';
    return {
      orders: nextOrders,
      summary,
      event: createSyncEvent('/sync/floor', 'fault-injector', 'FIELD_UPDATED', summary, now),
    };
  }

  // 'cycle_overrun_8xd'
  const nextOrders = orders.map((order) => {
    if (order.orderId !== 'ORD-421') return order;
    return {
      ...order,
      slaHoursRemaining: 11,
      units: order.units.map((unit) =>
        unit.unitId === 'U1'
          ? {
              ...unit,
              actualCycleMin: 58.4,
              spindleLoadPct: 86,
              feedHoldCount: 2,
              operatorNote:
                '8xD deep pocket in 17-4 H900 running +39% over quote due to chip recutting',
              updatedAt: now,
              version: unit.version + 1,
            }
          : unit,
      ),
    };
  });

  const summary =
    'Injected 8xD cycle overrun on ORD-421 U1 (17-4 H900: 58.4 min actual vs 42.0 min quoted, +39%)';
  return {
    orders: nextOrders,
    summary,
    event: createSyncEvent('/sync/floor', 'fault-injector', 'FIELD_UPDATED', summary, now),
  };
}

export function applyApprovedRecommendation(
  orders: readonly ShopPartOrder[],
  driftRows: readonly ProcessDriftRow[],
  rec: AgentRecommendation,
  now: number = Date.now(),
): ApplyRecommendationResult {
  const payload = rec.actionPayload;
  if (!payload) {
    return {
      orders: [...orders],
      driftRows: [...driftRows],
      appliedSummary: `Marked recommendation "${rec.title}" as approved`,
      slaHoursRecovered: 0,
    };
  }

  if (payload.kind === 'FLAG_TOOL_CHANGE') {
    const [orderId, unitId] = payload.targetId.split(':');
    const nextOrders = orders.map((order) => {
      if (order.orderId !== orderId) return order;
      return {
        ...order,
        units: order.units.map((unit): ShopUnit => {
          if (unit.unitId !== unitId) return unit;
          return {
            ...unit,
            spindleLoadPct: 54,
            feedHoldCount: 0,
            actualCycleMin: unit.quotedCycleMin,
            operatorNote: `[Shop Brain Approved] Tool swapped & feed calibrated on ${unit.machineId ?? 'spindle'}`,
            updatedAt: now,
            version: unit.version + 1,
          };
        }),
      };
    });

    return {
      orders: nextOrders,
      driftRows: [...driftRows],
      appliedSummary: `Dispatched tool change for ${orderId} ${unitId}; spindle load normalized to 54%`,
      slaHoursRecovered: 0,
    };
  }

  if (payload.kind === 'RESCHEDULE_TO_MACHINE') {
    const [orderId, unitId] = payload.targetId.split(':');
    const recovered = payload.slaHoursRecovered ?? 4.5;
    const nextOrders = orders.map((order) => {
      if (order.orderId !== orderId) return order;
      return {
        ...order,
        slaHoursRemaining: Number((order.slaHoursRemaining + recovered).toFixed(1)),
        units: order.units.map((unit): ShopUnit => {
          if (unit.unitId !== unitId) return unit;
          return {
            ...unit,
            stage: unit.stage === 'STOCK_CUT' ? 'OP1_MILLING' : unit.stage,
            machineId: 'MILL-04 (Overflow)',
            spindleLoadPct: 58,
            operatorNote: `[Shop Brain Approved] Reassigned to MILL-04 (Overflow) (+${recovered.toFixed(1)}h SLA)`,
            updatedAt: now,
            version: unit.version + 1,
          };
        }),
      };
    });

    return {
      orders: nextOrders,
      driftRows: [...driftRows],
      appliedSummary: `Moved ${orderId} ${unitId} onto MILL-04 (Overflow) (+${recovered.toFixed(1)}h SLA recovered)`,
      slaHoursRecovered: recovered,
    };
  }

  if (payload.kind === 'EXPEDITE_FINISHING_BATCH') {
    const orderId = payload.targetId;
    const recovered = payload.slaHoursRecovered ?? 4.0;
    const dispatchedIds: string[] = [];

    const nextOrders = orders.map((order) => {
      if (order.orderId !== orderId) return order;
      return {
        ...order,
        slaHoursRemaining: Number((order.slaHoursRemaining + recovered).toFixed(1)),
        units: order.units.map((unit): ShopUnit => {
          if (unit.stage !== 'DEBURR') return unit;
          dispatchedIds.push(unit.unitId);
          return {
            ...unit,
            stage: 'FINISHING_VENDOR',
            machineId: null,
            vendor: order.finishVendor,
            spindleLoadPct: 0,
            operatorNote: `[Shop Brain Approved] Split lot dispatched to ${order.finishVendor ?? 'finisher'} ahead of cutoff`,
            updatedAt: now,
            version: unit.version + 1,
          };
        }),
      };
    });

    return {
      orders: nextOrders,
      driftRows: [...driftRows],
      appliedSummary: `Dispatched ${dispatchedIds.length > 0 ? dispatchedIds.join(', ') : orderId} to finishing vendor (+${recovered.toFixed(1)}h SLA recovered)`,
      slaHoursRecovered: recovered,
    };
  }

  // UPDATE_QUOTE_MULTIPLIER
  const [material, toolClass] = payload.targetId.split('::');
  const nextDriftRows = driftRows.map((row) => {
    if (row.material !== material || row.toolClass !== toolClass) {
      return row;
    }
    const recalibratedQuoted = Number((row.avgQuotedMin * row.suggestedMultiplier).toFixed(1));
    const nextDriftPct = Number(
      (((row.avgActualMin - recalibratedQuoted) / recalibratedQuoted) * 100).toFixed(1),
    );
    return {
      ...row,
      avgQuotedMin: recalibratedQuoted,
      driftPct: nextDriftPct,
      suggestedMultiplier: 1.0,
    };
  });

  return {
    orders: [...orders],
    driftRows: nextDriftRows,
    appliedSummary: `Calibrated quoting multiplier for ${material} (${toolClass})`,
    slaHoursRecovered: 0,
  };
}
