import React, { useCallback, useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { api } from './lib/api';
import { sound } from './lib/sound';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { HeroScene } from './components/HeroScene';
import { WebGLErrorBoundary } from './components/WebGLErrorBoundary';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { AdminModal } from './components/AdminModal';
import { CommandPalette } from './components/CommandPalette';
import { HudRail } from './components/HudRail';
import { Toast } from './components/Toast';

function PortfolioApp() {
  const { palette } = useTheme();
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [health, setHealth] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [toast, setToast] = useState(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });

  const showToast = useCallback((message, type = 'info') => {
    const id = Date.now();
    setToast({ id, message, type });
    setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 4200);
  }, []);

  const triggerPulse = useCallback(() => {
    sound.pulse();
    window.dispatchEvent(new CustomEvent('portfolio:pulse'));
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      sound.setEnabled(next);
      showToast(next ? 'Sci-Fi UI Audio Enabled' : 'UI Audio Muted', 'info');
      return next;
    });
  }, [showToast]);

  const loadAll = useCallback(async () => {
    try {
      const [hRes, pRes, prRes, sRes] = await Promise.allSettled([
        api.health(),
        api.getProfile(),
        api.getProjects(),
        api.getSkills()
      ]);
      if (hRes.status === 'fulfilled') setHealth(hRes.value.data);
      if (pRes.status === 'fulfilled') setProfile(pRes.value.data);
      if (prRes.status === 'fulfilled') setProjects(prRes.value.data || []);
      if (sRes.status === 'fulfilled') setSkills(sRes.value.data || []);
    } catch {
      showToast('Backend API unreachable. Start the Express server.', 'error');
    }
  }, [showToast]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        sound.click();
        setPaletteOpen((v) => !v);
      } else if (e.key === 'Escape' && paletteOpen) {
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [paletteOpen]);

  return (
    <div
      className="relative min-h-screen transition-colors duration-500"
      style={{ backgroundColor: 'var(--bg-hex)', color: 'var(--text-hex)' }}
    >
      <Preloader />
      <CustomCursor />

      {/* Film grain texture */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Top scroll progress line */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-accent via-white to-accent2"
      />

      {/* Full-viewport persistent 3D WebGL scene with UnrealBloomPass */}
      <WebGLErrorBoundary>
        <HeroScene />
      </WebGLErrorBoundary>

      {/* Atmospheric vignette to keep typography razor-readable */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] transition-all duration-500"
        style={{ background: palette.vignette }}
      />

      <HudRail />

      <Navbar
        profile={profile}
        onOpenAdmin={() => setAdminOpen(true)}
        onOpenPalette={() => setPaletteOpen(true)}
        onPulse={triggerPulse}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
      />

      <main className="relative z-10">
        <HeroSection
          profile={profile}
          health={health}
          onPulse={triggerPulse}
          onOpenPalette={() => setPaletteOpen(true)}
        />
        <ProjectsSection
          projects={projects}
          onSelectProject={setSelectedProject}
          onOpenAdmin={() => setAdminOpen(true)}
        />
        <SkillsSection skills={skills} />
        <AboutSection
          profile={profile}
          health={health}
          projects={projects}
          skills={skills}
          onPulse={triggerPulse}
          onOpenAdmin={() => setAdminOpen(true)}
        />
        <ContactSection
          profile={profile}
          onToast={showToast}
          onMessageSent={loadAll}
        />
      </main>

      <Footer profile={profile} health={health} />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        projects={projects}
        onSelectProject={setSelectedProject}
        onOpenAdmin={() => setAdminOpen(true)}
        onPulse={triggerPulse}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
      />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      <AdminModal
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        projects={projects}
        skills={skills}
        profile={profile}
        health={health}
        onDataChanged={loadAll}
        onToast={showToast}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioApp />
    </ThemeProvider>
  );
}
