import type {
  FieldLock,
  OrderStatus,
  ShopPartOrder,
  ShopUnit,
  SyncEvent,
  UnitStage,
} from './types';

export const LOCK_TTL_MS = 45_000;

export const UNIT_STAGE_SEQUENCE: readonly UnitStage[] = [
  'STOCK_CUT',
  'OP1_MILLING',
  'OP2_MILLING',
  'DEBURR',
  'FINISHING_VENDOR',
  'CMM_INSPECTION',
  'PACKED',
] as const;

export const UNIT_STAGE_LABELS: Record<UnitStage, string> = {
  STOCK_CUT: 'Stock Cut',
  OP1_MILLING: 'Op 1 Mill',
  OP2_MILLING: 'Op 2 Mill',
  DEBURR: 'Deburr',
  FINISHING_VENDOR: 'Finishing Vendor',
  CMM_INSPECTION: 'CMM Inspection',
  PACKED: 'Packed',
  SCRAPPED: 'Scrapped',
};

export interface FloorState {
  orders: ShopPartOrder[];
  locks: Record<string, FieldLock>;
  events: SyncEvent[];
}

export interface AcquireLockResult {
  granted: boolean;
  locks: Record<string, FieldLock>;
  conflictOwner: FieldLock | null;
  event: SyncEvent | null;
}

export interface ReleaseLockResult {
  released: boolean;
  locks: Record<string, FieldLock>;
  event: SyncEvent | null;
}

export interface PreemptLockResult {
  locks: Record<string, FieldLock>;
  previousOwner: FieldLock | null;
  event: SyncEvent;
}

export interface AdvanceStageResult {
  orders: ShopPartOrder[];
  updatedUnit: ShopUnit | null;
  event: SyncEvent | null;
}

export interface ScrapSplitResult {
  orders: ShopPartOrder[];
  splitCreated: boolean;
  scrappedUnit: ShopUnit | null;
  replacementUnit: ShopUnit | null;
  routedSiblingUnitIds: string[];
  slaPenaltyHours: number;
  event: SyncEvent | null;
}

export interface UpdateNoteResult {
  ok: boolean;
  reason: 'LOCKED_BY_OTHER_CLIENT' | 'UNIT_NOT_FOUND' | null;
  conflictOwner: FieldLock | null;
  orders: ShopPartOrder[];
  event: SyncEvent | null;
}

let eventCounter = 0;

export function createSyncEvent(
  channel: SyncEvent['channel'],
  actor: string,
  type: SyncEvent['type'],
  summary: string,
  timestamp: number,
): SyncEvent {
  eventCounter += 1;
  return {
    id: `evt-${timestamp}-${eventCounter}`,
    timestamp,
    channel,
    actor,
    type,
    summary,
  };
}

export function makeUnitFieldLockKey(
  orderId: string,
  unitId: string,
  field: string = 'operatorNote',
): string {
  return `unit:${orderId}:${unitId}:${field}`;
}

export function getNextUnitStage(stage: UnitStage): UnitStage | null {
  if (stage === 'SCRAPPED' || stage === 'PACKED') {
    return null;
  }
  const idx = UNIT_STAGE_SEQUENCE.indexOf(stage);
  if (idx === -1 || idx >= UNIT_STAGE_SEQUENCE.length - 1) {
    return null;
  }
  return UNIT_STAGE_SEQUENCE[idx + 1];
}

export function computeOrderStatus(units: readonly ShopUnit[]): OrderStatus {
  const activeUnits = units.filter((u) => u.stage !== 'SCRAPPED');
  if (activeUnits.length === 0) {
    return 'REVIEW';
  }
  if (activeUnits.every((u) => u.stage === 'PACKED')) {
    return 'COMPLETE';
  }
  if (activeUnits.every((u) => u.stage === 'STOCK_CUT')) {
    return 'BACKLOG';
  }
  return 'DOING';
}

