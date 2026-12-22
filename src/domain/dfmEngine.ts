import {
  FORGE_DRILL_RANGE,
  FORGE_ENVELOPE,
  FORGE_FLAT_ENDMILLS_3XD,
  FORGE_FLAT_ENDMILLS_5XD,
  FORGE_FLAT_ENDMILLS_8XD,
  FORGE_METRIC_THREAD_MILLS,
  FORGE_REAMER_RANGE,
  getMaterialById,
  type EndmillSpec,
  type MetricThreadSpec,
} from './forgeToolLibrary';
import type {
  CadFeature,
  CadPartPreset,
  DfmFinding,
  DfmReport,
  DfmSeverity,
  ThreadAnnotation,
  ToleranceAnnotation,
} from './types';

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function mmToInStr(mm: number): string {
  return `${(mm / 25.4).toFixed(2)}"`;
}

function worstSeverity(a: DfmSeverity | undefined, b: DfmSeverity): DfmSeverity {
  const rank: Record<DfmSeverity, number> = { pass: 0, warn: 1, fail: 2 };
  if (!a) return b;
  return rank[b] > rank[a] ? b : a;
}

function formatEndmill(tool: EndmillSpec): string {
  return `${tool.series} ${tool.fractional} Flat (Ø${tool.diameterMm.toFixed(2)}mm, ${tool.reachMm.toFixed(1)}mm reach)`;
}

function pickBestEndmill(
  catalog: EndmillSpec[],
  maxDiameterMm: number,
  requiredDepthMm: number,
): EndmillSpec | null {
  const candidates = catalog
    .filter((t) => t.diameterMm <= maxDiameterMm + 0.005 && t.reachMm >= requiredDepthMm - 0.01)
    .sort((a, b) => b.diameterMm - a.diameterMm);
  return candidates[0] ?? null;
}

function largestToolWithinDiameter(
  catalog: EndmillSpec[],
  maxDiameterMm: number,
): EndmillSpec | null {
  const candidates = catalog
    .filter((t) => t.diameterMm <= maxDiameterMm + 0.005)
    .sort((a, b) => b.diameterMm - a.diameterMm);
  return candidates[0] ?? null;
}

export function checkEnvelopeFindings(
  bboxMm: [number, number, number],
  targetFeatureId: string,
  targetFaceId: string,
  targetName: string,
): DfmFinding[] {
  const sorted = [...bboxMm].sort((a, b) => b - a) as [number, number, number];
  const [lenMm, widMm, hgtMm] = sorted;
  const [maxX, maxSubmitY, maxZ] = FORGE_ENVELOPE.submitErrorMaxMm;
  const [, maxAboutY] = FORGE_ENVELOPE.aboutMaxMm;
  const minDim = FORGE_ENVELOPE.minMm[0];

  const findings: DfmFinding[] = [];

  if (hgtMm < minDim) {
    findings.push({
      id: `dfm-env-small-${targetFeatureId}`,
      featureId: targetFeatureId,
      faceId: targetFaceId,
      featureName: targetName,
      severity: 'fail',
      code: 'ENVELOPE_TOO_SMALL',
      title: 'Part Below Minimum Workholding Envelope',
      detail: `Minimum dimension ${hgtMm.toFixed(2)}mm (${mmToInStr(hgtMm)}) is below Forge's 0.125" (3.18mm) minimum stock envelope.`,
      cycleTimeMultiplier: 1.0,
      recommendation: 'Increase minimum stock thickness to >= 3.2mm (0.125") or design carrier tabs.',
    });
    return findings;
  }

  if (lenMm > maxX || widMm > maxSubmitY || hgtMm > maxZ) {
    const violations: string[] = [];
    if (lenMm > maxX) violations.push(`X=${lenMm.toFixed(1)}mm (${mmToInStr(lenMm)}) > 24.00" (609.6mm)`);
    if (widMm > maxSubmitY) violations.push(`Y=${widMm.toFixed(1)}mm (${mmToInStr(widMm)}) > 14.00" (355.6mm)`);
    if (hgtMm > maxZ) violations.push(`Z=${hgtMm.toFixed(1)}mm (${mmToInStr(hgtMm)}) > 4.00" (101.6mm)`);

    findings.push({
      id: `dfm-env-big-${targetFeatureId}`,
      featureId: targetFeatureId,
      faceId: targetFaceId,
      featureName: targetName,
      severity: 'fail',
      code: 'ENVELOPE_TOO_BIG',
      title: 'Exceeds Forge Mill Envelope (TOO_BIG)',
      detail: `Bounding box exceeds Forge CNC envelope: ${violations.join('; ')}. Note: forgejobshop.com/about states 24"×12"×4" while /submit rejection states 24"×14"×4".`,
      cycleTimeMultiplier: 1.0,
      recommendation: 'Split into bolted sub-assemblies <= 609.6mm (24") or route to large-format bridge mill.',
    });
    return findings;
  }

  if (widMm > maxAboutY && widMm <= maxSubmitY) {
    findings.push({
      id: `dfm-env-y-conflict-${targetFeatureId}`,
      featureId: targetFeatureId,
      faceId: targetFaceId,
      featureName: targetName,
      severity: 'warn',
      code: 'ENVELOPE_Y_CONFLICT',
      title: 'Forge Y-Envelope Contradiction (12" vs 14")',
      detail: `Part Y-span is ${widMm.toFixed(1)}mm (${mmToInStr(widMm)}), which exceeds the 12.00" (304.8mm) limit published on /about but falls inside the 14.00" (355.6mm) limit shown on /submit TOO_BIG errors.`,
      cycleTimeMultiplier: 1.0,
      recommendation: 'Confirm Y-travel vise clearance on assigned mill cell or trim Y <= 304.8mm (12.00") to guarantee automated quoting.',
    });
  }

  return findings;
}

