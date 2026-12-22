import type { CadFeature, CadPartPreset } from './types';

interface RawCylinder {
  axisRefId: string;
  radiusMm: number;
  centerMm: [number, number, number] | null;
}

const NUMBER_TOKEN = '[+-]?(?:\\d+\\.?\\d*|\\.\\d+)(?:[eE][+-]?\\d+)?';

const CARTESIAN_POINT_RE = new RegExp(
  `#(\\d+)\\s*=\\s*CARTESIAN_POINT\\s*\\(\\s*'[^']*'\\s*,\\s*\\(\\s*(${NUMBER_TOKEN})\\s*,\\s*(${NUMBER_TOKEN})\\s*,\\s*(${NUMBER_TOKEN})\\s*\\)\\s*\\)`,
  'gi',
);

const LOOSE_CARTESIAN_POINT_RE = new RegExp(
  `CARTESIAN_POINT\\s*\\(\\s*'[^']*'\\s*,\\s*\\(\\s*(${NUMBER_TOKEN})\\s*,\\s*(${NUMBER_TOKEN})\\s*,\\s*(${NUMBER_TOKEN})\\s*\\)\\s*\\)`,
  'gi',
);

const AXIS2_PLACEMENT_RE =
  /#(\d+)\s*=\s*AXIS2_PLACEMENT_3D\s*\(\s*'[^']*'\s*,\s*#(\d+)/gi;

const CYLINDRICAL_SURFACE_RE = new RegExp(
  `CYLINDRICAL_SURFACE\\s*\\(\\s*'[^']*'\\s*,\\s*#(\\d+)\\s*,\\s*(${NUMBER_TOKEN})\\s*\\)`,
  'gi',
);

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

