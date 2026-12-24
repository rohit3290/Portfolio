import { Router } from 'express';
import { getDb } from '../db/index.js';
import { createToken, requireAdmin, verifyPassword, verifyToken } from '../middleware/auth.js';

const router = Router();

const cleanString = (v, max = 4000) => String(v ?? '').trim().slice(0, max);
const cleanArray = (v) =>
  Array.isArray(v)
    ? v.map((item) => cleanString(item, 120)).filter(Boolean)
    : typeof v === 'string'
      ? v.split(',').map((item) => item.trim()).filter(Boolean)
      : [];

router.get('/health', async (_req, res) => {
  const started = performance.now();
  const db = await getDb();
  const stats = await db.getStats();
  res.json({
    ok: true,
    status: 'online',
    driver: db.driver,
    timestamp: new Date().toISOString(),
    dbLatencyMs: Number((performance.now() - started).toFixed(2)),
    stats
  });
});

// Auth routes
router.post('/auth/login', (req, res) => {
  const { password } = req.body || {};
  if (!verifyPassword(password)) {
    return res.status(401).json({ error: 'Invalid admin password.' });
  }
  const token = createToken({ role: 'admin' });
  return res.json({ token, role: 'admin' });
});

router.get('/auth/verify', (req, res) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const payload = verifyToken(token);
  if (!payload) {
    return res.status(401).json({ authenticated: false });
  }
  return res.json({ authenticated: true, role: payload.role });
});

// Profile routes
router.get('/profile', async (_req, res) => {
  const db = await getDb();
  const profile = await db.getProfile();
  res.json(profile);
});

router.put('/profile', requireAdmin, async (req, res) => {
  const body = req.body || {};
  const allowed = [
    'name',
    'fullName',
    'monogram',
    'role',
    'headlineLine1',
    'headlineLine2',
    'subheadline',
    'bio',
    'location',
    'availability',
    'email',
    'github',
    'linkedin',
    'twitter',
    'resumeUrl',
    'education',
    'experience',
    'stats'
  ];
  const patch = {};
  for (const key of allowed) {
    if (body[key] !== undefined) {
      if (key === 'stats' && Array.isArray(body.stats)) {
        patch.stats = body.stats.slice(0, 6).map((s) => ({
          label: cleanString(s?.label, 40),
          value: cleanString(s?.value, 20)
        }));
      } else if (key === 'experience' && Array.isArray(body.experience)) {
        patch.experience = body.experience.slice(0, 8).map((item) => ({
          role: cleanString(item?.role, 80),
          org: cleanString(item?.org, 80),
          period: cleanString(item?.period, 40),
          detail: cleanString(item?.detail, 400)
        }));
      } else {
        patch[key] = cleanString(body[key], key === 'bio' ? 2000 : 300);
      }
    }
  }
  const db = await getDb();
  const updated = await db.updateProfile(patch);
  res.json(updated);
});

// Projects routes
router.get('/projects', async (req, res) => {
  const db = await getDb();
  let projects = await db.listProjects();
  const { category, search, featured } = req.query;
  if (category && category !== 'All') {
    projects = projects.filter((p) => p.category.toLowerCase() === String(category).toLowerCase());
  }
  if (featured === 'true') {
    projects = projects.filter((p) => p.featured);
  }
  if (search) {
    const q = String(search).toLowerCase();
    projects = projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q))
    );
  }
  res.json(projects);
});

router.post('/projects', requireAdmin, async (req, res) => {
  const b = req.body || {};
  const title = cleanString(b.title, 120);
  if (!title) return res.status(400).json({ error: 'Project title is required.' });
  const db = await getDb();
  const created = await db.createProject({
    title,
    tagline: cleanString(b.tagline, 200),
    description: cleanString(b.description, 3000),
    category: cleanString(b.category || 'Full-Stack', 40),
    techStack: cleanArray(b.techStack),
    liveUrl: cleanString(b.liveUrl, 400),
    repoUrl: cleanString(b.repoUrl, 400),
    accentColor: cleanString(b.accentColor || '#00f5d4', 20),
    artVariant: cleanString(b.artVariant || 'orbital', 20),
    metrics: cleanString(b.metrics, 80),
    highlights: cleanArray(b.highlights),
    featured: Boolean(b.featured),
    year: cleanString(b.year || String(new Date().getFullYear()), 10),
    sortOrder: Number(b.sortOrder || 0)
  });
  return res.status(201).json(created);
});

