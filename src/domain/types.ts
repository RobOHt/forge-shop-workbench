export type SurfaceType =
  | 'SurfaceType.PLANE'
  | 'SurfaceType.CYLINDER'
  | 'SurfaceType.FILLET'
  | 'SurfaceType.CONE'
  | 'SurfaceType.TORUS';

export type DfmSeverity = 'pass' | 'warn' | 'fail';

export type FeatureKind =
  | 'pocket'
  | 'slot'
  | 'hole'
  | 'bore'
  | 'boss'
  | 'flange'
  | 'envelope';

export interface CadFeature {
  id: string;
  faceId: string; // Matches FACE_* mesh userData in Three.js viewport
  name: string;
  kind: FeatureKind;
  surfaceType: SurfaceType;
  /** Dimensions in mm */
  diameterMm?: number;
  depthMm?: number;
  widthMm?: number;
  lengthMm?: number;
  cornerRadiusMm?: number; // 0 = physically impossible sharp vertical internal corner
  floorFilletRadiusMm?: number;
  throughHole?: boolean;
  setup: 'OP1_Z_PLUS' | 'OP2_Z_MINUS' | 'OP3_4TH_AXIS';
  /** Center position in mm (for 3D marker & toolpath visualization) */
  centerMm: [number, number, number];
  /** Box extents in mm when rectangular */
  sizeMm?: [number, number, number];
}

export interface CadPartPreset {
  id: string;
  name: string;
  fileName: string;
  sourceNote: string;
  materialId: string;
  finishId: string;
  /** Bounding box in mm [X, Y, Z] */
  bboxMm: [number, number, number];
  volumeMm3: number;
  /** Observed live quote on forgejobshop.com (USD, Standard, Qty 1) when tested */
  observedForgeQuoteUsd?: number;
  observedForgeStatus?: 'PASS' | 'TOO_BIG' | 'TOO_SMALL' | 'N/A';
  features: CadFeature[];
  /** Optional geometry mutation for 1-click Auto-Fix */
  autoFixDescription?: string;
  applyAutoFix?: () => CadPartPreset;
}

export interface DfmFinding {
  id: string;
  featureId: string;
  faceId: string;
  featureName: string;
  severity: DfmSeverity;
  code:
    | 'ENVELOPE_TOO_BIG'
    | 'ENVELOPE_TOO_SMALL'
    | 'ENVELOPE_Y_CONFLICT'
    | 'SHARP_INTERNAL_CORNER'
    | 'SLOT_REACH_EXCEEDED'
    | 'POCKET_REACH_EXCEEDED'
    | 'REACH_5XD_PENALTY'
    | 'REACH_8XD_PENALTY'
    | 'THREAD_DEPTH_EXCEEDED'
    | 'DRILL_DEPTH_EXCEEDED'
    | 'OK_3XD';
  title: string;
  detail: string;
  matchedTool?: string;
  reachRatio?: number;
  cycleTimeMultiplier: number;
  recommendation?: string;
}

export interface DfmReport {
  partId: string;
  partName: string;
  overall: DfmSeverity;
  passCount: number;
  warnCount: number;
  failCount: number;
  estimatedCycleMinutes: number;
  baseCycleMinutes: number;
  findings: DfmFinding[];
  faceSeverityMap: Record<string, DfmSeverity>;
}

export interface ThreadAnnotation {
  id: string;
  faceId: string;
  featureName: string;
  holeDiameterMm: number;
  holeDepthMm: number;
  throughHole: boolean;
  standard: 'metric' | 'imperial';
  threadSize: string; // e.g., "M6"
  threadDepthMm: number;
  flippedDirection: boolean;
  /** Computed validation state (explicit error instead of silent deselection!) */
  validation: {
    valid: boolean;
    warning?: string;
    error?: string;
    suggestedSize?: string;
    maxAllowedDepthMm?: number;
  };
}

export interface ToleranceAnnotation {
  id: string;
  faceId: string;
  featureName: string;
  nominalMm: number;
  plusMm: number;
  minusMm: number;
  method: 'standard_mill' | 'reamer' | 'bore_interpolate_mic';
  matchedReamerIn?: string;
}

export type CamOpType =
  | 'face_mill'
  | 'adaptive_pocket'
  | 'contour_finish'
  | 'slot_mill'
  | 'peck_drill'
  | 'helical_thread_mill';