export function suggestMetricThread(holeDiameterMm: number): MetricThreadSpec | null {
  let best: MetricThreadSpec | null = null;
  let bestDiff = Infinity;
  for (const spec of FORGE_METRIC_THREAD_MILLS) {
    const diff = Math.abs(spec.tapDrillMm - holeDiameterMm);
    if (diff <= 0.15 && diff < bestDiff) {
      best = spec;
      bestDiff = diff;
    }
  }
  return best;
}

export function validateThreadAnnotation(
  holeDiameterMm: number,
  holeDepthMm: number,
  throughHole: boolean,
  threadSize: string,
  threadDepthMm: number,
): ThreadAnnotation['validation'] {
  const suggested = suggestMetricThread(holeDiameterMm);
  const spec = FORGE_METRIC_THREAD_MILLS.find((m) => m.size === threadSize);

  if (!spec) {
    return {
      valid: false,
      error: `Thread size "${threadSize}" is not in Forge's Standard Metric Thread Mill library (M1.6–M12).`,
      suggestedSize: suggested?.size,
    };
  }

  const diff = Math.abs(holeDiameterMm - spec.tapDrillMm);
  if (diff > 0.15) {
    const dir = holeDiameterMm < spec.tapDrillMm ? 'undersized' : 'oversized';
    return {
      valid: false,
      error: `${spec.size} requires a Ø${spec.tapDrillMm.toFixed(2)} mm tap drill, but the selected hole is Ø${holeDiameterMm.toFixed(2)} mm (${dir} by ${diff.toFixed(2)} mm).${
        suggested
          ? ` Use ${suggested.size} (Ø${suggested.tapDrillMm.toFixed(2)} mm tap drill) instead.`
          : ' Resize hole geometry to match a standard Forge tap drill.'
      }`,
      suggestedSize: suggested?.size,
      maxAllowedDepthMm: spec.maxDepthMm,
    };
  }

  if (!throughHole && threadDepthMm > holeDepthMm + 0.05) {
    return {
      valid: false,
      error: `Thread depth (${threadDepthMm.toFixed(1)} mm) exceeds physical blind hole depth (${holeDepthMm.toFixed(1)} mm).`,
      suggestedSize: spec.size,
      maxAllowedDepthMm: Math.min(spec.maxDepthMm, holeDepthMm),
    };
  }

  const effectiveDepth = throughHole ? holeDepthMm : threadDepthMm;
  if (effectiveDepth > spec.maxDepthMm + 0.05) {
    if (throughHole && effectiveDepth <= spec.maxDepthMm * 1.8) {
      return {
        valid: true,
        warning: `Through-hole depth (${holeDepthMm.toFixed(1)} mm) exceeds single-side 3xD reach (${spec.maxDepthMm.toFixed(1)} mm); requires dual-side OP1/OP2 thread milling.`,
        suggestedSize: spec.size,
        maxAllowedDepthMm: spec.maxDepthMm,
      };
    }
    return {
      valid: false,
      error: `${spec.size} thread depth (${effectiveDepth.toFixed(1)} mm) exceeds Forge's 3xD thread-mill limit (${spec.maxDepthMm.toFixed(1)} mm max). Reduce depth to <= ${spec.maxDepthMm.toFixed(1)} mm.`,
      suggestedSize: spec.size,
      maxAllowedDepthMm: spec.maxDepthMm,
    };
  }

  if (!throughHole && holeDepthMm - threadDepthMm < spec.pitchMm * 1.5) {
    return {
      valid: true,
      warning: `Only ${(holeDepthMm - threadDepthMm).toFixed(2)} mm clearance at blind hole bottom; allow >= ${(spec.pitchMm * 1.5).toFixed(1)} mm below thread engagement for chamfer/chips.`,
      suggestedSize: spec.size,
      maxAllowedDepthMm: spec.maxDepthMm,
    };
  }

  return {
    valid: true,
    suggestedSize: spec.size,
    maxAllowedDepthMm: spec.maxDepthMm,
  };
}