export function createInitialFloorState(now: number = Date.now()): FloorState {
  const orders: ShopPartOrder[] = [
    {
      orderId: 'ORD-412',
      customer: 'Boston Dynamics',
      isReservedMachine: true,
      reservedMachineId: 'RM-2',
      partId: 'motor_mount_bracket',
      partName: 'motor_mount_bracket',
      materialId: 'alum6061',
      finishLabel: 'Black Ano II',
      finishVendor: 'ISO Anodizing',
      qtyOrdered: 5,
      slaHoursRemaining: 14,
      status: 'DOING',
      units: [
        {
          unitId: 'U1',
          orderId: 'ORD-412',
          partId: 'motor_mount_bracket',
          partName: 'motor_mount_bracket',
          stage: 'OP2_MILLING',
          machineId: 'MILL-02 (RM-2)',
          quotedCycleMin: 18.5,
          actualCycleMin: 18.2,
          spindleLoadPct: 61,
          feedHoldCount: 0,
          operatorNote: 'Op 2 soft-jaw datum probed within ±0.01 mm',
          updatedAt: now - 420_000,
          version: 3,
        },
        {
          unitId: 'U2',
          orderId: 'ORD-412',
          partId: 'motor_mount_bracket',
          partName: 'motor_mount_bracket',
          stage: 'OP2_MILLING',
          machineId: 'MILL-02 (RM-2)',
          quotedCycleMin: 18.5,
          actualCycleMin: 19.0,
          spindleLoadPct: 64,
          feedHoldCount: 0,
          operatorNote: 'Staged on pallet 2 for Op 2 pocket finish',
          updatedAt: now - 360_000,
          version: 3,
        },
        {
          unitId: 'U3',
          orderId: 'ORD-412',
          partId: 'motor_mount_bracket',
          partName: 'motor_mount_bracket',
          stage: 'DEBURR',
          machineId: 'BENCH-02',
          quotedCycleMin: 18.5,
          actualCycleMin: 17.9,
          spindleLoadPct: 0,
          feedHoldCount: 0,
          operatorNote: 'Chamfers deburred; ready for ISO Anodizing lot carrier',
          updatedAt: now - 240_000,
          version: 4,
        },
        {
          unitId: 'U4',
          orderId: 'ORD-412',
          partId: 'motor_mount_bracket',
          partName: 'motor_mount_bracket',
          stage: 'OP2_MILLING',
          machineId: 'MILL-03 (RM-2)',
          quotedCycleMin: 18.5,
          actualCycleMin: 21.6,
          spindleLoadPct: 84,
          feedHoldCount: 1,
          operatorNote: 'Spindle load rising on 3/16" 5xD pocket finish pass — inspect flute wear',
          updatedAt: now - 90_000,
          version: 3,
        },
        {
          unitId: 'U5',
          orderId: 'ORD-412',
          partId: 'motor_mount_bracket',
          partName: 'motor_mount_bracket',
          stage: 'CMM_INSPECTION',
          machineId: 'CMM-01',
          quotedCycleMin: 18.5,
          actualCycleMin: 18.1,
          spindleLoadPct: 0,
          feedHoldCount: 0,
          operatorNote: 'Bearing bore Ø12.00 +0.015/-0.000 passed first-article CMM',
          updatedAt: now - 150_000,
          version: 6,
        },
      ],
    },
    {
      orderId: 'ORD-418',
      customer: 'Lumafield',
      isReservedMachine: false,
      partId: 'optics_housing_v3',
      partName: 'optics_housing_v3',
      materialId: 'alum7075',
      finishLabel: 'Chem Film - Clear',
      finishVendor: 'West Tech',
      qtyOrdered: 3,
      slaHoursRemaining: 26,
      status: 'DOING',
      units: [
        {
          unitId: 'U1',
          orderId: 'ORD-418',
          partId: 'optics_housing_v3',
          partName: 'optics_housing_v3',
          stage: 'FINISHING_VENDOR',
          machineId: null,
          vendor: 'West Tech',
          quotedCycleMin: 24.0,
          actualCycleMin: 23.4,
          spindleLoadPct: 0,
          feedHoldCount: 0,
          operatorNote: 'Checked in at West Tech for MIL-DTL-5541 Clear Chem Film',
          updatedAt: now - 540_000,
          version: 5,
        },
        {
          unitId: 'U2',
          orderId: 'ORD-418',
          partId: 'optics_housing_v3',
          partName: 'optics_housing_v3',
          stage: 'OP1_MILLING',
          machineId: 'MILL-05',
          quotedCycleMin: 24.0,
          actualCycleMin: 24.8,
          spindleLoadPct: 68,
          feedHoldCount: 0,
          operatorNote: 'Op 1 adaptive clearing optical baffle cavity',
          updatedAt: now - 180_000,
          version: 2,
        },
        {
          unitId: 'U3',
          orderId: 'ORD-418',
          partId: 'optics_housing_v3',
          partName: 'optics_housing_v3',
          stage: 'STOCK_CUT',
          machineId: 'SAW-01',
          quotedCycleMin: 24.0,
          actualCycleMin: 0,
          spindleLoadPct: 0,
          feedHoldCount: 0,
          operatorNote: '7075-T651 plate blank queued on bandsaw',
          updatedAt: now - 600_000,
          version: 1,
        },
      ],
    },
    {
      orderId: 'ORD-421',
      customer: 'Gecko Robotics',
      isReservedMachine: true,
      reservedMachineId: 'RM-1',
      partId: 'chassis_bracket_r4',
      partName: 'chassis_bracket_r4',
      materialId: 'ssteel174h900',
      finishLabel: 'Passivated',
      finishVendor: 'West Tech',
      qtyOrdered: 4,
      slaHoursRemaining: 38,
      status: 'DOING',
      units: [
        {
          unitId: 'U1',
          orderId: 'ORD-421',
          partId: 'chassis_bracket_r4',
          partName: 'chassis_bracket_r4',
          stage: 'OP2_MILLING',
          machineId: 'MILL-01 (RM-1)',
          quotedCycleMin: 42.0,
          actualCycleMin: 48.2,
          spindleLoadPct: 76,
          feedHoldCount: 1,
          operatorNote: '8xD deep pocket semifinish in 17-4 H900 — coolant pressure OK',
          updatedAt: now - 120_000,
          version: 3,
        },
        {
          unitId: 'U2',
          orderId: 'ORD-421',
          partId: 'chassis_bracket_r4',
          partName: 'chassis_bracket_r4',
          stage: 'OP1_MILLING',
          machineId: 'MILL-01 (RM-1)',
          quotedCycleMin: 42.0,
          actualCycleMin: 43.1,
          spindleLoadPct: 71,
          feedHoldCount: 0,
          operatorNote: 'Op 1 face mill + M6 helical thread mill complete',
          updatedAt: now - 300_000,
          version: 2,
        },
        {
          unitId: 'U3',
          orderId: 'ORD-421',
          partId: 'chassis_bracket_r4',
          partName: 'chassis_bracket_r4',
          stage: 'STOCK_CUT',
          machineId: 'SAW-02',
          quotedCycleMin: 42.0,
          actualCycleMin: 0,
          spindleLoadPct: 0,
          feedHoldCount: 0,
          operatorNote: 'H900 heat-treat cert logged; bar blank ready',
          updatedAt: now - 720_000,
          version: 1,
        },
        {
          unitId: 'U4',
          orderId: 'ORD-421',
          partId: 'chassis_bracket_r4',
          partName: 'chassis_bracket_r4',
          stage: 'STOCK_CUT',
          machineId: 'SAW-02',
          quotedCycleMin: 42.0,
          actualCycleMin: 0,
          spindleLoadPct: 0,
          feedHoldCount: 0,
          operatorNote: 'Staged on RM-1 material rack B',
          updatedAt: now - 780_000,
          version: 1,
        },
      ],
    },
  ];

  const events: SyncEvent[] = [
    createSyncEvent(
      '/sync/floor',
      'sync-gateway',
      'RECONNECTED',
      'Hydrated 3 orders (12 serialized units) over /sync/floor snapshot',
      now - 10_000,
    ),
    createSyncEvent(
      '/sync/kiosk/MILL-03',
      'kiosk-mill-03',
      'HEARTBEAT',
      'MILL-03 (RM-2) telemetry online — ORD-412 U4 spindle load 84%',
      now - 4_000,
    ),
  ];

  return {
    orders,
    locks: {},
    events,
  };
}

