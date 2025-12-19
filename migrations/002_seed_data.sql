-- migrations/002_seed_data.sql
-- Seed placeholder content for Fiction House Publishing

-- Create tenant
INSERT INTO tenants (id, subdomain, display_name, email, plan, active)
VALUES (
  'fh-tenant-001',
  'fictionhouse',
  'Fiction House Publishing',
  'contact@fictionhouse.com',
  'professional',
  1
);

-- Seed example books
INSERT INTO books (id, tenant_id, slug, title, subtitle, author, description, long_description, genre, page_count, is_featured, status, display_order) VALUES
(
  'book-001',
  'fh-tenant-001',
  'the-quiet-hours',
  'The Quiet Hours',
  'A Novel',
  'Melony Brown',
  'A heartwarming story about finding peace in unexpected places.',
  'In the small coastal town of Millbrook, Sarah Chen has spent years running from her past. When she inherits her grandmother''s cottage, she returns to face the memories she left behind—and discovers that sometimes the quietest moments hold the loudest truths.

*The Quiet Hours* is a tender exploration of grief, healing, and the courage it takes to start again. Perfect for fans of character-driven literary fiction.',
  'Literary Fiction',
  324,
  1,
  'published',
  1
),
(
  'book-002',
  'fh-tenant-001',
  'beneath-the-garden-wall',
  'Beneath the Garden Wall',
  NULL,
  'Melony Brown',
  'A mystery wrapped in secrets, set in a charming English village.',
  'When journalist Emma Wright arrives in Thornbury to write a travel piece, she expects quaint tea shops and rolling hills. Instead, she finds a village with a secret—one that has been buried beneath the old garden wall for decades.

As Emma uncovers the truth, she realizes that some stories are meant to stay hidden. But others demand to be told.

A cozy mystery with heart, *Beneath the Garden Wall* blends atmospheric setting with compelling characters.',
  'Mystery',
  298,
  1,
  'published',
  2
);

-- Seed blog posts
INSERT INTO posts (id, tenant_id, slug, title, description, markdown_content, html_content, status, published_at) VALUES
(
  'post-001',
  'fh-tenant-001',
  'welcome-to-fiction-house',
  'Welcome to Fiction House Publishing',
  'An introduction to our publishing house and what we stand for.',
  '# Welcome to Fiction House

We''re so glad you found us.

Fiction House Publishing was born from a simple belief: **stories matter**. The right book at the right time can change everything—it can comfort, challenge, and connect us to each other.

We specialize in literary fiction and cozy mysteries—stories that feel like coming home. Our authors write with heart, and we publish with care.

## What We Look For

- Character-driven narratives
- Atmospheric settings
- Emotional resonance
- Stories that stay with you

## Stay Connected

Follow along as we share updates about upcoming releases, author insights, and the occasional book recommendation.

Welcome to the Fiction House family.',
  '<h1>Welcome to Fiction House</h1><p>We''re so glad you found us.</p>',
  'published',
  unixepoch()
),
(
  'post-002',
  'fh-tenant-001',
  'coming-soon-the-quiet-hours',
  'Coming Soon: The Quiet Hours',
  'A sneak peek at our debut novel.',
  '# Coming Soon: The Quiet Hours

We''re thrilled to announce the upcoming release of **The Quiet Hours** by Melony Brown.

This debut novel has been years in the making, and we couldn''t be more proud to bring it to readers.

## About the Book

Set in a small coastal town, *The Quiet Hours* follows Sarah Chen as she returns to her grandmother''s cottage and confronts the past she''s been running from.

## Release Date

Coming Spring 2025.

Sign up for our newsletter to be the first to know when pre-orders open.',
  '<h1>Coming Soon: The Quiet Hours</h1>',
  'published',
  unixepoch() - 86400 * 7
);

-- Seed About page
INSERT INTO pages (id, tenant_id, slug, title, description, type, markdown_content, html_content) VALUES
(
  'page-about',
  'fh-tenant-001',
  'about',
  'About Fiction House',
  'The story behind Fiction House Publishing.',
  'page',
  '# About Fiction House Publishing

Fiction House Publishing was founded with a simple mission: to bring readers stories that feel like coming home.

## Our Story

What started as a dream in a small home office has grown into a boutique publishing house dedicated to literary fiction and cozy mysteries. We believe in the power of stories to connect, comfort, and inspire.

## Our Values

- **Quality over quantity** — We publish selectively, ensuring each book receives the attention it deserves.
- **Author partnerships** — We work closely with our authors at every step of the journey.
- **Reader experience** — Beautiful books, thoughtful design, stories that linger.

## Meet the Publisher

**Melony Brown** founded Fiction House after decades of loving books and finally deciding to help bring them into the world. When she''s not reading manuscripts, you can find her in her garden or walking the coastal trails near her home.

---

*Have a story to share? We''re always looking for new voices. [Get in touch](/contact).*',
  '<h1>About Fiction House Publishing</h1>'
);