function detectStepUnitScaleMm(stepText: string): { scale: number; unitLabel: string } {
  if (/CONVERSION_BASED_UNIT\s*\(\s*'INCH'/i.test(stepText)) {
    return { scale: 25.4, unitLabel: 'in -> mm' };
  }
  if (/SI_UNIT\s*\(\s*\$\s*,\s*\.METRE\.\s*\)/i.test(stepText)) {
    return { scale: 1000, unitLabel: 'm -> mm' };
  }
  return { scale: 1, unitLabel: 'mm' };
}

export function parseStepTextToPreset(fileName: string, stepText: string): CadPartPreset {
  const trimmed = stepText.trim();
  if (!trimmed) {
    throw new Error(`STEP file "${fileName}" is empty.`);
  }

  const hasIsoHeader =
    /ISO-10303-21/i.test(trimmed) ||
    /DATA\s*;/i.test(trimmed) ||
    /CARTESIAN_POINT/i.test(trimmed);

  if (!hasIsoHeader) {
    throw new Error(
      `File "${fileName}" does not appear to be an ISO-10303-21 ASCII STEP file (missing ISO-10303-21 / DATA / CARTESIAN_POINT entities).`,
    );
  }

  const { scale, unitLabel } = detectStepUnitScaleMm(trimmed);

  const pointById = new Map<string, [number, number, number]>();
  const allPoints: Array<[number, number, number]> = [];

  CARTESIAN_POINT_RE.lastIndex = 0;
  let match: RegExpExecArray | null = CARTESIAN_POINT_RE.exec(trimmed);
  while (match !== null) {
    const id = match[1];
    const x = Number.parseFloat(match[2]) * scale;
    const y = Number.parseFloat(match[3]) * scale;
    const z = Number.parseFloat(match[4]) * scale;
    if (Number.isFinite(x) && Number.isFinite(y) && Number.isFinite(z)) {
      const pt: [number, number, number] = [x, y, z];
      pointById.set(id, pt);
      allPoints.push(pt);
    }
    match = CARTESIAN_POINT_RE.exec(trimmed);
  }

  if (allPoints.length === 0) {
    LOOSE_CARTESIAN_POINT_RE.lastIndex = 0;
    let loose = LOOSE_CARTESIAN_POINT_RE.exec(trimmed);
    while (loose !== null) {
      const x = Number.parseFloat(loose[1]) * scale;
      const y = Number.parseFloat(loose[2]) * scale;
      const z = Number.parseFloat(loose[3]) * scale;
      if (Number.isFinite(x) && Number.isFinite(y) && Number.isFinite(z)) {
        allPoints.push([x, y, z]);
      }
      loose = LOOSE_CARTESIAN_POINT_RE.exec(trimmed);
    }
  }

  if (allPoints.length < 2) {
    throw new Error(
      `STEP file "${fileName}" contains insufficient CARTESIAN_POINT geometry (${allPoints.length} found).`,
    );
  }

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;

  for (const [x, y, z] of allPoints) {
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
    if (z < minZ) minZ = z;
    if (z > maxZ) maxZ = z;
  }

  const dx = round2(maxX - minX);
  const dy = round2(maxY - minY);
  const dz = round2(maxZ - minZ);

  if (dx <= 0.01 && dy <= 0.01 && dz <= 0.01) {
    throw new Error(
      `STEP file "${fileName}" has a degenerate zero-size bounding box ([${dx}, ${dy}, ${dz}] mm).`,
    );
  }

  const safeDx = Math.max(dx, 0.5);
  const safeDy = Math.max(dy, 0.5);
  const safeDz = Math.max(dz, 0.5);

  const midX = (minX + maxX) / 2;
  const midY = (minY + maxY) / 2;

  const axisToPointId = new Map<string, string>();
  AXIS2_PLACEMENT_RE.lastIndex = 0;
  let axisMatch = AXIS2_PLACEMENT_RE.exec(trimmed);
  while (axisMatch !== null) {
    axisToPointId.set(axisMatch[1], axisMatch[2]);
    axisMatch = AXIS2_PLACEMENT_RE.exec(trimmed);
  }

  const rawCylinders: RawCylinder[] = [];
  CYLINDRICAL_SURFACE_RE.lastIndex = 0;
  let cylMatch = CYLINDRICAL_SURFACE_RE.exec(trimmed);
  while (cylMatch !== null) {
    const axisRefId = cylMatch[1];
    const radiusMm = Number.parseFloat(cylMatch[2]) * scale;
    if (Number.isFinite(radiusMm) && radiusMm > 0.1) {
      const ptId = axisToPointId.get(axisRefId);
      const rawPt = ptId ? pointById.get(ptId) : undefined;
      const centeredPt: [number, number, number] | null = rawPt
        ? [round2(rawPt[0] - midX), round2(rawPt[1] - midY), round2(rawPt[2] - minZ)]
        : null;
      rawCylinders.push({ axisRefId, radiusMm, centerMm: centeredPt });
    }
    cylMatch = CYLINDRICAL_SURFACE_RE.exec(trimmed);
  }

  const advancedFaceCount = (trimmed.match(/ADVANCED_FACE\s*\(/gi) ?? []).length;
  const planeCount = (trimmed.match(/PLANE\s*\(/gi) ?? []).length;

  // Deduplicate split half-cylinders (same diameter & axis XY) and ignore exterior outer rounds
  const maxInteriorDia = Math.min(safeDx, safeDy) * 0.85;
  const dedupedCylinders: Array<{
    diameterMm: number;
    centerMm: [number, number, number];
    count: number;
  }> = [];

  for (const cyl of rawCylinders) {
    const diameterMm = round2(cyl.radiusMm * 2);
    if (diameterMm < 0.5 || diameterMm > maxInteriorDia) {
      continue;
    }

    const cx = cyl.centerMm ? cyl.centerMm[0] : 0;
    const cy = cyl.centerMm ? cyl.centerMm[1] : 0;

    // Skip cylinders located outside the bounding box footprint
    if (Math.abs(cx) > safeDx * 0.52 || Math.abs(cy) > safeDy * 0.52) {
      continue;
    }

    const existing = dedupedCylinders.find(
      (entry) =>
        Math.abs(entry.diameterMm - diameterMm) <= 0.08 &&
        Math.abs(entry.centerMm[0] - cx) <= 0.75 &&
        Math.abs(entry.centerMm[1] - cy) <= 0.75,
    );

    if (existing) {
      existing.count += 1;
    } else {
      dedupedCylinders.push({
        diameterMm,
        centerMm: [round2(cx), round2(cy), round2(safeDz / 2)],
        count: 1,
      });
    }
  }

  // Fallback spread when cylindrical surfaces lacked resolvable AXIS2_PLACEMENT_3D centers
  const fallbackCount = dedupedCylinders.filter(
    (c) => c.centerMm[0] === 0 && c.centerMm[1] === 0,
  ).length;

  const features: CadFeature[] = [
    {
      id: 'step-body',
      faceId: 'FACE_STEP_BODY',
      name: `Imported Solid Body (${safeDx}×${safeDy}×${safeDz})`,
      kind: 'flange',
      surfaceType: 'SurfaceType.PLANE',
      lengthMm: safeDx,
      widthMm: safeDy,
      depthMm: safeDz,
      setup: 'OP1_Z_PLUS',
      centerMm: [0, 0, round2(safeDz / 2)],
      sizeMm: [safeDx, safeDy, safeDz],
    },
  ];

  let holeVolumeMm3 = 0;
  const cappedCylinders = dedupedCylinders.slice(0, 24);

  cappedCylinders.forEach((cyl, idx) => {
    const isBore = cyl.diameterMm >= 12.0;
    const estDepth = round2(
      isBore ? safeDz : Math.min(safeDz, Math.max(6, cyl.diameterMm * 2.4)),
    );
    const isThrough = estDepth >= safeDz - 0.25;

    let center = cyl.centerMm;
    if (fallbackCount > 1 && center[0] === 0 && center[1] === 0) {
      const spreadX = safeDx * 0.3;
      const offset =
        cappedCylinders.length > 1
          ? -spreadX + (2 * spreadX * idx) / (cappedCylinders.length - 1)
          : 0;
      center = [round2(offset), 0, round2(safeDz - estDepth / 2)];
    } else {
      center = [center[0], center[1], round2(isThrough ? safeDz / 2 : safeDz - estDepth / 2)];
    }

    holeVolumeMm3 += Math.PI * (cyl.diameterMm / 2) ** 2 * estDepth;

    features.push({
      id: `step-cyl-${idx + 1}`,
      faceId: `FACE_STEP_CYL_${idx + 1}`,
      name: `${isBore ? 'Parsed Bore' : 'Parsed Hole'} #${idx + 1} (Ø${cyl.diameterMm.toFixed(2)}${isThrough ? ' Thru' : ` × ${estDepth}`})`,
      kind: isBore ? 'bore' : 'hole',
      surfaceType: 'SurfaceType.CYLINDER',
      diameterMm: cyl.diameterMm,
      depthMm: estDepth,
      throughHole: isThrough,
      setup: 'OP1_Z_PLUS',
      centerMm: center,
    });
  });

  const bboxVolumeMm3 = safeDx * safeDy * safeDz;
  const complexityRatio =
    advancedFaceCount > 6 ? Math.max(0.55, Math.min(0.92, 1 - (advancedFaceCount - 6) * 0.008)) : 0.96;
  const estimatedVolumeMm3 = round2(
    Math.max(bboxVolumeMm3 * 0.2, bboxVolumeMm3 * complexityRatio - holeVolumeMm3),
  );

  const cleanStem = fileName.replace(/\.(step|stp)$/i, '');
  const slug = cleanStem.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'uploaded_step';

  return {
    id: `step_${slug}_${Date.now().toString(36)}`,
    name: cleanStem || 'Uploaded STEP Part',
    fileName,
    sourceNote: `Parsed ISO-10303-21 STEP (${unitLabel}): ${allPoints.length} CARTESIAN_POINTs, ${advancedFaceCount} ADVANCED_FACEs, ${planeCount} PLANEs, ${cappedCylinders.length} unique cylindrical features.`,
    materialId: 'alum6061',
    finishId: 'As Machined',
    bboxMm: [safeDx, safeDy, safeDz],
    volumeMm3: estimatedVolumeMm3,
    observedForgeStatus: 'N/A',
    features,
  };
}
