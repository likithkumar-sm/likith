import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function createSoftParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    gradient.addColorStop(0, 'rgba(255, 248, 220, 1)');
    gradient.addColorStop(0.28, 'rgba(212, 175, 55, 0.85)');
    gradient.addColorStop(0.6, 'rgba(129, 140, 248, 0.25)');
    gradient.addColorStop(1, 'rgba(8, 8, 23, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function buildSculptureGroup(
  goldMat: THREE.MeshPhysicalMaterial,
  crystalMat: THREE.MeshPhysicalMaterial,
  indigoRimMat: THREE.MeshStandardMaterial,
  scale = 1
): THREE.Group {
  const group = new THREE.Group();

  // Primary silhouette: faceted crystalline core
  const coreGeo = new THREE.OctahedronGeometry(0.68 * scale, 0);
  const coreMesh = new THREE.Mesh(coreGeo, crystalMat);
  group.add(coreMesh);

  // Secondary read: precision metallic gold inner lattice frame
  const cageGeo = new THREE.IcosahedronGeometry(0.92 * scale, 0);
  const cageEdges = new THREE.EdgesGeometry(cageGeo, 10);
  const cageLines = new THREE.LineSegments(
    cageEdges,
    new THREE.LineBasicMaterial({
      color: 0xd4af37,
      transparent: true,
      opacity: 0.72,
    })
  );
  cageGeo.dispose();
  group.add(cageLines);

  // Outer gyroscopic gold ring
  const ring1Geo = new THREE.TorusGeometry(1.22 * scale, 0.024 * scale, 16, 72);
  const ring1 = new THREE.Mesh(ring1Geo, goldMat);
  ring1.rotation.x = Math.PI * 0.35;
  group.add(ring1);

  // Secondary tilted sapphire/indigo ring
  const ring2Geo = new THREE.TorusGeometry(1.44 * scale, 0.016 * scale, 14, 72);
  const ring2 = new THREE.Mesh(ring2Geo, indigoRimMat);
  ring2.rotation.y = Math.PI * 0.28;
  ring2.rotation.z = Math.PI * 0.18;
  group.add(ring2);

  // Accent nodes anchored on orbital ring
  const nodeGeo = new THREE.OctahedronGeometry(0.08 * scale, 0);
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const node = new THREE.Mesh(nodeGeo, goldMat);
    node.position.set(
      Math.cos(angle) * 1.22 * scale,
      Math.sin(angle) * 1.22 * scale * Math.cos(Math.PI * 0.35),
      Math.sin(angle) * 1.22 * scale * Math.sin(Math.PI * 0.35)
    );
    group.add(node);
  }

  return group;
}

// Module-scope reusable math objects (zero GC in render loop)
const _mouseTarget = new THREE.Vector2(0, 0);
const _mouseCurrent = new THREE.Vector2(0, 0);