export interface ToleranceMatchResult {
  method: ToleranceAnnotation['method'];
  matchedReamerIn?: string;
  totalBandMm: number;
  totalBandIn: number;
  note: string;
}

export function matchToleranceMethod(
  nominalMm: number,
  plusMm: number,
  minusMm: number,
): ToleranceMatchResult {
  const totalBandMm = round2(Math.abs(plusMm) + Math.abs(minusMm));
  const totalBandIn = totalBandMm / 25.4;
  const nominalIn = nominalMm / 25.4;

  // Forge standard machining tolerance is +/-0.005" (total band 0.010" / 0.254mm)
  if (totalBandIn >= 0.008) {
    return {
      method: 'standard_mill',
      totalBandMm,
      totalBandIn: Number(totalBandIn.toFixed(4)),
      note: `Within Forge standard ±0.005" (±0.127 mm) CNC milling tolerance — no secondary reaming or bore-mic inspection required.`,
    };
  }

  if (
    nominalIn >= FORGE_REAMER_RANGE.minDiameterIn &&
    nominalIn <= FORGE_REAMER_RANGE.maxDiameterIn
  ) {
    const steppedIn =
      Math.round(nominalIn / FORGE_REAMER_RANGE.stepIn) * FORGE_REAMER_RANGE.stepIn;
    const matchedReamerIn = `${steppedIn.toFixed(4)}"`;
    return {
      method: 'reamer',
      matchedReamerIn,
      totalBandMm,
      totalBandIn: Number(totalBandIn.toFixed(4)),
      note: `Tight bore Ø${nominalMm.toFixed(3)} mm (${nominalIn.toFixed(4)}") falls within Forge's chucking reamer range (0.0585"–0.5000" in 0.0005" steps) -> matched ${matchedReamerIn} carbide reamer.`,
    };
  }

  return {
    method: 'bore_interpolate_mic',
    totalBandMm,
    totalBandIn: Number(totalBandIn.toFixed(4)),
    note: `Tight bore Ø${nominalMm.toFixed(3)} mm (${nominalIn.toFixed(4)}") exceeds 0.5000" reamer ceiling -> requires helical bore interpolation, spring finish pass, and 3-point bore-mic verification.`,
  };
}

