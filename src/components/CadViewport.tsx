import { createEffect, createSignal, onCleanup, onMount, Show } from 'solid-js';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  Crosshair,
  Eye,
  Flame,
  Layers,
  Play,
  RotateCcw,
} from 'lucide-solid';
import type {
  CadFeature,
  CadPartPreset,
  CamOpType,
  DfmReport,
  DfmSeverity,
  ThreadAnnotation,
} from '../domain/types';

export interface CadViewportProps {
  part: CadPartPreset;
  dfmReport: DfmReport;
  selectedFaceId: string | null;
  onSelectFace: (faceId: string | null) => void;
  threadAnnotations: ThreadAnnotation[];
  toolpaths: Array<{
    opId: string;
    opType: CamOpType;
    points: [number, number, number][];
  }>;
  activeOpId?: string | null;
  showToolpaths?: boolean;
  onToggleToolpaths?: () => void;
}

interface MeshRecord {
  mesh: THREE.Mesh;
  material: THREE.MeshStandardMaterial;
  edgeLine?: THREE.LineSegments;
  edgeMaterial?: THREE.LineBasicMaterial;
  feature: CadFeature;
  isOuterBody: boolean;
}

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.max(0, Math.min(radius, hw * 0.48, hh * 0.48));
  const shape = new THREE.Shape();

  if (r <= 0.01) {
    shape.moveTo(-hw, -hh);
    shape.lineTo(hw, -hh);
    shape.lineTo(hw, hh);
    shape.lineTo(-hw, hh);
    shape.closePath();
    return shape;
  }

  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.absarc(hw - r, -hh + r, r, -Math.PI / 2, 0, false);
  shape.lineTo(hw, hh - r);
  shape.absarc(hw - r, hh - r, r, 0, Math.PI / 2, false);
  shape.lineTo(-hw + r, hh);
  shape.absarc(-hw + r, hh - r, r, Math.PI / 2, Math.PI, false);
  shape.lineTo(-hw, -hh + r);
  shape.absarc(-hw + r, -hh + r, r, Math.PI, (3 * Math.PI) / 2, false);
  shape.closePath();
  return shape;
}

function disposeObjectTree(obj: THREE.Object3D): void {
  obj.traverse((child) => {
    if (child instanceof THREE.Mesh || child instanceof THREE.Line || child instanceof THREE.LineSegments) {
      child.geometry.dispose();
      const mat = child.material;
      if (Array.isArray(mat)) {
        mat.forEach((m) => m.dispose());
      } else {
        mat.dispose();
      }
    }
  });
}

function getBaseColorForFeature(
  feature: CadFeature,
  severity: DfmSeverity,
  heatmapOn: boolean,
): number {
  if (!heatmapOn) {
    if (feature.kind === 'flange' || feature.kind === 'envelope') return 0xc2ccd9;
    if (feature.kind === 'boss') return 0xb4c0d0;
    if (feature.kind === 'pocket' || feature.kind === 'slot') return 0x8a99ad;
    return 0x64748b;
  }

  if (severity === 'fail') return 0xef4444;
  if (severity === 'warn') return 0xf59e0b;

  // Pass styling: crisp machined aluminum body + emerald accent on machined features
  if (feature.kind === 'flange' || feature.kind === 'envelope') return 0xcbd5e1;
  if (feature.kind === 'boss') return 0x94a3b8;
  return 0x10b981;
}