router.put('/projects/:id', requireAdmin, async (req, res) => {
  const b = req.body || {};
  const patch = {};
  if (b.title !== undefined) patch.title = cleanString(b.title, 120);
  if (b.tagline !== undefined) patch.tagline = cleanString(b.tagline, 200);
  if (b.description !== undefined) patch.description = cleanString(b.description, 3000);
  if (b.category !== undefined) patch.category = cleanString(b.category, 40);
  if (b.techStack !== undefined) patch.techStack = cleanArray(b.techStack);
  if (b.liveUrl !== undefined) patch.liveUrl = cleanString(b.liveUrl, 400);
  if (b.repoUrl !== undefined) patch.repoUrl = cleanString(b.repoUrl, 400);
  if (b.accentColor !== undefined) patch.accentColor = cleanString(b.accentColor, 20);
  if (b.artVariant !== undefined) patch.artVariant = cleanString(b.artVariant, 20);
  if (b.metrics !== undefined) patch.metrics = cleanString(b.metrics, 80);
  if (b.highlights !== undefined) patch.highlights = cleanArray(b.highlights);
  if (b.featured !== undefined) patch.featured = Boolean(b.featured);
  if (b.year !== undefined) patch.year = cleanString(b.year, 10);
  if (b.sortOrder !== undefined) patch.sortOrder = Number(b.sortOrder || 0);

  const db = await getDb();
  const updated = await db.updateProject(req.params.id, patch);
  if (!updated) return res.status(404).json({ error: 'Project not found.' });
  return res.json(updated);
});

router.delete('/projects/:id', requireAdmin, async (req, res) => {
  const db = await getDb();
  const deleted = await db.deleteProject(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Project not found.' });
  return res.json({ ok: true });
});

// Skills routes
router.get('/skills', async (_req, res) => {
  const db = await getDb();
  const skills = await db.listSkills();
  res.json(skills);
});

router.post('/skills', requireAdmin, async (req, res) => {
  const b = req.body || {};
  const name = cleanString(b.name, 60);
  if (!name) return res.status(400).json({ error: 'Skill name is required.' });
  const db = await getDb();
  const created = await db.createSkill({
    name,
    category: cleanString(b.category || 'Frontend', 40),
    level: Math.min(100, Math.max(10, Number(b.level || 80))),
    color: cleanString(b.color || '#00f5d4', 20),
    sortOrder: Number(b.sortOrder || 0)
  });
  return res.status(201).json(created);
});

router.put('/skills/:id', requireAdmin, async (req, res) => {
  const b = req.body || {};
  const patch = {};
  if (b.name !== undefined) patch.name = cleanString(b.name, 60);
  if (b.category !== undefined) patch.category = cleanString(b.category, 40);
  if (b.level !== undefined) patch.level = Math.min(100, Math.max(10, Number(b.level)));
  if (b.color !== undefined) patch.color = cleanString(b.color, 20);
  if (b.sortOrder !== undefined) patch.sortOrder = Number(b.sortOrder || 0);
  const db = await getDb();
  const updated = await db.updateSkill(req.params.id, patch);
  if (!updated) return res.status(404).json({ error: 'Skill not found.' });
  return res.json(updated);
});

router.delete('/skills/:id', requireAdmin, async (req, res) => {
  const db = await getDb();
  const deleted = await db.deleteSkill(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Skill not found.' });
  return res.json({ ok: true });
});

// Messages routes (public POST for contact form, admin-only GET/PATCH/DELETE)
router.post('/messages', async (req, res) => {
  const b = req.body || {};
  const name = cleanString(b.name, 100);
  const email = cleanString(b.email, 160);
  const subject = cleanString(b.subject || 'Portfolio Inquiry', 160);
  const message = cleanString(b.message, 3000);

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  const db = await getDb();
  const saved = await db.createMessage({ name, email, subject, message });
  return res.status(201).json({
    ok: true,
    id: saved.id,
    message: 'Message received and stored in the database.'
  });
});

router.get('/messages', requireAdmin, async (_req, res) => {
  const db = await getDb();
  const messages = await db.listMessages();
  res.json(messages);
});

router.patch('/messages/:id', requireAdmin, async (req, res) => {
  const db = await getDb();
  const updated = await db.markMessageRead(req.params.id, Boolean(req.body?.read ?? true));
  if (!updated) return res.status(404).json({ error: 'Message not found.' });
  return res.json(updated);
});

router.delete('/messages/:id', requireAdmin, async (req, res) => {
  const db = await getDb();
  const deleted = await db.deleteMessage(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Message not found.' });
  return res.json({ ok: true });
});

export default router;
