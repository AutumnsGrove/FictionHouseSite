# Phase 1: Foundation Implementation Plan

## Project Analysis Summary

**Current State:**
- ✅ Project structure initialized
- ✅ Configuration files (package.json, tailwind.config.js, wrangler.toml) ready
- ✅ Migrations prepared (001_books.sql, 002_seed_data.sql)
- ✅ Component files created (but mostly TODOs)
- ❌ Dependencies not installed
- ❌ Cloudflare resources not created
- ❌ Components not implemented

**Tech Stack Confirmed:**
- SvelteKit 2.0+ with Svelte 5
- TypeScript
- Tailwind CSS with Grove green theme
- Cloudflare D1 (SQLite), R2, Pages
- GroveEngine (@autumnsgrove/groveengine)
- Resend for email

## Implementation Sequence

### Step 1: Install Dependencies
```bash
pnpm install
```
- Verify all packages from package.json are installed
- Check for any missing peer dependencies

### Step 2: Tailwind CSS Setup
1. Update `src/app.css` with:
   - Font imports (Lexend, Merriweather)
   - Custom base styles
   - Dark mode support
2. Verify Tailwind configuration matches spec
3. Test Tailwind classes work

### Step 3: Core Components Implementation

#### Header Component (`src/lib/components/Header.svelte`)
- Sticky navigation with logo
- Navigation items: Books, Blog, About, Contact
- Active link highlighting
- ThemeToggle integration
- Responsive design

#### Footer Component (`src/lib/components/Footer.svelte`)
- Copyright information
- Contact link
- Privacy policy placeholder
- Social media links (optional)
- Dark mode support

#### ThemeToggle Component (`src/lib/components/ThemeToggle.svelte`)
- Light/dark mode toggle
- Persistent preference (localStorage)
- Accessible button with ARIA labels
- Icon switching (sun/moon)

### Step 4: Layout Integration
- Update `src/routes/+layout.svelte` to include:
  - Header at top
  - Main content slot
  - Footer at bottom
  - Dark mode class management

### Step 5: Configuration Testing
- Verify wrangler.toml syntax
- Test development server startup
- Check TypeScript compilation

## Component Specifications

### Header Component Structure
```mermaid
graph TD
    A[Header Component] --> B[Logo Link]
    A --> C[Navigation Menu]
    A --> D[Theme Toggle]
    
    C --> E[Books Link]
    C --> F[Blog Link]
    C --> G[About Link]
    C --> H[Contact Link]
    
    D --> I[Light Mode]
    D --> J[Dark Mode]
```

### Theme Management Flow
```mermaid
sequenceDiagram
    participant User
    participant ThemeToggle
    participant LocalStorage
    participant Document
    
    User->>ThemeToggle: Click toggle
    ThemeToggle->>LocalStorage: Save preference
    ThemeToggle->>Document: Toggle dark class
    Document-->>User: Update UI colors
```

## Success Criteria

1. **Dependencies**: All packages installed without errors
2. **Tailwind**: Grove green colors available, fonts loaded
3. **Header**: Navigation works, links point to correct routes
4. **Footer**: Basic information displayed
5. **ThemeToggle**: Switches between light/dark modes, persists preference
6. **Layout**: Header and Footer appear on all pages
7. **Development**: Server starts without errors

## Next Steps After Phase 1

Once Phase 1 is complete, we'll proceed to:
1. Phase 2: Database & Auth (Cloudflare resources, migrations, auth setup)
2. Phase 3: Core Pages (Homepage, Books, Blog, About, Contact)
3. Phase 4: Admin Extensions (Book management)
4. Phase 5: Polish & Deploy

## Files to Modify

1. `src/app.css` - Add fonts and custom styles
2. `src/lib/components/Header.svelte` - Implement navigation
3. `src/lib/components/Footer.svelte` - Implement footer
4. `src/lib/components/ThemeToggle.svelte` - Implement dark mode toggle
5. `src/routes/+layout.svelte` - Integrate components

## Testing Checklist

- [ ] Run `pnpm dev` - server starts on localhost:5173
- [ ] Navigate between placeholder pages
- [ ] Toggle dark mode - persists on refresh
- [ ] Check responsive design (mobile/tablet/desktop)
- [ ] Verify no TypeScript errors
- [ ] Confirm Tailwind classes apply correctly