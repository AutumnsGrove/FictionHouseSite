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

## Phase 2: Database & Auth

- [ ] Create D1 database on Cloudflare
- [ ] Run engine migrations (tenants, posts, pages, media)
- [ ] Run books migration (001_books.sql)
- [ ] Register OAuth client with GroveAuth
- [ ] Set up auth routes (login, callback, logout)
- [ ] Implement admin layout protection
- [ ] Test admin access

## Phase 3: Core Pages

- [ ] Implement HeroSection component
- [ ] Implement FeaturedBooks component
- [ ] Build Homepage with hero and featured books
- [ ] Implement BookCard component
- [ ] Implement BookGrid component
- [ ] Build Books listing page (/books)
- [ ] Implement BookDetail component
- [ ] Build individual Book page (/books/[slug])
- [ ] Build About page (load from D1 pages table)
- [ ] Implement ContactForm component
- [ ] Build Contact page with form
- [ ] Implement contact form API endpoint (/api/contact)
- [ ] Build Blog listing page (/blog)
- [ ] Build Blog post page (/blog/[slug])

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

- [ ] Homepage loads with featured books
- [ ] Book catalog displays all published books
- [ ] Individual book pages show full details with purchase links
- [ ] Blog posts display correctly with rendered markdown
- [ ] About page content is editable via admin
- [ ] Contact form sends email via Resend
- [ ] Admin panel accessible after auth
- [ ] Books manageable via admin (CRUD)
- [ ] Dark mode toggle works
- [ ] Responsive on all device sizes
- [ ] Deploys successfully to Cloudflare Pages

---

*Last updated: 2025-12-20*
