import {
  ALL_FLAT_ENDMILLS,
  FORGE_FLAT_ENDMILLS_3XD,
  FORGE_FLAT_ENDMILLS_5XD,
  FORGE_FLAT_ENDMILLS_8XD,
  getMaterialById,
  type EndmillSpec,
} from './forgeToolLibrary';
import { CAD_PRESETS } from './presets';
import { suggestMetricThread } from './dfmEngine';
import type {
  CadFeature,
  CadPartPreset,
  CamOperation,
  CamOpType,
  DfmReport,
} from './types';

export interface ToolpathSegment {
  opId: string;
  opType: CamOpType;
  points: [number, number, number][];
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function round3(n: number): number {
  return Math.round(n * 1000) / 1000;
}

function findFeatureContext(
  targetFeatureId: string,
  part?: CadPartPreset,
): CadFeature | undefined {
  if (part) {
    const direct = part.features.find((f) => f.id === targetFeatureId);
    if (direct) return direct;
  }
  for (const preset of CAD_PRESETS) {
    const found = preset.features.find((f) => f.id === targetFeatureId);
    if (found) return found;
  }
  return undefined;
}

function selectFlatEndmillForFeature(
  maxDiameterMm: number,
  depthMm: number,
): EndmillSpec {
  const search = (list: EndmillSpec[]) =>
    list
      .filter((t) => t.diameterMm <= maxDiameterMm + 0.005 && t.reachMm >= depthMm - 0.01)
      .sort((a, b) => b.diameterMm - a.diameterMm)[0];

  const exact =
    search(FORGE_FLAT_ENDMILLS_3XD) ??
    search(FORGE_FLAT_ENDMILLS_5XD) ??
    search(FORGE_FLAT_ENDMILLS_8XD);

  if (exact) return exact;

  // Fallback to largest 8xD endmill within diameter (will emit CAM warning)
  const fitting = FORGE_FLAT_ENDMILLS_8XD.filter(
    (t) => t.diameterMm <= maxDiameterMm + 0.005,
  ).sort((a, b) => b.diameterMm - a.diameterMm)[0];

  return fitting ?? FORGE_FLAT_ENDMILLS_8XD[0];
}

function recommendedRpm(sfm: number, diameterMm: number): number {
  const safeDia = Math.max(diameterMm, 0.79);
  const raw = Math.round((sfm * 304.8) / (Math.PI * safeDia));
  return Math.max(1200, Math.min(15000, raw));
}

function getToolClassMultiplier(toolClass: CamOperation['toolClass']): number {
  if (toolClass === '8xD') return 0.52;
  if (toolClass === '5xD') return 0.74;
  return 1.0;
}

export function recalculateCamOp(
  op: CamOperation,
  materialId: string,
  part?: CadPartPreset,
  resetRpm = false,
): CamOperation {
  const mat = getMaterialById(materialId);
  const matchedEndmill = ALL_FLAT_ENDMILLS.find((t) => t.id === op.toolId);

  const toolDiameterMm = matchedEndmill ? matchedEndmill.diameterMm : op.toolDiameterMm;
  const toolReachMm = matchedEndmill ? matchedEndmill.reachMm : op.toolReachMm;
  const toolClass: CamOperation['toolClass'] = matchedEndmill
    ? (matchedEndmill.series as '3xD' | '5xD' | '8xD')
    : op.toolClass;
  const toolLabel = matchedEndmill
    ? `${matchedEndmill.series} ${matchedEndmill.fractional} Flat (Ø${matchedEndmill.diameterMm}mm)`
    : op.toolLabel;
  const flutes = matchedEndmill
    ? matchedEndmill.flutes
    : op.opType === 'face_mill'
      ? 5
      : op.opType === 'peck_drill'
        ? 2
        : 3;

  const toolDiameterChanged =
    matchedEndmill !== undefined && Math.abs(matchedEndmill.diameterMm - op.toolDiameterMm) > 0.01;

  const spindleRpm =
    resetRpm || toolDiameterChanged || op.spindleRpm <= 0
      ? recommendedRpm(mat.sfm, toolDiameterMm)
      : Math.max(500, Math.min(24000, Math.round(op.spindleRpm)));

  const reachDerate = getToolClassMultiplier(toolClass);
  const baseChipLoadMm =
    op.opType === 'face_mill'
      ? 0.09
      : op.opType === 'peck_drill'
        ? Math.max(0.018, toolDiameterMm * 0.012)
        : op.opType === 'helical_thread_mill'
          ? 0.025
          : Math.min(0.075, Math.max(0.008, toolDiameterMm * 0.009));

  const chipLoad = baseChipLoadMm * mat.machinabilityFactor * reachDerate;
  const feedMmMin = Math.max(40, Math.round(spindleRpm * flutes * chipLoad));

  const safeStepdown = Math.max(0.1, op.stepdownMm);
  const safeStepover = Math.max(5, Math.min(100, op.stepoverPct));

  let mrrCm3Min: number;
  if (op.opType === 'peck_drill') {
    const areaMm2 = Math.PI * (toolDiameterMm / 2) ** 2;
    mrrCm3Min = round2((areaMm2 * feedMmMin) / 1000);
  } else {
    const aeMm = toolDiameterMm * (safeStepover / 100);
    mrrCm3Min = round2((safeStepdown * aeMm * feedMmMin) / 1000);
  }

  // Estimate removal volume for operation duration
  const feature = findFeatureContext(op.targetFeatureId, part);
  let volumeMm3 = 4500;
  if (op.opType === 'face_mill' && part) {
    volumeMm3 = part.bboxMm[0] * part.bboxMm[1] * 1.2;
  } else if (feature) {
    if (feature.kind === 'pocket' || feature.kind === 'slot') {
      volumeMm3 =
        (feature.lengthMm ?? 20) * (feature.widthMm ?? 10) * (feature.depthMm ?? 10);
    } else if (feature.kind === 'hole' || feature.kind === 'bore') {
      const r = (feature.diameterMm ?? 6) / 2;
      volumeMm3 = Math.PI * r * r * (feature.depthMm ?? 12);
    } else if (feature.sizeMm) {
      volumeMm3 = feature.sizeMm[0] * feature.sizeMm[1] * 1.5;
    }
  }

  const cutMinutes = mrrCm3Min > 0 ? volumeMm3 / 1000 / mrrCm3Min : 1.0;
  const overheadMin =
    op.opType === 'peck_drill' ? 0.35 : op.opType === 'helical_thread_mill' ? 0.45 : 0.65;
  const reachPenalty = toolClass === '8xD' ? 1.45 : toolClass === '5xD' ? 1.2 : 1.0;
  const estimatedMinutes = round2(Math.max(0.25, cutMinutes * reachPenalty + overheadMin));

  // Collision, reach, and cutting parameter warnings
  const warnings: string[] = [];
  if (feature) {
    const featDepth = feature.depthMm ?? 0;
    if (
      op.opType !== 'face_mill' &&
      featDepth > 0 &&
      toolReachMm < featDepth - 0.05
    ) {
      warnings.push(
        `Holder collision: tool reach (${toolReachMm.toFixed(1)}mm) < feature depth (${featDepth.toFixed(1)}mm).`,
      );
    }

    if (feature.kind === 'slot' && feature.widthMm && toolDiameterMm > feature.widthMm + 0.02) {
      warnings.push(
        `Overcut risk: tool Ø${toolDiameterMm.toFixed(2)}mm > slot width ${feature.widthMm.toFixed(2)}mm.`,
      );
    }

    if (feature.kind === 'pocket') {
      if (feature.widthMm && toolDiameterMm > feature.widthMm + 0.02) {
        warnings.push(
          `Tool Ø${toolDiameterMm.toFixed(2)}mm exceeds pocket width ${feature.widthMm.toFixed(2)}mm.`,
        );
      }
      if (feature.cornerRadiusMm !== undefined) {
        if (feature.cornerRadiusMm <= 0) {
          warnings.push(
            `Pocket has R0.00mm sharp corners — Ø${toolDiameterMm.toFixed(2)}mm cutter leaves R${(
              toolDiameterMm / 2
            ).toFixed(2)}mm uncut corner radii.`,
          );
        } else if (toolDiameterMm > feature.cornerRadiusMm * 2 + 0.05) {
          warnings.push(
            `Tool radius R${(toolDiameterMm / 2).toFixed(2)}mm > pocket corner R${feature.cornerRadiusMm.toFixed(2)}mm (leaves uncut corner stock).`,
          );
        }
      }
    }

    if (
      (feature.kind === 'bore' || feature.kind === 'hole') &&
      op.opType !== 'peck_drill' &&
      op.opType !== 'helical_thread_mill' &&
      feature.diameterMm &&
      toolDiameterMm >= feature.diameterMm - 0.2
    ) {
      warnings.push(
        `Endmill Ø${toolDiameterMm.toFixed(2)}mm is too large to helically interpolate Ø${feature.diameterMm.toFixed(2)}mm bore.`,
      );
    }
  }

  if (op.opType !== 'face_mill' && safeStepdown > toolDiameterMm * 1.5) {
    warnings.push(
      `Aggressive axial DOC (${safeStepdown.toFixed(2)}mm > 1.5×D): risk of chatter/tool breakage.`,
    );
  }
  if (spindleRpm > 15000) {
    warnings.push(`Spindle ${spindleRpm} RPM exceeds standard 15,000 RPM Haas VF-class spindle.`);
  }

  return {
    ...op,
    toolLabel,
    toolDiameterMm,
    toolReachMm,
    toolClass,
    spindleRpm,
    feedMmMin,
    stepdownMm: safeStepdown,
    stepoverPct: safeStepover,
    estimatedMinutes,
    mrrCm3Min,
    warning: warnings.length > 0 ? warnings.join(' ') : undefined,
  };
}

export function generateInitialCamPlan(
  part: CadPartPreset,
  _dfm: DfmReport,
): CamOperation[] {
  const ops: CamOperation[] = [];
  let order = 1;

  const primaryBody =
    part.features.find((f) => f.kind === 'flange' || f.kind === 'envelope') ??
    part.features[0];

  if (primaryBody) {
    ops.push(
      recalculateCamOp(
        {
          id: `cam-op-${order}`,
          order,
          name: 'Face Mill Top Datum',
          setup: 'OP1_Z_PLUS',
          opType: 'face_mill',
          targetFeatureId: primaryBody.id,
          faceId: primaryBody.faceId,
          toolId: 'fm-2in-5fl',
          toolLabel: '2.0" Indexable Face Mill (Ø50.8mm)',
          toolDiameterMm: 50.8,
          toolReachMm: 40.0,
          toolClass: 'face_mill',
          spindleRpm: 0,
          feedMmMin: 0,
          stepdownMm: 1.0,
          stepoverPct: 68,
          enabled: true,
          estimatedMinutes: 0,
          mrrCm3Min: 0,
        },
        part.materialId,
        part,
        true,
      ),
    );
    order += 1;
  }

  // Order setups cleanly: OP1 -> OP2 -> OP3
  const setupRank: Record<CadFeature['setup'], number> = {
    OP1_Z_PLUS: 0,
    OP2_Z_MINUS: 1,
    OP3_4TH_AXIS: 2,
  };

  const sortedFeatures = [...part.features]
    .filter((f) => f.kind !== 'flange' && f.kind !== 'envelope' && f.kind !== 'boss')
    .sort((a, b) => setupRank[a.setup] - setupRank[b.setup]);

  for (const feature of sortedFeatures) {
    if (feature.kind === 'pocket') {
      const depth = feature.depthMm ?? 10;
      const maxDia = Math.min(
        feature.widthMm ?? 20,
        feature.lengthMm ?? 20,
        feature.cornerRadiusMm && feature.cornerRadiusMm > 0
          ? feature.cornerRadiusMm * 2
          : 6.35,
      );
      const tool = selectFlatEndmillForFeature(maxDia, depth);
      const ap =
        tool.series === '8xD'
          ? round2(tool.diameterMm * 0.25)
          : tool.series === '5xD'
            ? round2(tool.diameterMm * 0.45)
            : round2(tool.diameterMm * 0.8);

      ops.push(
        recalculateCamOp(
          {
            id: `cam-op-${order}`,
            order,
            name: `Adaptive Clear: ${feature.name}`,
            setup: feature.setup,
            opType: 'adaptive_pocket',
            targetFeatureId: feature.id,
            faceId: feature.faceId,
            toolId: tool.id,
            toolLabel: `${tool.series} ${tool.fractional} Flat (Ø${tool.diameterMm}mm)`,
            toolDiameterMm: tool.diameterMm,
            toolReachMm: tool.reachMm,
            toolClass: tool.series as '3xD' | '5xD' | '8xD',
            spindleRpm: 0,
            feedMmMin: 0,
            stepdownMm: Math.max(0.4, ap),
            stepoverPct: tool.series === '8xD' ? 18 : 28,
            enabled: true,
            estimatedMinutes: 0,
            mrrCm3Min: 0,
          },
          part.materialId,
          part,
          true,
        ),
      );
      order += 1;
    } else if (feature.kind === 'slot') {
      const depth = feature.depthMm ?? 10;
      const width = feature.widthMm ?? 3.2;
      const tool = selectFlatEndmillForFeature(width, depth);
      ops.push(
        recalculateCamOp(
          {
            id: `cam-op-${order}`,
            order,
            name: `Slot Mill: ${feature.name}`,
            setup: feature.setup,
            opType: 'slot_mill',
            targetFeatureId: feature.id,
            faceId: feature.faceId,
            toolId: tool.id,
            toolLabel: `${tool.series} ${tool.fractional} Flat (Ø${tool.diameterMm}mm)`,
            toolDiameterMm: tool.diameterMm,
            toolReachMm: tool.reachMm,
            toolClass: tool.series as '3xD' | '5xD' | '8xD',
            spindleRpm: 0,
            feedMmMin: 0,
            stepdownMm: Math.max(0.25, round2(tool.diameterMm * 0.3)),
            stepoverPct: 100,
            enabled: true,
            estimatedMinutes: 0,
            mrrCm3Min: 0,
          },
          part.materialId,
          part,
          true,
        ),
      );
      order += 1;
    } else if (feature.kind === 'bore') {
      const dia = feature.diameterMm ?? 16;
      const depth = feature.depthMm ?? 15;
      const tool = selectFlatEndmillForFeature(dia * 0.75, depth);
      ops.push(
        recalculateCamOp(
          {
            id: `cam-op-${order}`,
            order,
            name: `Helical Bore: ${feature.name}`,
            setup: feature.setup,
            opType: 'contour_finish',
            targetFeatureId: feature.id,
            faceId: feature.faceId,
            toolId: tool.id,
            toolLabel: `${tool.series} ${tool.fractional} Flat (Ø${tool.diameterMm}mm)`,
            toolDiameterMm: tool.diameterMm,
            toolReachMm: tool.reachMm,
            toolClass: tool.series as '3xD' | '5xD' | '8xD',
            spindleRpm: 0,
            feedMmMin: 0,
            stepdownMm: Math.max(0.5, round2(tool.diameterMm * 0.35)),
            stepoverPct: 22,
            enabled: true,
            estimatedMinutes: 0,
            mrrCm3Min: 0,
          },
          part.materialId,
          part,
          true,
        ),
      );
      order += 1;
    } else if (feature.kind === 'hole') {
      const dia = feature.diameterMm ?? 5.0;
      const depth = feature.depthMm ?? 10.0;
      const threadSpec = suggestMetricThread(dia);
      ops.push(
        recalculateCamOp(
          {
            id: `cam-op-${order}`,
            order,
            name: `Peck Drill: ${feature.name}`,
            setup: feature.setup,
            opType: 'peck_drill',
            targetFeatureId: feature.id,
            faceId: feature.faceId,
            toolId: `drill-${dia.toFixed(1)}mm`,
            toolLabel: `Ø${dia.toFixed(1)}mm Carbide Drill (8xD)`,
            toolDiameterMm: dia,
            toolReachMm: round2(dia * 8),
            toolClass: 'drill',
            spindleRpm: 0,
            feedMmMin: 0,
            stepdownMm: Math.max(1.0, round2(dia * 0.75)),
            stepoverPct: 100,
            enabled: true,
            estimatedMinutes: 0,
            mrrCm3Min: 0,
          },
          part.materialId,
          part,
          true,
        ),
      );
      order += 1;

      if (threadSpec && (feature.throughHole || depth <= threadSpec.maxDepthMm)) {
        ops.push(
          recalculateCamOp(
            {
              id: `cam-op-${order}`,
              order,
              name: `Thread Mill (${threadSpec.size}): ${feature.name}`,
              setup: feature.setup,
              opType: 'helical_thread_mill',
              targetFeatureId: feature.id,
              faceId: feature.faceId,
              toolId: `tm-${threadSpec.size.toLowerCase()}`,
              toolLabel: `${threadSpec.size} Solid Carbide Thread Mill`,
              toolDiameterMm: round2(threadSpec.tapDrillMm * 0.72),
              toolReachMm: threadSpec.maxDepthMm,
              toolClass: 'thread_mill',
              spindleRpm: 0,
              feedMmMin: 0,
              stepdownMm: threadSpec.pitchMm,
              stepoverPct: 15,
              enabled: true,
              estimatedMinutes: 0,
              mrrCm3Min: 0,
            },
            part.materialId,
            part,
            true,
          ),
        );
        order += 1;
      }
    }
  }

  return ops;
}

export function generateToolpathSegments(
  part: CadPartPreset,
  ops: CamOperation[],
): ToolpathSegment[] {
  const segments: ToolpathSegment[] = [];
  const [bx, by, bz] = part.bboxMm;
  const clearZ = round2(bz + 10);

  for (const op of ops) {
    if (!op.enabled) continue;
    const feature = part.features.find((f) => f.id === op.targetFeatureId);
    const points: [number, number, number][] = [];

    if (op.opType === 'face_mill') {
      const stepY = Math.max(8, Math.min(by / 2, op.toolDiameterMm * (op.stepoverPct / 100)));
      const passZ = round2(bz + 0.4);
      const startX = -bx / 2 - 8;
      const endX = bx / 2 + 8;
      let y = -by / 2 + 6;
      let dir = 1;
      points.push([startX, y, clearZ]);
      points.push([startX, y, passZ]);
      let guard = 0;
      while (y <= by / 2 - 2 && guard < 16) {
        points.push([dir > 0 ? endX : startX, round2(y), passZ]);
        y += stepY;
        if (y <= by / 2 - 2) {
          points.push([dir > 0 ? endX : startX, round2(y), passZ]);
        }
        dir *= -1;
        guard += 1;
      }
      const last = points[points.length - 1];
      points.push([last[0], last[1], clearZ]);
    } else if (op.opType === 'adaptive_pocket' && feature) {
      const [cx, cy, cz] = feature.centerMm;
      const sx = feature.sizeMm?.[0] ?? feature.lengthMm ?? 20;
      const sy = feature.sizeMm?.[1] ?? feature.widthMm ?? 20;
      const depth = feature.depthMm ?? feature.sizeMm?.[2] ?? 10;
      const topZ = round2(cz + depth / 2);
      const rTool = Math.min(Math.min(sx, sy) * 0.35, op.toolDiameterMm / 2);
      const hx = Math.max(1.5, sx / 2 - rTool);
      const hy = Math.max(1.5, sy / 2 - rTool);

      const levelCount = Math.max(1, Math.min(5, Math.ceil(depth / Math.max(op.stepdownMm, 1))));
      points.push([cx, cy, clearZ]);
      for (let i = 1; i <= levelCount; i += 1) {
        const z = round2(topZ - (depth * i) / levelCount);
        // Inner ring then outer wall contour
        const ix = hx * 0.45;
        const iy = hy * 0.45;
        points.push([round2(cx - ix), round2(cy - iy), z]);
        points.push([round2(cx + ix), round2(cy - iy), z]);
        points.push([round2(cx + ix), round2(cy + iy), z]);
        points.push([round2(cx - ix), round2(cy + iy), z]);
        points.push([round2(cx - hx), round2(cy - hy), z]);
        points.push([round2(cx + hx), round2(cy - hy), z]);
        points.push([round2(cx + hx), round2(cy + hy), z]);
        points.push([round2(cx - hx), round2(cy + hy), z]);
        points.push([round2(cx - hx), round2(cy - hy), z]);
      }
      points.push([cx, cy, clearZ]);
    } else if (op.opType === 'slot_mill' && feature) {
      const [cx, cy, cz] = feature.centerMm;
      const sx = feature.sizeMm?.[0] ?? feature.lengthMm ?? 12;
      const depth = feature.depthMm ?? feature.sizeMm?.[2] ?? 10;
      const topZ = round2(cz + depth / 2);
      const halfSpan = Math.max(1, sx / 2 - op.toolDiameterMm / 2);
      const levelCount = Math.max(2, Math.min(6, Math.ceil(depth / Math.max(op.stepdownMm, 0.5))));

      points.push([round2(cx - halfSpan), cy, clearZ]);
      for (let i = 1; i <= levelCount; i += 1) {
        const z = round2(topZ - (depth * i) / levelCount);
        const startX = i % 2 === 1 ? cx - halfSpan : cx + halfSpan;
        const endX = i % 2 === 1 ? cx + halfSpan : cx - halfSpan;
        points.push([round2(startX), cy, z]);
        points.push([round2(endX), cy, z]);
      }
      points.push([cx, cy, clearZ]);
    } else if ((op.opType === 'contour_finish' || op.opType === 'helical_thread_mill') && feature) {
      const [cx, cy, cz] = feature.centerMm;
      const dia = feature.diameterMm ?? 12;
      const depth = feature.depthMm ?? 12;
      const orbitR = Math.max(0.5, (dia - op.toolDiameterMm) / 2);
      const turns = op.opType === 'helical_thread_mill' ? 3 : Math.max(2, Math.min(5, Math.ceil(depth / Math.max(op.stepdownMm, 1.5))));
      const stepsPerTurn = 12;

      if (feature.setup === 'OP3_4TH_AXIS') {
        const sign = cy >= 0 ? 1 : -1;
        const outerY = sign * (by / 2 + 8);
        const entryY = sign * (by / 2);
        const endY = entryY - sign * depth;
        points.push([cx, outerY, cz]);
        for (let s = 0; s <= turns * stepsPerTurn; s += 1) {
          const frac = s / (turns * stepsPerTurn);
          const angle = frac * turns * Math.PI * 2;
          const y = round2(entryY + (endY - entryY) * frac);
          points.push([
            round2(cx + Math.cos(angle) * orbitR),
            y,
            round2(cz + Math.sin(angle) * orbitR),
          ]);
        }
        points.push([cx, outerY, cz]);
      } else {
        const topZ = round2(cz + depth / 2);
        const botZ = round2(cz - depth / 2);
        points.push([cx, cy, clearZ]);
        for (let s = 0; s <= turns * stepsPerTurn; s += 1) {
          const frac = s / (turns * stepsPerTurn);
          const angle = frac * turns * Math.PI * 2;
          const z = round2(topZ + (botZ - topZ) * frac);
          points.push([
            round2(cx + Math.cos(angle) * orbitR),
            round2(cy + Math.sin(angle) * orbitR),
            z,
          ]);
        }
        points.push([cx, cy, clearZ]);
      }
    } else if (op.opType === 'peck_drill' && feature) {
      const [cx, cy, cz] = feature.centerMm;
      const depth = feature.depthMm ?? 10;
      if (feature.setup === 'OP3_4TH_AXIS') {
        const sign = cy >= 0 ? 1 : -1;
        const outerY = sign * (by / 2 + 10);
        const startY = sign * (by / 2);
        const botY = startY - sign * depth;
        points.push([cx, outerY, cz]);
        points.push([cx, round2((startY + botY) / 2), cz]);
        points.push([cx, round2(startY + sign * 2), cz]);
        points.push([cx, round2(botY), cz]);
        points.push([cx, outerY, cz]);
      } else {
        const topZ = round2(cz + depth / 2);
        const botZ = round2(cz - depth / 2);
        points.push([cx, cy, clearZ]);
        points.push([cx, cy, round2(topZ - depth * 0.5)]);
        points.push([cx, cy, round2(topZ + 2)]);
        points.push([cx, cy, botZ]);
        points.push([cx, cy, clearZ]);
      }
    }

    if (points.length >= 2) {
      segments.push({ opId: op.id, opType: op.opType, points });
    }
  }

  return segments;
}

export function generateGcode(part: CadPartPreset, ops: CamOperation[]): string {
  const mat = getMaterialById(part.materialId);
  const enabledOps = ops.filter((o) => o.enabled);
  const totalMin = round2(enabledOps.reduce((sum, o) => sum + o.estimatedMinutes, 0));
  const [bx, by, bz] = part.bboxMm;

  const lines: string[] = [
    '%',
    `O1001 (${part.fileName.replace(/[^A-Za-z0-9._-]/g, '_').toUpperCase()})`,
    `(FORGE AUTOMATION CAM POST - HAAS / FANUC 3+1 AXIS)`,
    `(PART: ${part.name.toUpperCase()} | BBOX: ${bx} x ${by} x ${bz} MM)`,
    `(MATERIAL: ${mat.label.toUpperCase()} | OPS: ${enabledOps.length} | EST CYCLE: ${totalMin.toFixed(2)} MIN)`,
    'G90 G17 G21 G40 G49 G80 G54',
    '',
  ];

  enabledOps.forEach((op, index) => {
    const toolNum = index + 1;
    const feature = part.features.find((f) => f.id === op.targetFeatureId);
    const [cx, cy, cz] = feature?.centerMm ?? [0, 0, bz / 2];
    const depth = feature?.depthMm ?? 10;
    const topZ = round3(Math.min(bz, cz + depth / 2));
    const botZ = round3(Math.max(0, topZ - depth));

    lines.push(`(OP ${op.order}: ${op.name.toUpperCase()})`);
    lines.push(`(SETUP: ${op.setup} | TOOL: ${op.toolLabel} | MRR: ${op.mrrCm3Min} CM3/MIN)`);
    if (op.warning) {
      lines.push(`(*** CAM WARNING: ${op.warning.toUpperCase()} ***)`);
    }
    if (op.setup === 'OP3_4TH_AXIS') {
      lines.push(`G00 A${cy >= 0 ? '90.000' : '-90.000'} (INDEX 4TH AXIS)`);
    } else if (op.setup === 'OP2_Z_MINUS') {
      lines.push('M00 (FLIP PART TO OP2 Z- DATUM)');
    }

    lines.push(`T${toolNum.toString().padStart(2, '0')} M06`);
    lines.push(`S${op.spindleRpm} M03`);
    lines.push('M08');
    lines.push(`G00 G90 G54 X${round3(cx)} Y${round3(cy)}`);
    lines.push(`G43 H${toolNum.toString().padStart(2, '0')} Z${round3(bz + 15)}`);

    if (op.opType === 'face_mill') {
      const startX = round3(-bx / 2 - 12);
      const endX = round3(bx / 2 + 12);
      const y1 = round3(-by / 4);
      const y2 = round3(by / 4);
      lines.push(`G00 X${startX} Y${y1}`);
      lines.push(`G01 Z${round3(bz)} F${Math.round(op.feedMmMin * 0.5)}`);
      lines.push(`G01 X${endX} F${op.feedMmMin}`);
      lines.push(`G01 Y${y2}`);
      lines.push(`G01 X${startX}`);
    } else if (op.opType === 'peck_drill') {
      const peckQ = round3(Math.max(1.0, op.stepdownMm));
      lines.push(
        `G83 X${round3(cx)} Y${round3(cy)} Z${botZ} R${round3(topZ + 3)} Q${peckQ} F${op.feedMmMin}`,
      );
      lines.push('G80');
    } else if (op.opType === 'slot_mill') {
      const span = Math.max(1, (feature?.lengthMm ?? 12) / 2 - op.toolDiameterMm / 2);
      const x1 = round3(cx - span);
      const x2 = round3(cx + span);
      const passes = Math.max(1, Math.min(4, Math.ceil(depth / Math.max(op.stepdownMm, 0.5))));
      lines.push(`G00 X${x1} Y${round3(cy)}`);
      for (let p = 1; p <= passes; p += 1) {
        const zLvl = round3(topZ - (depth * p) / passes);
        lines.push(`G01 Z${zLvl} F${Math.round(op.feedMmMin * 0.4)}`);
        lines.push(`G01 X${p % 2 === 1 ? x2 : x1} F${op.feedMmMin}`);
      }
    } else if (op.opType === 'contour_finish' || op.opType === 'helical_thread_mill') {
      const dia = feature?.diameterMm ?? 12;
      const orbitR = round3(Math.max(0.4, (dia - op.toolDiameterMm) / 2));
      lines.push(`G01 Z${round3(topZ + 1)} F${Math.round(op.feedMmMin * 0.5)}`);
      lines.push(`G01 X${round3(cx + orbitR)} Y${round3(cy)} F${op.feedMmMin}`);
      lines.push(`G03 I${round3(-orbitR)} J0.000 Z${botZ} F${op.feedMmMin}`);
      lines.push(`G03 I${round3(-orbitR)} J0.000 (SPRING FINISH PASS)`);
      lines.push(`G01 X${round3(cx)} Y${round3(cy)}`);
    } else {
      // Adaptive pocket
      const sx = feature?.sizeMm?.[0] ?? feature?.lengthMm ?? 20;
      const sy = feature?.sizeMm?.[1] ?? feature?.widthMm ?? 20;
      const hx = round3(Math.max(1, sx / 2 - op.toolDiameterMm / 2));
      const hy = round3(Math.max(1, sy / 2 - op.toolDiameterMm / 2));
      const passes = Math.max(1, Math.min(4, Math.ceil(depth / Math.max(op.stepdownMm, 1.0))));
      for (let p = 1; p <= passes; p += 1) {
        const zLvl = round3(topZ - (depth * p) / passes);
        lines.push(`G01 X${round3(cx - hx)} Y${round3(cy - hy)} Z${zLvl} F${Math.round(op.feedMmMin * 0.55)}`);
        lines.push(`G01 X${round3(cx + hx)} F${op.feedMmMin}`);
        lines.push(`G01 Y${round3(cy + hy)}`);
        lines.push(`G01 X${round3(cx - hx)}`);
        lines.push(`G01 Y${round3(cy - hy)}`);
      }
    }

    lines.push(`G00 Z${round3(bz + 25)}`);
    lines.push('M09');
    lines.push('M05');
    lines.push('');
  });

  lines.push('G28 G91 Z0.');
  lines.push('G90');
  lines.push('M30');
  lines.push('%');

  return lines.join('\n');
}
