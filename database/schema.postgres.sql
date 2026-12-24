-- PostgreSQL Schema for Rohit's 3D Full-Stack Personal Portfolio

CREATE TABLE IF NOT EXISTS profile (
  id INTEGER PRIMARY KEY DEFAULT 1,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  tagline VARCHAR(200) DEFAULT '',
  description TEXT,
  category VARCHAR(40) DEFAULT 'Full-Stack',
  tech_stack JSONB DEFAULT '[]'::jsonb,
  live_url VARCHAR(400) DEFAULT '',
  repo_url VARCHAR(400) DEFAULT '',
  accent_color VARCHAR(20) DEFAULT '#00f5d4',
  art_variant VARCHAR(20) DEFAULT 'orbital',
  metrics VARCHAR(80) DEFAULT '',
  highlights JSONB DEFAULT '[]'::jsonb,
  featured BOOLEAN DEFAULT FALSE,
  year VARCHAR(10) DEFAULT '2026',
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS skills (
  id SERIAL PRIMARY KEY,
  name VARCHAR(60) NOT NULL,
  category VARCHAR(40) DEFAULT 'Frontend',
  level INTEGER CHECK (level BETWEEN 10 AND 100) DEFAULT 80,
  color VARCHAR(20) DEFAULT '#00f5d4',
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS messages (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(160) NOT NULL,
  subject VARCHAR(160) DEFAULT 'Portfolio Inquiry',
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
