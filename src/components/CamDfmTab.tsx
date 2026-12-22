import { createEffect, createMemo, createSignal, For, Show } from 'solid-js';
import {
  AlertTriangle,
  ArrowUpDown,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Download,
  RotateCcw,
  ShieldAlert,
  Sliders,
  Sparkles,
  Trash2,
  Undo2,
  Upload,
  Wrench,
  XCircle,
} from 'lucide-solid';
import {
  ALL_FLAT_ENDMILLS,
  FORGE_MATERIALS,
  FORGE_METRIC_THREAD_MILLS,
  getMaterialById,
} from '../domain/forgeToolLibrary';
import { CAD_PRESETS } from '../domain/presets';
import { parseStepTextToPreset } from '../domain/stepParser';
import {
  evaluatePartDfm,
  matchToleranceMethod,
  suggestMetricThread,
  validateThreadAnnotation,
} from '../domain/dfmEngine';
import {
  generateGcode,
  generateInitialCamPlan,
  generateToolpathSegments,
  recalculateCamOp,
} from '../domain/camEngine';
import type {
  CadPartPreset,
  CamOperation,
  DfmReport,
  ThreadAnnotation,
} from '../domain/types';
import { CadViewport } from './CadViewport';

export interface CamDfmTabProps {
  initialPresetId?: string;
  onPartEvaluated?: (part: CadPartPreset, dfm: DfmReport) => void;
}

type InspectorTab = 'dfm' | 'annotations' | 'cam';