export function pruneExpiredLocks(
  locks: Record<string, FieldLock>,
  now: number,
): Record<string, FieldLock> {
  const next: Record<string, FieldLock> = {};
  for (const [key, lock] of Object.entries(locks)) {
    if (lock.expiresAt > now) {
      next[key] = lock;
    }
  }
  return next;
}

export function acquireFieldLock(
  locks: Record<string, FieldLock>,
  lockKey: string,
  clientId: string,
  label: string,
  now: number,
  ttlMs: number = LOCK_TTL_MS,
): AcquireLockResult {
  const activeLocks = pruneExpiredLocks(locks, now);
  const existing = activeLocks[lockKey];

  if (existing && existing.ownerClientId !== clientId) {
    return {
      granted: false,
      locks: activeLocks,
      conflictOwner: existing,
      event: null,
    };
  }

  const nextLock: FieldLock = {
    lockKey,
    ownerClientId: clientId,
    ownerLabel: label,
    acquiredAt: existing ? existing.acquiredAt : now,
    expiresAt: now + ttlMs,
  };

  const nextLocks: Record<string, FieldLock> = {
    ...activeLocks,
    [lockKey]: nextLock,
  };

  const event = createSyncEvent(
    '/locks',
    label,
    'LOCK_ACQUIRED',
    `${label} acquired lock on ${lockKey} (TTL ${Math.round(ttlMs / 1000)}s)`,
    now,
  );

  return {
    granted: true,
    locks: nextLocks,
    conflictOwner: null,
    event,
  };
}

