import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';

export function ContactBeaconScene() {
  const ref = useRef(null);
  const { palette } = useTheme();
  const paletteRef = useRef(palette);

  useEffect(() => {
    paletteRef.current = palette;
  }, [palette]);

  useEffect(() => {
    const container = ref.current;
    if (!container) return undefined;

    const w = container.clientWidth || 320;
    const h = container.clientHeight || 260;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
    camera.position.set(0, 0, 5.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const globeMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(palette.accent),
      wireframe: true,
      transparent: true,
      opacity: 0.34
    });
    const globe = new THREE.Mesh(new THREE.SphereGeometry(1.45, 22, 16), globeMat);
    group.add(globe);

    const ringMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(palette.accent2),
      transparent: true,
      opacity: 0.55
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.88, 0.015, 12, 96), ringMat);
    ring.rotation.x = Math.PI * 0.38;
    group.add(ring);

    // Floating signal beacon dots
    const dotPos = [];
    for (let i = 0; i < 160; i++) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = Math.random() * Math.PI * 2;
      const r = 1.48;
      dotPos.push(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi)
      );
    }
    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute('position', new THREE.Float32BufferAttribute(dotPos, 3));
    const dotMat = new THREE.PointsMaterial({
      color: new THREE.Color(palette.accent),
      size: 0.055,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending
    });
    group.add(new THREE.Points(dotGeo, dotMat));

    const onResize = () => {
      if (!container) return;
      const nw = container.clientWidth || 320;
      const nh = container.clientHeight || 260;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      group.rotation.y = t * 0.32;
      group.rotation.x = Math.sin(t * 0.25) * 0.18;
      ring.rotation.z = -t * 0.45;
      globeMat.color.set(paletteRef.current.accent);
      dotMat.color.set(paletteRef.current.accent);
      ringMat.color.set(paletteRef.current.accent2);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      globe.geometry.dispose();
      globeMat.dispose();
      ring.geometry.dispose();
      ringMat.dispose();
      dotGeo.dispose();
      dotMat.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={ref} className="h-[230px] w-full sm:h-[260px]" aria-hidden="true" />;
}