function evaluatePocketOrSlot(feature: CadFeature): DfmFinding {
  const depthMm = feature.depthMm ?? 0;
  const widthMm = feature.widthMm ?? 0;
  const lengthMm = feature.lengthMm ?? widthMm;
  const cornerRadiusMm = feature.cornerRadiusMm;

  if (feature.kind === 'pocket' && cornerRadiusMm !== undefined && cornerRadiusMm <= 0) {
    const min3xd = FORGE_FLAT_ENDMILLS_3XD.find((t) => t.reachMm >= depthMm);
    const min5xd = FORGE_FLAT_ENDMILLS_5XD.find((t) => t.reachMm >= depthMm);
    const min8xd = FORGE_FLAT_ENDMILLS_8XD.find((t) => t.reachMm >= depthMm);
    const smallestReaching = min3xd ?? min5xd ?? min8xd;
    const recRadius = smallestReaching
      ? round2(smallestReaching.diameterMm / 2 + 0.1)
      : 2.5;

    return {
      id: `dfm-sharp-${feature.id}`,
      featureId: feature.id,
      faceId: feature.faceId,
      featureName: feature.name,
      severity: 'fail',
      code: 'SHARP_INTERNAL_CORNER',
      title: 'Physically Impossible Sharp 90° Vertical Corner',
      detail: `Pocket specifies R0.00 mm internal vertical corners at ${depthMm.toFixed(1)} mm depth. Rotating cylindrical CNC endmills cannot cut zero-radius interior corners.`,
      cycleTimeMultiplier: 1.0,
      recommendation: smallestReaching
        ? `Add internal vertical corner fillet >= R${recRadius.toFixed(1)} mm to clear Forge ${smallestReaching.series} ${smallestReaching.fractional} endmill (${smallestReaching.reachMm.toFixed(1)} mm reach), or specify dogbone relief / EDM.`
        : 'Add >= R2.5 mm internal corner fillets or route to sinker/wire EDM.',
    };
  }

  const maxDiaByCorner =
    cornerRadiusMm !== undefined && cornerRadiusMm > 0 ? cornerRadiusMm * 2 : Infinity;
  const maxToolDiaMm =
    feature.kind === 'slot'
      ? Math.min(widthMm, maxDiaByCorner)
      : Math.min(widthMm || Infinity, lengthMm || Infinity, maxDiaByCorner);

  const match3xd = pickBestEndmill(FORGE_FLAT_ENDMILLS_3XD, maxToolDiaMm, depthMm);
  if (match3xd) {
    return {
      id: `dfm-ok-${feature.id}`,
      featureId: feature.id,
      faceId: feature.faceId,
      featureName: feature.name,
      severity: 'pass',
      code: 'OK_3XD',
      title: 'Standard 3xD Endmill Cleared',
      detail: `${feature.kind === 'slot' ? 'Slot' : 'Pocket'} (${widthMm}×${lengthMm}×${depthMm} mm${
        cornerRadiusMm ? `, R${cornerRadiusMm}` : ''
      }) clears Forge standard 3xD tooling at high MRR.`,
      matchedTool: formatEndmill(match3xd),
      reachRatio: round2(depthMm / match3xd.diameterMm),
      cycleTimeMultiplier: match3xd.cycleMultiplier,
    };
  }

  const match5xd = pickBestEndmill(FORGE_FLAT_ENDMILLS_5XD, maxToolDiaMm, depthMm);
  if (match5xd) {
    const stepUp3xd = FORGE_FLAT_ENDMILLS_3XD.find((t) => t.reachMm >= depthMm);
    return {
      id: `dfm-5xd-${feature.id}`,
      featureId: feature.id,
      faceId: feature.faceId,
      featureName: feature.name,
      severity: 'warn',
      code: 'REACH_5XD_PENALTY',
      title: '5xD Extended-Reach Tooling Penalty (+45% Cycle)',
      detail: `Depth ${depthMm.toFixed(1)} mm with max tool Ø${maxToolDiaMm.toFixed(2)} mm exceeds 3xD reach and requires a 5xD endmill (${round2(
        depthMm / match5xd.diameterMm,
      )}xD), reducing stepdown & feed.`,
      matchedTool: formatEndmill(match5xd),
      reachRatio: round2(depthMm / match5xd.diameterMm),
      cycleTimeMultiplier: match5xd.cycleMultiplier,
      recommendation: stepUp3xd
        ? `Open corner radius to >= R${round2(stepUp3xd.diameterMm / 2 + 0.1)} mm to step up to 3xD ${stepUp3xd.fractional} (${stepUp3xd.reachMm.toFixed(1)} mm reach) and eliminate the 1.45x cycle penalty.`
        : `Reduce pocket depth <= ${(match5xd.diameterMm * 3).toFixed(1)} mm to return to 3xD rigid tooling.`,
    };
  }

  const match8xd = pickBestEndmill(FORGE_FLAT_ENDMILLS_8XD, maxToolDiaMm, depthMm);
  if (match8xd) {
    const stepUp5xd = FORGE_FLAT_ENDMILLS_5XD.find((t) => t.reachMm >= depthMm);
    return {
      id: `dfm-8xd-${feature.id}`,
      featureId: feature.id,
      faceId: feature.faceId,
      featureName: feature.name,
      severity: 'warn',
      code: 'REACH_8XD_PENALTY',
      title: '8xD Long-Reach Tooling Penalty (+115% Cycle)',
      detail: `Depth ${depthMm.toFixed(1)} mm with max tool Ø${maxToolDiaMm.toFixed(2)} mm forces an 8xD long-reach 3-flute endmill (${round2(
        depthMm / match8xd.diameterMm,
      )}xD), carrying chatter risk and a 2.15x cycle-time multiplier.`,
      matchedTool: formatEndmill(match8xd),
      reachRatio: round2(depthMm / match8xd.diameterMm),
      cycleTimeMultiplier: match8xd.cycleMultiplier,
      recommendation: stepUp5xd
        ? `Increase corner radius to >= R${round2(stepUp5xd.diameterMm / 2 + 0.1)} mm to step up to 5xD ${stepUp5xd.fractional} (${stepUp5xd.reachMm.toFixed(1)} mm reach), cutting cycle multiplier from 2.15x to 1.45x.`
        : `Reduce cavity depth or split access from OP2 (Z-) to avoid 8xD deflection.`,
    };
  }

  // Unreachable with any Forge flat endmill
  const largestFitting8xd = largestToolWithinDiameter(FORGE_FLAT_ENDMILLS_8XD, maxToolDiaMm);
  const oneSixteenth8xd = FORGE_FLAT_ENDMILLS_8XD.find((t) => t.id === 'em-8xd-1_16');
  const limitNote = largestFitting8xd
    ? `Largest fitting tool is ${formatEndmill(largestFitting8xd)}`
    : `No Forge endmill fits <= ${maxToolDiaMm.toFixed(2)} mm`;
  const oneSixteenthNote =
    oneSixteenth8xd && maxToolDiaMm < oneSixteenth8xd.diameterMm + 0.2
      ? ` (even Forge's 1/16" 8xD endmill maxes out at ${oneSixteenth8xd.reachMm.toFixed(2)} mm reach)`
      : '';

  const minToolForDepth =
    FORGE_FLAT_ENDMILLS_3XD.find((t) => t.reachMm >= depthMm) ??
    FORGE_FLAT_ENDMILLS_5XD.find((t) => t.reachMm >= depthMm) ??
    FORGE_FLAT_ENDMILLS_8XD.find((t) => t.reachMm >= depthMm);

  return {
    id: `dfm-reach-fail-${feature.id}`,
    featureId: feature.id,
    faceId: feature.faceId,
    featureName: feature.name,
    severity: 'fail',
    code: feature.kind === 'slot' ? 'SLOT_REACH_EXCEEDED' : 'POCKET_REACH_EXCEEDED',
    title:
      feature.kind === 'slot'
        ? 'Slot Depth Exceeds Forge 8xD Endmill Reach'
        : 'Pocket Depth Exceeds Forge 8xD Endmill Reach',
    detail: `Required depth ${depthMm.toFixed(1)} mm with max cutter Ø${maxToolDiaMm.toFixed(2)} mm is unreachable. ${limitNote}${oneSixteenthNote}.`,
    matchedTool: largestFitting8xd ? `Max available: ${formatEndmill(largestFitting8xd)}` : undefined,
    reachRatio: largestFitting8xd ? round2(depthMm / largestFitting8xd.diameterMm) : undefined,
    cycleTimeMultiplier: 1.0,
    recommendation: minToolForDepth
      ? `Widen ${feature.kind} to >= ${round2(minToolForDepth.diameterMm + 0.05)} mm (for ${minToolForDepth.series} ${minToolForDepth.fractional}) or reduce depth to <= ${(largestFitting8xd?.reachMm ?? 6.35).toFixed(1)} mm.`
      : 'Widen geometry and reduce depth to fit within Forge 3xD–8xD flat endmill catalog.',
  };
}