export function CamDfmTab(props: CamDfmTabProps) {
  const initialPreset =
    CAD_PRESETS.find((p) => p.id === props.initialPresetId) ?? CAD_PRESETS[1];

  const [selectedPresetId, setSelectedPresetId] = createSignal<string>(initialPreset.id);
  const [uploadedPart, setUploadedPart] = createSignal<CadPartPreset | null>(null);
  const [uploadError, setUploadError] = createSignal<string | null>(null);
  const [autoFixApplied, setAutoFixApplied] = createSignal(false);
  const [materialOverride, setMaterialOverride] = createSignal<string>(initialPreset.materialId);

  const [inspectorTab, setInspectorTab] = createSignal<InspectorTab>('dfm');
  const [selectedFaceId, setSelectedFaceId] = createSignal<string | null>(null);
  const [showToolpaths, setShowToolpaths] = createSignal(false);

  // Thread annotator state
  const [threadAnnotations, setThreadAnnotations] = createSignal<ThreadAnnotation[]>([]);
  const [annotatorThreadSize, setAnnotatorThreadSize] = createSignal<string>('M6');
  const [annotatorThrough, setAnnotatorThrough] = createSignal<boolean>(true);
  const [annotatorDepthMm, setAnnotatorDepthMm] = createSignal<number>(10);
  const [annotatorFlipped, setAnnotatorFlipped] = createSignal<boolean>(false);

  // Tolerance & reamer matcher state
  const [tolPlusMm, setTolPlusMm] = createSignal<number>(0.013);
  const [tolMinusMm, setTolMinusMm] = createSignal<number>(0.013);

  // Manual CAM state
  const [camOps, setCamOps] = createSignal<CamOperation[]>([]);
  const [activeOpId, setActiveOpId] = createSignal<string | null>(null);
  const [gcodeCopied, setGcodeCopied] = createSignal(false);

  let fileInputRef: HTMLInputElement | undefined;

  const basePreset = createMemo<CadPartPreset>(() => {
    if (selectedPresetId() === '__uploaded__' && uploadedPart()) {
      return uploadedPart() as CadPartPreset;
    }
    return CAD_PRESETS.find((p) => p.id === selectedPresetId()) ?? CAD_PRESETS[0];
  });

  const activePart = createMemo<CadPartPreset>(() => {
    const raw = basePreset();
    const geometryPart =
      autoFixApplied() && raw.applyAutoFix ? raw.applyAutoFix() : raw;
    return {
      ...geometryPart,
      materialId: materialOverride(),
    };
  });

  const dfmReport = createMemo<DfmReport>(() => evaluatePartDfm(activePart()));

  const activeMaterial = createMemo(() => getMaterialById(activePart().materialId));

  const partMassGrams = createMemo(() => {
    const vol = activePart().volumeMm3;
    const mat = activeMaterial();
    return vol * mat.trueDensityGPerMm3;
  });

  const holeFeatures = createMemo(() =>
    activePart().features.filter((f) => f.kind === 'hole' || f.kind === 'bore'),
  );

  const selectedHoleFeature = createMemo(() => {
    const holes = holeFeatures();
    const faceId = selectedFaceId();
    if (faceId) {
      const match = holes.find((h) => h.faceId === faceId);
      if (match) return match;
    }
    return holes[0] ?? null;
  });

  // Notify parent when part or DFM changes
  createEffect(() => {
    props.onPartEvaluated?.(activePart(), dfmReport());
  });

  // Reset CAM plan & thread annotations cleanly whenever part geometry changes
  createEffect(() => {
    const part = activePart();
    const report = dfmReport();
    const initialOps = generateInitialCamPlan(part, report);
    setCamOps(initialOps);
    setActiveOpId(initialOps[0]?.id ?? null);
  });

  // Sync annotator defaults when user clicks a different hole in 3D or switches preset
  createEffect(() => {
    const hole = selectedHoleFeature();
    if (!hole) return;
    const existing = threadAnnotations().find((a) => a.faceId === hole.faceId);
    if (existing) {
      setAnnotatorThreadSize(existing.threadSize);
      setAnnotatorThrough(existing.throughHole);
      setAnnotatorDepthMm(existing.threadDepthMm);
      setAnnotatorFlipped(existing.flippedDirection);
    } else {
      const suggested = suggestMetricThread(hole.diameterMm ?? 5.0);
      setAnnotatorThreadSize(suggested?.size ?? 'M6');
      setAnnotatorThrough(Boolean(hole.throughHole));
      setAnnotatorDepthMm(
        Math.min(hole.depthMm ?? 10, suggested?.maxDepthMm ?? hole.depthMm ?? 10),
      );
      setAnnotatorFlipped(false);
    }
  });

  const liveThreadValidation = createMemo(() => {
    const hole = selectedHoleFeature();
    if (!hole) return null;
    return validateThreadAnnotation(
      hole.diameterMm ?? 0,
      hole.depthMm ?? 0,
      annotatorThrough(),
      annotatorThreadSize(),
      annotatorDepthMm(),
    );
  });

  const liveToleranceResult = createMemo(() => {
    const hole = selectedHoleFeature();
    if (!hole || !hole.diameterMm) return null;
    return matchToleranceMethod(hole.diameterMm, tolPlusMm(), tolMinusMm());
  });

  const toolpaths = createMemo(() => generateToolpathSegments(activePart(), camOps()));

  const gcodeText = createMemo(() => generateGcode(activePart(), camOps()));

  const totalCamMinutes = createMemo(() =>
    camOps()
      .filter((op) => op.enabled)
      .reduce((acc, op) => acc + op.estimatedMinutes, 0),
  );

  const activeCamOp = createMemo(
    () => camOps().find((o) => o.id === activeOpId()) ?? camOps()[0] ?? null,
  );

  const handleSelectPreset = (presetId: string) => {
    const target = CAD_PRESETS.find((p) => p.id === presetId);
    if (!target) return;
    setSelectedPresetId(presetId);
    setAutoFixApplied(false);
    setMaterialOverride(target.materialId);
    setSelectedFaceId(null);
    setThreadAnnotations([]);
    setUploadError(null);
  };

  const handleStepFile = async (file: File) => {
    setUploadError(null);
    try {
      const text = await file.text();
      const parsed = parseStepTextToPreset(file.name, text);
      setUploadedPart(parsed);
      setSelectedPresetId('__uploaded__');
      setAutoFixApplied(false);
      setMaterialOverride(parsed.materialId);
      setSelectedFaceId(null);
      setThreadAnnotations([]);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Failed to parse STEP file.');
    }
  };

  const handleFileInputChange = (ev: Event) => {
    const input = ev.currentTarget as HTMLInputElement;
    const file = input.files?.[0];
    if (file) {
      void handleStepFile(file);
    }
    input.value = '';
  };

  const handleSaveThreadAnnotation = () => {
    const hole = selectedHoleFeature();
    const validation = liveThreadValidation();
    if (!hole || !validation) return;

    const newAnn: ThreadAnnotation = {
      id: `thr-${hole.faceId}`,
      faceId: hole.faceId,
      featureName: hole.name,
      holeDiameterMm: hole.diameterMm ?? 0,
      holeDepthMm: hole.depthMm ?? 0,
      throughHole: annotatorThrough(),
      standard: 'metric',
      threadSize: annotatorThreadSize(),
      threadDepthMm: annotatorDepthMm(),
      flippedDirection: annotatorFlipped(),
      validation,
    };

    setThreadAnnotations((prev) => {
      const idx = prev.findIndex((a) => a.faceId === hole.faceId);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = newAnn;
        return next;
      }
      return [...prev, newAnn];
    });
    setSelectedFaceId(hole.faceId);
  };

  const handleFlipAnnotation = (faceId?: string) => {
    const targetFace = faceId ?? selectedHoleFeature()?.faceId;
    if (!targetFace) return;

    if (!faceId || faceId === selectedHoleFeature()?.faceId) {
      setAnnotatorFlipped((f) => !f);
    }

    setThreadAnnotations((prev) => {
      const exists = prev.some((a) => a.faceId === targetFace);
      if (!exists) return prev;
      return prev.map((a) =>
        a.faceId === targetFace ? { ...a, flippedDirection: !a.flippedDirection } : a,
      );
    });
  };

  const handleRemoveAnnotation = (faceId: string) => {
    setThreadAnnotations((prev) => prev.filter((a) => a.faceId !== faceId));
  };

  const updateCamOp = (
    opId: string,
    patch: Partial<CamOperation>,
    resetRpm = false,
  ) => {
    const part = activePart();
    setCamOps((prev) =>
      prev.map((op) =>
        op.id === opId
          ? recalculateCamOp({ ...op, ...patch }, part.materialId, part, resetRpm)
          : op,
      ),
    );
  };

  const handleResetCam = () => {
    const fresh = generateInitialCamPlan(activePart(), dfmReport());
    setCamOps(fresh);
    setActiveOpId(fresh[0]?.id ?? null);
  };

  const handleCopyGcode = async () => {
    try {
      await navigator.clipboard.writeText(gcodeText());
      setGcodeCopied(true);
      window.setTimeout(() => setGcodeCopied(false), 1800);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
  };

  const handleDownloadNc = () => {
    const blob = new Blob([gcodeText()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activePart().id}.nc`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const forgeComparisonBadge = createMemo(() => {
    const part = activePart();
    const rep = dfmReport();
    const wbLabel =
      rep.failCount > 0
        ? `${rep.failCount} FAIL${rep.warnCount > 0 ? ` · ${rep.warnCount} WARN` : ''}`
        : rep.warnCount > 0
          ? `${rep.warnCount} WARN (REACH)`
          : 'ALL PASS (3xD)';

    if (part.observedForgeQuoteUsd !== undefined && part.observedForgeStatus === 'PASS') {
      const caughtMismatch = rep.failCount > 0;
      return {
        text: `Forge Live: $${part.observedForgeQuoteUsd.toFixed(2)} PASS  →  Workbench DFM: ${wbLabel}`,
        tone: caughtMismatch
          ? 'border-red-300 bg-red-50 text-red-800'
          : 'border-emerald-300 bg-emerald-50 text-emerald-800',
      };
    }

    if (part.observedForgeStatus === 'TOO_BIG') {
      return {
        text: `Forge Live: TOO_BIG  →  Workbench DFM: ${wbLabel}`,
        tone: 'border-red-300 bg-red-50 text-red-800',
      };
    }

    return {
      text: `Forge Tool Library Check  →  Workbench DFM: ${wbLabel}`,
      tone:
        rep.failCount > 0
          ? 'border-red-300 bg-red-50 text-red-800'
          : rep.warnCount > 0
            ? 'border-amber-300 bg-amber-50 text-amber-800'
            : 'border-emerald-300 bg-emerald-50 text-emerald-800',
    };
  });

  const handleDropStep = (ev: DragEvent) => {
    ev.preventDefault();
    const file = ev.dataTransfer?.files?.[0];
    if (file) {
      void handleStepFile(file);
    }
  };

  return (
    <div
      class="flex h-full min-h-[680px] flex-col gap-3"
      onDragOver={(ev) => ev.preventDefault()}
      onDrop={handleDropStep}
    >
      {/* Top Bar: Presets + STEP Upload + Material + Live Forge Quote Comparison */}
      <div class="flex flex-wrap items-center justify-between gap-2 rounded border border-forge-border bg-white px-3 py-2 shadow-sm">
        <div class="flex flex-wrap items-center gap-1.5">
          <span class="mr-1 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
            CAD Part:
          </span>
          <For each={CAD_PRESETS}>
            {(preset) => (
              <button
                type="button"
                onClick={() => handleSelectPreset(preset.id)}
                class={`rounded px-2.5 py-1 font-mono text-xs font-semibold transition ${
                  selectedPresetId() === preset.id
                    ? 'cad-bevel-active bg-forge-navy text-white'
                    : 'cad-bevel bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {preset.name}
              </button>
            )}
          </For>

          <Show when={uploadedPart()}>
            {(up) => (
              <button
                type="button"
                onClick={() => {
                  setSelectedPresetId('__uploaded__');
                  setAutoFixApplied(false);
                }}
                class={`rounded px-2.5 py-1 font-mono text-xs font-semibold transition ${
                  selectedPresetId() === '__uploaded__'
                    ? 'cad-bevel-active bg-sky-700 text-white'
                    : 'cad-bevel bg-sky-50 text-sky-800 hover:bg-sky-100'
                }`}
              >
                STEP: {up().name}
              </button>
            )}
          </Show>

          <input
            ref={fileInputRef}
            type="file"
            accept=".step,.stp,.STEP,.STP"
            class="hidden"
            onChange={handleFileInputChange}
          />
          <button
            type="button"
            onClick={() => fileInputRef?.click()}
            class="cad-bevel ml-1 flex items-center gap-1 rounded bg-white px-2.5 py-1 font-mono text-xs font-semibold text-forge-navy hover:bg-slate-50"
          >
            <Upload class="h-3.5 w-3.5" />
            Upload .STEP
          </button>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <label class="flex items-center gap-1.5 font-mono text-xs text-slate-600">
            <span class="font-semibold uppercase text-slate-500">Material:</span>
            <select
              value={materialOverride()}
              onChange={(ev) => setMaterialOverride(ev.currentTarget.value)}
              class="rounded border border-slate-300 bg-slate-50 px-2 py-1 font-mono text-xs font-semibold text-forge-navy focus:border-forge-navy focus:outline-none"
            >
              <For each={FORGE_MATERIALS}>
                {(mat) => <option value={mat.id}>{mat.label}</option>}
              </For>
            </select>
          </label>

          <div
            class={`rounded border px-2.5 py-1 font-mono text-xs font-bold ${forgeComparisonBadge().tone}`}
          >
            {forgeComparisonBadge().text}
          </div>
        </div>
      </div>

      {/* Upload parse error banner */}
      <Show when={uploadError()}>
        {(err) => (
          <div class="flex items-center justify-between rounded border border-red-300 bg-red-50 px-3 py-2 font-mono text-xs text-red-800">
            <span class="flex items-center gap-2">
              <XCircle class="h-4 w-4 shrink-0" />
              {err()}
            </span>
            <button
              type="button"
              onClick={() => setUploadError(null)}
              class="font-bold underline"
            >
              Dismiss
            </button>
          </div>
        )}
      </Show>

      {/* Main 2-Column Workbench Layout */}
      <div class="grid flex-1 grid-cols-1 gap-3 lg:grid-cols-12">
        {/* Left/Center: 3D CAD Viewport + Auto-Fix Banner + Part Engineering Metrics */}
        <div class="flex min-h-[540px] flex-col gap-2.5 lg:col-span-7 xl:col-span-8">
          {/* 1-Click Geometry Auto-Fix Banner */}
          <Show when={basePreset().applyAutoFix && (dfmReport().failCount > 0 || autoFixApplied())}>
            <div
              class={`flex flex-wrap items-center justify-between gap-2 rounded border px-3 py-2 ${
                autoFixApplied()
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                  : 'border-amber-300 bg-amber-50 text-amber-950'
              }`}
            >
              <div class="flex items-start gap-2">
                <Sparkles class="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <div class="text-xs">
                  <div class="font-mono font-bold">
                    {autoFixApplied()
                      ? 'Geometry Auto-Fix Active — All 3 Unmachinable Violations Resolved'
                      : '3 Unmachinable Geometry Violations Caught Before Shop Floor'}
                  </div>
                  <div class="text-[11px] opacity-90">
                    {basePreset().autoFixDescription}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAutoFixApplied((prev) => !prev)}
                class={`flex shrink-0 items-center gap-1.5 rounded px-3 py-1.5 font-mono text-xs font-bold shadow-sm transition ${
                  autoFixApplied()
                    ? 'border border-emerald-600 bg-white text-emerald-800 hover:bg-emerald-100'
                    : 'bg-forge-navy text-white hover:bg-forge-navyDark'
                }`}
              >
                <Show when={autoFixApplied()} fallback={<Sparkles class="h-3.5 w-3.5" />}>
                  <Undo2 class="h-3.5 w-3.5" />
                </Show>
                {autoFixApplied() ? 'Undo / Restore Broken STEP' : 'Apply Geometry Auto-Fix'}
              </button>
            </div>
          </Show>

          {/* 3D Viewport */}
          <div class="relative flex-1 min-h-[430px]">
            <CadViewport
              part={activePart()}
              dfmReport={dfmReport()}
              selectedFaceId={selectedFaceId()}
              onSelectFace={(faceId) => {
                setSelectedFaceId(faceId);
                if (faceId) {
                  const feat = activePart().features.find((f) => f.faceId === faceId);
                  if (
                    feat &&
                    (feat.kind === 'hole' || feat.kind === 'bore') &&
                    inspectorTab() === 'dfm'
                  ) {
                    // Keep user on current tab unless they switch, but selection syncs both tabs
                  }
                }
              }}
              threadAnnotations={threadAnnotations()}
              toolpaths={toolpaths()}
              activeOpId={inspectorTab() === 'cam' ? activeOpId() : null}
              showToolpaths={showToolpaths()}
              onToggleToolpaths={() => setShowToolpaths((v) => !v)}
            />
          </div>

          {/* Bottom Engineering Summary Strip */}
          <div class="grid grid-cols-2 gap-2 rounded border border-forge-border bg-white px-3 py-2 font-mono text-xs sm:grid-cols-4">
            <div>
              <div class="text-[10px] uppercase text-slate-400">Envelope (mm / in)</div>
              <div class="font-bold text-forge-navy">
                {activePart().bboxMm[0]}×{activePart().bboxMm[1]}×{activePart().bboxMm[2]} mm
              </div>
              <div class="text-[10px] text-slate-500">
                {(activePart().bboxMm[0] / 25.4).toFixed(2)}"×
                {(activePart().bboxMm[1] / 25.4).toFixed(2)}"×
                {(activePart().bboxMm[2] / 25.4).toFixed(2)}"
              </div>
            </div>

            <div>
              <div class="text-[10px] uppercase text-slate-400">Part Volume &amp; Mass</div>
              <div class="font-bold text-forge-navy">
                {(activePart().volumeMm3 / 1000).toFixed(2)} cm³
              </div>
              <div class="text-[10px] text-slate-500">
                {partMassGrams().toFixed(1)} g ({(partMassGrams() / 453.592).toFixed(2)} lb)
              </div>
            </div>

            <div>
              <div class="text-[10px] uppercase text-slate-400">Material &amp; Finish</div>
              <div class="font-bold text-forge-navy">{activeMaterial().shortLabel}</div>
              <div class="text-[10px] text-slate-500">
                {activePart().finishId} · {activeMaterial().sfm} SFM
              </div>
            </div>

            <div>
              <div class="text-[10px] uppercase text-slate-400">Source Benchmark</div>
              <div class="truncate font-bold text-slate-700" title={activePart().sourceNote}>
                {activePart().observedForgeQuoteUsd
                  ? `Live Quote: $${activePart().observedForgeQuoteUsd?.toFixed(2)}`
                  : activePart().observedForgeStatus === 'TOO_BIG'
                    ? 'Live Status: TOO_BIG'
                    : `${activePart().features.length} CAD Features`}
              </div>
              <div class="truncate text-[10px] text-slate-500" title={activePart().sourceNote}>
                {activePart().sourceNote}
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Tabbed Inspector */}
        <div class="flex min-h-[540px] flex-col overflow-hidden rounded border border-forge-border bg-white shadow-sm lg:col-span-5 xl:col-span-4">
          {/* Inspector Tabs */}
          <div class="grid grid-cols-3 border-b border-forge-border bg-slate-50 font-mono text-xs">
            <button
              type="button"
              onClick={() => setInspectorTab('dfm')}
              class={`flex items-center justify-center gap-1.5 border-b-2 px-2 py-2.5 font-bold transition ${
                inspectorTab() === 'dfm'
                  ? 'border-forge-navy bg-white text-forge-navy'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <ShieldAlert class="h-3.5 w-3.5" />
              DFM Findings
              <span
                class={`rounded px-1.5 py-0.2 text-[10px] ${
                  dfmReport().failCount > 0
                    ? 'bg-red-100 text-red-700'
                    : dfmReport().warnCount > 0
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-emerald-100 text-emerald-700'
                }`}
              >
                {dfmReport().findings.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setInspectorTab('annotations')}
              class={`flex items-center justify-center gap-1.5 border-b-2 px-2 py-2.5 font-bold transition ${
                inspectorTab() === 'annotations'
                  ? 'border-forge-navy bg-white text-forge-navy'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Wrench class="h-3.5 w-3.5" />
              3D Annotate
              <Show when={threadAnnotations().length > 0}>
                <span class="rounded bg-blue-100 px-1.5 text-[10px] text-blue-700">
                  {threadAnnotations().length}
                </span>
              </Show>
            </button>

            <button
              type="button"
              onClick={() => {
                setInspectorTab('cam');
                setShowToolpaths(true);
              }}
              class={`flex items-center justify-center gap-1.5 border-b-2 px-2 py-2.5 font-bold transition ${
                inspectorTab() === 'cam'
                  ? 'border-forge-navy bg-white text-forge-navy'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Code2 class="h-3.5 w-3.5" />
              CAM &amp; G-Code
            </button>
          </div>

          {/* TAB 1: DFM FINDINGS */}
          <Show when={inspectorTab() === 'dfm'}>
            <div class="flex flex-1 flex-col overflow-hidden">
              {/* Summary Header */}
              <div class="grid grid-cols-4 gap-1.5 border-b border-forge-border bg-slate-50/70 p-2.5 font-mono text-xs">
                <div class="rounded border border-red-200 bg-red-50 px-2 py-1 text-center">
                  <div class="text-[10px] font-semibold text-red-600">FAIL</div>
                  <div class="text-base font-bold text-red-700">{dfmReport().failCount}</div>
                </div>
                <div class="rounded border border-amber-200 bg-amber-50 px-2 py-1 text-center">
                  <div class="text-[10px] font-semibold text-amber-700">WARN</div>
                  <div class="text-base font-bold text-amber-800">{dfmReport().warnCount}</div>
                </div>
                <div class="rounded border border-emerald-200 bg-emerald-50 px-2 py-1 text-center">
                  <div class="text-[10px] font-semibold text-emerald-700">PASS</div>
                  <div class="text-base font-bold text-emerald-800">{dfmReport().passCount}</div>
                </div>
                <div class="rounded border border-slate-200 bg-white px-2 py-1 text-center">
                  <div class="text-[10px] font-semibold text-slate-500">CYCLE EST</div>
                  <div class="text-sm font-bold text-forge-navy">
                    {dfmReport().estimatedCycleMinutes.toFixed(1)}m
                  </div>
                  <div class="text-[10px] text-slate-400">
                    base {dfmReport().baseCycleMinutes.toFixed(1)}m
                  </div>
                </div>
              </div>

              {/* Scrollable Findings List */}
              <div class="flex-1 space-y-2 overflow-y-auto p-2.5">
                <For each={dfmReport().findings}>
                  {(finding) => {
                    const isSelected = () => selectedFaceId() === finding.faceId;
                    return (
                      <button
                        type="button"
                        onClick={() => setSelectedFaceId(finding.faceId)}
                        class={`w-full rounded border p-2.5 text-left transition ${
                          isSelected()
                            ? 'border-blue-600 bg-blue-50/60 ring-1 ring-blue-500'
                            : finding.severity === 'fail'
                              ? 'border-red-200 bg-red-50/35 hover:border-red-400'
                              : finding.severity === 'warn'
                                ? 'border-amber-200 bg-amber-50/35 hover:border-amber-400'
                                : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div class="flex items-start justify-between gap-2">
                          <div class="flex items-center gap-1.5">
                            <Show when={finding.severity === 'fail'}>
                              <XCircle class="h-4 w-4 shrink-0 text-red-600" />
                            </Show>
                            <Show when={finding.severity === 'warn'}>
                              <AlertTriangle class="h-4 w-4 shrink-0 text-amber-600" />
                            </Show>
                            <Show when={finding.severity === 'pass'}>
                              <CheckCircle2 class="h-4 w-4 shrink-0 text-emerald-600" />
                            </Show>
                            <span class="font-mono text-xs font-bold text-slate-900">
                              {finding.title}
                            </span>
                          </div>
                          <span class="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-600">
                            {finding.code}
                          </span>
                        </div>

                        <div class="mt-1 font-mono text-[11px] font-semibold text-forge-navy">
                          {finding.featureName}{' '}
                          <span class="font-normal text-slate-400">({finding.faceId})</span>
                        </div>

                        <p class="mt-1 text-xs leading-snug text-slate-600">{finding.detail}</p>

                        <Show when={finding.matchedTool || finding.reachRatio !== undefined}>
                          <div class="mt-1.5 flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                            <Show when={finding.matchedTool}>
                              <span class="rounded bg-slate-100 px-1.5 py-0.5 text-slate-700">
                                Tool: {finding.matchedTool}
                              </span>
                            </Show>
                            <Show when={finding.reachRatio !== undefined}>
                              <span class="rounded bg-slate-100 px-1.5 py-0.5 font-bold text-slate-700">
                                L/D: {finding.reachRatio}×
                              </span>
                            </Show>
                            <Show when={finding.cycleTimeMultiplier > 1}>
                              <span class="rounded bg-amber-100 px-1.5 py-0.5 font-bold text-amber-800">
                                {finding.cycleTimeMultiplier.toFixed(2)}× cycle
                              </span>
                            </Show>
                          </div>
                        </Show>

                        <Show when={finding.recommendation}>
                          <div class="mt-1.5 rounded border border-slate-200/80 bg-white/80 px-2 py-1 text-[11px] text-slate-700">
                            <span class="font-mono font-bold text-forge-navy">Fix: </span>
                            {finding.recommendation}
                          </div>
                        </Show>
                      </button>
                    );
                  }}
                </For>
              </div>
            </div>
          </Show>

          {/* TAB 2: 3D ANNOTATIONS (SMART THREAD ANNOTATOR + TOLERANCE/REAMER MATCHER) */}
          <Show when={inspectorTab() === 'annotations'}>
            <div class="flex flex-1 flex-col gap-3 overflow-y-auto p-3">
              {/* Hole Picker */}
              <div>
                <div class="mb-1.5 flex items-center justify-between">
                  <span class="font-mono text-[11px] font-bold uppercase text-slate-500">
                    1. Select Hole / Bore (or Click in 3D)
                  </span>
                  <span class="font-mono text-[10px] text-slate-400">
                    {holeFeatures().length} cylindrical features
                  </span>
                </div>
                <div class="grid max-h-28 grid-cols-1 gap-1 overflow-y-auto pr-1">
                  <For each={holeFeatures()}>
                    {(hole) => {
                      const active = () => selectedHoleFeature()?.faceId === hole.faceId;
                      const sug = () => suggestMetricThread(hole.diameterMm ?? 0);
                      return (
                        <button
                          type="button"
                          onClick={() => setSelectedFaceId(hole.faceId)}
                          class={`flex items-center justify-between rounded border px-2 py-1.5 text-left font-mono text-xs transition ${
                            active()
                              ? 'border-blue-600 bg-blue-50 text-blue-950'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <span class="truncate font-semibold">{hole.name}</span>
                          <span class="ml-2 shrink-0 rounded bg-white px-1.5 py-0.5 text-[10px] font-bold text-forge-navy">
                            Ø{hole.diameterMm?.toFixed(1)}
                            {sug() ? ` → ${sug()?.size}` : ''}
                          </span>
                        </button>
                      );
                    }}
                  </For>
                </div>
              </div>

              <Show
                when={selectedHoleFeature()}
                fallback={
                  <div class="rounded border border-slate-200 bg-slate-50 p-3 text-xs text-slate-500">
                    No cylindrical hole features found on this part.
                  </div>
                }
              >
                {(hole) => {
                  const suggested = () => suggestMetricThread(hole().diameterMm ?? 0);
                  return (
                    <>
                      {/* Smart Metric Thread Annotator */}
                      <div class="rounded border border-forge-border bg-slate-50/70 p-2.5">
                        <div class="flex items-center justify-between">
                          <span class="font-mono text-xs font-bold text-forge-navy">
                            2. Smart Thread Annotator (Forge Metric)
                          </span>
                          <span class="font-mono text-[10px] text-slate-500">
                            Hole Ø{hole().diameterMm?.toFixed(2)} × {hole().depthMm?.toFixed(1)}mm
                          </span>
                        </div>

                        <div class="mt-2 grid grid-cols-2 gap-2 font-mono text-xs">
                          <label class="flex flex-col gap-1">
                            <span class="text-[10px] font-bold uppercase text-slate-500">
                              Thread Size (Test M12!)
                            </span>
                            <select
                              value={annotatorThreadSize()}
                              onChange={(ev) => setAnnotatorThreadSize(ev.currentTarget.value)}
                              class="rounded border border-slate-300 bg-white px-2 py-1 font-mono text-xs font-bold text-forge-navy"
                            >
                              <For each={FORGE_METRIC_THREAD_MILLS}>
                                {(spec) => (
                                  <option value={spec.size}>
                                    {spec.size} (Drill Ø{spec.tapDrillMm}mm / max {spec.maxDepthMm}mm)
                                  </option>
                                )}
                              </For>
                            </select>
                          </label>

                          <label class="flex flex-col gap-1">
                            <span class="text-[10px] font-bold uppercase text-slate-500">
                              Depth Mode &amp; Value (mm)
                            </span>
                            <div class="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => setAnnotatorThrough((v) => !v)}
                                class={`rounded border px-2 py-1 text-[11px] font-bold ${
                                  annotatorThrough()
                                    ? 'border-forge-navy bg-forge-navy text-white'
                                    : 'border-slate-300 bg-white text-slate-700'
                                }`}
                              >
                                {annotatorThrough() ? 'THRU' : 'BLIND'}
                              </button>
                              <input
                                type="number"
                                step="0.5"
                                min="1"
                                max="60"
                                disabled={annotatorThrough()}
                                value={annotatorDepthMm()}
                                onInput={(ev) => {
                                  const v = Number.parseFloat(ev.currentTarget.value);
                                  if (Number.isFinite(v)) setAnnotatorDepthMm(v);
                                }}
                                class="w-full rounded border border-slate-300 bg-white px-2 py-1 text-xs disabled:bg-slate-100 disabled:text-slate-400"
                              />
                            </div>
                          </label>
                        </div>

                        {/* Explicit Inline Validation Feedback (never silently wipes selection!) */}
                        <Show when={liveThreadValidation()}>
                          {(val) => (
                            <div class="mt-2">
                              <Show when={val().error}>
                                <div class="rounded border border-red-300 bg-red-50 p-2 text-xs text-red-800">
                                  <div class="flex items-start gap-1.5">
                                    <XCircle class="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                                    <div>
                                      <div class="font-mono font-bold">
                                        Thread Tap-Drill / Depth Mismatch (Selection Preserved)
                                      </div>
                                      <p class="mt-0.5 leading-snug">{val().error}</p>
                                      <Show when={val().suggestedSize}>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            const sugSpec = FORGE_METRIC_THREAD_MILLS.find(
                                              (m) => m.size === val().suggestedSize,
                                            );
                                            if (sugSpec) {
                                              setAnnotatorThreadSize(sugSpec.size);
                                              if (!annotatorThrough()) {
                                                setAnnotatorDepthMm(
                                                  Math.min(
                                                    hole().depthMm ?? sugSpec.maxDepthMm,
                                                    sugSpec.maxDepthMm,
                                                  ),
                                                );
                                              }
                                            }
                                          }}
                                          class="mt-1.5 rounded bg-red-700 px-2 py-0.5 font-mono text-[11px] font-bold text-white hover:bg-red-800"
                                        >
                                          Apply Suggested {val().suggestedSize}
                                        </button>
                                      </Show>
                                    </div>
                                  </div>
                                </div>
                              </Show>

                              <Show when={!val().error && val().warning}>
                                <div class="flex items-start gap-1.5 rounded border border-amber-300 bg-amber-50 p-2 text-xs text-amber-900">
                                  <AlertTriangle class="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                                  <span>{val().warning}</span>
                                </div>
                              </Show>

                              <Show when={val().valid && !val().warning}>
                                <div class="flex items-center gap-1.5 rounded border border-emerald-200 bg-emerald-50 px-2 py-1.5 font-mono text-xs text-emerald-800">
                                  <CheckCircle2 class="h-4 w-4 shrink-0 text-emerald-600" />
                                  <span>
                                    Valid Forge {annotatorThreadSize()} callout (3xD limit{' '}
                                    {val().maxAllowedDepthMm?.toFixed(1)} mm)
                                    {suggested() ? ` · Auto-matched from Ø${hole().diameterMm}mm` : ''}
                                  </span>
                                </div>
                              </Show>
                            </div>
                          )}
                        </Show>

                        {/* Action Buttons: Apply & Flip 3D Red Arrow */}
                        <div class="mt-2.5 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={handleSaveThreadAnnotation}
                            class="flex-1 rounded bg-forge-navy px-2.5 py-1.5 font-mono text-xs font-bold text-white hover:bg-forge-navyDark"
                          >
                            Apply Thread Callout to 3D
                          </button>
                          <button
                            type="button"
                            onClick={() => handleFlipAnnotation()}
                            class="cad-bevel flex items-center gap-1 rounded bg-white px-2.5 py-1.5 font-mono text-xs font-bold text-red-700 hover:bg-red-50"
                          >
                            <ArrowUpDown class="h-3.5 w-3.5" />
                            Flip Arrow ({annotatorFlipped() ? '+Z' : '-Z'})
                          </button>
                        </div>
                      </div>

                      {/* Active 3D Thread Callouts */}
                      <Show when={threadAnnotations().length > 0}>
                        <div class="space-y-1">
                          <div class="font-mono text-[10px] font-bold uppercase text-slate-500">
                            Active 3D Thread Callouts ({threadAnnotations().length})
                          </div>
                          <For each={threadAnnotations()}>
                            {(ann) => (
                              <div
                                class={`flex items-center justify-between rounded border px-2 py-1.5 font-mono text-xs ${
                                  ann.validation.valid
                                    ? 'border-slate-200 bg-white'
                                    : 'border-red-300 bg-red-50'
                                }`}
                              >
                                <button
                                  type="button"
                                  onClick={() => setSelectedFaceId(ann.faceId)}
                                  class="truncate text-left"
                                >
                                  <span class="font-bold text-forge-navy">{ann.threadSize}</span>{' '}
                                  <span class="text-slate-600">
                                    ({ann.throughHole ? 'THRU' : `${ann.threadDepthMm}mm`},{' '}
                                    {ann.flippedDirection ? 'Flipped +Z' : 'Top -Z'})
                                  </span>
                                  <div class="truncate text-[10px] text-slate-400">
                                    {ann.faceId}
                                  </div>
                                </button>
                                <div class="ml-2 flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => handleFlipAnnotation(ann.faceId)}
                                    title="Flip 3D Thread Entry Arrow"
                                    class="rounded border border-slate-300 bg-slate-50 p-1 text-red-700 hover:bg-red-50"
                                  >
                                    <ArrowUpDown class="h-3 w-3" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveAnnotation(ann.faceId)}
                                    title="Remove Annotation"
                                    class="rounded border border-slate-300 bg-slate-50 p-1 text-slate-500 hover:text-red-700"
                                  >
                                    <Trash2 class="h-3 w-3" />
                                  </button>
                                </div>
                              </div>
                            )}
                          </For>
                        </div>
                      </Show>

                      {/* Tolerance & Reamer Matcher */}
                      <div class="rounded border border-forge-border bg-slate-50/70 p-2.5">
                        <div class="font-mono text-xs font-bold text-forge-navy">
                          3. Tight Tolerance &amp; Reamer Matcher
                        </div>
                        <div class="mt-1.5 flex flex-wrap gap-1">
                          <button
                            type="button"
                            onClick={() => {
                              setTolPlusMm(0.127);
                              setTolMinusMm(0.127);
                            }}
                            class="rounded border border-slate-300 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold hover:bg-slate-100"
                          >
                            Std ±0.005" (±0.127mm)
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setTolPlusMm(0.025);
                              setTolMinusMm(0.025);
                            }}
                            class="rounded border border-slate-300 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold hover:bg-slate-100"
                          >
                            Tight ±0.001" (±0.025mm)
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setTolPlusMm(0.013);
                              setTolMinusMm(0.013);
                            }}
                            class="rounded border border-slate-300 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold hover:bg-slate-100"
                          >
                            Bearing ±0.0005" (±0.013mm)
                          </button>
                        </div>

                        <div class="mt-2 grid grid-cols-2 gap-2 font-mono text-xs">
                          <label class="flex flex-col gap-0.5">
                            <span class="text-[10px] text-slate-500">+Tol (mm)</span>
                            <input
                              type="number"
                              step="0.005"
                              min="0.002"
                              max="0.5"
                              value={tolPlusMm()}
                              onInput={(ev) => {
                                const v = Number.parseFloat(ev.currentTarget.value);
                                if (Number.isFinite(v)) setTolPlusMm(v);
                              }}
                              class="rounded border border-slate-300 bg-white px-2 py-1 text-xs"
                            />
                          </label>
                          <label class="flex flex-col gap-0.5">
                            <span class="text-[10px] text-slate-500">-Tol (mm)</span>
                            <input
                              type="number"
                              step="0.005"
                              min="0.002"
                              max="0.5"
                              value={tolMinusMm()}
                              onInput={(ev) => {
                                const v = Number.parseFloat(ev.currentTarget.value);
                                if (Number.isFinite(v)) setTolMinusMm(v);
                              }}
                              class="rounded border border-slate-300 bg-white px-2 py-1 text-xs"
                            />
                          </label>
                        </div>

                        <Show when={liveToleranceResult()}>
                          {(tol) => (
                            <div class="mt-2 rounded border border-slate-200 bg-white p-2 text-xs">
                              <div class="flex items-center justify-between font-mono">
                                <span class="font-bold text-forge-navy">
                                  {tol().method === 'reamer'
                                    ? `Chucking Reamer: ${tol().matchedReamerIn}`
                                    : tol().method === 'bore_interpolate_mic'
                                      ? 'Bore Interpolate + 3-Pt Bore Mic'
                                      : 'Standard CNC Mill (±0.005")'}
                                </span>
                                <span class="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
                                  Band {tol().totalBandMm.toFixed(3)} mm
                                </span>
                              </div>
                              <p class="mt-1 text-[11px] leading-snug text-slate-600">
                                {tol().note}
                              </p>
                            </div>
                          )}
                        </Show>
                      </div>
                    </>
                  );
                }}
              </Show>
            </div>
          </Show>

          {/* TAB 3: MANUAL CAM & G-CODE */}
          <Show when={inspectorTab() === 'cam'}>
            <div class="flex flex-1 flex-col overflow-hidden">
              {/* CAM Summary Bar */}
              <div class="flex items-center justify-between border-b border-forge-border bg-slate-50 px-3 py-2 font-mono text-xs">
                <div>
                  <span class="font-bold text-forge-navy">
                    {camOps().filter((o) => o.enabled).length} Active Ops
                  </span>
                  <span class="mx-1.5 text-slate-300">|</span>
                  <span class="font-bold text-sky-800">
                    Total: {totalCamMinutes().toFixed(2)} min
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleResetCam}
                  class="flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
                >
                  <RotateCcw class="h-3 w-3" />
                  Auto-CAM Reset
                </button>
              </div>

              <div class="flex flex-1 flex-col gap-2.5 overflow-y-auto p-2.5">
                {/* Operation Tree */}
                <div class="space-y-1">
                  <For each={camOps()}>
                    {(op) => {
                      const isSelected = () => activeCamOp()?.id === op.id;
                      return (
                        <div
                          class={`flex items-center gap-2 rounded border px-2 py-1.5 font-mono text-xs transition ${
                            isSelected()
                              ? 'border-blue-600 bg-blue-50'
                              : op.warning
                                ? 'border-red-200 bg-red-50/40'
                                : 'border-slate-200 bg-white hover:bg-slate-50'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={op.enabled}
                            onChange={(ev) =>
                              updateCamOp(op.id, { enabled: ev.currentTarget.checked })
                            }
                            class="h-3.5 w-3.5 accent-forge-navy"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              setActiveOpId(op.id);
                              setSelectedFaceId(op.faceId);
                              setShowToolpaths(true);
                            }}
                            class="flex min-w-0 flex-1 items-center justify-between gap-2 text-left"
                          >
                            <div class="min-w-0">
                              <div class="flex items-center gap-1.5">
                                <span class="rounded bg-slate-200/80 px-1 text-[10px] font-bold text-slate-700">
                                  {op.setup.replace('_Z_PLUS', ' Z+').replace('_Z_MINUS', ' Z-').replace('_4TH_AXIS', ' 4AX')}
                                </span>
                                <span class="truncate font-bold text-slate-800">
                                  {op.order}. {op.name}
                                </span>
                              </div>
                              <div class="truncate text-[10px] text-slate-500">
                                {op.toolLabel} · {op.spindleRpm} RPM · F{op.feedMmMin}
                              </div>
                            </div>
                            <div class="flex shrink-0 items-center gap-1.5">
                              <Show when={op.warning}>
                                <AlertTriangle class="h-3.5 w-3.5 text-red-600" />
                              </Show>
                              <span
                                class={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                                  op.toolClass === '8xD'
                                    ? 'bg-amber-200 text-amber-900'
                                    : op.toolClass === '5xD'
                                      ? 'bg-amber-100 text-amber-800'
                                      : 'bg-slate-100 text-slate-700'
                                }`}
                              >
                                {op.estimatedMinutes.toFixed(1)}m
                              </span>
                            </div>
                          </button>
                        </div>
                      );
                    }}
                  </For>
                </div>

                {/* Selected Op Override Editor */}
                <Show when={activeCamOp()}>
                  {(op) => (
                    <div class="rounded border border-forge-border bg-slate-50 p-2.5">
                      <div class="flex items-center justify-between font-mono text-xs">
                        <span class="flex items-center gap-1.5 font-bold text-forge-navy">
                          <Sliders class="h-3.5 w-3.5" />
                          Op {op().order} Override
                        </span>
                        <span class="font-bold text-sky-800">
                          MRR: {op().mrrCm3Min.toFixed(2)} cm³/min · F{op().feedMmMin} mm/min
                        </span>
                      </div>

                      <Show when={op().warning}>
                        <div class="mt-2 flex items-start gap-1.5 rounded border border-red-300 bg-red-50 p-2 text-xs text-red-800">
                          <AlertTriangle class="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                          <span>{op().warning}</span>
                        </div>
                      </Show>

                      <div class="mt-2 space-y-2 font-mono text-xs">
                        <label class="flex flex-col gap-0.5">
                          <span class="text-[10px] font-bold uppercase text-slate-500">
                            Forge Standard Tool Override
                          </span>
                          <select
                            value={op().toolId}
                            onChange={(ev) => {
                              const newToolId = ev.currentTarget.value;
                              const endmill = ALL_FLAT_ENDMILLS.find((t) => t.id === newToolId);
                              if (endmill) {
                                updateCamOp(
                                  op().id,
                                  {
                                    toolId: endmill.id,
                                    toolLabel: `${endmill.series} ${endmill.fractional} Flat (Ø${endmill.diameterMm}mm)`,
                                    toolDiameterMm: endmill.diameterMm,
                                    toolReachMm: endmill.reachMm,
                                    toolClass: endmill.series as '3xD' | '5xD' | '8xD',
                                  },
                                  true,
                                );
                              }
                            }}
                            class="rounded border border-slate-300 bg-white px-2 py-1 text-xs font-semibold text-forge-navy"
                          >
                            <Show when={!ALL_FLAT_ENDMILLS.some((t) => t.id === op().toolId)}>
                              <option value={op().toolId}>{op().toolLabel}</option>
                            </Show>
                            <For each={ALL_FLAT_ENDMILLS}>
                              {(tool) => (
                                <option value={tool.id}>
                                  {tool.series} {tool.fractional} Flat — Ø{tool.diameterMm}mm (
                                  {tool.reachMm}mm reach)
                                </option>
                              )}
                            </For>
                          </select>
                        </label>

                        <div class="grid grid-cols-3 gap-2">
                          <label class="flex flex-col gap-0.5">
                            <span class="text-[10px] font-bold uppercase text-slate-500">
                              Stepdown ap (mm)
                            </span>
                            <input
                              type="number"
                              step="0.25"
                              min="0.1"
                              max="20"
                              value={op().stepdownMm}
                              onInput={(ev) => {
                                const v = Number.parseFloat(ev.currentTarget.value);
                                if (Number.isFinite(v) && v > 0) {
                                  updateCamOp(op().id, { stepdownMm: v });
                                }
                              }}
                              class="rounded border border-slate-300 bg-white px-2 py-1 text-xs"
                            />
                          </label>

                          <label class="flex flex-col gap-0.5">
                            <span class="text-[10px] font-bold uppercase text-slate-500">
                              Stepover (%)
                            </span>
                            <input
                              type="number"
                              step="5"
                              min="5"
                              max="100"
                              value={op().stepoverPct}
                              onInput={(ev) => {
                                const v = Number.parseFloat(ev.currentTarget.value);
                                if (Number.isFinite(v) && v >= 5) {
                                  updateCamOp(op().id, { stepoverPct: v });
                                }
                              }}
                              class="rounded border border-slate-300 bg-white px-2 py-1 text-xs"
                            />
                          </label>

                          <label class="flex flex-col gap-0.5">
                            <span class="text-[10px] font-bold uppercase text-slate-500">
                              Spindle RPM
                            </span>
                            <input
                              type="number"
                              step="250"
                              min="500"
                              max="24000"
                              value={op().spindleRpm}
                              onInput={(ev) => {
                                const v = Number.parseInt(ev.currentTarget.value, 10);
                                if (Number.isFinite(v) && v >= 500) {
                                  updateCamOp(op().id, { spindleRpm: v });
                                }
                              }}
                              class="rounded border border-slate-300 bg-white px-2 py-1 text-xs"
                            />
                          </label>
                        </div>
                      </div>
                    </div>
                  )}
                </Show>

                {/* Live Post-Processed G-Code Box */}
                <div class="flex flex-col overflow-hidden rounded border border-slate-800 bg-slate-950">
                  <div class="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-2.5 py-1.5 font-mono text-[11px] text-slate-300">
                    <span class="font-bold text-sky-400">
                      O1001.NC ({gcodeText().split('\n').length} lines)
                    </span>
                    <div class="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => void handleCopyGcode()}
                        class="flex items-center gap-1 rounded bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-200 hover:bg-slate-700"
                      >
                        <Show when={gcodeCopied()} fallback={<Copy class="h-3 w-3" />}>
                          <Check class="h-3 w-3 text-emerald-400" />
                        </Show>
                        {gcodeCopied() ? 'Copied' : 'Copy'}
                      </button>
                      <button
                        type="button"
                        onClick={handleDownloadNc}
                        class="flex items-center gap-1 rounded bg-sky-700 px-2 py-0.5 text-[10px] font-semibold text-white hover:bg-sky-600"
                      >
                        <Download class="h-3 w-3" />
                        .NC
                      </button>
                    </div>
                  </div>
                  <pre class="max-h-48 overflow-auto p-2.5 font-mono text-[11px] leading-relaxed text-emerald-300">
                    {gcodeText()}
                  </pre>
                </div>
              </div>
            </div>
          </Show>
        </div>
      </div>
    </div>
  );
}
