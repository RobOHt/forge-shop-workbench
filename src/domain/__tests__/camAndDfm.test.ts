import { describe, expect, it } from 'vitest';
import { CAD_PRESETS, getPresetById } from '../presets';
import {
  evaluatePartDfm,
  matchToleranceMethod,
  suggestMetricThread,
  validateThreadAnnotation,
} from '../dfmEngine';
import {
  generateGcode,
  generateInitialCamPlan,
  generateToolpathSegments,
  recalculateCamOp,
} from '../camEngine';
import { parseStepTextToPreset } from '../stepParser';
import { FORGE_FLAT_ENDMILLS_3XD, FORGE_FLAT_ENDMILLS_8XD } from '../forgeToolLibrary';
import type { CadPartPreset } from '../types';

describe('Forge Tool-Library DFM Engine & Presets', () => {
  it('clears motor_mount_bracket with 0 FAIL findings using 3xD tooling', () => {
    const bracket = getPresetById('motor_mount_bracket');
    expect(bracket).toBeDefined();
    const report = evaluatePartDfm(bracket!);
    expect(report.failCount).toBe(0);
    expect(report.overall).toBe('pass');
    expect(report.estimatedCycleMinutes).toBeGreaterThan(0);
  });

  it('catches all 3 tool-library violations on deep_pocket_dfm_test that live forgejobshop.com quoted as PASS', () => {
    const part = getPresetById('deep_pocket_dfm_test')!;
    expect(part.observedForgeQuoteUsd).toBe(208.15);
    expect(part.observedForgeStatus).toBe('PASS');

    const report = evaluatePartDfm(part);
    expect(report.overall).toBe('fail');
    expect(report.failCount).toBeGreaterThanOrEqual(3);

    const codes = report.findings.map((f) => f.code);
    expect(codes).toContain('SHARP_INTERNAL_CORNER');
    expect(codes).toContain('SLOT_REACH_EXCEEDED');
    expect(codes).toContain('THREAD_DEPTH_EXCEEDED');
  });

  it('1-click Auto-Fix on deep_pocket_dfm_test resolves every FAIL finding', () => {
    const broken = getPresetById('deep_pocket_dfm_test')!;
    expect(broken.applyAutoFix).toBeDefined();
    const fixed = broken.applyAutoFix!();
    const report = evaluatePartDfm(fixed);
    expect(report.failCount).toBe(0);
    expect(report.overall).not.toBe('fail');
  });

  it('flags 5xD and 8xD reach penalties on robotics_joint_4axis', () => {
    const joint = getPresetById('robotics_joint_4axis')!;
    const report = evaluatePartDfm(joint);
    expect(report.failCount).toBe(0);
    expect(report.warnCount).toBeGreaterThanOrEqual(2);
    const codes = report.findings.map((f) => f.code);
    expect(codes).toContain('REACH_8XD_PENALTY');
    expect(report.estimatedCycleMinutes).toBeGreaterThan(report.baseCycleMinutes);
  });

  it('flags ENVELOPE_TOO_BIG on oversized_rail (700mm > 24 in)', () => {
    const rail = getPresetById('oversized_rail')!;
    const report = evaluatePartDfm(rail);
    expect(report.overall).toBe('fail');
    expect(report.findings.some((f) => f.code === 'ENVELOPE_TOO_BIG')).toBe(true);
  });

  it('detects the live /about (24x12x4) vs /submit (24x14x4) envelope conflict when Y is between 12 and 14 inches', () => {
    const conflictPart: CadPartPreset = {
      id: 'conflict_plate',
      name: 'conflict_plate',
      fileName: 'conflict_plate.step',
      sourceNote: 'test',
      materialId: 'alum6061',
      finishId: 'machined',
      bboxMm: [400, 330, 20], // 15.7" x 13.0" x 0.79"
      volumeMm3: 2640000,
      features: [],
    };
    const report = evaluatePartDfm(conflictPart);
    expect(report.findings.some((f) => f.code === 'ENVELOPE_Y_CONFLICT')).toBe(true);
  });

  it('flags ENVELOPE_TOO_SMALL for parts smaller than 0.125 in', () => {
    const tiny: CadPartPreset = {
      id: 'tiny',
      name: 'tiny',
      fileName: 'tiny.step',
      sourceNote: 'test',
      materialId: 'alum6061',
      finishId: 'machined',
      bboxMm: [2.0, 2.0, 2.0],
      volumeMm3: 8,
      features: [],
    };
    const report = evaluatePartDfm(tiny);
    expect(report.findings.some((f) => f.code === 'ENVELOPE_TOO_SMALL')).toBe(true);
  });
});