function evaluateHoleOrBore(feature: CadFeature): DfmFinding {
  const dia = feature.diameterMm ?? 0;
  const depth = feature.depthMm ?? 0;
  const isThrough = Boolean(feature.throughHole);
  const matchedThread = suggestMetricThread(dia);

  // Check blind tap-drill holes against Forge 3xD metric thread-mill depth limit
  if (!isThrough && matchedThread && depth > matchedThread.maxDepthMm + 0.05) {
    return {
      id: `dfm-thread-depth-${feature.id}`,
      featureId: feature.id,
      faceId: feature.faceId,
      featureName: feature.name,
      severity: 'fail',
      code: 'THREAD_DEPTH_EXCEEDED',
      title: `Blind ${matchedThread.size} Hole Exceeds 3xD Thread-Mill Limit`,
      detail: `Ø${dia.toFixed(2)} mm blind hole matches Forge ${matchedThread.size} tap drill (Ø${matchedThread.tapDrillMm.toFixed(2)} mm), but depth ${depth.toFixed(1)} mm exceeds Forge's ${matchedThread.maxDepthMm.toFixed(1)} mm (3xD) thread-mill reach limit (${round2(
        depth / matchedThread.nominalMm,
      )}xD).`,
      matchedTool: `${matchedThread.size} Thread Mill (max ${matchedThread.maxDepthMm.toFixed(1)} mm / 3xD)`,
      reachRatio: round2(depth / matchedThread.nominalMm),
      cycleTimeMultiplier: 1.0,
      recommendation: `Reduce blind hole depth to <= ${matchedThread.maxDepthMm.toFixed(1)} mm (recommended ${(
        matchedThread.maxDepthMm - 0.5
      ).toFixed(1)} mm) or convert to a through-hole.`,
    };
  }

  // Standard drill range (0.5mm - 10.0mm)
  if (dia >= FORGE_DRILL_RANGE.minDiameterMm && dia <= FORGE_DRILL_RANGE.maxDiameterMm) {
    const ratio = depth / dia;
    if (ratio > FORGE_DRILL_RANGE.maxDepthRatio + 0.05) {
      return {
        id: `dfm-drill-fail-${feature.id}`,
        featureId: feature.id,
        faceId: feature.faceId,
        featureName: feature.name,
        severity: 'fail',
        code: 'DRILL_DEPTH_EXCEEDED',
        title: 'Hole Depth Exceeds 8xD Standard Drill Limit',
        detail: `Ø${dia.toFixed(2)} mm hole at ${depth.toFixed(1)} mm depth (${round2(
          ratio,
        )}xD) exceeds Forge's ${FORGE_DRILL_RANGE.maxDepthRatio}xD standard carbide drill limit (max ${(
          dia * FORGE_DRILL_RANGE.maxDepthRatio
        ).toFixed(1)} mm).`,
        matchedTool: `Ø${dia.toFixed(1)}mm Carbide Drill (max ${(
          dia * FORGE_DRILL_RANGE.maxDepthRatio
        ).toFixed(1)}mm)`,
        reachRatio: round2(ratio),
        cycleTimeMultiplier: 1.0,
        recommendation: `Reduce depth to <= ${(dia * 5).toFixed(1)} mm (5xD) or increase hole diameter.`,
      };
    }

    if (ratio > 5.0) {
      return {
        id: `dfm-drill-warn-${feature.id}`,
        featureId: feature.id,
        faceId: feature.faceId,
        featureName: feature.name,
        severity: 'warn',
        code: 'REACH_5XD_PENALTY',
        title: 'Deep Peck-Drilling Cycle (>5xD)',
        detail: `Ø${dia.toFixed(2)} mm × ${depth.toFixed(1)} mm (${round2(
          ratio,
        )}xD) requires parabolic deep-peck cycle with chip evacuation retracts.`,
        matchedTool: `Ø${dia.toFixed(1)}mm Parabolic Drill${
          matchedThread ? ` (${matchedThread.size} Tap Drill)` : ''
        }`,
        reachRatio: round2(ratio),
        cycleTimeMultiplier: 1.35,
        recommendation: `Keep blind/through hole depth <= ${(dia * 5).toFixed(1)} mm where design permits.`,
      };
    }

    return {
      id: `dfm-drill-ok-${feature.id}`,
      featureId: feature.id,
      faceId: feature.faceId,
      featureName: feature.name,
      severity: 'pass',
      code: 'OK_3XD',
      title: matchedThread
        ? `Standard Drill Cleared (${matchedThread.size} Tap Ready)`
        : 'Standard Drill Cleared',
      detail: `Ø${dia.toFixed(2)} mm × ${depth.toFixed(1)} mm (${round2(
        ratio,
      )}xD${isThrough ? ' through' : ' blind'}) clears Forge 0.5–10.0 mm drill library${
        matchedThread ? ` and ${matchedThread.size} 3xD thread-mill spec` : ''
      }.`,
      matchedTool: `Ø${dia.toFixed(1)}mm Carbide Drill${
        matchedThread ? ` + ${matchedThread.size} Thread Mill` : ''
      }`,
      reachRatio: round2(ratio),
      cycleTimeMultiplier: 1.0,
    };
  }

  // Larger bore (>10.0mm): helically interpolated with flat endmill (<= 0.75 * dia)
  const maxCutterDia = dia * 0.75;
  const match3xd = pickBestEndmill(FORGE_FLAT_ENDMILLS_3XD, maxCutterDia, depth);
  if (match3xd) {
    return {
      id: `dfm-bore-ok-${feature.id}`,
      featureId: feature.id,
      faceId: feature.faceId,
      featureName: feature.name,
      severity: 'pass',
      code: 'OK_3XD',
      title: 'Helical Bore Interpolation Cleared (3xD)',
      detail: `Ø${dia.toFixed(2)} mm × ${depth.toFixed(1)} mm bore interpolates cleanly with standard 3xD endmill.`,
      matchedTool: formatEndmill(match3xd),
      reachRatio: round2(depth / match3xd.diameterMm),
      cycleTimeMultiplier: 1.0,
    };
  }

  const match5xd = pickBestEndmill(FORGE_FLAT_ENDMILLS_5XD, maxCutterDia, depth);
  if (match5xd) {
    return {
      id: `dfm-bore-5xd-${feature.id}`,
      featureId: feature.id,
      faceId: feature.faceId,
      featureName: feature.name,
      severity: 'warn',
      code: 'REACH_5XD_PENALTY',
      title: 'Bore Requires 5xD Extended-Reach Interpolation',
      detail: `Ø${dia.toFixed(2)} mm × ${depth.toFixed(1)} mm bore exceeds 3xD reach and requires 5xD helical interpolation (+45% cycle time).`,
      matchedTool: formatEndmill(match5xd),
      reachRatio: round2(depth / match5xd.diameterMm),
      cycleTimeMultiplier: match5xd.cycleMultiplier,
      recommendation:
        dia <= FORGE_REAMER_RANGE.maxDiameterMm
          ? 'Follow with Forge chucking reamer for ±0.0005" bearing fit.'
          : 'Add spring finish pass and verify with 3-point bore micrometer.',
    };
  }

  const match8xd = pickBestEndmill(FORGE_FLAT_ENDMILLS_8XD, maxCutterDia, depth);
  if (match8xd) {
    return {
      id: `dfm-bore-8xd-${feature.id}`,
      featureId: feature.id,
      faceId: feature.faceId,
      featureName: feature.name,
      severity: 'warn',
      code: 'REACH_8XD_PENALTY',
      title: 'Bore Requires 8xD Long-Reach Interpolation',
      detail: `Ø${dia.toFixed(2)} mm × ${depth.toFixed(1)} mm bore requires 8xD endmill (+115% cycle time).`,
      matchedTool: formatEndmill(match8xd),
      reachRatio: round2(depth / match8xd.diameterMm),
      cycleTimeMultiplier: match8xd.cycleMultiplier,
      recommendation: 'Machine from both OP1 and OP2 or reduce bore depth.',
    };
  }

  return {
    id: `dfm-bore-fail-${feature.id}`,
    featureId: feature.id,
    faceId: feature.faceId,
    featureName: feature.name,
    severity: 'fail',
    code: 'POCKET_REACH_EXCEEDED',
    title: 'Bore Depth Exceeds Forge Tool Reach',
    detail: `Ø${dia.toFixed(2)} mm × ${depth.toFixed(1)} mm bore exceeds maximum 8xD flat endmill reach.`,
    cycleTimeMultiplier: 1.0,
    recommendation: 'Reduce bore depth or enlarge bore diameter to permit a larger rigid cutter.',
  };
}