export function releaseFieldLock(
  locks: Record<string, FieldLock>,
  lockKey: string,
  clientId: string,
  now: number,
): ReleaseLockResult {
  const activeLocks = pruneExpiredLocks(locks, now);
  const existing = activeLocks[lockKey];

  if (!existing || existing.ownerClientId !== clientId) {
    return {
      released: false,
      locks: activeLocks,
      event: null,
    };
  }

  const nextLocks: Record<string, FieldLock> = { ...activeLocks };
  delete nextLocks[lockKey];

  const event = createSyncEvent(
    '/locks',
    existing.ownerLabel,
    'LOCK_RELEASED',
    `${existing.ownerLabel} released lock on ${lockKey}`,
    now,
  );

  return {
    released: true,
    locks: nextLocks,
    event,
  };
}

export function preemptFieldLock(
  locks: Record<string, FieldLock>,
  lockKey: string,
  newClientId: string,
  newLabel: string,
  now: number,
  ttlMs: number = LOCK_TTL_MS,
): PreemptLockResult {
  const activeLocks = pruneExpiredLocks(locks, now);
  const previousOwner = activeLocks[lockKey] ?? null;

  const nextLock: FieldLock = {
    lockKey,
    ownerClientId: newClientId,
    ownerLabel: newLabel,
    acquiredAt: now,
    expiresAt: now + ttlMs,
  };

  const nextLocks: Record<string, FieldLock> = {
    ...activeLocks,
    [lockKey]: nextLock,
  };

  const prevDesc = previousOwner
    ? `revoked ${previousOwner.ownerLabel} (triggering activeElement.blur())`
    : 'claimed unlocked field';

  const event = createSyncEvent(
    '/locks',
    newLabel,
    'LOCK_PREEMPTED',
    `${newLabel} preempted ${lockKey}: ${prevDesc}`,
    now,
  );

  return {
    locks: nextLocks,
    previousOwner,
    event,
  };
}

function defaultMachineForStage(
  order: ShopPartOrder,
  unit: ShopUnit,
  nextStage: UnitStage,
): { machineId: string | null; vendor: ShopUnit['vendor']; spindleLoadPct: number } {
  switch (nextStage) {
    case 'STOCK_CUT':
      return { machineId: 'SAW-01', vendor: undefined, spindleLoadPct: 0 };
    case 'OP1_MILLING':
      return {
        machineId: order.reservedMachineId ? `MILL-02 (${order.reservedMachineId})` : 'MILL-05',
        vendor: undefined,
        spindleLoadPct: Math.max(unit.spindleLoadPct, 58),
      };
    case 'OP2_MILLING':
      return {
        machineId: order.reservedMachineId ? `MILL-03 (${order.reservedMachineId})` : 'MILL-05',
        vendor: undefined,
        spindleLoadPct: Math.max(unit.spindleLoadPct, 62),
      };
    case 'DEBURR':
      return { machineId: 'BENCH-02', vendor: undefined, spindleLoadPct: 0 };
    case 'FINISHING_VENDOR':
      return { machineId: null, vendor: order.finishVendor, spindleLoadPct: 0 };
    case 'CMM_INSPECTION':
      return { machineId: 'CMM-01', vendor: undefined, spindleLoadPct: 0 };
    case 'PACKED':
      return { machineId: 'SHIP-DOCK', vendor: undefined, spindleLoadPct: 0 };
    case 'SCRAPPED':
      return { machineId: null, vendor: undefined, spindleLoadPct: 0 };
  }
}