describe('Smart Tap-Drill Thread Annotator & Reamer Matcher', () => {
  it('auto-suggests M6 x 1.0mm for a 5.0mm hole and M4 x 0.7mm for a 3.3mm hole', () => {
    expect(suggestMetricThread(5.0)?.size).toBe('M6');
    expect(suggestMetricThread(3.3)?.size).toBe('M4');
    expect(suggestMetricThread(2.5)?.size).toBe('M3');
    expect(suggestMetricThread(22.0)).toBeNull();
  });

  it('returns an explicit diameter mismatch error (not silent wipe) when M12 is chosen for a 5.0mm hole', () => {
    const res = validateThreadAnnotation(5.0, 12.0, true, 'M12', 12.0);
    expect(res.valid).toBe(false);
    expect(res.error).toContain('5.00');
    expect(res.error).toContain('10.25');
    expect(res.suggestedSize).toBe('M6');
  });

  it('validates M6 through-hole (12mm <= 18mm max) as valid and flags M3 20mm depth (> 9mm 3xD limit)', () => {
    const ok = validateThreadAnnotation(5.0, 12.0, true, 'M6', 12.0);
    expect(ok.valid).toBe(true);
    expect(ok.error).toBeUndefined();

    const tooDeep = validateThreadAnnotation(2.5, 20.0, false, 'M3', 20.0);
    expect(tooDeep.valid).toBe(false);
    expect(tooDeep.maxAllowedDepthMm).toBe(9.0);
  });

  it('matches tight bores <= 0.500 in to Forge 0.0005 in reamers and > 0.500 in to bore-mic interpolation', () => {
    const reamed = matchToleranceMethod(12.0, 0.015, 0.015);
    expect(reamed.method).toBe('reamer');
    expect(reamed.matchedReamerIn).toBeDefined();

    const largeBore = matchToleranceMethod(22.0, 0.025, 0.025);
    expect(largeBore.method).toBe('bore_interpolate_mic');

    const loose = matchToleranceMethod(10.0, 0.15, 0.15);
    expect(loose.method).toBe('standard_mill');
  });
});

describe('ISO-10303-21 STEP Parser', () => {
  it('parses STEP ASCII entities into bbox and cylindrical hole features', () => {
    const sample = `
ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('test'),'2;1');
ENDSEC;
DATA;
#1 = CARTESIAN_POINT('',(0.0,0.0,0.0));
#2 = CARTESIAN_POINT('',(100.0,60.0,22.0));
#3 = CARTESIAN_POINT('',(12.0,12.0,0.0));
#4 = DIRECTION('',(0.0,0.0,1.0));
#5 = DIRECTION('',(1.0,0.0,0.0));
#6 = AXIS2_PLACEMENT_3D('',#3,#4,#5);
#7 = CYLINDRICAL_SURFACE('',#6,2.5);
#8 = PLANE('',#6);
#9 = ADVANCED_FACE('',(),#8,.T.);
ENDSEC;
END-ISO-10303-21;
`;
    const parsed = parseStepTextToPreset('bracket.step', sample);
    expect(parsed.bboxMm[0]).toBeCloseTo(100, 1);
    expect(parsed.bboxMm[1]).toBeCloseTo(60, 1);
    expect(parsed.bboxMm[2]).toBeCloseTo(22, 1);
    expect(parsed.features.some((f) => Math.abs((f.diameterMm ?? 0) - 5.0) < 0.05)).toBe(true);
  });

  it('parses inch-unit STEP files and converts dimensions to mm', () => {
    const inchStep = `
ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('inch'),'2;1');
ENDSEC;
DATA;
#1 = CONVERSION_BASED_UNIT('INCH',#2);
#10 = CARTESIAN_POINT('',(0.0,0.0,0.0));
#11 = CARTESIAN_POINT('',(4.0,2.0,1.0));
#12 = DIRECTION('',(0.0,0.0,1.0));
#13 = DIRECTION('',(1.0,0.0,0.0));
#14 = AXIS2_PLACEMENT_3D('',#10,#12,#13);
#15 = PLANE('',#14);
#16 = ADVANCED_FACE('',(),#15,.T.);
ENDSEC;
END-ISO-10303-21;
`;
    const parsed = parseStepTextToPreset('inch_block.step', inchStep);
    expect(parsed.bboxMm[0]).toBeCloseTo(101.6, 1);
    expect(parsed.bboxMm[1]).toBeCloseTo(50.8, 1);
    expect(parsed.bboxMm[2]).toBeCloseTo(25.4, 1);
  });

  it('throws a clear error for empty or non-STEP content', () => {
    expect(() => parseStepTextToPreset('bad.step', 'not a step file')).toThrow();
  });
});

