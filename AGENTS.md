# Agent guide

## Project

Personal portfolio of Aabhushan Dhakal, a backend-focused full-stack developer and computer science student. It is a single-page site with Home, About, Projects, and Contact sections.

The live site will be served from the custom domain `https://aabhushandhakal.com.np` through GitHub Pages. The custom domain lives at the site root, so production builds use an empty base path. DNS is managed in Cloudflare. `public/CNAME` records the apex domain; note that Pages deployments driven by GitHub Actions ignore `CNAME` files and read the custom domain from repository settings instead.

## Current stack

- Next.js (App Router) with static export
- React and TypeScript
- Tailwind CSS 4
- `next/font` for typography
- No server runtime: the build output is static files

## Commands

Run these with npm from the repository root:

```bash
npm run dev        # local development server
npm run lint       # ESLint
npm run typecheck  # TypeScript without emitting
npm run build      # production static export into out/
npm run preview    # serve the exported out/ directory
```

Before handing work back, run `npm run lint`, `npm run typecheck`, and `npm run build`. For visual changes, also test the exported site at desktop and mobile widths.

## Source map

- `src/app/layout.tsx`: document shell, skip link, fonts, metadata, theme color
- `src/app/page.tsx`: server-rendered composition of the page sections and footer
- `src/components/SiteNav.tsx`: navigation client island (active section, mobile drawer)
- `src/components/MotionController.tsx`: non-rendering client island that triggers `[data-motion]` reveals once and the project anchor highlight
- `src/components/EntityFigure.tsx`: server-rendered SVG system sketch for the hero
- `src/components/CambridgeDiagram.tsx`: server-rendered architecture figure for the CamBridge case file
- `src/components/CopyEmail.tsx`: clipboard client island for the contact section
- `src/components/SectionRail.tsx`: shared two-column section layout
- `src/sections/`: Hero, About, Projects, Contact, and Footer. Projects contains the project index, featured case files, and grouped register.
- `src/content/portfolio.ts`: single source of truth for copy, links, projects, project statuses, screenshots, and tech lists
- `src/app/globals.css`: Tailwind import, design tokens, shell, and motion CSS
- `DESIGN.md`: approved visual direction, "Schema on paper", and component rules
- `public/projects/`: optimized WebP screenshots for featured projects
- `public/`: CV, portrait, favicon, OG image, CNAME, and other copied static assets
- `.opencode/`: project agents and vendored skills

## Content facts

- Contact email comes from the public CV: `aabhushan.dhakal.sgc@gmail.com`.
- GitHub: `https://github.com/aabhushanCD`
- LinkedIn: `https://www.linkedin.com/in/aabhushan-dhakal-7020b3226/`
- CV file: `/aabhuCv.pdf`
- Portrait: `/aabhushan-dhakal.jpg`
- The old Twitter link was a placeholder and must not be shown as a real profile.
- Do not invent employers, metrics, project outcomes, testimonials, or new social accounts. If content needs a fact that is not in the repository, flag it for the owner.
- The "10+ projects" and "12+ stack" stat claims were removed as unsupported.
- The portfolio lists ten projects, with data in `src/content/portfolio.ts`. Featured case files: SPIMS, CamBridge, Aashrya. Web platforms: Social Media Platform, Chat Application, E-commerce Platform, EduPal LMS. AI & automation: Interview Evaluation AI. Systems & tools: Café QR Ordering, Payroll.
- Project claims must match verified repo state:
  - **SPIMS**: live at `https://spims-rmuk.vercel.app/`; source `aabhushanCD/spims`.
  - **CamBridge**: repo is private; present as a private case study with no source link. Current status is Phase 6; virtual-camera device and live audio monitoring remain.
  - **Aashrya**: repo `aabhushanCD/aashrya-LFC`; interface preview at `https://v0-aashram-lfc.vercel.app/`. Backend runtime is unverified and several flows (payments/escrow, messaging, notifications, agreements) are incomplete. Keep the "In development" label and never describe it as a complete marketplace.
  - **Social Media Platform**: repo `aabhushanCD/social-media`; live prototype at `https://app-wine-nine.vercel.app/`. It is an early MVP with unfinished branding.
  - **Chat Application**: repo `aabhushanCD/chatApp`; source only. Its hosted frontend loads, but the API was returning 503, so no live link is shown.
  - **E-commerce Platform**: repo `aabhushanCD/Ecommerce-app`; source only. The code does not use Redis despite the repo's GitHub description.
  - **EduPal LMS**: final-year project by three contributors, related to both `aakashstha1/EduPal_FYP` and `aabhushanCD/LMS`. It is one project, listed once with no source link because those repos contain uploaded identity-document images that must be removed from history before linking publicly.
  - **Interview Evaluation AI**: repo `aabhushanCD/interview-evaluation-AI`; source only, uses Groq SDK (not the commented-out Gemini code).
  - **Café QR Ordering**: repo `aabhushanCD/cafe`; source only.
  - **Payroll**: repo `aabhushanCD/payroll`; live at `https://payroll-three-mocha.vercel.app/`.