export function advanceUnitStage(
  orders: readonly ShopPartOrder[],
  orderId: string,
  unitId: string,
  nextStage: UnitStage,
  actor: string,
  now: number,
): AdvanceStageResult {
  let updatedUnit: ShopUnit | null = null;
  let previousStage: UnitStage | null = null;

  const nextOrders = orders.map((order) => {
    if (order.orderId !== orderId) {
      return order;
    }

    const nextUnits = order.units.map((unit) => {
      if (unit.unitId !== unitId) {
        return unit;
      }
      previousStage = unit.stage;
      const routing = defaultMachineForStage(order, unit, nextStage);
      const nextUnit: ShopUnit = {
        ...unit,
        stage: nextStage,
        machineId: routing.machineId,
        vendor: routing.vendor,
        spindleLoadPct: routing.spindleLoadPct,
        actualCycleMin:
          unit.actualCycleMin === 0 && (nextStage === 'OP1_MILLING' || nextStage === 'OP2_MILLING')
            ? unit.quotedCycleMin
            : unit.actualCycleMin,
        updatedAt: now,
        version: unit.version + 1,
      };
      updatedUnit = nextUnit;
      return nextUnit;
    });

    return {
      ...order,
      status: computeOrderStatus(nextUnits),
      units: nextUnits,
    };
  });

  if (!updatedUnit || !previousStage) {
    return {
      orders: [...orders],
      updatedUnit: null,
      event: null,
    };
  }

  const channel: SyncEvent['channel'] = actor.toLowerCase().includes('kiosk')
    ? '/sync/kiosk/MILL-03'
    : '/sync/floor';

  const event = createSyncEvent(
    channel,
    actor,
    'UNIT_STAGE_CHANGED',
    `${orderId} ${unitId}: ${previousStage} -> ${nextStage} (v${(updatedUnit as ShopUnit).version})`,
    now,
  );

  return {
    orders: nextOrders,
    updatedUnit,
    event,
  };
}

function nextReworkUnitId(existingUnits: readonly ShopUnit[], baseUnitId: string): string {
  const existingIds = new Set(existingUnits.map((u) => u.unitId));
  let attempt = 1;
  while (existingIds.has(`${baseUnitId}-R${attempt}`)) {
    attempt += 1;
  }
  return `${baseUnitId}-R${attempt}`;
}

