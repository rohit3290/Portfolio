import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import os from 'node:os';
import { DatabaseSync } from 'node:sqlite';
import { initialProfile, initialProjects, initialSkills } from './seedData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = process.env.VERCEL
  ? path.join(os.tmpdir(), 'rohit-portfolio-data')
  : path.resolve(__dirname, '../data');
const dbPath = path.join(dataDir, 'portfolio.db');

let db = null;

function ensureDb() {
  if (db) return db;
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  db = new DatabaseSync(dbPath);
  try {
    db.exec('PRAGMA journal_mode = WAL;');
  } catch {
    // ignore pragma errors in restricted serverless filesystems
  }
  db.exec(`
    CREATE TABLE IF NOT EXISTS profile (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      data TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      tagline TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL DEFAULT 'Full-Stack',
      tech_stack TEXT NOT NULL DEFAULT '[]',
      live_url TEXT NOT NULL DEFAULT '',
      repo_url TEXT NOT NULL DEFAULT '',
      accent_color TEXT NOT NULL DEFAULT '#00f5d4',
      art_variant TEXT NOT NULL DEFAULT 'orbital',
      metrics TEXT NOT NULL DEFAULT '',
      highlights TEXT NOT NULL DEFAULT '[]',
      featured INTEGER NOT NULL DEFAULT 0,
      year TEXT NOT NULL DEFAULT '2026',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS skills (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'Frontend',
      level INTEGER NOT NULL DEFAULT 80,
      color TEXT NOT NULL DEFAULT '#00f5d4',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL,
      is_read INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    );
  `);
  seedIfEmpty();
  return db;
}