export function GoldenCosmosCanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglUnsupported, setWebglUnsupported] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // Detect software WebGL safely
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2') || probe.getContext('webgl');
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
      setWebglUnsupported(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x080817);
    scene.fog = new THREE.FogExp2(0x080817, 0.032);

    const camera = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / window.innerHeight,
      0.1,
      120
    );
    camera.position.set(0, 0, 14);

    // Studio reflection environment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // 3-point warm gold + cool electric-blue/indigo lighting rig
    const hemiLight = new THREE.HemisphereLight(0x818cf8, 0x080817, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe6a3, 2.2);
    keyLight.position.set(8, 10, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.5);
    rimLight.position.set(-9, -4, -6);
    scene.add(rimLight);

    const purpleGlow = new THREE.PointLight(0x7c3aed, 3.2, 24);
    purpleGlow.position.set(-5, 3, 4);
    scene.add(purpleGlow);

    const goldGlow = new THREE.PointLight(0xd4af37, 3.5, 26);
    goldGlow.position.set(5, -2, 6);
    scene.add(goldGlow);

    // PBR Materials
    const goldMat = new THREE.MeshPhysicalMaterial({
      color: 0xd4af37,
      metalness: 0.94,
      roughness: 0.16,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
    });

    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0x3b2d7a,
      metalness: 0.15,
      roughness: 0.12,
      transmission: isSoftwareGl ? 0 : 0.78,
      transparent: true,
      opacity: isSoftwareGl ? 0.6 : 0.92,
      ior: 1.75,
      thickness: 1.2,
      clearcoat: 1.0,
    });

    const indigoRimMat = new THREE.MeshStandardMaterial({
      color: 0x6366f1,
      metalness: 0.78,
      roughness: 0.24,
      emissive: 0x1e1b4b,
      emissiveIntensity: 0.6,
    });

    // Floating 3D Geometric Sculptures framing the hero & scroll depth
    const sculptures: {
      group: THREE.Group;
      basePos: THREE.Vector3;
      rotSpeed: THREE.Vector3;
      phase: number;
    }[] = [];

    const primarySculpture = buildSculptureGroup(
      goldMat,
      crystalMat,
      indigoRimMat,
      1.15
    );
    primarySculpture.position.set(5.4, 0.8, -1.5);
    scene.add(primarySculpture);
    sculptures.push({
      group: primarySculpture,
      basePos: new THREE.Vector3(5.4, 0.8, -1.5),
      rotSpeed: new THREE.Vector3(0.14, 0.22, 0.08),
      phase: 0,
    });

    const leftSculpture = buildSculptureGroup(
      goldMat,
      crystalMat,
      indigoRimMat,
      0.72
    );
    leftSculpture.position.set(-6.2, -2.1, -3.2);
    scene.add(leftSculpture);
    sculptures.push({
      group: leftSculpture,
      basePos: new THREE.Vector3(-6.2, -2.1, -3.2),
      rotSpeed: new THREE.Vector3(-0.18, 0.16, 0.12),
      phase: 1.8,
    });

    const deepSculpture = buildSculptureGroup(
      goldMat,
      crystalMat,
      indigoRimMat,
      0.85
    );
    deepSculpture.position.set(-4.8, 3.6, -6.5);
    scene.add(deepSculpture);
    sculptures.push({
      group: deepSculpture,
      basePos: new THREE.Vector3(-4.8, 3.6, -6.5),
      rotSpeed: new THREE.Vector3(0.1, -0.2, 0.15),
      phase: 3.1,
    });

    // Subtle Golden Light-Trail Ribbon Curve
    const trailPoints: THREE.Vector3[] = [];
    for (let i = 0; i <= 48; i++) {
      const t = (i / 48) * Math.PI * 2;
      trailPoints.push(
        new THREE.Vector3(
          Math.cos(t) * 9.5,
          Math.sin(t * 2) * 2.6 - 0.5,
          Math.sin(t) * 5.5 - 5.5
        )
      );
    }
    const trailCurve = new THREE.CatmullRomCurve3(trailPoints, true);
    const trailGeo = new THREE.TubeGeometry(trailCurve, 120, 0.014, 8, true);
    const trailMat = new THREE.MeshStandardMaterial({
      color: 0xf4e19c,
      emissive: 0xd4af37,
      emissiveIntensity: 0.7,
      metalness: 0.9,
      roughness: 0.2,
      transparent: true,
      opacity: 0.35,
    });
    const trailMesh = new THREE.Mesh(trailGeo, trailMat);
    scene.add(trailMesh);

    // Golden Dust & Cosmic Star Particles
    const particleCount = 1350;
    const positions = new Float32Array(particleCount * 3);
    const basePositions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);

    const goldToneA = new THREE.Color(0xd4af37);
    const goldToneB = new THREE.Color(0xf7e7ce);
    const indigoTone = new THREE.Color(0x818cf8);
    const blueTone = new THREE.Color(0x38bdf8);

    for (let i = 0; i < particleCount; i++) {
      const x = (Math.random() - 0.5) * 34;
      const y = (Math.random() - 0.5) * 28;
      const z = (Math.random() - 0.5) * 24 - 4;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      basePositions[i * 3] = x;
      basePositions[i * 3 + 1] = y;
      basePositions[i * 3 + 2] = z;
      speeds[i] = 0.25 + Math.random() * 0.75;

      const r = Math.random();
      const c =
        r < 0.52
          ? goldToneA
          : r < 0.8
          ? goldToneB
          : r < 0.92
          ? indigoTone
          : blueTone;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(positions, 3)
    );
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleTexture = createSoftParticleTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.24,
      map: particleTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });

    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // Fine Secondary Stardust Layer
    const fineCount = 650;
    const finePos = new Float32Array(fineCount * 3);
    for (let i = 0; i < fineCount; i++) {
      finePos[i * 3] = (Math.random() - 0.5) * 42;
      finePos[i * 3 + 1] = (Math.random() - 0.5) * 36;
      finePos[i * 3 + 2] = (Math.random() - 0.5) * 28 - 8;
    }
    const fineGeo = new THREE.BufferGeometry();
    fineGeo.setAttribute('position', new THREE.BufferAttribute(finePos, 3));
    const fineMat = new THREE.PointsMaterial({
      size: 0.08,
      color: 0xf4e19c,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const fineParticles = new THREE.Points(fineGeo, fineMat);
    scene.add(fineParticles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let scrollFraction = 0;
    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollFraction = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };
    updateScroll();

    const onPointerMove = (e: PointerEvent) => {
      _mouseTarget.x = (e.clientX / window.innerWidth) * 2 - 1;
      _mouseTarget.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
      );
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', onResize);

    let contextLost = false;
    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const onContextRestored = () => {
      contextLost = false;
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener(
      'webglcontextrestored',
      onContextRestored
    );

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      if (!contextLost) {
        // Exponential damping for mouse parallax
        const dampFactor = 1 - Math.exp(-4.5 * delta);
        _mouseCurrent.x += (_mouseTarget.x - _mouseCurrent.x) * dampFactor;
        _mouseCurrent.y += (_mouseTarget.y - _mouseCurrent.y) * dampFactor;

        if (!prefersReducedMotion) {
          // Camera subtle parallax + scroll depth
          camera.position.x = _mouseCurrent.x * 0.85;
          camera.position.y =
            _mouseCurrent.y * 0.55 - scrollFraction * 2.4;
          camera.position.z = 14 - scrollFraction * 2.2;
          camera.lookAt(0, -scrollFraction * 1.4, -2);

          // Rotate golden sculptures smoothly
          for (let i = 0; i < sculptures.length; i++) {
            const s = sculptures[i];
            s.group.rotation.x += s.rotSpeed.x * delta;
            s.group.rotation.y += s.rotSpeed.y * delta;
            s.group.rotation.z += s.rotSpeed.z * delta;
            s.group.position.y =
              s.basePos.y +
              Math.sin(elapsed * 0.65 + s.phase) * 0.35 +
              scrollFraction * (i === 0 ? 3.2 : 1.8);
            s.group.position.x =
              s.basePos.x + _mouseCurrent.x * (i === 0 ? -0.4 : 0.25);
          }

          trailMesh.rotation.y = elapsed * 0.045 + scrollFraction * 0.5;
          trailMesh.rotation.x = Math.sin(elapsed * 0.12) * 0.08;

          // Drift golden particles smoothly with gentle wave & mouse repulsion
          const posAttr = particleGeo.getAttribute(
            'position'
          ) as THREE.BufferAttribute;
          const arr = posAttr.array as Float32Array;
          const mxWorld = _mouseCurrent.x * 11;
          const myWorld = _mouseCurrent.y * 7 - scrollFraction * 2.4;

          for (let i = 0; i < particleCount; i++) {
            const idx = i * 3;
            const spd = speeds[i];
            const bx = basePositions[idx];
            const by = basePositions[idx + 1];
            const bz = basePositions[idx + 2];

            let px = bx + Math.sin(elapsed * 0.22 * spd + i) * 0.55;
            let py =
              ((by + elapsed * 0.16 * spd + 14) % 28) -
              14 +
              Math.cos(elapsed * 0.18 + i) * 0.3;
            const pz = bz + Math.sin(elapsed * 0.15 + i * 0.5) * 0.4;

            const dx = px - mxWorld;
            const dy = py - myWorld;
            const distSq = dx * dx + dy * dy;
            if (distSq < 12 && distSq > 0.001) {
              const force = (1 - distSq / 12) * 0.9;
              const invDist = 1 / Math.sqrt(distSq);
              px += dx * invDist * force;
              py += dy * invDist * force;
            }

            arr[idx] = px;
            arr[idx + 1] = py;
            arr[idx + 2] = pz;
          }
          posAttr.needsUpdate = true;

          fineParticles.rotation.y = elapsed * 0.018;
          fineParticles.rotation.x = _mouseCurrent.y * 0.04;
        }

        renderer.render(scene, camera);
      }

      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener(
        'webglcontextlost',
        onContextLost
      );
      renderer.domElement.removeEventListener(
        'webglcontextrestored',
        onContextRestored
      );

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh || (obj as THREE.LineSegments).isLineSegments || (obj as THREE.Points).isPoints) {
          const m = obj as THREE.Mesh;
          m.geometry?.dispose();
          if (Array.isArray(m.material)) {
            m.material.forEach((mat) => mat.dispose());
          } else {
            m.material?.dispose();
          }
        }
      });
      particleTexture.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglUnsupported) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.14),transparent_48%),radial-gradient(ellipse_at_bottom_left,rgba(99,102,241,0.16),transparent_52%),#080817]"
      />
    );
  }

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}
