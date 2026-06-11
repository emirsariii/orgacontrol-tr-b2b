-- Supabase'de çalıştırılacak SQL
-- Supabase Dashboard → SQL Editor → New Query → Yapıştır & Çalıştır

-- ── İletişim Formu Gönderileri ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS contact_submissions (
  id          BIGSERIAL PRIMARY KEY,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  name        TEXT        NOT NULL,
  email       TEXT        NOT NULL,
  phone       TEXT,
  company     TEXT,
  sector      TEXT,
  message     TEXT        NOT NULL,
  status      TEXT        DEFAULT 'new' CHECK (status IN ('new', 'read', 'replied', 'archived'))
);

-- ── Katalog Talep Formu ────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS catalog_requests (
  id          BIGSERIAL PRIMARY KEY,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  name        TEXT        NOT NULL,
  email       TEXT        NOT NULL,
  phone       TEXT,
  company     TEXT,
  sector      TEXT,
  product     TEXT,
  note        TEXT,
  status      TEXT        DEFAULT 'new' CHECK (status IN ('new', 'sent', 'archived'))
);

-- ── Row Level Security (Güvenlik) ─────────────────────────────────────────────
-- Herkes INSERT yapabilir (form gönderimi)
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE catalog_requests    ENABLE ROW LEVEL SECURITY;

CREATE POLICY "anyone can insert contact"
  ON contact_submissions FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "anyone can insert catalog"
  ON catalog_requests FOR INSERT TO anon WITH CHECK (true);

-- Sadece auth edilmiş kullanıcılar okuyabilir (admin)
CREATE POLICY "auth users can read contact"
  ON contact_submissions FOR SELECT TO authenticated USING (true);

CREATE POLICY "auth users can read catalog"
  ON catalog_requests FOR SELECT TO authenticated USING (true);

CREATE POLICY "auth users can update contact"
  ON contact_submissions FOR UPDATE TO authenticated USING (true);

CREATE POLICY "auth users can update catalog"
  ON catalog_requests FOR UPDATE TO authenticated USING (true);