function seedIfEmpty() {
  const now = new Date().toISOString();

  const profileRow = db.prepare('SELECT id FROM profile WHERE id = 1').get();
  if (!profileRow) {
    db.prepare('INSERT INTO profile (id, data, updated_at) VALUES (1, ?, ?)').run(
      JSON.stringify(initialProfile),
      now
    );
  }

  const projectCount = db.prepare('SELECT COUNT(*) AS count FROM projects').get().count;
  if (projectCount === 0) {
    const insertProject = db.prepare(`
      INSERT INTO projects (
        title, tagline, description, category, tech_stack, live_url, repo_url,
        accent_color, art_variant, metrics, highlights, featured, year, sort_order,
        created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const p of initialProjects) {
      insertProject.run(
        p.title,
        p.tagline,
        p.description,
        p.category,
        JSON.stringify(p.techStack || []),
        p.liveUrl || '',
        p.repoUrl || '',
        p.accentColor || '#00f5d4',
        p.artVariant || 'orbital',
        p.metrics || '',
        JSON.stringify(p.highlights || []),
        p.featured ? 1 : 0,
        p.year || '2026',
        p.sortOrder || 0,
        now,
        now
      );
    }
  }

  const skillCount = db.prepare('SELECT COUNT(*) AS count FROM skills').get().count;
  if (skillCount === 0) {
    const insertSkill = db.prepare(`
      INSERT INTO skills (name, category, level, color, sort_order, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    for (const s of initialSkills) {
      insertSkill.run(s.name, s.category, s.level, s.color || '#00f5d4', s.sortOrder || 0, now);
    }
  }
}

function safeJson(str, fallback = []) {
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}

function mapProject(row) {
  if (!row) return null;
  return {
    id: String(row.id),
    title: row.title,
    tagline: row.tagline,
    description: row.description,
    category: row.category,
    techStack: safeJson(row.tech_stack, []),
    liveUrl: row.live_url,
    repoUrl: row.repo_url,
    accentColor: row.accent_color,
    artVariant: row.art_variant,
    metrics: row.metrics,
    highlights: safeJson(row.highlights, []),
    featured: Boolean(row.featured),
    year: row.year,
    sortOrder: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function mapSkill(row) {
  if (!row) return null;
  return {
    id: String(row.id),
    name: row.name,
    category: row.category,
    level: row.level,
    color: row.color,
    sortOrder: row.sort_order,
    createdAt: row.created_at
  };
}

function mapMessage(row) {
  if (!row) return null;
  return {
    id: String(row.id),
    name: row.name,
    email: row.email,
    subject: row.subject,
    message: row.message,
    read: Boolean(row.is_read),
    createdAt: row.created_at
  };
}

export const sqliteRepo = {
  driver: 'SQLite (Persistent Local SQL)',
  async connect() {
    ensureDb();
    return true;
  },
  async getStats() {
    const conn = ensureDb();
    return {
      projects: conn.prepare('SELECT COUNT(*) AS count FROM projects').get().count,
      skills: conn.prepare('SELECT COUNT(*) AS count FROM skills').get().count,
      messages: conn.prepare('SELECT COUNT(*) AS count FROM messages').get().count,
      unreadMessages: conn.prepare('SELECT COUNT(*) AS count FROM messages WHERE is_read = 0').get().count
    };
  },
  async getProfile() {
    const row = ensureDb().prepare('SELECT data FROM profile WHERE id = 1').get();
    return row ? safeJson(row.data, initialProfile) : initialProfile;
  },
  async updateProfile(patch) {
    const current = await this.getProfile();
    const updated = { ...current, ...patch };
    ensureDb()
      .prepare('UPDATE profile SET data = ?, updated_at = ? WHERE id = 1')
      .run(JSON.stringify(updated), new Date().toISOString());
    return updated;
  },
  async listProjects() {
    const rows = ensureDb()
      .prepare('SELECT * FROM projects ORDER BY sort_order ASC, id DESC')
      .all();
    return rows.map(mapProject);
  },
  async createProject(data) {
    const now = new Date().toISOString();
    const stmt = ensureDb().prepare(`
      INSERT INTO projects (
        title, tagline, description, category, tech_stack, live_url, repo_url,
        accent_color, art_variant, metrics, highlights, featured, year, sort_order,
        created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const info = stmt.run(
      data.title,
      data.tagline || '',
      data.description || '',
      data.category || 'Full-Stack',
      JSON.stringify(data.techStack || []),
      data.liveUrl || '',
      data.repoUrl || '',
      data.accentColor || '#00f5d4',
      data.artVariant || 'orbital',
      data.metrics || '',
      JSON.stringify(data.highlights || []),
      data.featured ? 1 : 0,
      data.year || '2026',
      Number(data.sortOrder || 0),
      now,
      now
    );
    const created = ensureDb().prepare('SELECT * FROM projects WHERE id = ?').get(info.lastInsertRowid);
    return mapProject(created);
  },
  async updateProject(id, data) {
    const existingRow = ensureDb().prepare('SELECT * FROM projects WHERE id = ?').get(Number(id));
    if (!existingRow) return null;
    const existing = mapProject(existingRow);
    const next = {
      ...existing,
      ...data,
      techStack: Array.isArray(data.techStack) ? data.techStack : existing.techStack,
      highlights: Array.isArray(data.highlights) ? data.highlights : existing.highlights
    };
    const now = new Date().toISOString();
    ensureDb()
      .prepare(`
        UPDATE projects SET
          title = ?, tagline = ?, description = ?, category = ?, tech_stack = ?,
          live_url = ?, repo_url = ?, accent_color = ?, art_variant = ?,
          metrics = ?, highlights = ?, featured = ?, year = ?, sort_order = ?,
          updated_at = ?
        WHERE id = ?
      `)
      .run(
        next.title,
        next.tagline || '',
        next.description || '',
        next.category || 'Full-Stack',
        JSON.stringify(next.techStack || []),
        next.liveUrl || '',
        next.repoUrl || '',
        next.accentColor || '#00f5d4',
        next.artVariant || 'orbital',
        next.metrics || '',
        JSON.stringify(next.highlights || []),
        next.featured ? 1 : 0,
        next.year || '2026',
        Number(next.sortOrder || 0),
        now,
        Number(id)
      );
    return mapProject(ensureDb().prepare('SELECT * FROM projects WHERE id = ?').get(Number(id)));
  },
  async deleteProject(id) {
    const info = ensureDb().prepare('DELETE FROM projects WHERE id = ?').run(Number(id));
    return info.changes > 0;
  },
  async listSkills() {
    const rows = ensureDb()
      .prepare('SELECT * FROM skills ORDER BY sort_order ASC, level DESC')
      .all();
    return rows.map(mapSkill);
  },
  async createSkill(data) {
    const now = new Date().toISOString();
    const info = ensureDb()
      .prepare(`
        INSERT INTO skills (name, category, level, color, sort_order, created_at)
        VALUES (?, ?, ?, ?, ?, ?)
      `)
      .run(
        data.name,
        data.category || 'Frontend',
        Math.min(100, Math.max(10, Number(data.level || 80))),
        data.color || '#00f5d4',
        Number(data.sortOrder || 0),
        now
      );
    return mapSkill(ensureDb().prepare('SELECT * FROM skills WHERE id = ?').get(info.lastInsertRowid));
  },
  async updateSkill(id, data) {
    const row = ensureDb().prepare('SELECT * FROM skills WHERE id = ?').get(Number(id));
    if (!row) return null;
    const existing = mapSkill(row);
    const next = {
      ...existing,
      ...data,
      level: Math.min(100, Math.max(10, Number(data.level ?? existing.level)))
    };
    ensureDb()
      .prepare('UPDATE skills SET name = ?, category = ?, level = ?, color = ?, sort_order = ? WHERE id = ?')
      .run(next.name, next.category, next.level, next.color, Number(next.sortOrder || 0), Number(id));
    return mapSkill(ensureDb().prepare('SELECT * FROM skills WHERE id = ?').get(Number(id)));
  },
  async deleteSkill(id) {
    const info = ensureDb().prepare('DELETE FROM skills WHERE id = ?').run(Number(id));
    return info.changes > 0;
  },
  async listMessages() {
    const rows = ensureDb().prepare('SELECT * FROM messages ORDER BY id DESC').all();
    return rows.map(mapMessage);
  },
  async createMessage(data) {
    const now = new Date().toISOString();
    const info = ensureDb()
      .prepare(`
        INSERT INTO messages (name, email, subject, message, is_read, created_at)
        VALUES (?, ?, ?, ?, 0, ?)
      `)
      .run(data.name, data.email, data.subject || 'Portfolio Inquiry', data.message, now);
    return mapMessage(ensureDb().prepare('SELECT * FROM messages WHERE id = ?').get(info.lastInsertRowid));
  },
  async markMessageRead(id, read = true) {
    const info = ensureDb()
      .prepare('UPDATE messages SET is_read = ? WHERE id = ?')
      .run(read ? 1 : 0, Number(id));
    if (!info.changes) return null;
    return mapMessage(ensureDb().prepare('SELECT * FROM messages WHERE id = ?').get(Number(id)));
  },
  async deleteMessage(id) {
    const info = ensureDb().prepare('DELETE FROM messages WHERE id = ?').run(Number(id));
    return info.changes > 0;
  },
  async resetSeed() {
    const conn = ensureDb();
    conn.exec('DELETE FROM projects; DELETE FROM skills; DELETE FROM profile;');
    seedIfEmpty();
  }
};
