import { Layers, Pause, Play, RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { useSmoothScroll } from './SmoothScroll';

type PieceId = 'crown' | 'wedge' | 'block';

interface PieceMeta {
  id: PieceId;
  title: string;
  subtitle: string;
}

const PIECE_META: Record<PieceId, PieceMeta> = {
  crown: {
    id: 'crown',
    title: 'Growth Engine',
    subtitle: 'Store & performance ads',
  },
  wedge: {
    id: 'wedge',
    title: 'Leak Fix',
    subtitle: 'Conversion & retention',
  },
  block: {
    id: 'block',
    title: 'Delivered Orders',
    subtitle: 'Profit kept after returns',
  },
};

function detectSoftwareGl(): boolean {
  try {
    const testCanvas = document.createElement('canvas');
    const gl =
      testCanvas.getContext('webgl2') ||
      testCanvas.getContext('webgl') ||
      testCanvas.getContext('experimental-webgl');
    if (!gl) return true;
    const ext = (gl as WebGLRenderingContext).getExtension('WEBGL_debug_renderer_info');
    if (!ext) return false;
    const renderer = String(
      (gl as WebGLRenderingContext).getParameter(ext.UNMASKED_RENDERER_WEBGL) || ''
    );
    return /SwiftShader|llvmpipe|Software|Mesa OffScreen/i.test(renderer);
  } catch {
    return true;
  }
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      6,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
    grad.addColorStop(0.45, 'rgba(0, 0, 0, 0.34)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  return new THREE.CanvasTexture(canvas);
}

function createLimeReflectionTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      4,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, 'rgba(134, 244, 28, 0.24)');
    grad.addColorStop(0.5, 'rgba(100, 190, 20, 0.08)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Helper to create a CNC-machined two-layer logo module:
 * - Precision beveled front face shell (lime or ceramic white)
 * - Recessed brushed graphite structural core backing plate
 */
function createModule(
  shape: THREE.Shape,
  faceMat: THREE.Material,
  coreMat: THREE.Material,
  faceDepth: number,
  coreDepth: number,
  pieceId: PieceId
) {
  const moduleGroup = new THREE.Group();
  moduleGroup.userData.pieceId = pieceId;

  const faceGeo = new THREE.ExtrudeGeometry(shape, {
    depth: faceDepth,
    bevelEnabled: true,
    bevelThickness: 0.042,
    bevelSize: 0.026,
    bevelSegments: 5,
    curveSegments: 8,
  });
  faceGeo.translate(0, 0, 0.03);

  const coreGeo = new THREE.ExtrudeGeometry(shape, {
    depth: coreDepth,
    bevelEnabled: true,
    bevelThickness: 0.028,
    bevelSize: 0.012,
    bevelSegments: 3,
    curveSegments: 6,
  });
  coreGeo.translate(0, 0, -coreDepth - 0.015);

  const faceMesh = new THREE.Mesh(faceGeo, faceMat);
  faceMesh.userData.pieceId = pieceId;

  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  coreMesh.userData.pieceId = pieceId;

  moduleGroup.add(faceMesh, coreMesh);

  return {
    group: moduleGroup,
    faceMesh,
    coreMesh,
    geometries: [faceGeo, coreGeo],
  };
}

/**
 * Builds the exact 3-piece TZS Pixels logo mark normalized to [-1.18..1.18]
 * matching the uploaded logo artwork:
 *   - Upper-right chamfered lime hook
 *   - Lower-left chamfered lime wedge
 *   - Lower-right crisp white L block
 */
function buildExactMonogram() {
  const S = 2.36; // total logo width & height in world units
  const px = (u: number) => (u - 0.5) * S; // [0..1] -> [-1.18..1.18]
  const py = (v: number) => (v - 0.5) * S; // [0..1] -> [-1.18..1.18] (Y-up)

  // Material 1: Vivid glossy lime anodized aluminum (echoing uploaded logo)
  const limeMat = new THREE.MeshPhysicalMaterial({
    color: 0x86f51b,
    emissive: 0x162d00,
    emissiveIntensity: 0.22,
    roughness: 0.2,
    metalness: 0.1,
    clearcoat: 0.9,
    clearcoatRoughness: 0.1,
    reflectivity: 0.85,
  });

  // Material 2: Satin architectural ceramic white
  const whiteMat = new THREE.MeshPhysicalMaterial({
    color: 0xf6faf0,
    roughness: 0.34,
    metalness: 0.04,
    clearcoat: 0.38,
    clearcoatRoughness: 0.26,
  });

  // Material 3: Brushed dark graphite anodized aluminum rear chassis (high roughness delta)
  const coreMat = new THREE.MeshStandardMaterial({
    color: 0x1a2016,
    roughness: 0.52,
    metalness: 0.78,
  });

  // 1) Upper-right chamfered lime piece:
  //    Top bar (0..0.67, 0.71..1.0), 45° chamfer (0.67,1.0)->(1.0,0.67),
  //    Right stem down to (1.0, 0.455) meeting white block corner at (0.71, 0.455)
  const crownShape = new THREE.Shape();
  crownShape.moveTo(px(0.0), py(1.0));
  crownShape.lineTo(px(0.67), py(1.0));
  crownShape.lineTo(px(1.0), py(0.67));
  crownShape.lineTo(px(1.0), py(0.455));
  crownShape.lineTo(px(0.715), py(0.455));
  crownShape.lineTo(px(0.715), py(0.715));
  crownShape.lineTo(px(0.0), py(0.715));
  crownShape.closePath();

  // 2) Lower-left chamfered lime wedge:
  //    Left edge chamfered at bottom-left corner (0.0, 0.28)->(0.275, 0.0)
  const wedgeShape = new THREE.Shape();
  wedgeShape.moveTo(px(0.0), py(0.455));
  wedgeShape.lineTo(px(0.275), py(0.455));
  wedgeShape.lineTo(px(0.275), py(0.0));
  wedgeShape.lineTo(px(0.0), py(0.28));
  wedgeShape.closePath();

  // 3) Lower-right white L-block:
  //    Vertical stem from (0.455..0.715, 0..0.455), bottom foot extending to x=1.0
  //    Corner (0.715, 0.455) kisses the upper lime piece precisely!
  const blockShape = new THREE.Shape();
  blockShape.moveTo(px(0.455), py(0.455));
  blockShape.lineTo(px(0.715), py(0.455));
  blockShape.lineTo(px(0.715), py(0.275));
  blockShape.lineTo(px(1.0), py(0.275));
  blockShape.lineTo(px(1.0), py(0.0));
  blockShape.lineTo(px(0.455), py(0.0));
  blockShape.closePath();

  const crown = createModule(crownShape, limeMat, coreMat, 0.26, 0.16, 'crown');
  const wedge = createModule(wedgeShape, limeMat, coreMat, 0.26, 0.16, 'wedge');
  const block = createModule(blockShape, whiteMat, coreMat, 0.26, 0.16, 'block');

  const root = new THREE.Group();
  root.add(crown.group, wedge.group, block.group);

  // Subtle recessed dark-silver shadow spacer plate behind center to unify depth when assembled
  const seamGroup = new THREE.Group();
  const barGeo = new THREE.BoxGeometry(S * 0.22, 0.02, 0.02);
  const barMat = new THREE.MeshStandardMaterial({
    color: 0xbff365,
    roughness: 0.35,
    metalness: 0.6,
    transparent: true,
    opacity: 0.35,
  });
  const connector = new THREE.Mesh(barGeo, barMat);
  connector.position.set(px(0.58), py(0.455), -0.09);
  seamGroup.add(connector);
  root.add(seamGroup);

  return {
    root,
    modules: [
      {
        id: 'crown' as PieceId,
        ...crown,
        explodePos: new THREE.Vector3(0.0, 0.28, 0.22),
        coreExplodeZ: -0.34,
      },
      {
        id: 'wedge' as PieceId,
        ...wedge,
        explodePos: new THREE.Vector3(-0.34, -0.18, 0.14),
        coreExplodeZ: -0.3,
      },
      {
        id: 'block' as PieceId,
        ...block,
        explodePos: new THREE.Vector3(0.28, -0.22, 0.36),
        coreExplodeZ: -0.38,
      },
    ],
    seamGroup,
    pickables: [crown.faceMesh, crown.coreMesh, wedge.faceMesh, wedge.coreMesh, block.faceMesh, block.coreMesh],
    geometries: [...crown.geometries, ...wedge.geometries, ...block.geometries, barGeo],
    materials: [limeMat, whiteMat, coreMat, barMat],
  };
}

export function HeroScene3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [exploded, setExploded] = useState(false);
  const [autoSway, setAutoSway] = useState(true);
  const [hoveredPiece, setHoveredPiece] = useState<PieceId | null>(null);
  const [webglReady, setWebglReady] = useState(true);

  const explodedRef = useRef(false);
  const autoSwayRef = useRef(true);
  const hoveredRef = useRef<PieceId | null>(null);
  const resetTriggerRef = useRef(0);
  const { scrollProgressRef } = useSmoothScroll();

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);

  useEffect(() => {
    autoSwayRef.current = autoSway;
  }, [autoSway]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const initialW = Math.max(240, container.clientWidth);
    const initialH = Math.max(240, container.clientHeight);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initialW, initialH);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = false;

    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'pan-y';

    const scene = new THREE.Scene();

    // Environment reflections from procedural studio RoomEnvironment
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    // Clean straight-on heroic 3/4 camera angle so the logo reads instantaneously
    const defaultCamPos = new THREE.Vector3(-0.9, 0.42, 5.1);
    const camera = new THREE.PerspectiveCamera(34, initialW / initialH, 0.1, 40);
    camera.position.copy(defaultCamPos);

    // OrbitControls — zoom disabled so Lenis scrolling stays smooth
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.minPolarAngle = Math.PI * 0.28;
    controls.maxPolarAngle = Math.PI * 0.72;
    controls.rotateSpeed = 0.7;
    controls.target.set(0, -0.05, 0);
    controls.update();

    let isDragging = false;
    const onControlStart = () => {
      isDragging = true;
    };
    const onControlEnd = () => {
      isDragging = false;
    };
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('end', onControlEnd);

    // High-contrast studio lighting matching the logo's crisp black + lime light sweep
    const hemiLight = new THREE.HemisphereLight(0xf0f7ec, 0x0f1a06, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ea, 2.6);
    keyLight.position.set(4.5, 5.2, 6.0);
    scene.add(keyLight);

    // Diagonal lime rim lights echoing the user's logo artwork
    const topLeftRim = new THREE.DirectionalLight(0xa3ff3b, 2.1);
    topLeftRim.position.set(-4.8, 3.8, -1.8);
    scene.add(topLeftRim);

    const bottomRightRim = new THREE.DirectionalLight(0x88f522, 1.5);
    bottomRightRim.position.set(4.2, -3.5, 1.6);
    scene.add(bottomRightRim);

    // Centerpiece: Exact 3-piece TZS Pixels logo sculpture
    const monogram = buildExactMonogram();
    scene.add(monogram.root);

    // Subtle grounded studio stage directly beneath the floating sculpture
    const shadowTex = createContactShadowTexture();
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.78,
    });
    const shadowGeo = new THREE.PlaneGeometry(4.1, 4.1);
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, -1.62, 0);
    scene.add(shadowPlane);

    const reflectTex = createLimeReflectionTexture();
    const reflectMat = new THREE.MeshBasicMaterial({
      map: reflectTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.85,
    });
    const reflectGeo = new THREE.PlaneGeometry(4.6, 4.6);
    const reflectPlane = new THREE.Mesh(reflectGeo, reflectMat);
    reflectPlane.rotation.x = -Math.PI / 2;
    reflectPlane.position.set(0, -1.63, 0);
    scene.add(reflectPlane);

    // Whisper-quiet hairline floor ring for spatial scale (flat on floor, never crossing logo)
    const floorRingGeo = new THREE.RingGeometry(1.75, 1.77, 96);
    floorRingGeo.rotateX(-Math.PI / 2);
    const floorRingMat = new THREE.MeshBasicMaterial({
      color: 0xbff365,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const floorRing = new THREE.Mesh(floorRingGeo, floorRingMat);
    floorRing.position.set(0, -1.62, 0);
    scene.add(floorRing);

    // Raycaster for clean hover-inspect interaction on the 3 logo pieces
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(99, 99);
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, inside: false };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointer.targetX = nx;
      pointer.targetY = ny;
      pointer.inside = true;
      pointerNdc.set(nx, ny);
    };
    const onPointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
      pointer.inside = false;
      pointerNdc.set(99, 99);
      if (hoveredRef.current !== null) {
        hoveredRef.current = null;
        setHoveredPiece(null);
      }
    };

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave, { passive: true });

    // Responsive sizing
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(240, Math.floor(entry.contentRect.width));
      const h = Math.max(240, Math.floor(entry.contentRect.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Pause loop when offscreen or tab hidden
    let isVisible = true;
    let isTabVisible = !document.hidden;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);
    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    // Per-module hover mix values
    const hoverMix: Record<PieceId, number> = { crown: 0, wedge: 0, block: 0 };

    let disposed = false;
    let rafId = 0;
    let timeoutId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let explodeMix = 0;
    let lastResetSeen = resetTriggerRef.current;

    const afterDraw = (cb: () => void) => {
      if (!isSoftwareGl) {
        rafId = window.requestAnimationFrame(cb);
        return;
      }
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const status = sync
            ? gl.clientWaitSync(sync, 0, 0)
            : gl.ALREADY_SIGNALED;
          if (
            status === gl.ALREADY_SIGNALED ||
            status === gl.CONDITION_SATISFIED
          ) {
            if (sync) gl.deleteSync(sync);
            timeoutId = window.setTimeout(() => {
              if (!disposed) rafId = window.requestAnimationFrame(cb);
            }, 80);
          } else {
            timeoutId = window.setTimeout(poll, 16);
          }
        };
        poll();
      } else {
        timeoutId = window.setTimeout(() => {
          if (!disposed) rafId = window.requestAnimationFrame(cb);
        }, 90);
      }
    };

    const tick = (now: number) => {
      if (disposed) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001));
      lastTime = now;

      if (!isVisible || !isTabVisible) {
        timeoutId = window.setTimeout(() => {
          if (!disposed) rafId = window.requestAnimationFrame(tick);
        }, 120);
        return;
      }

      if (lastResetSeen !== resetTriggerRef.current) {
        lastResetSeen = resetTriggerRef.current;
        camera.position.copy(defaultCamPos);
        controls.target.set(0, -0.05, 0);
        controls.update();
      }

      // Smooth pointer tilt
      pointer.x += (pointer.targetX - pointer.x) * Math.min(1, dt * 5);
      pointer.y += (pointer.targetY - pointer.y) * Math.min(1, dt * 5);

      // Smooth explode state
      const targetExplode = explodedRef.current ? 1 : 0;
      explodeMix += (targetExplode - explodeMix) * Math.min(1, dt * 5.4);

      if (!prefersReduced) {
        elapsed += dt;
      }

      // Subtle raycasting for hovering the 3 monogram modules (skipped during drag)
      if (pointer.inside && !isDragging) {
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(monogram.pickables, false);
        const hitId = (hits[0]?.object?.userData?.pieceId as PieceId | undefined) ?? null;
        if (hitId !== hoveredRef.current) {
          hoveredRef.current = hitId;
          setHoveredPiece(hitId);
        }
      }

      // Update each of the 3 machined modules cleanly
      for (const mod of monogram.modules) {
        const targetHover = hoveredRef.current === mod.id ? 1 : 0;
        hoverMix[mod.id] += (targetHover - hoverMix[mod.id]) * Math.min(1, dt * 9);
        const liftZ = hoverMix[mod.id] * 0.14;

        mod.group.position.set(
          mod.explodePos.x * explodeMix,
          mod.explodePos.y * explodeMix,
          mod.explodePos.z * explodeMix + liftZ
        );
        mod.coreMesh.position.z = mod.coreExplodeZ * explodeMix;
      }

      // Fade internal connector line when assembled
      monogram.seamGroup.visible = explodeMix > 0.04;

      // Controlled, always-legible gentle sway + subtle scroll response
      const scrollP = scrollProgressRef.current;
      const swayY =
        autoSwayRef.current && !isDragging && !prefersReduced
          ? Math.sin(elapsed * 0.65) * 0.18
          : 0;
      const swayX =
        autoSwayRef.current && !isDragging && !prefersReduced
          ? Math.cos(elapsed * 0.48) * 0.04
          : 0;

      monogram.root.rotation.y = swayY + pointer.x * 0.14 + scrollP * 0.28;
      monogram.root.rotation.x = swayX - pointer.y * 0.1;
      monogram.root.position.y = prefersReduced ? 0.05 : 0.05 + Math.sin(elapsed * 1.1) * 0.06;

      // Keep shadow softly reactive to float height
      const floatScale = 1 - (monogram.root.position.y - 0.05) * 0.35;
      shadowPlane.scale.setScalar(floatScale);

      controls.update();
      renderer.render(scene, camera);

      afterDraw(() => tick(performance.now()));
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timeoutId);
      resizeObserver.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('end', onControlEnd);
      controls.dispose();

      monogram.geometries.forEach((g) => g.dispose());
      monogram.materials.forEach((m) => m.dispose());
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      reflectGeo.dispose();
      reflectMat.dispose();
      reflectTex.dispose();
      floorRingGeo.dispose();
      floorRingMat.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  const activeMeta = hoveredPiece ? PIECE_META[hoveredPiece] : null;

  return (
    <div className="relative w-full h-[360px] sm:h-[420px] lg:h-[490px] rounded-lg overflow-hidden bg-[#060904] border border-light-primary/25 shadow-[0_24px_60px_-24px_rgba(24,42,3,0.45)]">
      {/* Diagonal lime light sweep matching the uploaded TZS Pixels logo artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 62% 28% at 10% 8%, rgba(134, 245, 27, 0.34), rgba(62, 130, 8, 0.14) 45%, transparent 78%), radial-gradient(ellipse 60% 26% at 88% 92%, rgba(134, 245, 27, 0.32), rgba(62, 130, 8, 0.12) 48%, transparent 80%)',
        }}
      />

      {/* Minimal top-left hint */}
      <div className="pointer-events-none absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#bff365]/85">
          Drag to rotate · Hover layers
        </span>
        {activeMeta && (
          <span className="font-mono text-[11px] tracking-[0.04em] text-[#eff2e5] bg-[#142009] border border-[#bff365]/30 rounded-full px-2.5 py-0.5">
            {activeMeta.title} — {activeMeta.subtitle}
          </span>
        )}
      </div>

      {/* Dedicated WebGL canvas mount point */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D TZS Pixels monogram"
        role="img"
      />

      {/* Fallback if WebGL unavailable */}
      {!webglReady && (
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <img
            src="/assets/aistudio/cd98184e-cde3-4f69-b45f-fb16a0179829_b4549791.jpg"
            alt="TZS Pixels geometric monogram"
            className="w-44 h-44 rounded-lg object-cover border border-[#bff365]/30"
          />
        </div>
      )}

      {/* Minimal grounded control dock — no backdrop-blur over WebGL */}
      <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 rounded-full bg-[#121c08] border border-[#bff365]/25 p-1">
        <button
          type="button"
          onClick={() => setExploded((prev) => !prev)}
          aria-pressed={exploded}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] tracking-[0.04em] transition-colors cursor-pointer ${
            exploded
              ? 'bg-[#bff365] text-[#131f00] font-semibold'
              : 'text-[#eff2e5]/85 hover:bg-[#213310]'
          }`}
        >
          <Layers className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{exploded ? 'Assemble' : 'Explode'}</span>
        </button>

        <button
          type="button"
          onClick={() => setAutoSway((prev) => !prev)}
          aria-pressed={autoSway}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] tracking-[0.04em] text-[#eff2e5]/85 hover:bg-[#213310] transition-colors cursor-pointer"
        >
          {autoSway ? (
            <Pause className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          <span>{autoSway ? 'Pause' : 'Motion'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setExploded(false);
            resetTriggerRef.current += 1;
          }}
          aria-label="Reset 3D view"
          className="inline-flex items-center justify-center rounded-full w-7 h-7 text-[#eff2e5]/85 hover:bg-[#213310] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
