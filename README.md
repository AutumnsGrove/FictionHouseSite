# Fiction House Publishing

> Stories that feel like coming home.

A warm, welcoming portfolio site for Fiction House Publishing. Built on GroveEngine, leveraging the tenant architecture with custom book catalog features.

## Features

- **Book Catalog** — Showcasing published works with cover images, descriptions, and purchase links
- **Blog** — Updates, author insights, and publishing news
- **About** — The story behind Fiction House
- **Contact** — Interactive contact form with email delivery

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | SvelteKit 2.0+ with Svelte 5 |
| **Styling** | Tailwind CSS |
| **Database** | Cloudflare D1 (SQLite) |
| **Storage** | Cloudflare R2 (images, book covers) |
| **Auth** | Heartwood (GroveAuth) via engine |
| **Hosting** | Cloudflare Pages |
| **Package** | `@autumnsgrove/groveengine` |

## Project Structure

```
FictionHousePublishing/
├── src/
│   ├── app.css                    # Global styles, Grove theme
│   ├── app.html                   # HTML template
│   ├── routes/
│   │   ├── +layout.svelte         # Site layout with header/footer
│   │   ├── +page.svelte           # Homepage
│   │   ├── about/                 # About page
│   │   ├── books/                 # Book catalog
│   │   │   └── [slug]/            # Individual book pages
│   │   ├── blog/                  # Blog listing
│   │   │   └── [slug]/            # Individual blog posts
│   │   ├── contact/               # Contact page
│   │   ├── api/contact/           # Contact form API
│   │   ├── admin/                 # Admin panel
│   │   └── auth/                  # Auth routes
│   └── lib/
│       ├── components/            # Svelte components
│       ├── server/                # Server-side utilities
│       └── types.ts               # TypeScript interfaces
├── migrations/                    # D1 database migrations
├── static/                        # Static assets
├── docs/                          # Project documentation
├── wrangler.toml                  # Cloudflare configuration
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm
- Cloudflare account with D1 and R2 enabled

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

### Database Setup

```bash
# Create D1 database
wrangler d1 create fiction-house-db

# Update database_id in wrangler.toml

# Run migrations
pnpm db:migrate

# Seed placeholder content
pnpm db:seed
```

### Environment Variables

Set via `wrangler secret put`:

| Variable | Description |
|----------|-------------|
| `GROVEAUTH_CLIENT_SECRET` | OAuth client secret from GroveAuth |
| `RESEND_API_KEY` | API key from Resend for contact form emails |

## Development

```bash
# Start dev server
pnpm dev

# Type checking
pnpm check

# Build for production
pnpm build

# Deploy to Cloudflare Pages
pnpm deploy
```

## Design Philosophy

- **Warm & Comforting** — Like a cozy bookshop or reading nook
- **Grove Green** — Primary accent color from the Grove palette
- **Clean & Readable** — Typography-focused, content-first
- **Light Mode Default** — With dark mode toggle for evening readers
- **Professional but Personal** — A publishing house that feels approachable

## Documentation

- See `docs/PROJECT-SPEC.md` for the complete project specification
- See `AGENT.md` for agent workflow instructions
- See `AgentUsage/` for detailed development guides

---

*Fiction House Publishing — Stories that feel like coming home.*
