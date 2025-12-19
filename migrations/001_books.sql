-- migrations/001_books.sql
-- Books catalog for Fiction House Publishing

CREATE TABLE IF NOT EXISTS books (
  id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL,

  -- Book metadata
  slug TEXT NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT,
  author TEXT NOT NULL,
  description TEXT,               -- Short blurb for cards
  long_description TEXT,          -- Full description for book page

  -- Cover image (stored in R2 via media table)
  cover_image_url TEXT,
  cover_image_alt TEXT,

  -- Publication info
  publication_date TEXT,          -- ISO date string
  isbn TEXT,
  page_count INTEGER,
  genre TEXT,                     -- e.g., "Fiction", "Mystery", "Romance"

  -- Purchase links (JSON array)
  -- Format: [{"name": "Amazon", "url": "https://..."}, ...]
  purchase_links TEXT DEFAULT '[]',

  -- Display options
  is_featured INTEGER DEFAULT 0,  -- Show on homepage
  display_order INTEGER DEFAULT 0,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),

  -- Timestamps
  created_at INTEGER DEFAULT (unixepoch()),
  updated_at INTEGER DEFAULT (unixepoch()),

  UNIQUE(tenant_id, slug),
  FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_books_tenant ON books(tenant_id);
CREATE INDEX IF NOT EXISTS idx_books_status ON books(tenant_id, status);
CREATE INDEX IF NOT EXISTS idx_books_featured ON books(tenant_id, is_featured) WHERE is_featured = 1;
CREATE INDEX IF NOT EXISTS idx_books_slug ON books(tenant_id, slug);
