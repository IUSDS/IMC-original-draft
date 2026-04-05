# IMC Frontend — Next.js App Router (JSX) + Tailwind v4 (CSS-first)

## Non-negotiables
- JSX only (no TypeScript)
- Tailwind v4 via `src/app/globals.css` (do NOT introduce tailwind.config.js unless asked)
- ESLint must pass
- No new npm packages unless you ask first with a reason + performance impact
- Lighthouse-first: minimal client JS, stable layout (no CLS), optimize images

## Design system rules
- Default font: Sansation (site-wide)
- Secondary font: Genos (use ONLY where specified, typically display headings)
  - Use class `font-bellefair` when Genos is required
- Colors/gradients MUST come from tokens/utilities defined in `globals.css`
  - Never hardcode random hex values across components
- Text Sizes should remain consistent all across the page
  - All the headings for section will be "text-3xl sm:text-4xl lg:text-5xl"
  - All the paragraph text will always be "text-md md:text-lg"

## File structure (MUST follow)
- Route:
  - `src/app/(site)/motorClubMembership/page.jsx`
- Section components (1 file per section):
  - `src/components/sections/motorClubMembership/`
- Shared UI primitives:
  - `src/components/ui/`
- Layout:
  - `src/components/layout/Navbar.jsx`
  - `src/components/layout/Footer.jsx`

## Rendering rules (performance critical)
- Server Components by default
- Only the smallest interactive widgets may use `"use client"` (tabs only)
- Use `next/image` for major images
  - Only the hero image gets `priority`
  - Always prevent CLS: fixed width/height or stable wrapper

## Animation rules
- Subtle hover only (transform/opacity), never layout-affecting
- Add `motion-reduce:*` fallbacks
- No animation libraries

## Motor Club Membership page build
Source design references are in:
- `docs/figma/motorClubmembership.png` (or split images under `docs/figma/motorClubMembership/`)

Output format for each task:
1) List files to change (paths only)
2) Provide full paste-ready contents for every changed file
3) Minimal diffs; do not rewrite unrelated code