export function evaluatePartDfm(part: CadPartPreset): DfmReport {
  const findings: DfmFinding[] = [];
  const faceSeverityMap: Record<string, DfmSeverity> = {};

  for (const feature of part.features) {
    faceSeverityMap[feature.faceId] = 'pass';
  }

  const envelopeTarget =
    part.features.find((f) => f.kind === 'envelope') ??
    part.features.find((f) => f.kind === 'flange') ??
    part.features[0];

  const envFindings = checkEnvelopeFindings(
    part.bboxMm,
    envelopeTarget?.id ?? 'envelope',
    envelopeTarget?.faceId ?? 'FACE_ENVELOPE',
    envelopeTarget?.name ?? part.name,
  );
  for (const f of envFindings) {
    findings.push(f);
    faceSeverityMap[f.faceId] = worstSeverity(faceSeverityMap[f.faceId], f.severity);
  }

  for (const feature of part.features) {
    if (feature.kind === 'pocket' || feature.kind === 'slot') {
      const finding = evaluatePocketOrSlot(feature);
      findings.push(finding);
      faceSeverityMap[feature.faceId] = worstSeverity(
        faceSeverityMap[feature.faceId],
        finding.severity,
      );
    } else if (feature.kind === 'hole' || feature.kind === 'bore') {
      const finding = evaluateHoleOrBore(feature);
      findings.push(finding);
      faceSeverityMap[feature.faceId] = worstSeverity(
        faceSeverityMap[feature.faceId],
        finding.severity,
      );
    }
  }

  // Sort findings: fail -> warn -> pass
  const orderRank: Record<DfmSeverity, number> = { fail: 0, warn: 1, pass: 2 };
  findings.sort((a, b) => orderRank[a.severity] - orderRank[b.severity]);

  let passCount = 0;
  let warnCount = 0;
  let failCount = 0;
  for (const f of findings) {
    if (f.severity === 'fail') failCount += 1;
    else if (f.severity === 'warn') warnCount += 1;
    else passCount += 1;
  }

  const mat = getMaterialById(part.materialId);
  const bboxVolMm3 = part.bboxMm[0] * part.bboxMm[1] * part.bboxMm[2];
  const removedCm3 = Math.max(4, (bboxVolMm3 - part.volumeMm3) / 1000);
  const uniqueSetups = new Set(part.features.map((f) => f.setup)).size;
  const machinedFeatures = part.features.filter(
    (f) => f.kind !== 'flange' && f.kind !== 'envelope',
  );

  // Base cycle time assuming 3xD standard tooling
  const baseRemovalMin = (removedCm3 / (14 * mat.machinabilityFactor)) * 0.9;
  const setupOverheadMin = uniqueSetups * 2.4;
  const baseFeatureMin = machinedFeatures.length * (0.85 / mat.machinabilityFactor);
  const baseCycleMinutes = round2(baseRemovalMin + setupOverheadMin + baseFeatureMin);

  // Adjust cycle time using per-finding tool reach multipliers
  let penaltyExtraMin = 0;
  for (const f of findings) {
    if (f.cycleTimeMultiplier > 1.0) {
      const featureBase = (2.1 / mat.machinabilityFactor);
      penaltyExtraMin += featureBase * (f.cycleTimeMultiplier - 1.0);
    }
  }
  const estimatedCycleMinutes = round2(baseCycleMinutes + penaltyExtraMin);

  const overall: DfmSeverity = failCount > 0 ? 'fail' : warnCount > 0 ? 'warn' : 'pass';

  return {
    partId: part.id,
    partName: part.name,
    overall,
    passCount,
    warnCount,
    failCount,
    estimatedCycleMinutes,
    baseCycleMinutes,
    findings,
    faceSeverityMap,
  };
}