describe('CAM Operation Planner, Manual Overrides & G-Code Generator', () => {
  it('generates multi-op CAM plan, 3D toolpath segments, and valid Fanuc/Haas G-code', () => {
    const bracket = getPresetById('motor_mount_bracket')!;
    const dfm = evaluatePartDfm(bracket);
    const ops = generateInitialCamPlan(bracket, dfm);
    expect(ops.length).toBeGreaterThanOrEqual(4);

    const segments = generateToolpathSegments(bracket, ops);
    expect(segments.length).toBeGreaterThan(0);
    expect(segments.every((s) => s.points.length >= 2)).toBe(true);

    const gcode = generateGcode(bracket, ops);
    expect(gcode).toContain('O1001');
    expect(gcode).toContain('G90 G17 G21');
    expect(gcode).toContain('G54');
    expect(gcode).toContain('M06');
    expect(gcode).toContain('M30');
  });

  it('recalculates feed/MRR/cycle time when switching material or overriding to a longer 8xD tool', () => {
    const bracket = getPresetById('motor_mount_bracket')!;
    const dfm = evaluatePartDfm(bracket);
    const ops = generateInitialCamPlan(bracket, dfm);
    const pocketOp = ops.find((o) => o.opType === 'adaptive_pocket') ?? ops[1];

    const alumOp = recalculateCamOp(pocketOp, 'alum6061', bracket, true);
    const stainlessOp = recalculateCamOp(pocketOp, 'ssteel174h900', bracket, true);
    expect(stainlessOp.estimatedMinutes).toBeGreaterThan(alumOp.estimatedMinutes);
    expect(stainlessOp.spindleRpm).toBeLessThan(alumOp.spindleRpm);

    const long8xd = FORGE_FLAT_ENDMILLS_8XD[4];
    const short3xd = FORGE_FLAT_ENDMILLS_3XD[4];
    const op3xd = recalculateCamOp(
      {
        ...pocketOp,
        toolId: short3xd.id,
        toolClass: '3xD',
        toolDiameterMm: short3xd.diameterMm,
        toolReachMm: short3xd.reachMm,
      },
      'alum6061',
    );
    const op8xd = recalculateCamOp(
      {
        ...pocketOp,
        toolId: long8xd.id,
        toolClass: '8xD',
        toolDiameterMm: long8xd.diameterMm,
        toolReachMm: long8xd.reachMm,
      },
      'alum6061',
    );
    expect(op8xd.estimatedMinutes).toBeGreaterThan(op3xd.estimatedMinutes);
  });

  it('has all 4 presets defined and unique', () => {
    expect(CAD_PRESETS.length).toBe(4);
    expect(new Set(CAD_PRESETS.map((p) => p.id)).size).toBe(4);
  });
});
