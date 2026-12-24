import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';

export function SkillOrbitScene({ skills = [], activeCategory = 'All', onSelectSkill }) {
  const mountRef = useRef(null);
  const { palette } = useTheme();
  const [hovered, setHovered] = useState(null);
  const skillsRef = useRef(skills);
  const activeCatRef = useRef(activeCategory);
  const paletteRef = useRef(palette);

  useEffect(() => {
    skillsRef.current = skills;
    activeCatRef.current = activeCategory;
    paletteRef.current = palette;
  }, [skills, activeCategory, palette]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || skills.length === 0) return undefined;

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.appendChild(renderer.domElement);

    const orbitGroup = new THREE.Group();
    scene.add(orbitGroup);

    // Inner glowing Ocean Pearl nucleus
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.62, 32, 32),
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(palette.accent),
        emissive: new THREE.Color(palette.accent),
        emissiveIntensity: 0.18,
        roughness: 0.1,
        metalness: 0.1,
        transparent: true,
        opacity: 0.38
      })
    );
    orbitGroup.add(core);

    const coreGlow = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 24, 24),
      new THREE.MeshBasicMaterial({
        color: 0xe0f7ff,
        transparent: true,
        opacity: 0.65
      })
    );
    orbitGroup.add(coreGlow);

    // Orbit rings
    const ringGeo = new THREE.TorusGeometry(2.65, 0.008, 8, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: palette.mode === 'light' ? 0x0f172a : 0xffffff,
      transparent: true,
      opacity: palette.mode === 'light' ? 0.16 : 0.12
    });
    const r1 = new THREE.Mesh(ringGeo, ringMat);
    r1.rotation.x = Math.PI * 0.45;
    orbitGroup.add(r1);
    const r2 = new THREE.Mesh(ringGeo, ringMat);
    r2.rotation.y = Math.PI * 0.45;
    orbitGroup.add(r2);

    // Fibonacci sphere layout for DB skills
    const nodes = [];
    const nodeGeo = new THREE.SphereGeometry(0.14, 20, 20);
    const linePositions = [];
    const n = skills.length;
    const radius = 2.65;

    skills.forEach((skill, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.cos(phi);
      const z = radius * Math.sin(phi) * Math.sin(theta);

      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(skill.color || palette.accent),
        emissive: new THREE.Color(skill.color || palette.accent),
        emissiveIntensity: 0.55,
        metalness: 0.4,
        roughness: 0.25,
        transparent: true,
        opacity: 0.95
      });

      const mesh = new THREE.Mesh(nodeGeo, mat);
      mesh.position.set(x, y, z);
      mesh.userData = { skill };

      // Create crisp sprite label
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      ctx.font = '600 22px "Space Grotesk", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = palette.mode === 'light' ? 'rgba(15,23,42,0.92)' : 'rgba(255,255,255,0.95)';
      ctx.shadowColor = skill.color || palette.accent;
      ctx.shadowBlur = palette.mode === 'light' ? 4 : 12;
      ctx.fillText(skill.name.slice(0, 18), 128, 32);

      const tex = new THREE.CanvasTexture(canvas);
      const spriteMat = new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        depthWrite: false
      });
      const sprite = new THREE.Sprite(spriteMat);
      sprite.position.set(x * 1.18, y * 1.18, z * 1.18);
      sprite.scale.set(1.55, 0.39, 1);

      orbitGroup.add(mesh);
      orbitGroup.add(sprite);
      nodes.push({ mesh, sprite, mat, spriteMat, tex, skill });

      // Connect nearby nodes to nucleus
      linePositions.push(0, 0, 0, x, y, z);
    });

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(palette.accent),
      transparent: true,
      opacity: 0.14
    });
    orbitGroup.add(new THREE.LineSegments(lineGeo, lineMat));

    scene.add(new THREE.AmbientLight(0xffffff, 0.8));
    const light = new THREE.PointLight(0xffffff, 2.5, 20);
    light.position.set(5, 5, 5);
    scene.add(light);

    // Drag to rotate + Inertia + Raycasting
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let velX = 0.004;
    let velY = 0.0015;
    const pointer = new THREE.Vector2(-10, -10);
    const raycaster = new THREE.Raycaster();

    const onDown = (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        velX = dx * 0.006;
        velY = dy * 0.006;
        orbitGroup.rotation.y += velX;
        orbitGroup.rotation.x += velY;
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };
    const onUp = () => {
      dragging = false;
    };
    const onClick = () => {
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(nodes.map((nd) => nd.mesh));
      if (hits.length > 0) {
        onSelectSkill?.(hits[0].object.userData.skill);
      }
    };

    const el = renderer.domElement;
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    el.addEventListener('click', onClick);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();
    let prevHoveredId = null;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!dragging) {
        orbitGroup.rotation.y += velX;
        orbitGroup.rotation.x += velY * 0.35;
        velX = velX * 0.96 + 0.0038 * 0.04;
        velY = velY * 0.95;
      }

      core.rotation.y = -t * 0.45;
      core.rotation.x = t * 0.28;
      core.material.color.set(paletteRef.current.accent);
      coreGlow.material.color.set(paletteRef.current.accent);
      lineMat.color.set(paletteRef.current.accent);

      // Highlight matching category
      const cat = activeCatRef.current;
      nodes.forEach((nd) => {
        const match = cat === 'All' || nd.skill.category === cat;
        const targetOpacity = match ? 0.96 : 0.16;
        nd.mat.opacity += (targetOpacity - nd.mat.opacity) * 0.1;
        nd.spriteMat.opacity += (targetOpacity - nd.spriteMat.opacity) * 0.1;
        const targetScale = match ? 1.05 : 0.72;
        nd.mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
      });

      // Hover detection
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(nodes.map((nd) => nd.mesh));
      const hitSkill = hits.length > 0 ? hits[0].object.userData.skill : null;
      const hitId = hitSkill ? hitSkill.id : null;
      if (hitId !== prevHoveredId) {
        prevHoveredId = hitId;
        setHovered(hitSkill);
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      el.removeEventListener('click', onClick);
      window.removeEventListener('resize', onResize);
      nodeGeo.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      core.geometry.dispose();
      core.material.dispose();
      coreGlow.geometry.dispose();
      coreGlow.material.dispose();
      nodes.forEach((nd) => {
        nd.mat.dispose();
        nd.spriteMat.dispose();
        nd.tex.dispose();
      });
      renderer.dispose();
      if (container.contains(el)) container.removeChild(el);
    };
  }, [skills, onSelectSkill, palette.mode]);

  return (
    <div className="relative h-[420px] w-full select-none sm:h-[480px]">
      <div
        ref={mountRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
        data-cursor="interactive"
      />
      <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-slate-400">
        <span>Drag 360° · Live DB Orbit</span>
        {hovered ? (
          <span className="rounded-full border border-accent/40 bg-black/70 px-3 py-1 text-accent backdrop-blur-md">
            {hovered.name} · {hovered.level}%
          </span>
        ) : (
          <span className="text-slate-500">{skills.length} Nodes Active</span>
        )}
      </div>
    </div>
  );
}
