# Aabhushan Dhakal — Portfolio

Personal portfolio for Aabhushan Dhakal, a backend-focused full-stack developer and computer science student.

Live site: [aabhushandhakal.com.np](https://aabhushandhakal.com.np)

## Stack

- [Next.js](https://nextjs.org/) App Router with static export
- React and TypeScript
- Tailwind CSS 4 with shared design tokens
- `next/font` for self-hosted typography
- GitHub Pages for hosting, deployed with GitHub Actions
- Cloudflare for DNS and HTTPS proxying
- Python Playwright and Anthropic's `webapp-testing` skill for visual QA

The site is fully static. The build writes HTML, CSS, JavaScript, and assets to `out/`. There is no Node server in production, so API routes, Server Actions, and on-demand image optimisation are intentionally not used.

## Local development

Requires Node.js 22 or newer and npm.

```bash
npm install
npm run dev
```

The dev server runs at [http://localhost:3000](http://localhost:3000).

### Other commands

```bash
npm run lint       # ESLint
npm run typecheck  # TypeScript check
npm run build      # production static export to out/
npm run preview    # serve the exported out/ folder locally
```

## Design and content

The approved visual direction is documented in `DESIGN.md` as "Schema on paper": a cool paper page with one cobalt entity sketch derived from the three listed projects. All copy and links live in `src/content/portfolio.ts`.

- `src/app/globals.css` holds the palette, typography, shell, motion tokens, keyframes, reveal states, reduced-motion fallbacks, and print overrides.
- `src/content/portfolio.ts` stores all ten projects, including status, stack, links, figure metadata, grouping, and featured flags.
- `src/sections/Projects.tsx` renders an anchor-based project index, three featured case files (SPIMS, CamBridge, Aashrya), and the grouped register of remaining projects.
- `src/components/EntityFigure.tsx` renders the hero drawing as server-only SVG (wide and tall compositions, CSS-only line draw triggered when the figure enters view).
- `src/components/CambridgeDiagram.tsx` renders CamBridge's system sketch in paper/ink/cobalt with staged in-view reveals.
- `src/components/MotionController.tsx`, `src/components/SiteNav.tsx`, and `src/components/CopyEmail.tsx` are the only Client Components. `MotionController` renders nothing; it observes `[data-motion]` elements and handles the project-anchor rule highlight.
- `public/aabhuCv.pdf` is the CV; `public/aabhushan-dhakal.jpg` is the portrait; `public/og-image.png` is the social preview; `public/favicon.svg` is the icon.
- `public/projects/` holds optimized screenshots: SPIMS dashboard from the SPIMS repository and the Aashrya landing page from `aashrya-LFC/docs/screenshots`.

The contact email comes from the public CV, and the old placeholder Twitter account was removed. The unsupported "10+ projects" and "12+ stack" stats were also removed. Do not add placeholder links or invented claims.

Project listing rules:

- Show a **Live demo** only when the link is verified. SPIMS (`spims-rmuk.vercel.app`) and Payroll (`payroll-three-mocha.vercel.app`) are live. Social Media is labelled **Live prototype** because its README calls it an early MVP.
- Aashrya uses **Interface preview** and **In development**; its backend runtime is unverified and several advertised flows are incomplete.
- ChatApp is **Source only** because its hosted API was returning 503.
- CamBridge is a **private case study**; do not add a source link unless the repository is opened.
- EduPal LMS combines the former "Smart Learn LMS" entry and the `LMS` repository — they are the same three-person final-year project. It is listed once with no source link until uploaded identity documents are removed from the repositories' history. The former EduPal_FYP link was also removed for the same reason.
- E-commerce is source only; its GitHub description mentions Redis, but the code does not use it. Interview Evaluation AI is source only and uses Groq, not Gemini.

## Motion

Motion follows the "drawn, not decorated" idea: rules draw, plates resolve, bullets extend, and controls answer quickly. There is no animation library, no looping decoration, no scroll-jacking, no parallax, and no hover lift or zoom.

- Tokens live in `globals.css`: fast 140ms, base 240ms, reveal 640ms, draw 700ms; standard, settle, and draw easing curves.
- An inline script adds `motion-ready` to `<html>` before first paint only when IntersectionObserver exists and reduced motion is not requested. `MotionController` marks `data-motion-active` when it mounts; a 1.2s failsafe removes `motion-ready` if the controller never loads, so failed or blocked JS chunks cannot leave content hidden. With JavaScript off, reduced motion on, or a failed controller, every element stays in its final state.
- `MotionController` observes `[data-motion]` elements once and adds `data-inview`; nothing replays when scrolling back. Attributes in use: `figure`, `plate`, `reveal`, `bullet`, `table`, `diagram`, and `email`.
- The hero name and lead paragraph never fade or move, protecting first paint and LCP. The hero figure animates when it enters view.
- SPIMS and Aashrya screenshots reveal by clipping the image inside its visible plate and settling from scale 1.025 to 1. CamBridge's diagram draws its transport connector and settles its stages, then its notes.
- Project index links draw a cobalt underline on hover/focus; the active nav underline scales in; the Copy email confirmation draws a check. The project anchor rule sweep starts only after the smooth scroll settles.
- `prefers-reduced-motion: reduce` disables every animation/transition and removes all delays. Print CSS forces all reveal states visible.

Section ids are preserved: `#home`, `#about`, `#projects`, `#contact`. Each project has an anchor `#project-<slug>`. External links open in a new tab with `rel="noopener noreferrer"` and an accessible new-tab note. CV links use the `download` attribute.

## Project agents and skills

The project ships OpenCode configuration in `.opencode/`:

- `.opencode/skills/frontend-design`
- `.opencode/skills/webapp-testing`

Both are vendored unmodified from [anthropics/skills](https://github.com/anthropics/skills), pinned in each folder's `SOURCE.md`, with their Apache 2.0 licences included.

The agents in `.opencode/agents/` are:

- `design-lead`: owns the visual direction and writes `DESIGN.md`.
- `nextjs-engineer`: implements framework migration and approved UI.
- `visual-qa`: read-only browser and accessibility testing.

### Running browser QA

```bash
python -m pip install playwright
python -m playwright install chromium
```

Ask OpenCode to run the `visual-qa` agent against the local site; screenshots and temporary test scripts are written to the git-ignored `.artifacts/` directory.

## Deployment

Pushes to `main` run `.github/workflows/deploy.yml`: install, lint, type-check, build the static export, and deploy `out/` to GitHub Pages. This replaces the old `gh-pages` branch deployment.

### One-time repository setup

In the repository on GitHub:

1. Go to **Settings → Pages → Build and deployment**.
2. Set **Source** to **GitHub Actions**. Do not select a branch, and do not run `npm run deploy`.
3. Under **Custom domain**, confirm `aabhushandhakal.com.np` is present and saved, then click **Save**. This value already exists from the old branch deployment and carries over to Actions deployments. Do not remove it during the switch.
4. Under **Verified domains** on the same Pages screen (or in account **Settings → Pages**), add the verification TXT record GitHub shows for `aabhushandhakal.com.np`. It looks like `_github-pages-challenge-aabhushanCD`. Add that TXT record in Cloudflare with proxy status **DNS only**. Verification protects the domain from being claimed by another repository.
5. Push to `main`, or run the **Deploy to GitHub Pages** workflow from the **Actions** tab. The workflow runs lint, type-check, build, and deploys `out/`. No secrets are required; it uses GitHub's OIDC-based Pages deployment.

The legacy Pages setup used the `gh-pages` branch. After the first successful Actions run, that branch is no longer used and can be deleted.

### Cloudflare DNS and HTTPS for the custom domain

DNS for `aabhushandhakal.com.np` is managed by Cloudflare (`rosalyn.ns.cloudflare.com` and `dave.ns.cloudflare.com`), and the current records are proxied through Cloudflare. GitHub Pages has not yet been able to issue its own certificate for the custom domain, and **Enforce HTTPS** is still off.

Do the certificate step with Cloudflare's proxy **off** first, then turn the proxy on only after GitHub HTTPS works:

1. In Cloudflare DNS, create the apex records pointing at GitHub Pages. Set proxy status to **DNS only** (grey cloud) for every record while the certificate is being issued.

   | Type | Name | Content | Proxy status |
   | --- | --- | --- | --- |
   | A | `@` | `185.199.108.153` | DNS only |
   | A | `@` | `185.199.109.153` | DNS only |
   | A | `@` | `185.199.110.153` | DNS only |
   | A | `@` | `185.199.111.153` | DNS only |

   Optionally add these `AAAA` records at `@`, also DNS only: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.

2. For `www`, create a `CNAME` with name `www` and target `aabhushanCD.github.io` (no repository path, no trailing slash). Set it to **DNS only** as well.
3. Remove conflicting apex `A`/`AAAA`/flattened `CNAME` records and any other `www` records. Do not create wildcard `*` records.
4. In GitHub **Settings → Pages**, wait for the DNS check to pass. GitHub will issue a Let's Encrypt certificate for `aabhushandhakal.com.np`; this can take a few minutes and occasionally up to 24 hours. When **Enforce HTTPS** becomes available, tick it. GitHub automatically redirects `www.aabhushandhakal.com.np` to the apex when the apex is the configured custom domain.
5. Confirm the GitHub origin directly before re-enabling Cloudflare, for example `curl -I https://aabhushandhakal.com.np` after your local DNS resolves to the GitHub IPs. The certificate must be valid for the custom domain and the response must be `200`.
6. Only then turn the Cloudflare proxy back on (orange cloud) if you want Cloudflare's CDN and WAF. In Cloudflare set **SSL/TLS → Overview → Full (strict)** and enable **Always Use HTTPS** under **SSL/TLS → Edge Certificates**. Do not use **Flexible**, which leaves the Cloudflare-to-GitHub connection unencrypted. With Full (strict), Cloudflare validates GitHub Pages' certificate.
7. If you prefer to keep Cloudflare's proxy in front, leave it on after step 5; the apex is the canonical domain this site uses. If `www` does not redirect to the apex once proxied, add a Cloudflare Redirect Rule sending `www` to `https://aabhushandhakal.com.np` with a `301`.

If GitHub ever has trouble renewing its certificate while Cloudflare is proxying, temporarily switch the DNS records to **DNS only**, wait for renewal, verify HTTPS, and turn the proxy back on.

### After deploying

The old Vite deployment used files under `/assets/`; the Next.js export serves hashed files under `/_next/static/`. After the first successful Actions deployment, purge Cloudflare's cache if the old page is still shown:

**Cloudflare dashboard → your domain → Caching → Configuration → Purge Everything**

Then hard-refresh `https://aabhushandhakal.com.np` and confirm the new page is served over HTTPS and that `www` redirects to the apex.

## Verification checklist

- The project index links to all ten project anchors, including `#project-spims`, `#project-cambridge`, and `#project-payroll`.
- The CV link downloads `/aabhuCv.pdf`.
- SPIMS, Payroll, Social Media, and Aashrya links return HTTP 200. ChatApp is listed source-only until its API is restored.
- GitHub and LinkedIn links open the real profiles; the email link opens `mailto:aabhushan.dhakal.sgc@gmail.com`.
- In-page navigation and the mobile menu work with a keyboard.
- There is no horizontal scroll at 360px, 768px, or 1440px.
- `prefers-reduced-motion` removes non-essential motion.
- `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- The live custom domain serves the new Next.js page after the Pages workflow finishes.
