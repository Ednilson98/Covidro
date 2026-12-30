import {useEffect, useRef, useState} from 'react';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RectAreaLightUniformsLib} from 'three/addons/lights/RectAreaLightUniformsLib.js';
import type {GlassPreset} from '../../data/covidro';

interface Hero3DProps {
  preset: GlassPreset;
}

const _targetColor = new THREE.Color();
const _targetAttenuation = new THREE.Color();
const _targetEdgeColor = new THREE.Color();

function createArchitecturalGlassGeometry(
  width: number,
  height: number,
  thickness: number,
  cornerRadius = 0.04,
  bevel = 0.025,
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const hw = width / 2;
  const hh = height / 2;

  shape.moveTo(-hw + cornerRadius, -hh);
  shape.lineTo(hw - cornerRadius, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + cornerRadius);
  shape.lineTo(hw, hh - cornerRadius);
  shape.quadraticCurveTo(hw, hh, hw - cornerRadius, hh);
  shape.lineTo(-hw + cornerRadius, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - cornerRadius);
  shape.lineTo(-hw, -hh + cornerRadius);
  shape.quadraticCurveTo(-hw, -hh, -hw + cornerRadius, -hh);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 4,
    curveSegments: 14,
  });
  geo.center();
  return geo;
}

function createDiagonalSheenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 512, 512);
    const grad = ctx.createLinearGradient(0, 0, 512, 512);
    grad.addColorStop(0.0, 'rgba(255, 255, 255, 0.34)');
    grad.addColorStop(0.18, 'rgba(255, 255, 255, 0.08)');
    grad.addColorStop(0.32, 'rgba(255, 255, 255, 0.30)');
    grad.addColorStop(0.41, 'rgba(255, 255, 255, 0.02)');
    grad.addColorStop(0.68, 'rgba(255, 255, 255, 0.0)');
    grad.addColorStop(0.84, 'rgba(255, 255, 255, 0.16)');
    grad.addColorStop(1.0, 'rgba(255, 255, 255, 0.04)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSoftShadowCausticTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 512, 256);

    // Diffused architectural contact shadow
    const shadow = ctx.createRadialGradient(256, 128, 18, 256, 128, 220);
    shadow.addColorStop(0, 'rgba(15, 35, 52, 0.20)');
    shadow.addColorStop(0.45, 'rgba(15, 35, 52, 0.09)');
    shadow.addColorStop(1, 'rgba(15, 35, 52, 0)');
    ctx.fillStyle = shadow;
    ctx.fillRect(0, 0, 512, 256);

    // Subtle refracted aqua glass caustic band projected forward
    const caustic = ctx.createRadialGradient(305, 152, 6, 305, 152, 120);
    caustic.addColorStop(0, 'rgba(116, 184, 188, 0.26)');
    caustic.addColorStop(0.5, 'rgba(158, 212, 218, 0.08)');
    caustic.addColorStop(1, 'rgba(158, 212, 218, 0)');
    ctx.fillStyle = caustic;
    ctx.fillRect(0, 0, 512, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBackdropGradientTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 512, 512);
    grad.addColorStop(0, '#eef3f7');
    grad.addColorStop(0.55, '#e4edf3');
    grad.addColorStop(1, '#dce7ee');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    // Subtle architectural vertical wall joints behind the glass to showcase refraction
    ctx.strokeStyle = 'rgba(15, 45, 70, 0.065)';
    ctx.lineWidth = 2;
    [130, 260, 390].forEach((x) => {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 512);
      ctx.stroke();
    });
    // Soft diagonal daylight shaft on wall
    const shaft = ctx.createLinearGradient(40, 0, 380, 440);
    shaft.addColorStop(0, 'rgba(255, 255, 255, 0.65)');
    shaft.addColorStop(0.5, 'rgba(255, 255, 255, 0.12)');
    shaft.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = shaft;
    ctx.fillRect(0, 0, 512, 512);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function Hero3D({preset}: Hero3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const presetRef = useRef<GlassPreset>(preset);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    presetRef.current = preset;
  }, [preset]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2),
    );
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    const rect = container.getBoundingClientRect();
    const width = Math.max(rect.width, 320);
    const height = Math.max(rect.height, 360);
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    const handleContextRestored = () => setWebglFailed(false);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener(
      'webglcontextrestored',
      handleContextRestored,
    );

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0.3, 0.25, 8.2);
    camera.lookAt(0, -0.05, 0);

    // Procedural bright studio reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.03);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Clean gallery daylight lighting rig
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xd9e4ec, 1.45);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffaf2, 2.2);
    keyLight.position.set(4.5, 6.5, 5.5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd9eff5, 1.35);
    rimLight.position.set(-4.5, 3.0, -3.5);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const windowSoftbox = new THREE.RectAreaLight(0xffffff, 4.2, 2.6, 5.2);
      windowSoftbox.position.set(-3.8, 1.8, 4.0);
      windowSoftbox.lookAt(0, 0, 0);
      scene.add(windowSoftbox);

      const topStrip = new THREE.RectAreaLight(0xeef7fa, 2.6, 5.5, 1.0);
      topStrip.position.set(0.5, 4.8, 1.5);
      topStrip.lookAt(0, 0, 0);
      scene.add(topStrip);
    }

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const sheenTex = createDiagonalSheenTexture();
    const shadowTex = createSoftShadowCausticTexture();
    const wallTex = createBackdropGradientTexture();
    wallTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    textures.push(sheenTex, shadowTex, wallTex);

    // Subtle architectural sample wall behind the glass panes so transparency/refraction reads immediately
    const wallGeo = new THREE.PlaneGeometry(7.2, 5.6);
    geometries.push(wallGeo);
    const wallMat = new THREE.MeshBasicMaterial({
      map: wallTex,
      transparent: true,
      opacity: 0.92,
    });
    materials.push(wallMat);
    const wallPlane = new THREE.Mesh(wallGeo, wallMat);
    wallPlane.position.set(0.0, 0.15, -1.65);
    wallPlane.renderOrder = 0;
    scene.add(wallPlane);

    // Soft hairline framing border on the architectural backdrop slab
    const wallFrameGeo = new THREE.EdgesGeometry(wallGeo);
    geometries.push(wallFrameGeo);
    const wallFrameMat = new THREE.LineBasicMaterial({
      color: 0xb6c7d4,
      transparent: true,
      opacity: 0.45,
    });
    materials.push(wallFrameMat);
    wallPlane.add(new THREE.LineSegments(wallFrameGeo, wallFrameMat));

    // Main Showroom Group
    const showroom = new THREE.Group();
    scene.add(showroom);

    const initial = presetRef.current;

    // Materials for brushed anodized aluminum / satin stainless steel floor channels
    const aluminumMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5de,
      metalness: 0.82,
      roughness: 0.34,
      envMapIntensity: 1.0,
    });
    materials.push(aluminumMat);

    const darkAnodizedMat = new THREE.MeshStandardMaterial({
      color: 0x3b4d5e,
      metalness: 0.65,
      roughness: 0.42,
      envMapIntensity: 0.9,
    });
    materials.push(darkAnodizedMat);

    // --- PANEL 1: Primary tall vertical architectural glass pane ---
    const mainGroup = new THREE.Group();
    mainGroup.position.set(-0.35, 0.05, 0.0);
    mainGroup.rotation.y = 0.24;
    showroom.add(mainGroup);

    const mainW = 2.45;
    const mainH = 3.55;
    const mainT = 0.11;

    const mainGeo = createArchitecturalGlassGeometry(
      mainW,
      mainH,
      mainT,
      0.035,
      0.024,
    );
    geometries.push(mainGeo);

    const mainGlassMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(initial.color),
      metalness: 0.0,
      roughness: initial.roughness,
      transmission: isSoftwareGl ? 0 : initial.transmission,
      transparent: true,
      opacity: isSoftwareGl ? 0.56 : 0.98,
      ior: 1.52,
      thickness: initial.thickness,
      attenuationColor: new THREE.Color(initial.attenuation),
      attenuationDistance: 2.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      envMapIntensity: 1.25,
      depthWrite: false,
    });
    materials.push(mainGlassMat);

    const mainMesh = new THREE.Mesh(mainGeo, mainGlassMat);
    mainMesh.renderOrder = 2;
    mainGroup.add(mainMesh);

    // Realistic green/aqua cut-glass edge rim (signature physical glass thickness cue)
    const mainEdgeGeo = new THREE.EdgesGeometry(mainGeo, 25);
    geometries.push(mainEdgeGeo);
    const mainEdgeMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(initial.edgeColor),
      transparent: true,
      opacity: 0.78,
    });
    materials.push(mainEdgeMat);
    const mainEdges = new THREE.LineSegments(mainEdgeGeo, mainEdgeMat);
    mainEdges.renderOrder = 3;
    mainGroup.add(mainEdges);

    // Thin physical tint strip along the right vertical & top polished edges to show real 10mm glass depth
    const edgeStripMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(initial.edgeColor),
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    });
    materials.push(edgeStripMat);

    const rightEdgeGeo = new THREE.BoxGeometry(0.028, mainH, mainT + 0.038);
    geometries.push(rightEdgeGeo);
    const rightEdge = new THREE.Mesh(rightEdgeGeo, edgeStripMat);
    rightEdge.position.set(mainW / 2 + 0.012, 0, 0);
    rightEdge.renderOrder = 2;
    mainGroup.add(rightEdge);

    const topEdgeGeo = new THREE.BoxGeometry(mainW + 0.028, 0.028, mainT + 0.038);
    geometries.push(topEdgeGeo);
    const topEdge = new THREE.Mesh(topEdgeGeo, edgeStripMat);
    topEdge.position.set(0, mainH / 2 + 0.012, 0);
    topEdge.renderOrder = 2;
    mainGroup.add(topEdge);

    // Subtle specular reflection sheen on the front face of main glass panel
    const mainSheenGeo = new THREE.PlaneGeometry(mainW - 0.06, mainH - 0.06);
    geometries.push(mainSheenGeo);
    const mainSheenMat = new THREE.MeshBasicMaterial({
      map: sheenTex,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
    });
    materials.push(mainSheenMat);
    const mainSheen = new THREE.Mesh(mainSheenGeo, mainSheenMat);
    mainSheen.position.z = mainT / 2 + 0.028;
    mainSheen.renderOrder = 3;
    mainGroup.add(mainSheen);

    // Minimalist brushed aluminum base shoe (grounds panel as a real showroom sample)
    const shoeGeo = new THREE.BoxGeometry(mainW + 0.14, 0.14, 0.28);
    geometries.push(shoeGeo);
    const mainShoe = new THREE.Mesh(shoeGeo, aluminumMat);
    mainShoe.position.set(0, -mainH / 2 - 0.04, 0);
    mainShoe.renderOrder = 4;
    mainGroup.add(mainShoe);

    const gasketGeo = new THREE.BoxGeometry(mainW + 0.06, 0.03, 0.17);
    geometries.push(gasketGeo);
    const mainGasket = new THREE.Mesh(gasketGeo, darkAnodizedMat);
    mainGasket.position.set(0, -mainH / 2 + 0.04, 0);
    mainGasket.renderOrder = 4;
    mainGroup.add(mainGasket);

    // --- PANEL 2: Companion frosted/offset architectural glass sample ---
    const frontGroup = new THREE.Group();
    frontGroup.position.set(1.02, -0.32, 0.68);
    frontGroup.rotation.y = -0.18;
    showroom.add(frontGroup);

    const fW = 1.65;
    const fH = 2.62;
    const fT = 0.095;

    const frontGeo = createArchitecturalGlassGeometry(fW, fH, fT, 0.03, 0.02);
    geometries.push(frontGeo);

    const frontGlassMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#e8f2f4'),
      metalness: 0.0,
      roughness: 0.24,
      transmission: isSoftwareGl ? 0 : 0.78,
      transparent: true,
      opacity: isSoftwareGl ? 0.58 : 0.96,
      ior: 1.5,
      thickness: 0.95,
      attenuationColor: new THREE.Color('#8ec0c2'),
      attenuationDistance: 2.0,
      clearcoat: 0.95,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.15,
      depthWrite: false,
    });
    materials.push(frontGlassMat);

    const frontMesh = new THREE.Mesh(frontGeo, frontGlassMat);
    frontMesh.renderOrder = 5;
    frontGroup.add(frontMesh);

    const frontEdgeGeo = new THREE.EdgesGeometry(frontGeo, 25);
    geometries.push(frontEdgeGeo);
    const frontEdgeMat = new THREE.LineBasicMaterial({
      color: 0x6ea6a6,
      transparent: true,
      opacity: 0.68,
    });
    materials.push(frontEdgeMat);
    const frontEdges = new THREE.LineSegments(frontEdgeGeo, frontEdgeMat);
    frontEdges.renderOrder = 6;
    frontGroup.add(frontEdges);

    // Subtle sheen on front frosted pane
    const frontSheenGeo = new THREE.PlaneGeometry(fW - 0.06, fH - 0.06);
    geometries.push(frontSheenGeo);
    const frontSheenMat = new THREE.MeshBasicMaterial({
      map: sheenTex,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    materials.push(frontSheenMat);
    const frontSheen = new THREE.Mesh(frontSheenGeo, frontSheenMat);
    frontSheen.position.z = fT / 2 + 0.024;
    frontSheen.renderOrder = 6;
    frontGroup.add(frontSheen);

    // Two refined machined stainless steel clamp feet for foreground sample
    const clampGeo = new THREE.BoxGeometry(0.28, 0.15, 0.24);
    geometries.push(clampGeo);
    [-0.5, 0.5].forEach((cx) => {
      const clamp = new THREE.Mesh(clampGeo, aluminumMat);
      clamp.position.set(cx, -fH / 2 - 0.03, 0);
      clamp.renderOrder = 7;
      frontGroup.add(clamp);
    });

    // Subtle circular wall/panel fixing pins on the tall glass pane (architectural hardware cue)
    const pinGeo = new THREE.CylinderGeometry(0.068, 0.068, 0.20, 24);
    pinGeo.rotateX(Math.PI / 2);
    geometries.push(pinGeo);
    [
      [-0.86, 1.32],
      [0.86, 1.32],
    ].forEach(([px, py]) => {
      const pin = new THREE.Mesh(pinGeo, aluminumMat);
      pin.position.set(px, py, 0.02);
      pin.renderOrder = 4;
      mainGroup.add(pin);
    });

    // Ground Contact Shadow & Subtle Aqua Caustic Pool
    const shadowGeo = new THREE.PlaneGeometry(5.6, 2.3);
    geometries.push(shadowGeo);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    materials.push(shadowMat);
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0.2, -1.86, 0.25);
    scene.add(shadowPlane);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Subtle pointer tilt & specular highlight sweep
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const b = container.getBoundingClientRect();
      if (!b.width || !b.height) return;
      targetX = THREE.MathUtils.clamp(((e.clientX - b.left) / b.width) * 2 - 1, -1, 1);
      targetY = THREE.MathUtils.clamp(((e.clientY - b.top) / b.height) * 2 - 1, -1, 1);
    };
    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    window.addEventListener('pointermove', onPointerMove, {passive: true});
    container.addEventListener('pointerleave', onPointerLeave);

    const onResize = () => {
      const r = container.getBoundingClientRect();
      if (!r.width || !r.height) return;
      camera.aspect = r.width / r.height;
      camera.updateProjectionMatrix();
      renderer.setSize(r.width, r.height);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (sync && state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;
      elapsed += delta;

      const active = presetRef.current;
      _targetColor.set(active.color);
      _targetAttenuation.set(active.attenuation);
      _targetEdgeColor.set(active.edgeColor);

      const dampAlpha = 1 - Math.exp(-delta * 6.5);
      mainGlassMat.color.lerp(_targetColor, dampAlpha);
      mainGlassMat.attenuationColor.lerp(_targetAttenuation, dampAlpha);
      mainGlassMat.roughness = THREE.MathUtils.damp(
        mainGlassMat.roughness,
        active.roughness,
        6,
        delta,
      );
      if (!isSoftwareGl) {
        mainGlassMat.transmission = THREE.MathUtils.damp(
          mainGlassMat.transmission,
          active.transmission,
          6,
          delta,
        );
      }
      mainGlassMat.thickness = THREE.MathUtils.damp(
        mainGlassMat.thickness,
        active.thickness,
        6,
        delta,
      );
      mainEdgeMat.color.lerp(_targetEdgeColor, dampAlpha);
      edgeStripMat.color.lerp(_targetEdgeColor, dampAlpha);

      curX = THREE.MathUtils.damp(curX, targetX, 4.2, delta);
      curY = THREE.MathUtils.damp(curY, targetY, 4.2, delta);

      const sway = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.45) * 0.035;
      showroom.rotation.y = curX * 0.22 + sway;
      showroom.rotation.x = curY * 0.07;

      // Subtle independent depth parallax for the foreground glass sample
      frontGroup.position.x = 1.02 + curX * 0.14;
      mainGroup.position.x = -0.35 - curX * 0.06;

      // Gentle specular sheen shift to evoke sunlight moving across real glass
      mainSheen.position.x = curX * 0.12;
      frontSheen.position.x = curX * 0.08;

      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      ro.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-[#edf2f6] rounded-2xl border border-slate-200/80">
        <div
          className="relative h-80 w-56 rounded-md border border-[#7cb5b8]/60 shadow-xl"
          style={{
            background: `linear-gradient(135deg, rgba(255,255,255,0.85) 0%, ${preset.color}aa 55%, rgba(255,255,255,0.75) 100%)`,
          }}
        >
          <div className="absolute -bottom-2 inset-x-0 h-3 bg-slate-300 rounded-b-sm" />
          <div className="absolute -right-14 bottom-0 h-56 w-40 rounded-md border border-[#6ea6a6]/55 bg-white/60 shadow-lg" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Amostras tridimensionais de painéis de vidro arquitetónico COVIDRO com arestas polidas e suportes em alumínio"
      className="h-full w-full select-none cursor-grab active:cursor-grabbing"
    />
  );
}
