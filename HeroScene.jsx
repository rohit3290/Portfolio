import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

export function HeroScene() {
  const { palette, palettes } = useTheme();
  const imgLayerRef = useRef(null);
  const canvasRef = useRef(null);
  const paletteRef = useRef(palette);

  useEffect(() => {
    paletteRef.current = palette;
  }, [palette]);

  // Smooth 3D mouse-depth & scroll parallax on the nature photograph
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let scrollTarget = 0;
    let scrollSmooth = 0;
    let pulse = 0;
    let rafId = 0;

    const onMove = (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * -28;
      ty = (e.clientY / window.innerHeight - 0.5) * -18;
    };

    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollTarget = window.scrollY / max;
    };

    const onPulse = () => {
      pulse = 1;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('portfolio:pulse', onPulse);
    onScroll();

    let time = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      time += 0.008;
      cx += (tx - cx) * 0.045;
      cy += (ty - cy) * 0.045;
      scrollSmooth += (scrollTarget - scrollSmooth) * 0.05;
      pulse *= 0.94;

      if (imgLayerRef.current) {
        // Gentle live aerial breathing zoom + smooth drift even when idle
        const breathe = prefersReduced ? 0 : Math.sin(time) * 0.024;
        const driftX = prefersReduced ? 0 : Math.sin(time * 0.6) * 14;
        const driftY = prefersReduced ? 0 : Math.cos(time * 0.45) * 8;
        const scale = prefersReduced ? 1.04 : 1.09 + breathe + scrollSmooth * 0.1 + pulse * 0.035;
        const shiftX = prefersReduced ? 0 : cx + driftX;
        const shiftY = prefersReduced ? 0 : cy + driftY - scrollSmooth * 22;
        imgLayerRef.current.style.transform = `translate3d(${shiftX.toFixed(2)}px, ${shiftY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      }
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('portfolio:pulse', onPulse);
    };
  }, []);

  // Delicate floating sunlit mist / golden dust particles over the photograph
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const count = 46;
    const motes = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 0.9 + Math.random() * 2.4,
      vx: (Math.random() - 0.35) * 0.28,
      vy: -0.1 - Math.random() * 0.26,
      alpha: 0.15 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2
    }));

    let rafId = 0;
    let tick = 0;
    const draw = () => {
      rafId = requestAnimationFrame(draw);
      tick += 0.015;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const col = paletteRef.current.particleColor || 'rgba(255,240,210,0.5)';
      for (const m of motes) {
        m.x += m.vx + Math.sin(tick + m.phase) * 0.12;
        m.y += m.vy;
        if (m.y < -10) {
          m.y = canvas.height + 10;
          m.x = Math.random() * canvas.width;
        }
        if (m.x < -10) m.x = canvas.width + 10;
        if (m.x > canvas.width + 10) m.x = -10;

        ctx.save();
        ctx.globalAlpha = m.alpha * (0.65 + 0.35 * Math.sin(tick * 1.4 + m.phase));
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };
    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ backgroundColor: 'var(--bg-hex)' }}
    >
      {/* Parallax nature photograph stack with silky crossfade */}
      <div
        ref={imgLayerRef}
        className="absolute inset-[-4%] will-change-transform"
        style={{ transform: 'translate3d(0,0,0) scale(1.08)' }}
      >
        {palettes.map((p) => (
          <img
            key={p.id}
            src={p.image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-out"
            style={{ opacity: palette.id === p.id ? 1 : 0 }}
          />
        ))}
      </div>

      {/* Subtle sunlit dust / mist atmospheric canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-80" />
    </div>
  );
}
