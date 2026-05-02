import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

export default function HeroScene() {
  const mountRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !mountRef.current) return undefined;

    const mount = mountRef.current;
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100,
    );
    camera.position.set(0, 0, isMobile ? 10.5 : 9.8);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1 : 1.25));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    group.position.set(isMobile ? 0.12 : 2.1, isMobile ? -0.06 : 0.08, 0);
    group.scale.setScalar(isMobile ? 0.58 : 0.82);
    scene.add(group);

    const geometries = [];
    const materials = [];

    const coreGeometry = new THREE.IcosahedronGeometry(1.85, 2);
    geometries.push(coreGeometry);
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.34,
    });
    materials.push(coreMaterial);
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    group.add(core);

    const shellGeometry = new THREE.TorusKnotGeometry(1.35, 0.018, 96, 8, 2, 3);
    geometries.push(shellGeometry);
    const shellMaterial = new THREE.MeshBasicMaterial({
      color: 0x2dd4bf,
      transparent: true,
      opacity: 0.62,
    });
    materials.push(shellMaterial);
    const shell = new THREE.Mesh(shellGeometry, shellMaterial);
    group.add(shell);

    const haloGeometry = new THREE.TorusGeometry(2.45, 0.006, 8, 144);
    geometries.push(haloGeometry);
    const haloColors = [0x22d3ee, 0x8b5cf6, 0x38bdf8];
    const halos = [0, 1, 2].map((item) => {
      const haloMaterial = new THREE.MeshBasicMaterial({
        color: haloColors[item],
        transparent: true,
        opacity: item === 1 ? 0.5 : 0.42,
      });
      materials.push(haloMaterial);
      const halo = new THREE.Mesh(haloGeometry, haloMaterial);
      halo.rotation.set(item * 0.64, item * 0.82, item * 0.42);
      group.add(halo);
      return halo;
    });

    const lineGeometry = new THREE.BufferGeometry();
    const lineCount = isMobile ? 34 : 58;
    const linePositions = new Float32Array(lineCount * 6);
    for (let i = 0; i < lineCount; i += 1) {
      const angle = i * 2.39996;
      const radius = 0.6 + Math.random() * 1.95;
      const z = (Math.random() - 0.5) * 1.65;
      linePositions[i * 6] = Math.cos(angle) * 0.28;
      linePositions[i * 6 + 1] = Math.sin(angle) * 0.28;
      linePositions[i * 6 + 2] = z * 0.22;
      linePositions[i * 6 + 3] = Math.cos(angle) * radius;
      linePositions[i * 6 + 4] = Math.sin(angle) * radius;
      linePositions[i * 6 + 5] = z;
    }
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    geometries.push(lineGeometry);
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.28,
    });
    materials.push(lineMaterial);
    const neuralLines = new THREE.LineSegments(lineGeometry, lineMaterial);
    group.add(neuralLines);

    const nodeGeometry = new THREE.SphereGeometry(0.028, 8, 8);
    geometries.push(nodeGeometry);
    const material = new THREE.MeshBasicMaterial({
      color: 0xa5f3fc,
      transparent: true,
      opacity: 0.82,
    });
    materials.push(material);
    const nodes = new THREE.InstancedMesh(nodeGeometry, material, lineCount);
    const matrix = new THREE.Matrix4();
    for (let i = 0; i < lineCount; i += 1) {
      matrix.setPosition(
        linePositions[i * 6 + 3],
        linePositions[i * 6 + 4],
        linePositions[i * 6 + 5],
      );
      nodes.setMatrixAt(i, matrix);
    }
    group.add(nodes);

    const particles = new THREE.BufferGeometry();
    const count = isMobile ? 95 : 210;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometries.push(particles);
    const particleMaterial = new THREE.PointsMaterial({
      color: 0x67e8f9,
      size: isMobile ? 0.024 : 0.02,
      transparent: true,
      opacity: 0.5,
    });
    materials.push(particleMaterial);
    const points = new THREE.Points(particles, particleMaterial);
    scene.add(points);

    const mouse = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const clock = new THREE.Clock();
    let frameId = 0;
    let running = false;
    let inView = true;
    let tabVisible = document.visibilityState === 'visible';

    const updatePointer = (event) => {
      target.x = (event.clientX / window.innerWidth - 0.5) * 1.2;
      target.y = (event.clientY / window.innerHeight - 0.5) * 1.2;
    };

    const render = () => {
      if (!running) return;

      const elapsed = clock.getElapsedTime();
      mouse.x += (target.x - mouse.x) * 0.06;
      mouse.y += (target.y - mouse.y) * 0.06;

      group.rotation.x = Math.sin(elapsed * 0.26) * 0.16 + mouse.y * 0.34;
      group.rotation.y = elapsed * 0.18 + mouse.x * 0.42;
      core.rotation.z = elapsed * 0.12;
      shell.rotation.x = elapsed * 0.22;
      shell.rotation.y = -elapsed * 0.26;
      neuralLines.rotation.z = -elapsed * 0.08;
      nodes.rotation.z = neuralLines.rotation.z;
      halos.forEach((halo, index) => {
        halo.rotation.z += 0.0015 + index * 0.0006;
      });
      points.rotation.y = -elapsed * 0.045;
      points.rotation.x = mouse.y * 0.07;

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(render);
    };

    const start = () => {
      if (running || !inView || !tabVisible) return;
      running = true;
      clock.start();
      render();
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(frameId);
    };

    const resize = () => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      camera.aspect = width / height;
      camera.position.z = width < 768 ? 10.5 : 9.8;
      camera.updateProjectionMatrix();
      group.position.set(width < 768 ? 0.12 : 2.1, width < 768 ? -0.06 : 0.08, 0);
      group.scale.setScalar(width < 768 ? 0.58 : 0.82);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, width < 768 ? 1 : 1.25));
      renderer.setSize(width, height);
    };

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) start();
        else stop();
      },
      { threshold: 0.05 },
    );
    const resizeObserver = new ResizeObserver(resize);
    const onVisibilityChange = () => {
      tabVisible = document.visibilityState === 'visible';
      if (tabVisible) start();
      else stop();
    };

    window.addEventListener('pointermove', updatePointer, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    visibilityObserver.observe(mount);
    resizeObserver.observe(mount);
    start();

    return () => {
      stop();
      window.removeEventListener('pointermove', updatePointer);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((item) => item.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [prefersReducedMotion]);

  return (
    <div
      ref={mountRef}
      className="pointer-events-none absolute inset-0 z-0 opacity-90"
      aria-hidden="true"
    />
  );
}