export function CadViewport(props: CadViewportProps) {
  let containerRef: HTMLDivElement | undefined;

  const [xrayMode, setXrayMode] = createSignal(false);
  const [heatmapMode, setHeatmapMode] = createSignal(true);
  const [internalToolpaths, setInternalToolpaths] = createSignal(true);
  const [hoveredFeature, setHoveredFeature] = createSignal<CadFeature | null>(null);
  const [webglError, setWebglError] = createSignal<string | null>(null);

  const toolpathsVisible = () =>
    props.showToolpaths !== undefined ? props.showToolpaths : internalToolpaths();

  const handleToggleToolpaths = () => {
    if (props.onToggleToolpaths) {
      props.onToggleToolpaths();
    } else {
      setInternalToolpaths((prev) => !prev);
    }
  };

  // Three.js mutable state kept outside reactive graph
  let renderer: THREE.WebGLRenderer | null = null;
  let scene: THREE.Scene | null = null;
  let camera: THREE.PerspectiveCamera | null = null;
  let controls: OrbitControls | null = null;
  let cadRoot: THREE.Group | null = null;
  let partGroup: THREE.Group | null = null;
  let arrowGroup: THREE.Group | null = null;
  let toolpathGroup: THREE.Group | null = null;
  let gridHelper: THREE.GridHelper | null = null;
  let spindleMarker: THREE.Group | null = null;
  let animationFrameId: number | null = null;
  let resizeObserver: ResizeObserver | null = null;

  let meshRecords: MeshRecord[] = [];
  let spindlePathPoints: THREE.Vector3[] = [];
  let spindleProgress = 0;

  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  let pointerDownPos: { x: number; y: number } | null = null;

  const fitCameraToPart = (part: CadPartPreset) => {
    if (!camera || !controls) return;
    const [bx, by, bz] = part.bboxMm;
    const maxDim = Math.max(bx, by, bz, 30);
    const dist = maxDim * 1.48;
    camera.position.set(dist * 0.82, dist * 0.72, dist * 0.92);
    camera.near = Math.max(0.5, maxDim * 0.005);
    camera.far = Math.max(4000, maxDim * 20);
    camera.updateProjectionMatrix();
    controls.target.set(0, bz * 0.45, 0);
    controls.update();

    if (gridHelper && scene) {
      scene.remove(gridHelper);
      gridHelper.geometry.dispose();
      const mat = gridHelper.material;
      if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
      else mat.dispose();
      const gridSpan = Math.max(240, Math.ceil((maxDim * 2.2) / 40) * 40);
      gridHelper = new THREE.GridHelper(gridSpan, 24, 0x94a3b8, 0xd4dce7);
      gridHelper.position.y = -0.15;
      scene.add(gridHelper);
    }
  };

  const applyMaterialStates = () => {
    const selectedId = props.selectedFaceId;
    const hoveredId = hoveredFeature()?.faceId ?? null;
    const severityMap = props.dfmReport.faceSeverityMap;
    const isXray = xrayMode();
    const isHeatmap = heatmapMode();

    for (const rec of meshRecords) {
      const faceId = rec.feature.faceId;
      const severity: DfmSeverity = severityMap[faceId] ?? 'pass';
      const isSelected = selectedId === faceId;
      const isHovered = hoveredId === faceId;

      if (isSelected) {
        rec.material.color.setHex(0x2563eb);
        rec.material.emissive.setHex(0x1d4ed8);
        rec.material.emissiveIntensity = 0.28;
      } else {
        const baseColor = getBaseColorForFeature(rec.feature, severity, isHeatmap);
        rec.material.color.setHex(baseColor);
        if (isHovered) {
          rec.material.emissive.setHex(0x3b82f6);
          rec.material.emissiveIntensity = 0.22;
        } else if (isHeatmap && severity === 'fail') {
          rec.material.emissive.setHex(0x991b1b);
          rec.material.emissiveIntensity = 0.14;
        } else {
          rec.material.emissive.setHex(0x000000);
          rec.material.emissiveIntensity = 0;
        }
      }

      if (rec.isOuterBody) {
        rec.material.wireframe = isXray;
        rec.material.transparent = true;
        rec.material.opacity = isXray ? 0.18 : 0.74;
        rec.material.depthWrite = false;
      } else {
        rec.material.wireframe = false;
        rec.material.transparent = isXray;
        rec.material.opacity = isXray ? 0.82 : 0.96;
        rec.material.depthWrite = true;
      }
      rec.material.needsUpdate = true;

      if (rec.edgeMaterial) {
        if (isSelected) {
          rec.edgeMaterial.color.setHex(0xfacc15);
          rec.edgeMaterial.opacity = 1.0;
        } else if (isHovered) {
          rec.edgeMaterial.color.setHex(0x2563eb);
          rec.edgeMaterial.opacity = 0.95;
        } else if (isHeatmap && severity === 'fail') {
          rec.edgeMaterial.color.setHex(0x7f1d1d);
          rec.edgeMaterial.opacity = 0.9;
        } else {
          rec.edgeMaterial.color.setHex(0x334155);
          rec.edgeMaterial.opacity = rec.isOuterBody ? 0.65 : 0.78;
        }
      }
    }
  };

  const rebuildPartGeometry = (part: CadPartPreset) => {
    if (!partGroup) return;
    disposeObjectTree(partGroup);
    partGroup.clear();
    meshRecords = [];

    const [, by] = part.bboxMm;

    for (const feature of part.features) {
      const [cx, cy, cz] = feature.centerMm;
      const isOuterBody = feature.kind === 'flange' || feature.kind === 'envelope';

      const material = new THREE.MeshStandardMaterial({
        color: 0xcbd5e1,
        roughness: isOuterBody ? 0.36 : 0.44,
        metalness: isOuterBody ? 0.28 : 0.18,
        transparent: isOuterBody,
        opacity: isOuterBody ? 0.74 : 0.96,
        depthWrite: !isOuterBody,
        polygonOffset: true,
        polygonOffsetFactor: isOuterBody ? 2 : -1,
        polygonOffsetUnits: isOuterBody ? 2 : -1,
      });

      let geometry: THREE.BufferGeometry;
      let meshRotationX = 0;

      if (feature.kind === 'hole' || feature.kind === 'bore') {
        const radius = Math.max(0.4, (feature.diameterMm ?? 4) / 2);
        const depth = Math.max(1, feature.depthMm ?? 10);
        geometry = new THREE.CylinderGeometry(radius, radius, depth, 32, 1, false);
        if (feature.setup !== 'OP3_4TH_AXIS') {
          meshRotationX = Math.PI / 2;
        }
      } else if (feature.kind === 'pocket' || feature.kind === 'slot') {
        const sx = feature.sizeMm?.[0] ?? feature.lengthMm ?? 16;
        const sy = feature.sizeMm?.[1] ?? feature.widthMm ?? 12;
        const sz = feature.sizeMm?.[2] ?? feature.depthMm ?? 8;
        const cornerR = feature.cornerRadiusMm ?? 0;
        const shape = createRoundedRectShape(sx, sy, cornerR);
        const extrude = new THREE.ExtrudeGeometry(shape, {
          depth: sz,
          bevelEnabled: false,
          curveSegments: 16,
        });
        extrude.translate(0, 0, -sz / 2);
        geometry = extrude;
      } else {
        const sx = feature.sizeMm?.[0] ?? feature.lengthMm ?? part.bboxMm[0];
        const sy = feature.sizeMm?.[1] ?? feature.widthMm ?? part.bboxMm[1];
        const sz = feature.sizeMm?.[2] ?? feature.depthMm ?? part.bboxMm[2];
        geometry = new THREE.BoxGeometry(sx, sy, sz);
      }

      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(cx, cy, cz);
      mesh.rotation.x = meshRotationX;
      mesh.userData = {
        faceId: feature.faceId,
        featureId: feature.id,
        isOuterBody,
      };
      mesh.renderOrder = isOuterBody ? 2 : 1;
      partGroup.add(mesh);

      const edgesGeom = new THREE.EdgesGeometry(geometry, 24);
      const edgeMat = new THREE.LineBasicMaterial({
        color: 0x334155,
        transparent: true,
        opacity: isOuterBody ? 0.65 : 0.8,
      });
      const edgeLine = new THREE.LineSegments(edgesGeom, edgeMat);
      edgeLine.position.copy(mesh.position);
      edgeLine.rotation.copy(mesh.rotation);
      edgeLine.renderOrder = 3;
      partGroup.add(edgeLine);

      // Add a crisp top-entry collar on recessed pockets, slots, and holes for visibility & effortless picking
      if (feature.kind === 'hole' || feature.kind === 'bore') {
        const radius = Math.max(0.4, (feature.diameterMm ?? 4) / 2);
        const depth = Math.max(1, feature.depthMm ?? 10);
        const ringGeom = new THREE.RingGeometry(radius * 0.88, radius + 0.55, 32);
        const ringMat = new THREE.MeshBasicMaterial({
          color: 0x1e293b,
          side: THREE.DoubleSide,
        });
        const ringMesh = new THREE.Mesh(ringGeom, ringMat);
        if (feature.setup === 'OP3_4TH_AXIS') {
          const sign = cy >= 0 ? 1 : -1;
          ringMesh.position.set(cx, sign * (by / 2 + 0.18), cz);
          ringMesh.rotation.x = Math.PI / 2;
        } else {
          ringMesh.position.set(cx, cy, cz + depth / 2 + 0.16);
        }
        ringMesh.userData = {
          faceId: feature.faceId,
          featureId: feature.id,
          isOuterBody: false,
        };
        partGroup.add(ringMesh);
      } else if (feature.kind === 'pocket' || feature.kind === 'slot') {
        const sx = feature.sizeMm?.[0] ?? feature.lengthMm ?? 16;
        const sy = feature.sizeMm?.[1] ?? feature.widthMm ?? 12;
        const sz = feature.sizeMm?.[2] ?? feature.depthMm ?? 8;
        const cornerR = feature.cornerRadiusMm ?? 0;
        const rimShape = createRoundedRectShape(sx, sy, cornerR);
        const rimPoints = rimShape.getPoints(32).map((p) => new THREE.Vector3(p.x, p.y, 0));
        rimPoints.push(rimPoints[0].clone());
        const rimGeom = new THREE.BufferGeometry().setFromPoints(rimPoints);
        const rimMat = new THREE.LineBasicMaterial({ color: 0x0f172a });
        const rimLine = new THREE.Line(rimGeom, rimMat);
        rimLine.position.set(cx, cy, cz + sz / 2 + 0.2);
        rimLine.renderOrder = 4;
        partGroup.add(rimLine);
      }

      meshRecords.push({
        mesh,
        material,
        edgeLine,
        edgeMaterial: edgeMat,
        feature,
        isOuterBody,
      });
    }

    applyMaterialStates();
  };

  const rebuildThreadArrows = (part: CadPartPreset, annotations: ThreadAnnotation[]) => {
    if (!arrowGroup) return;
    disposeObjectTree(arrowGroup);
    arrowGroup.clear();

    const [, by, bz] = part.bboxMm;
    const arrowScale = Math.max(10, Math.min(24, bz * 0.55));

    for (const ann of annotations) {
      const feature = part.features.find((f) => f.faceId === ann.faceId);
      if (!feature) continue;

      const [cx, cy, cz] = feature.centerMm;
      const depth = feature.depthMm ?? 12;
      const radius = Math.max(1.2, (feature.diameterMm ?? 4) / 2);

      const singleArrow = new THREE.Group();
      singleArrow.name = `ARROW_${ann.faceId}`;

      const arrowColor = ann.validation.valid ? 0xdc2626 : 0xff0033;
      const shaftLen = arrowScale * 0.68;
      const headLen = arrowScale * 0.34;
      const shaftRadius = Math.max(0.45, Math.min(1.15, radius * 0.28));
      const headRadius = shaftRadius * 2.4;

      const mat = new THREE.MeshStandardMaterial({
        color: arrowColor,
        emissive: 0x991b1b,
        emissiveIntensity: ann.validation.valid ? 0.25 : 0.55,
        roughness: 0.3,
      });

      const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(shaftRadius, shaftRadius, shaftLen, 16),
        mat,
      );
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(headRadius, headLen, 18),
        mat,
      );

      // Build canonical arrow pointing along -Y in local arrow space, then orient
      shaft.position.y = headLen + shaftLen / 2;
      cone.position.y = headLen / 2;
      cone.rotation.z = Math.PI;

      const arrowInner = new THREE.Group();
      arrowInner.add(shaft);
      arrowInner.add(cone);

      if (feature.setup === 'OP3_4TH_AXIS') {
        const sign = cy >= 0 ? 1 : -1;
        const surfaceY = sign * (by / 2 + 1.5);
        singleArrow.position.set(cx, surfaceY, cz);
        if (sign > 0) {
          // Point inward (-Y) by default; flip outward (+Y) when flipped
          arrowInner.rotation.z = ann.flippedDirection ? Math.PI : 0;
          if (ann.flippedDirection) arrowInner.position.y = shaftLen + headLen;
        } else {
          // Point inward (+Y) by default; flip outward (-Y) when flipped
          arrowInner.rotation.z = ann.flippedDirection ? 0 : Math.PI;
          if (!ann.flippedDirection) arrowInner.position.y = -(shaftLen + headLen);
        }
      } else {
        const zTop = cz + depth / 2 + 1.5;
        singleArrow.position.set(cx, cy, zTop);
        // Rotate canonical -Y arrow so it points along -Z (into hole) or +Z (flipped)
        arrowInner.rotation.x = ann.flippedDirection ? -Math.PI / 2 : Math.PI / 2;
        if (ann.flippedDirection) {
          arrowInner.position.z = shaftLen + headLen;
        }
      }

      singleArrow.add(arrowInner);

      // Highlight collar ring on annotated hole
      const haloGeom = new THREE.RingGeometry(radius + 0.5, radius + 1.4, 28);
      const haloMat = new THREE.MeshBasicMaterial({
        color: arrowColor,
        side: THREE.DoubleSide,
      });
      const halo = new THREE.Mesh(haloGeom, haloMat);
      if (feature.setup === 'OP3_4TH_AXIS') {
        const sign = cy >= 0 ? 1 : -1;
        halo.position.set(cx, sign * (by / 2 + 0.25), cz);
        halo.rotation.x = Math.PI / 2;
      } else {
        halo.position.set(cx, cy, cz + depth / 2 + 0.24);
      }
      arrowGroup.add(halo);
      arrowGroup.add(singleArrow);
    }
  };

  const rebuildToolpaths = (
    segments: CadViewportProps['toolpaths'],
    activeOpId: string | null | undefined,
    visible: boolean,
  ) => {
    if (!toolpathGroup) return;
    disposeObjectTree(toolpathGroup);
    toolpathGroup.clear();
    spindlePathPoints = [];
    spindleProgress = 0;

    if (spindleMarker) {
      spindleMarker.visible = false;
    }
    if (!visible || segments.length === 0) return;

    const activeSegments = activeOpId
      ? segments.filter((s) => s.opId === activeOpId)
      : segments;
    const animSource = activeSegments.length > 0 ? activeSegments : segments;

    for (const seg of segments) {
      if (seg.points.length < 2) continue;
      const isSelectedOp = Boolean(activeOpId && seg.opId === activeOpId);
      const pts = seg.points.map(([x, y, z]) => new THREE.Vector3(x, y, z));
      const geom = new THREE.BufferGeometry().setFromPoints(pts);

      let color = 0x0284c7; // cyan roughing/face
      if (seg.opType === 'contour_finish' || seg.opType === 'peck_drill') color = 0x059669;
      if (seg.opType === 'helical_thread_mill') color = 0x7c3aed;
      if (seg.opType === 'slot_mill') color = 0xd97706;
      if (isSelectedOp) color = 0x0ea5e9;

      const mat = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity: activeOpId ? (isSelectedOp ? 1.0 : 0.26) : 0.82,
      });

      const line = new THREE.Line(geom, mat);
      line.renderOrder = 5;
      toolpathGroup.add(line);
    }

    for (const seg of animSource) {
      for (const [x, y, z] of seg.points) {
        spindlePathPoints.push(new THREE.Vector3(x, y, z));
      }
    }

    if (spindleMarker && spindlePathPoints.length >= 2) {
      spindleMarker.visible = true;
      spindleMarker.position.copy(spindlePathPoints[0]);
    }
  };

  const pickFaceAtPointer = (clientX: number, clientY: number): CadFeature | null => {
    if (!containerRef || !camera || !partGroup) return null;
    const rect = containerRef.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;

    pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNdc, camera);

    const hits = raycaster.intersectObjects(partGroup.children, false);
    if (hits.length === 0) return null;

    // Prefer detailed features (holes, bores, pockets, slots, bosses) over outer billet
    const prioritized =
      hits.find((h) => h.object.userData.faceId && !h.object.userData.isOuterBody) ??
      hits.find((h) => Boolean(h.object.userData.faceId));

    if (!prioritized) return null;
    const faceId = prioritized.object.userData.faceId as string;
    return props.part.features.find((f) => f.faceId === faceId) ?? null;
  };

  onMount(() => {
    if (!containerRef) return;

    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    } catch (err) {
      setWebglError(
        err instanceof Error ? err.message : 'WebGL rendering context is unavailable.',
      );
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0xeaf0f7, 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const width = Math.max(100, containerRef.clientWidth);
    const height = Math.max(100, containerRef.clientHeight);
    renderer.setSize(width, height);
    containerRef.appendChild(renderer.domElement);

    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(40, width / height, 0.5, 4000);
    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.maxPolarAngle = Math.PI * 0.495;

    // Studio CAD lighting rig
    const hemi = new THREE.HemisphereLight(0xffffff, 0x94a3b8, 0.95);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
    keyLight.position.set(160, 240, 180);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xcbd5e1, 0.65);
    rimLight.position.set(-180, 110, -140);
    scene.add(rimLight);

    gridHelper = new THREE.GridHelper(320, 24, 0x94a3b8, 0xd4dce7);
    gridHelper.position.y = -0.15;
    scene.add(gridHelper);

    // CAD Z-up root group: rotates native CNC (X, Y, Z) into Three.js (X, Z, -Y)
    cadRoot = new THREE.Group();
    cadRoot.rotation.x = -Math.PI / 2;
    scene.add(cadRoot);

    partGroup = new THREE.Group();
    arrowGroup = new THREE.Group();
    toolpathGroup = new THREE.Group();
    cadRoot.add(partGroup);
    cadRoot.add(arrowGroup);
    cadRoot.add(toolpathGroup);

    // Animated CNC spindle-tip indicator
    spindleMarker = new THREE.Group();
    const cutterCone = new THREE.Mesh(
      new THREE.ConeGeometry(1.7, 7.5, 16),
      new THREE.MeshStandardMaterial({
        color: 0x0284c7,
        emissive: 0x0369a1,
        emissiveIntensity: 0.4,
        metalness: 0.5,
        roughness: 0.25,
      }),
    );
    cutterCone.rotation.x = -Math.PI / 2;
    cutterCone.position.z = 3.75;
    const tipBall = new THREE.Mesh(
      new THREE.SphereGeometry(0.9, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 }),
    );
    spindleMarker.add(cutterCone);
    spindleMarker.add(tipBall);
    spindleMarker.visible = false;
    cadRoot.add(spindleMarker);

    const domEl = renderer.domElement;

    const handlePointerDown = (ev: PointerEvent) => {
      pointerDownPos = { x: ev.clientX, y: ev.clientY };
    };

    const handlePointerMove = (ev: PointerEvent) => {
      const hit = pickFaceAtPointer(ev.clientX, ev.clientY);
      const prev = hoveredFeature();
      if (hit?.faceId !== prev?.faceId) {
        setHoveredFeature(hit);
        domEl.style.cursor = hit ? 'pointer' : 'grab';
        applyMaterialStates();
      }
    };

    const handlePointerUp = (ev: PointerEvent) => {
      if (!pointerDownPos) return;
      const dist = Math.hypot(ev.clientX - pointerDownPos.x, ev.clientY - pointerDownPos.y);
      pointerDownPos = null;
      if (dist < 5) {
        const hit = pickFaceAtPointer(ev.clientX, ev.clientY);
        props.onSelectFace(hit ? hit.faceId : null);
      }
    };

    const handlePointerLeave = () => {
      if (hoveredFeature() !== null) {
        setHoveredFeature(null);
        applyMaterialStates();
      }
    };

    domEl.addEventListener('pointerdown', handlePointerDown);
    domEl.addEventListener('pointermove', handlePointerMove);
    domEl.addEventListener('pointerup', handlePointerUp);
    domEl.addEventListener('pointerleave', handlePointerLeave);

    resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || !renderer || !camera) return;
      const w = Math.max(100, entry.contentRect.width);
      const h = Math.max(100, entry.contentRect.height);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(containerRef);

    // Build initial scene content
    rebuildPartGeometry(props.part);
    fitCameraToPart(props.part);
    rebuildThreadArrows(props.part, props.threadAnnotations);
    rebuildToolpaths(props.toolpaths, props.activeOpId, toolpathsVisible());

    let lastTime = performance.now();
    const animate = (now: number) => {
      animationFrameId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (spindleMarker && spindleMarker.visible && spindlePathPoints.length >= 2) {
        const totalSegs = spindlePathPoints.length - 1;
        spindleProgress = (spindleProgress + dt * Math.max(2.5, totalSegs * 0.14)) % totalSegs;
        const idx = Math.floor(spindleProgress);
        const frac = spindleProgress - idx;
        const pA = spindlePathPoints[idx];
        const pB = spindlePathPoints[Math.min(idx + 1, totalSegs)];
        spindleMarker.position.lerpVectors(pA, pB, frac);
      }

      controls?.update();
      if (renderer && scene && camera) {
        renderer.render(scene, camera);
      }
    };
    animationFrameId = requestAnimationFrame(animate);

    onCleanup(() => {
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
      resizeObserver?.disconnect();
      domEl.removeEventListener('pointerdown', handlePointerDown);
      domEl.removeEventListener('pointermove', handlePointerMove);
      domEl.removeEventListener('pointerup', handlePointerUp);
      domEl.removeEventListener('pointerleave', handlePointerLeave);
      controls?.dispose();
      if (scene) disposeObjectTree(scene);
      renderer?.dispose();
      if (domEl.parentNode === containerRef) {
        containerRef?.removeChild(domEl);
      }
    });
  });

  // Track previous part ID so geometry auto-fits on part switch, not on every Auto-Fix toggle
  let lastPartId = '';
  createEffect(() => {
    const part = props.part;
    if (!partGroup) return;
    rebuildPartGeometry(part);
    if (part.id !== lastPartId) {
      lastPartId = part.id;
      fitCameraToPart(part);
    }
  });

  // Update colors & wireframe/heatmap/selection states cleanly without rebuilding meshes
  createEffect(() => {
    void props.selectedFaceId;
    void props.dfmReport;
    void xrayMode();
    void heatmapMode();
    applyMaterialStates();
  });

  // Update 3D red thread direction arrows whenever annotations change
  createEffect(() => {
    rebuildThreadArrows(props.part, props.threadAnnotations);
  });

  // Update 3D CAM toolpath overlay lines & active spindle animation
  createEffect(() => {
    rebuildToolpaths(props.toolpaths, props.activeOpId, toolpathsVisible());
  });

  const activeHudFeature = () => {
    const hovered = hoveredFeature();
    if (hovered) return { feature: hovered, mode: 'HOVER' as const };
    if (props.selectedFaceId) {
      const sel = props.part.features.find((f) => f.faceId === props.selectedFaceId);
      if (sel) return { feature: sel, mode: 'SELECTED' as const };
    }
    return null;
  };

  return (
    <div class="relative h-full w-full overflow-hidden rounded border border-forge-border bg-[#eaf0f7] select-none">
      <Show
        when={!webglError()}
        fallback={
          <div class="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
            <div class="font-mono text-sm font-bold text-forge-navy">
              3D WebGL Context Unavailable — Engineering Geometry Fallback
            </div>
            <p class="max-w-md text-xs text-slate-600">{webglError()}</p>
            <div class="grid grid-cols-2 gap-2 text-left font-mono text-xs">
              {props.part.features.map((f) => {
                const sev = props.dfmReport.faceSeverityMap[f.faceId] ?? 'pass';
                return (
                  <button
                    type="button"
                    onClick={() => props.onSelectFace(f.faceId)}
                    class={`rounded border px-2 py-1 text-left ${
                      props.selectedFaceId === f.faceId
                        ? 'border-blue-600 bg-blue-50 text-blue-900'
                        : sev === 'fail'
                          ? 'border-red-300 bg-red-50 text-red-800'
                          : sev === 'warn'
                            ? 'border-amber-300 bg-amber-50 text-amber-800'
                            : 'border-slate-300 bg-white text-slate-700'
                    }`}
                  >
                    <div class="font-bold">{f.faceId}</div>
                    <div class="truncate text-[11px]">{f.name}</div>
                  </button>
                );
              })}
            </div>
          </div>
        }
      >
        <div ref={containerRef} class="h-full w-full" />
      </Show>

      {/* Top-left subtle CAD orientation badge */}
      <div class="pointer-events-none absolute left-3 top-3 flex items-center gap-2 rounded border border-slate-300/90 bg-white/90 px-2.5 py-1 font-mono text-[11px] text-slate-700 shadow-sm backdrop-blur-sm">
        <span class="font-bold text-forge-navy">{props.part.fileName}</span>
        <span class="text-slate-300">|</span>
        <span>
          {props.part.bboxMm[0]}×{props.part.bboxMm[1]}×{props.part.bboxMm[2]} mm
        </span>
      </div>

      {/* Top-right CAD Toolbar */}
      <div class="absolute right-3 top-3 flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => fitCameraToPart(props.part)}
          title="Reset Isometric Camera"
          class="cad-bevel flex items-center gap-1 rounded bg-white/95 px-2 py-1 font-mono text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw class="h-3.5 w-3.5 text-forge-navy" />
          Reset View
        </button>

        <button
          type="button"
          onClick={() => setXrayMode((v) => !v)}
          title="Toggle Wireframe / X-Ray Stock View"
          class={`flex items-center gap-1 rounded px-2 py-1 font-mono text-[11px] font-semibold transition ${
            xrayMode()
              ? 'cad-bevel-active bg-forge-navy text-white'
              : 'cad-bevel bg-white/95 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <Eye class="h-3.5 w-3.5" />
          X-Ray
        </button>

        <button
          type="button"
          onClick={handleToggleToolpaths}
          title="Toggle 3D CAM Toolpath Preview"
          class={`flex items-center gap-1 rounded px-2 py-1 font-mono text-[11px] font-semibold transition ${
            toolpathsVisible()
              ? 'cad-bevel-active bg-sky-700 text-white'
              : 'cad-bevel bg-white/95 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <Play class="h-3.5 w-3.5" />
          Toolpaths
        </button>

        <button
          type="button"
          onClick={() => setHeatmapMode((v) => !v)}
          title="Toggle DFM Severity Heatmap"
          class={`flex items-center gap-1 rounded px-2 py-1 font-mono text-[11px] font-semibold transition ${
            heatmapMode()
              ? 'cad-bevel-active bg-forge-navy text-white'
              : 'cad-bevel bg-white/95 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <Flame class="h-3.5 w-3.5" />
          DFM Heatmap
        </button>
      </div>

      {/* Bottom-left live Face Pick / Hover HUD */}
      <Show when={activeHudFeature()}>
        {(hud) => {
          const sev = () => props.dfmReport.faceSeverityMap[hud().feature.faceId] ?? 'pass';
          return (
            <div class="pointer-events-none absolute bottom-3 left-3 flex items-center gap-2 rounded border border-slate-300 bg-white/95 px-2.5 py-1.5 font-mono text-xs shadow-sm backdrop-blur-sm">
              <Crosshair class="h-3.5 w-3.5 text-blue-600" />
              <span class="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
                {hud().mode}
              </span>
              <span class="font-bold text-forge-navy">{hud().feature.faceId}</span>
              <span class="text-slate-400">·</span>
              <span class="text-slate-600">{hud().feature.surfaceType}</span>
              <span class="text-slate-400">·</span>
              <span
                class={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                  sev() === 'fail'
                    ? 'bg-red-100 text-red-700'
                    : sev() === 'warn'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-emerald-100 text-emerald-700'
                }`}
              >
                {sev()}
              </span>
            </div>
          );
        }}
      </Show>

      {/* Bottom-right DFM legend */}
      <div class="pointer-events-none absolute bottom-3 right-3 flex items-center gap-2.5 rounded border border-slate-300/90 bg-white/90 px-2.5 py-1 font-mono text-[10px] text-slate-600 shadow-sm">
        <span class="flex items-center gap-1">
          <Layers class="h-3 w-3 text-slate-500" />
          Click any face to inspect
        </span>
        <span class="flex items-center gap-1">
          <span class="inline-block h-2 w-2 rounded-full bg-emerald-500" />
          3xD Pass
        </span>
        <span class="flex items-center gap-1">
          <span class="inline-block h-2 w-2 rounded-full bg-amber-500" />
          5xD/8xD Warn
        </span>
        <span class="flex items-center gap-1">
          <span class="inline-block h-2 w-2 rounded-full bg-red-500" />
          DFM Fail
        </span>
      </div>
    </div>
  );
}
