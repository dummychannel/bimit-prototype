"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface HeroCanvasProps {
  activeStepIndex: number;
}

export default function HeroCanvas({ activeStepIndex }: HeroCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeStepRef = useRef(activeStepIndex);

  useEffect(() => {
    activeStepRef.current = activeStepIndex;
  }, [activeStepIndex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 1200;
    const height = container.clientHeight || 680;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 0.6, 11);

    // 1. Full-Bleed Flowing Sky-Blue & Gold Particle Ribbon Wave
    const cols = 52;
    const rows = 20;
    const totalParticles = cols * rows;
    const positions = new Float32Array(totalParticles * 3);
    const colors = new Float32Array(totalParticles * 3);
    const baseCoords = new Float32Array(totalParticles * 2);

    const colorPalette = [
      new THREE.Color("#38bdf8"), // sky
      new THREE.Color("#f59e0b"), // warm gold
      new THREE.Color("#e2e8f0"), // luminous slate
    ];

    let ptr = 0;
    for (let ix = 0; ix < cols; ix++) {
      for (let iz = 0; iz < rows; iz++) {
        const u = ix / (cols - 1);
        const v = iz / (rows - 1);
        const x = (u - 0.5) * 22;
        const z = (v - 0.5) * 9;

        positions[ptr * 3] = x;
        positions[ptr * 3 + 1] = -1.8;
        positions[ptr * 3 + 2] = z;

        baseCoords[ptr * 2] = x;
        baseCoords[ptr * 2 + 1] = z;

        const c = colorPalette[Math.min(2, Math.floor(u * 3))];
        const cNext = colorPalette[Math.min(2, Math.floor(u * 3) + 1)];
        const blend = c.clone().lerp(cNext, (u * 3) % 1);
        colors[ptr * 3] = blend.r;
        colors[ptr * 3 + 1] = blend.g;
        colors[ptr * 3 + 2] = blend.b;
        ptr++;
      }
    }

    const waveGeo = new THREE.BufferGeometry();
    waveGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    waveGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const waveMat = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const wavePoints = new THREE.Points(waveGeo, waveMat);
    wavePoints.rotation.x = 0.22;
    scene.add(wavePoints);

    // 2. Orbital Knowledge Core (right focal side)
    const coreGroup = new THREE.Group();
    coreGroup.position.set(3.4, 0.35, 0.5);
    scene.add(coreGroup);

    const icoGeo = new THREE.IcosahedronGeometry(1.75, 1);
    const edgesGeo = new THREE.EdgesGeometry(icoGeo);
    const edgesMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.45,
    });
    const wireframeCore = new THREE.LineSegments(edgesGeo, edgesMat);
    coreGroup.add(wireframeCore);

    const innerGeo = new THREE.OctahedronGeometry(0.95, 0);
    const innerEdges = new THREE.EdgesGeometry(innerGeo);
    const innerMat = new THREE.LineBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.85,
    });
    const innerCore = new THREE.LineSegments(innerEdges, innerMat);
    coreGroup.add(innerCore);

    const ringGeo1 = new THREE.TorusGeometry(2.45, 0.025, 16, 100);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.6,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 2.6;
    ring1.rotation.y = 0.35;
    coreGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.95, 0.018, 16, 100);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.45,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI / 3;
    ring2.rotation.y = -0.45;
    coreGroup.add(ring2);

    // Subtle floating starfield
    const starCount = 180;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 24;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 3;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.05,
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.45,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 1200;
      const h = container.clientHeight || 680;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      coreGroup.position.x = w < 768 ? 0 : 3.4;
      coreGroup.position.y = w < 768 ? 1.8 : 0.35;
      coreGroup.scale.setScalar(w < 768 ? 0.72 : 1);
    };
    handleResize();

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const stepColors = [0x38bdf8, 0xfbbf24, 0x93c5fd];
    let animId = 0;
    let isVisible = true;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      if (!isVisible || document.hidden) {
        animId = 0;
        return;
      }

      const elapsed = prefersReducedMotion ? 0 : clock.getElapsedTime();

      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;

      const posAttr = waveGeo.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < totalParticles; i++) {
        const x = baseCoords[i * 2];
        const z = baseCoords[i * 2 + 1];
        const y =
          Math.sin(x * 0.42 + elapsed * 1.15) * 0.55 +
          Math.cos(z * 0.65 + elapsed * 0.9) * 0.38 -
          1.75;
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;

      const targetHex = stepColors[activeStepRef.current % stepColors.length];
      edgesMat.color.lerp(new THREE.Color(targetHex), 0.05);

      coreGroup.rotation.y = elapsed * 0.22 + pointer.x * 0.35;
      coreGroup.rotation.x = Math.sin(elapsed * 0.3) * 0.12 - pointer.y * 0.25;
      innerCore.rotation.y = -elapsed * 0.45;
      innerCore.rotation.z = elapsed * 0.3;
      ring1.rotation.z = elapsed * 0.35;
      ring2.rotation.z = -elapsed * 0.25;

      stars.rotation.y = elapsed * 0.02;
      camera.position.x = pointer.x * 0.45;
      camera.position.y = 0.6 - pointer.y * 0.25;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);

      if (!prefersReducedMotion && isVisible && !document.hidden) {
        animId = requestAnimationFrame(renderFrame);
      } else {
        animId = 0;
      }
    };

    const startLoop = () => {
      if (!animId && !prefersReducedMotion && isVisible && !document.hidden) {
        clock.getDelta();
        animId = requestAnimationFrame(renderFrame);
      }
    };

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      if (!document.hidden) startLoop();
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    renderFrame();

    return () => {
      if (animId) cancelAnimationFrame(animId);
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      waveGeo.dispose();
      waveMat.dispose();
      icoGeo.dispose();
      edgesGeo.dispose();
      edgesMat.dispose();
      innerGeo.dispose();
      innerEdges.dispose();
      innerMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