- Do not link to Aashrya as a complete live demo, do not advertise ChatApp's live link until its backend is back, and do not mention the tracked `.env` or identity uploads publicly. Those are owner cleanup tasks.
- `public/projects/spims-dashboard.webp` comes from the SPIMS README screenshot (SPIMS dashboard). `public/projects/aashrya-home.webp` comes from `aashrya-LFC/docs/screenshots/landing.png`. Never substitute generated mockups for real screenshots.

## Engineering rules

- Server Components by default. Add `"use client"` only to the smallest interactive leaf.
- Keep styling in Tailwind utilities, shared design tokens, and scoped CSS. Never add `<style>` blocks inside components.
- Use semantic landmarks, one `h1`, ordered headings, visible focus styles, and a skip-to-content link.
- Every animation must respect `prefers-reduced-motion: reduce`. The inline script before page content adds `motion-ready` to `<html>` only when JavaScript, IntersectionObserver, and motion-allowed preferences are present; `MotionController` sets `data-motion-active` on mount. A 1.2s failsafe removes `motion-ready` if the controller has not mounted, so blocked or failed JS chunks never leave content hidden. Without `motion-ready`, all content renders in its final state.
- Motion system: CSS custom properties and keyframes live in `globals.css`; scroll reveals are opted into with `data-motion="reveal|plate|bullet|table|figure|diagram|email"`. `MotionController` adds `data-inview` once and never replays. Do not add an animation library without revisiting DESIGN.md.
- Hero `h1` and lead stay immediately visible; never animate their opacity or transform (LCP). Only the figure, rules, plates, bullets, tables, and micro-feedback animate.
- The project anchor rule highlight is applied after smooth scrolling settles via `data-target-active`; do not switch it back to `:target`, which fires before the scroll arrives.
- Do not hide content when JavaScript is disabled or for print. Motion CSS is scoped under `.motion-ready` + `prefers-reduced-motion: no-preference`, with print overrides in `globals.css`.
- Do not use custom cursors. The native cursor stays visible.
- Images need intrinsic size or aspect ratio to avoid layout shift. The profile image belongs in `public/` and is served as a static asset.
- Do not add server-only Next.js features: static export means no API routes, Server Actions, dynamic image optimisation, or `next/headers` in production.
- Keep all in-page navigation working with the fixed header; respect hash anchors. Project anchors are `#project-<slug>`.
- New projects go in `src/content/portfolio.ts`; use the `Project` type. Featured projects render as full case files with a figure and spec table; others render in a group. Keep source/live status accurate and rerun link checks before adding a live URL.
- Keep the Projects section static. The index uses anchor links, and groups are plain server-rendered lists; do not add a client-side filter without revisiting the UX.
- Do not deploy, push, rotate keys, or change DNS. Those are owner actions.

## Agents and skills

The main Build agent coordinates work and calls these subagents:

- `design-lead`: owned by the design direction; writes `DESIGN.md` only.
- `nextjs-engineer`: implements migration and approved UI.
- `visual-qa`: tests the rendered site with Playwright; never edits production source.

The project skills under `.opencode/skills/` are vendored from `anthropics/skills` at a pinned commit:

- `frontend-design`: required reading for design and UI work.
- `webapp-testing`: Playwright workflow for QA.

Do not hand-edit vendored skill files. Record a new pinned commit in each `SOURCE.md` if they need updating.

## Definition of done

- Copy and links are real and the CV downloads successfully.
- `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- The exported `out/` site works at `/` and at `/404.html` and has no console errors.
- Keyboard navigation, mobile drawer focus wrap and return, active-section navigation, reduced motion, and anchor offsets have been checked.
- Project index, ten project anchors, status labels, external links, and figure captions have been verified at desktop and mobile widths.
- No horizontal overflow at 360px, 768px, or 1440px.
- `README.md` explains local development, QA, project data, and the Cloudflare + GitHub Pages setup.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