export interface CamOperation {
  id: string;
  order: number;
  name: string;
  setup: 'OP1_Z_PLUS' | 'OP2_Z_MINUS' | 'OP3_4TH_AXIS';
  opType: CamOpType;
  targetFeatureId: string;
  faceId: string;
  toolId: string;
  toolLabel: string;
  toolDiameterMm: number;
  toolReachMm: number;
  toolClass: '3xD' | '5xD' | '8xD' | 'drill' | 'thread_mill' | 'face_mill';
  spindleRpm: number;
  feedMmMin: number;
  stepdownMm: number;
  stepoverPct: number;
  enabled: boolean;
  estimatedMinutes: number;
  mrrCm3Min: number;
  warning?: string;
}

/* ==================== LIVE-SYNC & UNIT-LEVEL FLOOR ==================== */

export type UnitStage =
  | 'STOCK_CUT'
  | 'OP1_MILLING'
  | 'OP2_MILLING'
  | 'DEBURR'
  | 'FINISHING_VENDOR'
  | 'CMM_INSPECTION'
  | 'PACKED'
  | 'SCRAPPED';

export type OrderStatus = 'REVIEW' | 'BACKLOG' | 'DOING' | 'SHIPPED' | 'COMPLETE';

export interface ShopUnit {
  unitId: string; // e.g., "U1", "U4-R1" (rework replacement)
  orderId: string;
  partId: string;
  partName: string;
  stage: UnitStage;
  machineId: string | null; // e.g., "MILL-03 (RM-2)"
  vendor?: 'ISO Anodizing' | 'West Tech' | 'Ampere Finishing' | 'EN Technologies';
  quotedCycleMin: number;
  actualCycleMin: number;
  spindleLoadPct: number;
  feedHoldCount: number;
  operatorNote: string;
  updatedAt: number;
  version: number;
  parentScrapUnitId?: string;
}

export interface ShopPartOrder {
  orderId: string;
  customer: string;
  isReservedMachine: boolean;
  reservedMachineId?: string;
  partId: string;
  partName: string;
  materialId: string;
  finishLabel: string;
  finishVendor?: 'ISO Anodizing' | 'West Tech' | 'Ampere Finishing' | 'EN Technologies';
  qtyOrdered: number;
  slaHoursRemaining: number;
  status: OrderStatus;
  units: ShopUnit[];
}

export interface FieldLock {
  lockKey: string; // e.g., "unit:U4:operatorNote"
  ownerClientId: string;
  ownerLabel: string;
  acquiredAt: number;
  expiresAt: number;
}

export interface SyncEvent {
  id: string;
  timestamp: number;
  channel: '/sync/floor' | '/sync/kiosk/MILL-03' | '/locks';
  actor: string;
  type:
    | 'LOCK_ACQUIRED'
    | 'LOCK_RELEASED'
    | 'LOCK_PREEMPTED'
    | 'UNIT_STAGE_CHANGED'
    | 'UNIT_SCRAPPED_AND_SPLIT'
    | 'FIELD_UPDATED'
    | 'HEARTBEAT'
    | 'DISCONNECTED'
    | 'RECONNECTED';
  summary: string;
}

/* ==================== SHOP BRAIN AGENTS ==================== */

export type AgentTimescale = 'seconds_minutes' | 'hours' | 'days_weeks';

export interface AgentRecommendation {
  id: string;
  agent: 'watchdog' | 'sla_auditor' | 'drift_analyst';
  timescale: AgentTimescale;
  severity: 'info' | 'warn' | 'critical';
  title: string;
  evidence: string;
  proposedAction: string;
  status: 'pending' | 'approved' | 'rejected';
  impactSummary: string;
  createdAt: number;
  /** Structured diff payload for 1-click approval */
  actionPayload?: {
    kind: 'RESCHEDULE_TO_MACHINE' | 'FLAG_TOOL_CHANGE' | 'UPDATE_QUOTE_MULTIPLIER' | 'EXPEDITE_FINISHING_BATCH';
    targetId: string;
    detail: string;
    slaHoursRecovered?: number;
  };
}

export interface ProcessDriftRow {
  material: string;
  toolClass: '3xD' | '5xD' | '8xD';
  completedUnits: number;
  avgQuotedMin: number;
  avgActualMin: number;
  driftPct: number;
  suggestedMultiplier: number;
}
