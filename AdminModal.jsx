import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Database,
  FolderKanban,
  Lock,
  LogOut,
  Mail,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
  User,
  X
} from 'lucide-react';
import { api, getStoredToken, setStoredToken } from '../lib/api';

const EMPTY_PROJECT = {
  title: '',
  tagline: '',
  description: '',
  category: 'Full-Stack',
  techStack: 'React, Node.js, Express, MongoDB',
  liveUrl: '',
  repoUrl: '',
  accentColor: '#00f5d4',
  artVariant: 'orbital',
  metrics: '60 FPS',
  highlights: '',
  featured: false,
  year: '2026'
};

const EMPTY_SKILL = {
  name: '',
  category: 'Frontend',
  level: 85,
  color: '#00f5d4'
};

const ART_VARIANTS = ['orbital', 'grid', 'waves', 'prism', 'rings', 'nodes'];
const SKILL_CATEGORIES = ['Frontend', 'Backend', 'Database', 'Core CS', '3D & Design', 'Tools'];

export function AdminModal({
  open,
  onClose,
  projects,
  skills,
  profile,
  health,
  onDataChanged,
  onToast
}) {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [tab, setTab] = useState('projects');

  // Project form state
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [projectForm, setProjectForm] = useState(EMPTY_PROJECT);

  // Skill form state
  const [editingSkillId, setEditingSkillId] = useState(null);
  const [skillForm, setSkillForm] = useState(EMPTY_SKILL);

  // Messages inbox
  const [messages, setMessages] = useState([]);

  // Profile form
  const [profileForm, setProfileForm] = useState(profile || {});

  useEffect(() => {
    setProfileForm(profile || {});
  }, [profile]);

  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = 'hidden';
    const token = getStoredToken();
    if (token) {
      api
        .verifyAuth()
        .then(() => {
          setAuthed(true);
          loadMessages();
        })
        .catch(() => {
          setStoredToken('');
          setAuthed(false);
        });
    }
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const loadMessages = async () => {
    try {
      const { data } = await api.getMessages();
      setMessages(data || []);
    } catch {
      // ignore if unauth
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    try {
      const { data } = await api.login(password);
      setStoredToken(data.token);
      setAuthed(true);
      setPassword('');
      onToast?.('Admin unlocked!', 'success');
      await loadMessages();
    } catch (err) {
      onToast?.(err.message || 'Wrong password', 'error');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    setStoredToken('');
    setAuthed(false);
    setMessages([]);
    onToast?.('Logged out from Admin CMS.', 'info');
  };

  // PROJECT CRUD
  const saveProject = async (e) => {
    e.preventDefault();
    const payload = {
      ...projectForm,
      techStack: String(projectForm.techStack || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      highlights: String(projectForm.highlights || '')
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean)
    };
    try {
      if (editingProjectId) {
        await api.updateProject(editingProjectId, payload);
        onToast?.('Project updated in database!', 'success');
      } else {
        await api.createProject(payload);
        onToast?.('New project created in database!', 'success');
      }
      setEditingProjectId(null);
      setProjectForm(EMPTY_PROJECT);
      await onDataChanged?.();
    } catch (err) {
      onToast?.(err.message, 'error');
    }
  };

  const editProject = (p) => {
    setEditingProjectId(p.id);
    setProjectForm({
      title: p.title,
      tagline: p.tagline,
      description: p.description,
      category: p.category,
      techStack: (p.techStack || []).join(', '),
      liveUrl: p.liveUrl || '',
      repoUrl: p.repoUrl || '',
      accentColor: p.accentColor || '#00f5d4',
      artVariant: p.artVariant || 'orbital',
      metrics: p.metrics || '',
      highlights: (p.highlights || []).join('\n'),
      featured: Boolean(p.featured),
      year: p.year || '2026'
    });
  };

  const removeProject = async (id) => {
    try {
      await api.deleteProject(id);
      onToast?.('Project deleted.', 'info');
      await onDataChanged?.();
    } catch (err) {
      onToast?.(err.message, 'error');
    }
  };

  // SKILL CRUD
  const saveSkill = async (e) => {
    e.preventDefault();
    try {
      if (editingSkillId) {
        await api.updateSkill(editingSkillId, {
          ...skillForm,
          level: Number(skillForm.level)
        });
        onToast?.('Skill updated in 3D Orbit!', 'success');
      } else {
        await api.createSkill({ ...skillForm, level: Number(skillForm.level) });
        onToast?.('Skill added to 3D Orbit!', 'success');
      }
      setEditingSkillId(null);
      setSkillForm(EMPTY_SKILL);
      await onDataChanged?.();
    } catch (err) {
      onToast?.(err.message, 'error');
    }
  };

  const removeSkill = async (id) => {
    try {
      await api.deleteSkill(id);
      onToast?.('Skill removed.', 'info');
      await onDataChanged?.();
    } catch (err) {
      onToast?.(err.message, 'error');
    }
  };

  // MESSAGE actions
  const toggleRead = async (m) => {
    try {
      await api.markMessageRead(m.id, !m.read);
      await loadMessages();
      await onDataChanged?.();
    } catch (err) {
      onToast?.(err.message, 'error');
    }
  };

  const removeMessage = async (id) => {
    try {
      await api.deleteMessage(id);
      onToast?.('Message deleted.', 'info');
      await loadMessages();
      await onDataChanged?.();
    } catch (err) {
      onToast?.(err.message, 'error');
    }
  };

  // PROFILE update
  const saveProfile = async (e) => {
    e.preventDefault();
    try {
      await api.updateProfile(profileForm);
      onToast?.('Profile updated live!', 'success');
      await onDataChanged?.();
    } catch (err) {
      onToast?.(err.message, 'error');
    }
  };

  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border-white/15"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/15 text-accent">
                  <Database className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-white">
                    Portfolio Admin CMS
                  </h2>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {health?.driver || 'Database Connected'} · Latency {health?.dbLatencyMs ?? '--'}ms
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {authed && (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3 py-1.5 text-xs text-slate-300 transition hover:border-rose-400/50 hover:text-rose-300"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Logout
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Admin"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-slate-300 transition hover:border-accent hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {!authed ? (
              <div className="flex flex-1 flex-col items-center justify-center p-10 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/15 text-accent ring-1 ring-accent/30">
                  <Lock className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold text-white">
                  Admin Authentication
                </h3>
                <p className="mt-2 max-w-sm text-sm text-slate-400">
                  Sign in to add/edit/delete projects, customize skills in the 3D orbit, read
                  contact messages, and update your profile.
                </p>
                <form onSubmit={handleLogin} className="mt-6 w-full max-w-xs space-y-3">
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full rounded-2xl border border-white/12 bg-black/50 px-4 py-3 text-center text-sm text-white placeholder-slate-500 focus:border-accent focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={authLoading}
                    className="w-full rounded-full bg-accent py-3 text-sm font-semibold text-void transition hover:opacity-90 disabled:opacity-60"
                  >
                    {authLoading ? 'Verifying...' : 'Unlock Dashboard'}
                  </button>
                </form>
                <p className="mt-4 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono text-[11px] text-slate-400">
                  Local demo default: <span className="text-accent">admin123</span> (set <code className="text-slate-300">ADMIN_PASSWORD</code> in <code className="text-slate-300">.env</code>)
                </p>
              </div>
            ) : (
              <>
                {/* Tabs */}
                <div className="flex flex-wrap gap-2 border-b border-white/10 px-6 py-3">
                  {[
                    { id: 'projects', label: `Projects (${projects.length})`, icon: FolderKanban },
                    { id: 'skills', label: `Skills (${skills.length})`, icon: Sparkles },
                    {
                      id: 'messages',
                      label: `Inbox (${unreadCount > 0 ? `${unreadCount} new` : messages.length})`,
                      icon: Mail
                    },
                    { id: 'profile', label: 'Profile & Links', icon: User }
                  ].map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        setTab(id);
                        if (id === 'messages') loadMessages();
                      }}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition ${
                        tab === id
                          ? 'bg-accent text-void'
                          : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:text-white'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {label}
                    </button>
                  ))}
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto p-6">
                  {tab === 'projects' && (
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                      <form onSubmit={saveProject} className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.025] p-5 lg:col-span-5">
                        <div className="flex items-center justify-between">
                          <h4 className="font-display text-base font-bold text-white">
                            {editingProjectId ? 'Edit Project' : 'Add New Project'}
                          </h4>
                          {editingProjectId && (
                            <button
                              type="button"
                              onClick={() => {
                                setEditingProjectId(null);
                                setProjectForm(EMPTY_PROJECT);
                              }}
                              className="text-xs text-accent hover:underline"
                            >
                              Cancel Edit
                            </button>
                          )}
                        </div>
                        <input
                          required
                          placeholder="Project Title"
                          value={projectForm.title}
                          onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                          className="w-full rounded-xl border border-white/10 bg-black/50 px-3 py-2 text-sm text-white focus:border-accent focus:outline-none"
                        />
                        <input
                          placeholder="Short Tagline"
                          value={projectForm.tagline}
                          onChange={(e) => setProjectForm({ ...projectForm, tagline: e.target.value })}
                          className="w-full rounded-xl border border-white/10 bg-black/50 px-3 py-2 text-sm text-white focus:border-accent focus:outline-none"
                        />
                        <textarea
                          rows={3}
                          placeholder="Full Description"
                          value={projectForm.description}
                          onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                          className="w-full rounded-xl border border-white/10 bg-black/50 px-3 py-2 text-sm text-white focus:border-accent focus:outline-none"
                        />
                        <div className="grid grid-cols-2 gap-2.5">
                          <select
                            value={projectForm.category}
                            onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                            className="rounded-xl border border-white/10 bg-[#0b0d12] px-3 py-2 text-sm text-white focus:border-accent focus:outline-none"
                          >
                            <option>Full-Stack</option>
                            <option>3D Web</option>
                            <option>AI &amp; ML</option>
                            <option>Systems</option>
                            <option>Mobile</option>
                          </select>
                          <select
                            value={projectForm.artVariant}
                            onChange={(e) => setProjectForm({ ...projectForm, artVariant: e.target.value })}
                            className="rounded-xl border border-white/10 bg-[#0b0d12] px-3 py-2 text-sm text-white focus:border-accent focus:outline-none"
                          >
                            {ART_VARIANTS.map((v) => (
                              <option key={v} value={v}>
                                Art: {v}
                              </option>
                            ))}
                          </select>
                        </div>
                        <input
                          placeholder="Tech Stack (comma separated)"
                          value={projectForm.techStack}
                          onChange={(e) => setProjectForm({ ...projectForm, techStack: e.target.value })}
                          className="w-full rounded-xl border border-white/10 bg-black/50 px-3 py-2 text-sm text-white focus:border-accent focus:outline-none"
                        />
                        <div className="grid grid-cols-2 gap-2.5">
                          <input
                            placeholder="Metrics (e.g. 60 FPS)"
                            value={projectForm.metrics}
                            onChange={(e) => setProjectForm({ ...projectForm, metrics: e.target.value })}
                            className="rounded-xl border border-white/10 bg-black/50 px-3 py-2 text-sm text-white focus:border-accent focus:outline-none"
                          />
                          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/50 px-3 py-2">
                            <input
                              type="color"
                              value={projectForm.accentColor}
                              onChange={(e) => setProjectForm({ ...projectForm, accentColor: e.target.value })}
                              className="h-5 w-7 cursor-pointer bg-transparent"
                            />
                            <span className="font-mono text-xs text-slate-300">
                              {projectForm.accentColor}
                            </span>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2.5">
                          <input
                            placeholder="Live URL"
                            value={projectForm.liveUrl}
                            onChange={(e) => setProjectForm({ ...projectForm, liveUrl: e.target.value })}
                            className="rounded-xl border border-white/10 bg-black/50 px-3 py-2 text-sm text-white focus:border-accent focus:outline-none"
                          />
                          <input
                            placeholder="GitHub Repo URL"
                            value={projectForm.repoUrl}
                            onChange={(e) => setProjectForm({ ...projectForm, repoUrl: e.target.value })}
                            className="rounded-xl border border-white/10 bg-black/50 px-3 py-2 text-sm text-white focus:border-accent focus:outline-none"
                          />
                        </div>
                        <textarea
                          rows={2}
                          placeholder="Highlights (one per line)"
                          value={projectForm.highlights}
                          onChange={(e) => setProjectForm({ ...projectForm, highlights: e.target.value })}
                          className="w-full rounded-xl border border-white/10 bg-black/50 px-3 py-2 text-sm text-white focus:border-accent focus:outline-none"
                        />
                        <div className="flex items-center justify-between pt-1">
                          <label className="flex items-center gap-2 text-xs text-slate-300">
                            <input
                              type="checkbox"
                              checked={projectForm.featured}
                              onChange={(e) => setProjectForm({ ...projectForm, featured: e.target.checked })}
                              className="accent-teal-400"
                            />
                            Mark as Featured
                          </label>
                          <input
                            placeholder="Year"
                            value={projectForm.year}
                            onChange={(e) => setProjectForm({ ...projectForm, year: e.target.value })}
                            className="w-20 rounded-xl border border-white/10 bg-black/50 px-2.5 py-1.5 text-center text-xs text-white"
                          />
                        </div>
                        <button
                          type="submit"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent py-2.5 text-sm font-semibold text-void transition hover:opacity-90"
                        >
                          <Plus className="h-4 w-4" />
                          {editingProjectId ? 'Save Changes' : 'Create Project'}
                        </button>
                      </form>

                      <div className="space-y-3 lg:col-span-7">
                        {projects.map((p) => (
                          <div
                            key={p.id}
                            className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-4"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span
                                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                                  style={{ backgroundColor: p.accentColor || '#00f5d4' }}
                                />
                                <h5 className="truncate font-display text-sm font-bold text-white">
                                  {p.title}
                                </h5>
                                <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                                  {p.category}
                                </span>
                              </div>
                              <p className="mt-1 truncate text-xs text-slate-400">{p.tagline}</p>
                            </div>
                            <div className="flex shrink-0 items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => editProject(p)}
                                aria-label="Edit project"
                                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 text-slate-300 hover:border-accent hover:text-accent"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => removeProject(p.id)}
                                aria-label="Delete project"
                                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 text-slate-300 hover:border-rose-400 hover:text-rose-400"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {tab === 'skills' && (
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                      <form onSubmit={saveSkill} className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.025] p-5 lg:col-span-5">
                        <h4 className="font-display text-base font-bold text-white">
                          {editingSkillId ? 'Edit Skill Node' : 'Add Skill to 3D Orbit'}
                        </h4>
                        <input
                          required
                          placeholder="Skill Name (e.g. Docker)"
                          value={skillForm.name}
                          onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })}
                          className="w-full rounded-xl border border-white/10 bg-black/50 px-3 py-2 text-sm text-white focus:border-accent focus:outline-none"
                        />
                        <select
                          value={skillForm.category}
                          onChange={(e) => setSkillForm({ ...skillForm, category: e.target.value })}
                          className="w-full rounded-xl border border-white/10 bg-[#0b0d12] px-3 py-2 text-sm text-white focus:border-accent focus:outline-none"
                        >
                          {SKILL_CATEGORIES.map((c) => (
                            <option key={c}>{c}</option>
                          ))}
                        </select>
                        <div>
                          <div className="mb-1 flex justify-between text-xs text-slate-400">
                            <span>Proficiency</span>
                            <span className="font-mono text-accent">{skillForm.level}%</span>
                          </div>
                          <input
                            type="range"
                            min="10"
                            max="100"
                            value={skillForm.level}
                            onChange={(e) => setSkillForm({ ...skillForm, level: e.target.value })}
                            className="w-full accent-teal-400"
                          />
                        </div>
                        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/50 px-3 py-2">
                          <input
                            type="color"
                            value={skillForm.color}
                            onChange={(e) => setSkillForm({ ...skillForm, color: e.target.value })}
                            className="h-5 w-8 cursor-pointer bg-transparent"
                          />
                          <span className="font-mono text-xs text-slate-300">
                            Orbit Node Color ({skillForm.color})
                          </span>
                        </div>
                        <button
                          type="submit"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent py-2.5 text-sm font-semibold text-void"
                        >
                          <Plus className="h-4 w-4" />
                          {editingSkillId ? 'Update Skill' : 'Add Skill Node'}
                        </button>
                      </form>

                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-7">
                        {skills.map((s) => (
                          <div
                            key={s.id}
                            className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-white/[0.025] px-4 py-3"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span
                                  className="h-2.5 w-2.5 rounded-full"
                                  style={{ backgroundColor: s.color }}
                                />
                                <span className="truncate text-sm font-medium text-white">
                                  {s.name}
                                </span>
                              </div>
                              <div className="mt-0.5 font-mono text-[10px] text-slate-400">
                                {s.category} · {s.level}%
                              </div>
                            </div>
                            <div className="flex shrink-0 items-center gap-1">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingSkillId(s.id);
                                  setSkillForm({
                                    name: s.name,
                                    category: s.category,
                                    level: s.level,
                                    color: s.color || '#00f5d4'
                                  });
                                }}
                                aria-label="Edit skill"
                                className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 text-slate-300 hover:border-accent hover:text-accent"
                              >
                                <Pencil className="h-3 w-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() => removeSkill(s.id)}
                                aria-label="Delete skill"
                                className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 text-slate-300 hover:border-rose-400 hover:text-rose-400"
                              >
                                <Trash2 className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {tab === 'messages' && (
                    <div className="space-y-3">
                      {messages.length === 0 ? (
                        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-12 text-center text-sm text-slate-400">
                          No messages yet. Try submitting the Contact form on the site!
                        </div>
                      ) : (
                        messages.map((m) => (
                          <div
                            key={m.id}
                            className={`rounded-2xl border p-5 transition ${
                              m.read
                                ? 'border-white/8 bg-white/[0.015]'
                                : 'border-accent/40 bg-accent/[0.06]'
                            }`}
                          >
                            <div className="flex flex-wrap items-start justify-between gap-3">
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="font-display text-base font-bold text-white">
                                    {m.name}
                                  </span>
                                  {!m.read && (
                                    <span className="rounded-full bg-accent px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-void">
                                      New
                                    </span>
                                  )}
                                </div>
                                <div className="mt-0.5 font-mono text-xs text-slate-400">
                                  {m.email} · {m.subject || 'Portfolio Inquiry'}
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => toggleRead(m)}
                                  className="inline-flex items-center gap-1 rounded-full border border-white/12 px-3 py-1 text-xs text-slate-200 hover:border-accent hover:text-accent"
                                >
                                  <Check className="h-3 w-3" />
                                  {m.read ? 'Mark Unread' : 'Mark Read'}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => removeMessage(m.id)}
                                  aria-label="Delete message"
                                  className="flex h-7 w-7 items-center justify-center rounded-full border border-white/12 text-slate-300 hover:border-rose-400 hover:text-rose-400"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                            <p className="mt-3 text-sm leading-relaxed text-slate-200">
                              {m.message}
                            </p>
                          </div>
                        ))
                      )}
                    </div>
                  )}

                  {tab === 'profile' && (
                    <form onSubmit={saveProfile} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {[
                        ['name', 'Display Name (Hero/Nav)'],
                        ['fullName', 'Full Name'],
                        ['monogram', 'Brand Monogram (e.g. R/)'],
                        ['role', 'Role Title'],
                        ['headlineLine1', 'Hero Headline Line 1'],
                        ['headlineLine2', 'Hero Headline Line 2'],
                        ['location', 'Location'],
                        ['availability', 'Availability Status'],
                        ['email', 'Public Email'],
                        ['github', 'GitHub URL'],
                        ['linkedin', 'LinkedIn URL'],
                        ['twitter', 'Twitter / X URL']
                      ].map(([field, label]) => (
                        <div key={field}>
                          <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                            {label}
                          </label>
                          <input
                            value={profileForm[field] || ''}
                            onChange={(e) =>
                              setProfileForm({ ...profileForm, [field]: e.target.value })
                            }
                            className="w-full rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5 text-sm text-white focus:border-accent focus:outline-none"
                          />
                        </div>
                      ))}
                      <div className="sm:col-span-2">
                        <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                          Hero Subheadline
                        </label>
                        <textarea
                          rows={2}
                          value={profileForm.subheadline || ''}
                          onChange={(e) =>
                            setProfileForm({ ...profileForm, subheadline: e.target.value })
                          }
                          className="w-full rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5 text-sm text-white focus:border-accent focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                          About Bio
                        </label>
                        <textarea
                          rows={3}
                          value={profileForm.bio || ''}
                          onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                          className="w-full rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5 text-sm text-white focus:border-accent focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-2 pt-2">
                        <button
                          type="submit"
                          className="rounded-full bg-accent px-8 py-3 text-sm font-semibold text-void transition hover:opacity-90"
                        >
                          Save Profile Changes
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
