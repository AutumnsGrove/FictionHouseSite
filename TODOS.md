# TODOs for Fiction House Publishing

> Implementation tasks organized by phase. See `docs/PROJECT-SPEC.md` for complete specification.

---

## Phase 1: Foundation ✅ COMPLETED (2025-12-20)

- [x] Install dependencies (`pnpm install`)
- [x] Set up Tailwind with Grove theme colors
- [x] Implement Header component with navigation
- [x] Implement Footer component
- [x] Implement ThemeToggle component (dark mode)
- [x] Create base +layout.svelte with Header/Footer
- [x] Test wrangler.toml configuration
- [x] Verify development server runs successfully
- [x] Run svelte-check and fix all errors
- [x] Commit and push Phase 1 implementation

## Phase 2: Database & Auth (SKIPPED - to be done later)

- [ ] Create D1 database on Cloudflare
- [ ] Run engine migrations (tenants, posts, pages, media)
- [ ] Run books migration (001_books.sql)
- [ ] Register OAuth client with GroveAuth
- [ ] Set up auth routes (login, callback, logout)
- [ ] Implement admin layout protection
- [ ] Test admin access

## Phase 3: Core Pages ✅ COMPLETED (2025-12-20)

- [x] Implement HeroSection component
- [x] Implement FeaturedBooks component
- [x] Build Homepage with hero and featured books
- [x] Implement BookCard component
- [x] Implement BookGrid component
- [x] Build Books listing page (/books)
- [x] Implement BookDetail component
- [x] Build individual Book page (/books/[slug])
- [x] Build About page (using mock data for now)
- [x] Implement ContactForm component
- [x] Build Contact page with form
- [x] Implement contact form API endpoint (/api/contact)
- [x] Build Blog listing page (/blog)
- [x] Build Blog post page (/blog/[slug])
- [x] Create mock data for development (`src/lib/data/mockData.ts`)
- [x] Run svelte-check and fix all errors

**Note:** Phase 3 uses mock data in `src/lib/data/mockData.ts` until Phase 2 (Database & Auth) is completed.

## Phase 4: Admin Extensions

- [ ] Add Books management to admin panel
- [ ] Create book editor form with cover upload
- [ ] Implement book CRUD operations
- [ ] Test full book management workflow
- [ ] Run seed data (002_seed_data.sql)

## Phase 5: Polish & Deploy

- [ ] Verify dark mode toggle works across all pages
- [ ] Responsive design testing (mobile, tablet, desktop)
- [ ] Add SEO meta tags to all pages
- [ ] Performance optimization
- [ ] Deploy to Cloudflare Pages
- [ ] Configure custom domain (when ready)
- [ ] Final end-to-end testing

---

## Success Criteria

- [x] Homepage loads with featured books
- [x] Book catalog displays all published books
- [x] Individual book pages show full details with purchase links
- [x] Blog posts display correctly with rendered markdown
- [ ] About page content is editable via admin
- [x] Contact form sends email via Resend (when configured)
- [ ] Admin panel accessible after auth
- [ ] Books manageable via admin (CRUD)
- [x] Dark mode toggle works
- [ ] Responsive on all device sizes
- [ ] Deploys successfully to Cloudflare Pages

---

*Last updated: 2025-12-20*