export function scrapAndSplitUnit(
  orders: readonly ShopPartOrder[],
  orderId: string,
  unitId: string,
  reason: string,
  actor: string,
  now: number,
): ScrapSplitResult {
  const targetOrder = orders.find((o) => o.orderId === orderId);
  const targetUnit = targetOrder?.units.find((u) => u.unitId === unitId);

  if (!targetOrder || !targetUnit || targetUnit.stage === 'SCRAPPED') {
    return {
      orders: [...orders],
      splitCreated: false,
      scrappedUnit: null,
      replacementUnit: null,
      routedSiblingUnitIds: [],
      slaPenaltyHours: 0,
      event: null,
    };
  }

  const replacementId = nextReworkUnitId(targetOrder.units, unitId);
  const slaPenaltyHours = 4;
  const routedSiblingUnitIds: string[] = [];

  const scrappedUnit: ShopUnit = {
    ...targetUnit,
    stage: 'SCRAPPED',
    machineId: null,
    vendor: undefined,
    spindleLoadPct: 0,
    operatorNote: `SCRAPPED: ${reason}`,
    updatedAt: now,
    version: targetUnit.version + 1,
  };

  const replacementUnit: ShopUnit = {
    unitId: replacementId,
    orderId: targetOrder.orderId,
    partId: targetOrder.partId,
    partName: targetOrder.partName,
    stage: 'STOCK_CUT',
    machineId: 'SAW-01 (Expedite)',
    quotedCycleMin: targetUnit.quotedCycleMin,
    actualCycleMin: 0,
    spindleLoadPct: 0,
    feedHoldCount: 0,
    operatorNote: `Auto-split rework replacement for ${unitId} (${reason})`,
    updatedAt: now,
    version: 1,
    parentScrapUnitId: unitId,
  };

  const nextOrders = orders.map((order) => {
    if (order.orderId !== orderId) {
      return order;
    }

    const updatedUnits = order.units.map((unit) => {
      if (unit.unitId === unitId) {
        return scrappedUnit;
      }

      // Route ready sibling units (e.g. completed DEBURR) cleanly forward to finishing vendor
      // so the rest of the batch is never held hostage by a single unit rework.
      if (unit.stage === 'DEBURR' && order.finishVendor) {
        routedSiblingUnitIds.push(unit.unitId);
        return {
          ...unit,
          stage: 'FINISHING_VENDOR' as const,
          machineId: null,
          vendor: order.finishVendor,
          spindleLoadPct: 0,
          operatorNote: `Split-lot released to ${order.finishVendor} (unblocked from ${unitId} scrap)`,
          updatedAt: now,
          version: unit.version + 1,
        };
      }

      return unit;
    });

    const unitsWithReplacement = [...updatedUnits, replacementUnit];

    return {
      ...order,
      slaHoursRemaining: Math.max(1, Number((order.slaHoursRemaining - slaPenaltyHours).toFixed(1))),
      status: computeOrderStatus(unitsWithReplacement),
      units: unitsWithReplacement,
    };
  });

  const vendorSuffix =
    routedSiblingUnitIds.length > 0 && targetOrder.finishVendor
      ? `; routed ${routedSiblingUnitIds.join(', ')} -> ${targetOrder.finishVendor}`
      : '';

  const channel: SyncEvent['channel'] = actor.toLowerCase().includes('kiosk')
    ? '/sync/kiosk/MILL-03'
    : '/sync/floor';

  const event = createSyncEvent(
    channel,
    actor,
    'UNIT_SCRAPPED_AND_SPLIT',
    `${orderId} ${unitId} SCRAPPED -> spawned ${replacementId} in STOCK_CUT${vendorSuffix} (-${slaPenaltyHours}h SLA)`,
    now,
  );

  return {
    orders: nextOrders,
    splitCreated: true,
    scrappedUnit,
    replacementUnit,
    routedSiblingUnitIds,
    slaPenaltyHours,
    event,
  };
}

export function updateUnitNoteWithLockCheck(
  orders: readonly ShopPartOrder[],
  locks: Record<string, FieldLock>,
  orderId: string,
  unitId: string,
  note: string,
  clientId: string,
  now: number,
  lockKeyOverride?: string,
): UpdateNoteResult {
  const activeLocks = pruneExpiredLocks(locks, now);
  const lockKey = lockKeyOverride ?? makeUnitFieldLockKey(orderId, unitId, 'operatorNote');
  const existingLock = activeLocks[lockKey];

  if (existingLock && existingLock.ownerClientId !== clientId) {
    return {
      ok: false,
      reason: 'LOCKED_BY_OTHER_CLIENT',
      conflictOwner: existingLock,
      orders: [...orders],
      event: null,
    };
  }

  let found = false;
  let nextVersion = 0;

  const nextOrders = orders.map((order) => {
    if (order.orderId !== orderId) {
      return order;
    }
    return {
      ...order,
      units: order.units.map((unit) => {
        if (unit.unitId !== unitId) {
          return unit;
        }
        found = true;
        nextVersion = unit.version + 1;
        return {
          ...unit,
          operatorNote: note,
          updatedAt: now,
          version: nextVersion,
        };
      }),
    };
  });

  if (!found) {
    return {
      ok: false,
      reason: 'UNIT_NOT_FOUND',
      conflictOwner: null,
      orders: [...orders],
      event: null,
    };
  }

  const actor = existingLock?.ownerLabel ?? clientId;
  const channel: SyncEvent['channel'] = actor.toLowerCase().includes('kiosk')
    ? '/sync/kiosk/MILL-03'
    : '/sync/floor';

  const event = createSyncEvent(
    channel,
    actor,
    'FIELD_UPDATED',
    `${orderId} ${unitId} operatorNote updated (v${nextVersion})`,
    now,
  );

  return {
    ok: true,
    reason: null,
    conflictOwner: null,
    orders: nextOrders,
    event,
  };
}
