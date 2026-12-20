# Design direction: Aabhushan Dhakal portfolio

**Status:** Approved direction for the Next.js static rebuild described in `AGENTS.md`. It replaces the current Vite dark-theme UI.
**Owners:** design-lead (this file), nextjs-engineer (implementation), visual-qa (rendered checks).
**Last updated:** 2026-12-20

At a glance: a light, cool paper page in which the hero is a system drawing made from Aabhushan's own projects. Serif type speaks; a grotesque labels and operates. Cobalt is used only where a system or an action is shown. No dark gradients, no glass, no cards, no typewriter, no custom cursor, no scroll reveals.

---

## 1. Brief

**Who it is for:** hiring managers, recruiters, and technical collaborators (internships, junior backend roles, project teams).

**What the page has to do, in order:**

1. Prove engineering credibility in the first viewport, without claiming outcomes the repository cannot support.
2. Let a reader inspect each project and reach its live URL or source.
3. Make the CV one obvious action on every screen width.
4. Make contact one click and one copy action, using the real email.

**Subject:** a backend-focused full-stack developer and computer science student. Three projects are listed (a learning management system, a real-time chat app, a social app). The stack spans the MERN tools plus NestJS, Django, PostgreSQL, MySQL, C/C++, C#/.NET. He is currently building Smart Learn LMS and studying data structures, network security, and DevOps, with the goal of working as a backend and DevOps engineer.

**Memorable idea:** *the portfolio is a technical record, and its opening image is a system drawing.*

A reader should remember: the name, a cool paper page, and one cobalt drawing of tables and relationship lines that turns out to describe the three projects below it. Everything else stays quiet so that drawing and the CV action carry the page.

### Evidence used

- `AGENTS.md`: audience, production domain, contact facts, CV path, single-page sections, accessibility and static-export rules, the placeholder Twitter account, and the new email.
- Existing components and copy: name, positioning, bio facts, tech list, three projects, their URLs, GitHub and LinkedIn URLs, the portrait (`src/assets/whatshero.jpg`, 966 × 1280), the CV (`src/assets/aabhuCv.pdf`).
- Real assets are treated as content evidence: the portrait is a casual indoor snapshot against a mint-green wall. It is used small and matted, never as a full-bleed hero. The wall's cool green is the starting point for the paper tone.

### Non-negotiables from `AGENTS.md`

- Server Components by default; `"use client"` only on the smallest leaves.
- One `h1`, ordered headings, semantic landmarks, skip link, visible focus.
- Native cursor; no custom cursors.
- Reduced-motion support for every animation.
- Intrinsic image sizes, static export, no server features.
- Fixed header with working hash anchors.
- No invented employers, metrics, testimonials, client names, or outcomes. Missing facts are omitted or flagged.

---

## 2. Directions considered

### Direction A, recommended and approved: "Schema on paper"

Cool sage paper, green-black ink, one working color (cobalt). The hero pairs the name in a large serif with a single figure: an entity diagram of eight small tables (`user` at the root, branching to `course → quiz / discussion`, `room → message`, `post → comment`) drawn in cobalt line work. Table names and the branches come only from features already listed for the three projects.

The page then reads like one well-made technical record: a narrow margin column names each section and says what it answers in one sentence; the content sits in a single comfortable reading column; projects are entries separated by rules, each with a small specification table (Stack, Live, Source). The diagram on the hero is the same model those tables and the project stack lists describe.

Why it fits the brief: an entity diagram is the artifact backend engineers actually make, so the boldest visual is also the strongest credibility signal. It is honest (built from listed features, labelled a sketch), practical (it explains the project structure at a glance to non-engineers through a plain caption), and it gives the rest of the page a reason to be restrained.

### Direction B, considered and rejected: "Request in flight"

A full-viewport cobalt poster with the name in a heavy grotesque (no serif) and a horizontal request lifecycle across it (browser, route, auth, database, response), each stage linking to a project. Sections sit on white sheets over the cobalt ground.

Why it is weaker: the lifecycle is a claim about how he builds that the repository does not substantiate; long reading either sits on saturated color or requires a second surface system; and the poster scale pushes project links and the CV toward the fold. Direction A draws from facts already in the repo and keeps the page readable.

---

## 3. Pass 2 review against generic defaults

Every item below was checked against the defaults listed in the skill and the brief. Where a choice was kept, the justification is recorded here and enforced later in this file.

| Generic default or tell | In this plan | Revised to / why kept |
| --- | --- | --- |
| Dark gradient page with bright accent (currently `#07090d` + amber + blue orb) | Removed | Light paper world; no dark theme at all. The page's character comes from layout, type, and the drawing, not from a dark canvas with neon. |
| Warm cream + high-contrast serif + terracotta accent | Avoided | Paper is a cool green-grey (`#E9EDE5`, G > R > B), not cream. Accent is cobalt. No clay, rust, or warm orange anywhere. |
| Near-black with acid green or vermilion | Not applicable | No dark canvas. Ink (`#14201A`) appears only as text and one button fill. |
| Broadsheet look (hairline rules everywhere, zero radius, dense news columns) | Avoided | Controls use a 4px radius and images/node plates 2px. The read column is one 8-of-12 column at 62ch, not dense columns. Rules only delimit project entries, table rows, header, and footer. |
| Margin rail with section name and one-sentence summary | Kept, justified | This is the structural signal that the page is a record rather than a landing page. It carries real orientation: the section name plus what the section answers, readable in a glance. No numbers, no uppercase, no tracked letters. Collapses to a normal stacked heading below 1024px. |
| SaaS card kit (identical rounded boxes, soft grey shadow, gradient wash) | Removed | No cards, no shadows, no gradients, no blur. Projects are ruled entries; the only filled surfaces are diagram node bodies, the photo mat, and a confirmation chip. |
| Tracked ALL-CAPS eyebrows with a leading dash | Removed | Current "About Me", "Selected Work", "Get In Touch", "Tech Stack", "Scroll" labels are gone. A section is introduced by its name and one plain sentence. |
| Middle-dot meta strings and "WORD — fragment" em dashes | Banned in UI copy | Use sentences, table rows, or plain comma lists. En dashes only for ranges if ever needed. |
| Monospace for small data labels; terminal cosplay | Removed | No mono family is used. Schema names are lowercase in the grotesque because they are table identifiers in a drawing, not terminal decoration. No prompts, carets, ASCII art, or green-on-black. |
| Numbered markers without a sequence ("Project 01", mobile "01", "2025" side text) | Removed | The three projects are a selection, not a ranking or a process. No index numbers anywhere. |
| Monogram brackets and accent dot (`[Aabhushan]`, `Aabhushan.`) | Replaced | The wordmark is the name set in Source Serif 4, weight 600. For a person, the name is the honest mark; brackets were decoration. |
| `→` appended to buttons and links | Removed from actions | "Download CV" carries a download glyph (it downloads a file); "View projects" carries nothing. Only links that leave the site show a small ↗ external-link glyph, with a screen-reader note. |
| Typewriter role rotation | Removed | It cycled invented identities ("Systems Thinker", "DevOps Learner") and forced client state. One static positioning sentence is more credible and always readable. |
| Custom blur cursor and `cursor: none` | Removed | Forbidden by `AGENTS.md` and hostile to usability. Native cursor. |
| Fade-and-slide-up on every section and card, hover lifts, glows | Removed | One orchestrated line-draw moment in the figure on load. Hover changes only color and underline thickness. No element translates, scales, or glows on hover. |
| Pulsing "available" / "open to work" dot | Removed as decoration and as an unverified claim | If the owner confirms availability, it appears once as a plain sentence in Contact. No dot, no pulse. |
| Glass sticky nav with blur and shadow | Removed | Solid paper header, always with a 1px bottom rule. No scroll listener, no blur, no shadow. |
| Centered giant hero, scroll hint, pill buttons with glow | Replaced | Asymmetric hero: text left, figure right. No scroll hint. 4px-radius ink button plus one underlined text action. |
| Stats row (`10+` projects, `12+` stack, `Backend` as a value) | Removed | `10+` is not supported by the repository (three projects are listed), `12+` is a trivial count, and "Backend" is a word, not a metric. |
| "Let's build something great." centered contact block, "or find me on" divider, social cards | Replaced | Left-aligned practical block led by the real email address, a "Copy email" control, and three plain text links. |
| Serif on paper could itself read as an editorial AI default | Kept with constraints | The serif is Source Serif 4, a screen text serif with optical sizes, used for the name, long text, and the email. Every operational element (nav, buttons, labels, tables, captions) is Familjen Grotesk. The serif never appears as a decorative italic accent, and the paper is cool, not cream. |
| Hero diagram is common in developer portfolios (glowing architecture boxes) | Kept, justified because specific | This is an entity diagram derived only from the three projects' listed features, rendered as mini-tables in the same palette, static SVG, with a plain-language caption. It is also the model behind the project stack tables. The owner must confirm the entities (see §12). |
| "Built with Next.js and Tailwind" footer badge | Removed | It tells a hiring manager nothing they cannot infer and is a stock accessory. Footer is one quiet line. |

---

## 4. Principles

1. **One bold move, in one place.** The cobalt system drawing is the only element allowed to be large, dense, and colorful. Everything around it is paper, ink, and space.
2. **The page is one document, not a stack of panels.** A margin rail orients; a single reading column carries content; rules mark records, not decoration.
3. **Color means something.** Cobalt appears where a system is shown (diagram, links, focus, active state) and nowhere else. Paper and ink do the rest.
4. **Serif speaks; grotesque operates.** The serif voice (name, section names, paragraphs, project titles, email) and the operational grotesque (nav, buttons, labels, tables, captions, footer) never swap roles.
5. **Only traceable claims.** Every number, label, link, and diagram node maps to the repository or is omitted. Missing data is omitted, never filled with plausible copy.
6. **Stillness is the default.** One load moment, then the page responds only to the reader's actions.
7. **Practical over promotional.** CV in the header, real email in large type, real URLs in tables, copy-to-clipboard. No slogans.

---

## 5. Palette

### Core tokens

| Token | Hex | Role | Where it is used |
| --- | --- | --- | --- |
| `paper` | `#E9EDE5` | Page ground | `body`, header, drawer, footer. Cool green-grey, taken from the wall tone in the portrait. |
| `surface` | `#F5F7F2` | Raised sheet | Diagram node body rows, photo mat, "Copied" confirmation chip. Never a full section background. |
| `ink` | `#14201A` | Primary text and the one filled button | Headings, body text, primary button fill, wordmark, mobile menu links. |
| `ink-muted` | `#4B5A51` | Secondary text | Decks, captions, table row labels, footer, inactive nav links, diagram notes. |
| `cobalt` | `#1F3FC4` | Working color and the drawing | Figure lines and node title bands, all links, active nav underline, focus ring, external-link glyph. |
| `mark` | `#F2D264` | Human mark | Text selection background and exactly one `<mark>` in About behind "Smart Learn LMS". No other use. |

### Derived tokens

| Token | Hex | Role |
| --- | --- | --- |
| `cobalt-deep` | `#142B96` | Hover and active state for links and the ink button. |
| `line` | `#C5CEC2` | 1px structural rules: header bottom, footer top, project entry separators, table row separators, diagram node body borders. Decorative only. |

### Contrast (WCAG relative luminance)

| Pair | Ratio | Use |
| --- | --- | --- |
| `ink` on `paper` | 14.15:1 | Primary text, all sizes |
| `ink` on `surface` | 15.56:1 | Text on the confirmation chip, photo mat captions if any |
| `ink-muted` on `paper` | 6.15:1 | Secondary text, all sizes |
| `ink-muted` on `surface` | 6.76:1 | Diagram notes, chip text |
| `cobalt` on `paper` | 6.90:1 | Links, nav active state, underlined text |
| `cobalt` on `surface` | 7.59:1 | Link inside a surface, if needed |
| `cobalt-deep` on `paper` | 9.75:1 | Hover and active link text |
| `paper` on `cobalt` | 6.90:1 | Diagram node title text on cobalt bands |
| `paper` on `ink` | 14.15:1 | Primary button label |
| `ink` on `mark` | 11.33:1 | Highlighted text, selection |
| `line` on `paper` | 1.36:1 | Decorative rules only; never the only indicator of meaning |

Focus ring (`cobalt`) on `paper` is 6.90:1, well above the 3:1 non-text requirement. The ring also sits on `surface` at 7.59:1.

### Color rules

- No gradients, no colored shadows, no `backdrop-filter`, no glows, no grain or noise overlays, no photographic tint overlays.
- No dark mode and no theme toggle in this release. One committed theme; a second palette would dilute the single drawing.
- Cobalt fills only: diagram node title bands, the focus ring, link text and underlines, the active nav underline, and the ink button's hover/active background. Never a section background, never a large panel, never body text.
- `mark` appears at most twice on the page: `::selection` and one `<mark>` in About. It never carries meaning on its own.
- Text never uses opacity for secondary hierarchy; use `ink-muted`.
- Visited links stay `cobalt` (no purple visited state).
- No pure white or pure black. `#FFFFFF` and `#000000` are not in the palette.

---

## 6. Typography

Two families, two clearly distinct roles. No third family, no mono.

| Family | Source | Weights used | Role |
| --- | --- | --- | --- |
| **Source Serif 4** | `next/font/google`, self-hosted, subset `latin` | 400, 600 (variable; optical sizing left on; italic not loaded) | Voice: `h1`, section names (`h2`), project titles and Stack heading (`h3`), hero intro, About bio, project descriptions, the standalone email, 404 heading. |
| **Familjen Grotesk** | `next/font/google`, self-hosted, subset `latin` | 400, 500, 600 | Operations: nav, buttons, text links beside buttons, decks, captions, table labels and values, stack list, figure caption, diagram text, footer, mobile menu meta, ALL form and status text. |

**Voice and operations never swap.** A button is never serif. A paragraph is never grotesque. Headings are never uppercase. No italic accents, no single-word color or weight emphasis in headings, no letter-spaced labels, no eyebrows.

### Scale

| Token | Size | Line height | Tracking | Family / weight | Use |
| --- | --- | --- | --- | --- | --- |
| `display` | `clamp(2.75rem, 7.2vw, 6.5rem)` | 0.95 | -0.025em | Serif 600 | `h1` name only, two lines: "Aabhushan" / "Dhakal" |
| `h2` | `clamp(1.5rem, 1.15rem + 1vw, 2rem)` | 1.15 | -0.01em | Serif 600 | Section names: About, Projects, Contact |
| `h3` | `clamp(1.375rem, 1.15rem + 1vw, 1.875rem)` | 1.2 | -0.01em | Serif 600 | Project titles, "Stack" |
| `email` | `clamp(1.25rem, 1rem + 2.6vw, 2.75rem)` | 1.15 | -0.015em | Serif 600 | Contact email link only |
| `lead` | `clamp(1.125rem, 1rem + 0.55vw, 1.375rem)` | 1.5 | 0 | Serif 400 | Hero positioning sentences, max 44ch |
| `body` | 1.0625rem, 1.125rem at md+ | 1.6 | 0 | Serif 400 | About bio, project descriptions, 404 body; max 62ch |
| `deck` | 1rem | 1.5 | 0 | Grotesk 400 | One-sentence section summaries in the rail, max 30ch |
| `ui` | 0.9375rem | 1.4 | 0 | Grotesk 400 / 500 / 600 | Nav, buttons, table values, stack list, mobile menu links, wordmark is serif |
| `small` | 0.875rem | 1.45 | 0 | Grotesk 400 / 500 / 600 | Captions, table labels, footer, figure caption label, diagram text where SVG units allow |

**Usage rules**

- Body cap is 62ch; the rail deck is capped at 30ch; the hero lead at 44ch. No justified text; everything is left-aligned (ragged right).
- Headings wrap on purpose: the `h1` breaks between first and last name at every width. Never let "Dhakal" strand alone.
- No `text-transform: uppercase` anywhere except the abbreviation "CV" itself. No synthetic bold or oblique.
- Long words and URLs break only where needed (`overflow-wrap: anywhere` on URL values); the email link may break after `aabhushan.dhakal.sgc` via `<wbr>` on narrow screens.
- Diagram text inside SVG: entity names are 15 user units at weight 600; notes are 13 user units at weight 400. With the figure rendered between 588px and 620px wide on desktop, names render at about 14px and notes at about 12px. Never let diagram text render below 12px.

```tsx
// src/app/layout.tsx
import { Familjen_Grotesk, Source_Serif_4 } from "next/font/google";

const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-source-serif", display: "swap" });
const sans = Familjen_Grotesk({ subsets: ["latin"], variable: "--font-familjen", display: "swap" });
```

Both families were confirmed available on Google Fonts (families load under `font-family` names "Familjen Grotesk" and "Source Serif 4").

---

## 7. Layout

### Grid and container

- **Container:** max-width 1200px, centered. Inline padding: 20px below 768px, 40px at md, 48px at lg and up. No horizontal overflow is ever hidden with `overflow-x: hidden`.
- **Grid (lg and up):** 12 columns, 24px gutter. The margin rail occupies columns 1–3; column 4 is an empty spacer; content occupies columns 5–12 (8 columns, 792px at full width). On 1024px viewports the content column is 648px.
- **Below lg:** single column. The rail block (section name, deck, and in About the portrait) sits above the content, left-aligned, with 24px to the content.
- **Breakpoints used:** base, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536. Nothing else.
- **Section rhythm:** `padding-block: clamp(72px, 10vw, 128px)`. No rules between sections; spacing separates them. The hero is the only full-height-feeling block.
- **Hero breakpoints:** below 1280px, hero is stacked (text block, then figure, both left-aligned; text max-width 640px; figure max-width 620px). At 1280px and up, hero is a 6/6 split: text in columns 1–6, figure in columns 7–12. At 1536px and up only, the figure may extend 40px into the right page margin so it reads as a plate; this is safe because the outer margin there is 168px. No bleed at smaller widths.
- **Alignment:** all content is left-aligned to its column. Nothing is centered except the 404 body on narrow screens? No: the 404 is left-aligned too, inside the container.

### How the first viewport opens

**At 1440 × 900 (xl):** fixed paper header (64px) with the serif wordmark "Aabhushan Dhakal" left, nav "About / Projects / Contact" and an ink "Download CV" button right. Hero begins 48px below the header. Left column, aligned to the container's left edge: the name in two lines of Source Serif 4 at about 104px, the two-sentence positioning paragraph, then the ink "Download CV" button and the underlined "View projects" link on the same row. Right column, top-aligned with the name: the cobalt entity figure (a small "Figure 1" label is not above it; the caption sits below the drawing), complete with its two-line caption above the fold. Nothing is centered; no scroll hint; no floating badge.

**At 1280 × 720 (common laptop):** the same split. The figure and caption fit fully; the left column ends higher, leaving paper below the actions.

**At 768–1279 (tablet, small laptop):** stacked. Name, lead, actions, then the figure at up to 620px wide with its caption. The top of the drawing is visible in the first viewport.

**At 360–767 (mobile):** header with wordmark and a 44px Menu button only. Hero top padding 32px. Name at 44px in two lines, lead at 18px, the ink "Download CV" button, the underlined "View projects" link below it, then the tall variant of the figure and its caption. The button is the primary action and sits directly in the first viewport, above the link. Nothing in the header competes with it.

### Desktop hero wireframe (≥1280px)

```
┌────────────────────────────────────────────────────────────────────────────────────┐
│ Aabhushan Dhakal                 About   Projects   Contact     [ ↓ Download CV ]  │ 64
├────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                    │
│  Aabhushan                          Figure 1                                       │
│  Dhakal                             ┌─────────────────────────────────────────────┐│
│                                     │ ┌─────────┐  ┌─────────┐  ┌────────────┐   ││
│  Backend-focused full-stack         │ │ user    │─<│ course  │─<│ quiz       │   ││
│  developer and computer science     │ │ sign in │  │ video   │  └────────────┘   ││
│  student. I build the parts of      │ └────┬────┘  └─────────┘  ┌────────────┐   ││
│  web applications that hold up:     │      │       ┌─────────┐  │ discussion │   ││
│  data models, APIs, authentication, │      │       │ room    │─<└────────────┘   ││
│  and the services around them.      │      │       │ presence│  ┌────────────┐   ││
│                                     │      ├──────<└─────────┘  │ message    │   ││
│  [ ↓ Download CV ]  View projects   │      │       ┌─────────┐  └────────────┘   ││
│                                     │      │       │ post    │─<┌────────────┐   ││
│                                     │      └──────<│ likes   │  │ comment    │   ││
│                                     │              └─────────┘  └────────────┘   ││
│                                     └─────────────────────────────────────────────┘│
│                                     Figure 1. A sketch of how I think about an     │
│                                     app: what it stores and how the parts connect.  │
└────────────────────────────────────────────────────────────────────────────────────┘
```

The ASCII above shows structure, not literal geometry. The real figure is an inline SVG drawn to the "Figure anatomy" spec below.

### Mobile hero wireframe (360–767px)

```
┌──────────────────────────────────┐
│ Aabhushan Dhakal          [Menu] │ 60
├──────────────────────────────────┤
│                                  │
│ Aabhushan                        │ 44px serif, two lines
│ Dhakal                           │
│                                  │
│ Backend-focused full-stack       │
│ developer and computer science   │
│ student. I build the parts of    │
│ web applications that hold up:   │
│ data models, APIs,               │
│ authentication, and the services │
│ around them.                     │
│                                  │
│ [ ↓ Download CV ]                │ 44px ink button, auto width
│ View projects                    │ underlined text link
│                                  │
│ ┌──────────────────────────────┐ │ tall figure variant, ~430px high
│ │ user                         │ │
│ └───────────────┬──────────────┘ │
│  ┌──────────────▼───────┐        │
│  │ course               │        │
│  └────┬────────────┬────┘        │
│  ┌────▼────┐  ┌────▼───────┐     │
│  │ quiz    │  │ discussion │     │
│  └─────────┘  └────────────┘     │
│  ... room → message, post → ...  │
│ └──────────────────────────────┘ │
│ Figure 1. A sketch of how I ...  │ caption below, 2–3 lines
└──────────────────────────────────┘
```

### Mobile menu wireframe

```
┌──────────────────────────────────┐
│ Aabhushan Dhakal            [×]  │ 60, paper, 1px bottom rule
├──────────────────────────────────┤
│                                  │
│ About                            │ serif 600, 2rem, 44px+ tall rows
│ Projects                         │
│ Contact                          │
│ ──────────────────────────────── │ 1px line
│ [ ↓ Download CV ]                │ ink button
│ aabhushan.dhakal.sgc@gmail.com   │ cobalt text link
│ GitHub ↗    LinkedIn ↗           │ cobalt text links, 44px rows
└──────────────────────────────────┘
```

Full-screen paper panel, no blur and no dark scrim. Opens from the right in 200ms; see §10.

### About, desktop (lg+)

```
┌────────────────────────────────────────────────────────────────────────────────────┐
│ About                              I'm Aabhushan Dhakal, a computer science        │
│ Computer science student,          student and full-stack developer. I work       │
│ building backend-first             mainly in the MERN stack, with NestJS,         │
│ web applications.                  Django, and PostgreSQL, and I spend most of    │
│                                    my time on the backend: data models, REST     │
│ ┌──────────────────┐               APIs, authentication, file handling, and        │
│ │                  │               cloud integrations.                             │
│ │   [portrait]     │                                                            │
│ │   matted, 3:4    │               Right now I'm building Smart Learn LMS, a     │
│ │                  │               learning management system that brings academic │
│ └──────────────────┘               courses and skill-based lessons together with   │
│ Aabhushan Dhakal                   video, quizzes, and discussion forums.         │
│                                    [ "Smart Learn LMS" has the single <mark> ]    │
│                                    Alongside that, I'm studying data structures, │
│                                    network security, and DevOps. My goal is to    │
│                                    become a backend and DevOps engineer who       │
│                                    builds reliable, secure systems.               │
│                                    ──────────────────────────────────────────────  │
│                                    Stack                                          │
│                                    Languages   JavaScript (ES6+), TypeScript,    │
│                                                Python, C / C++, C#               │
│                                    Frameworks  React.js, Next.js, Node.js,        │
│                                    & runtimes  NestJS, Django, .NET               │
│                                    Databases   PostgreSQL, MySQL, MongoDB         │
└────────────────────────────────────────────────────────────────────────────────────┘
```

Rails columns 1–3 (name, deck, portrait 100% of the rail width at 3:4, caption), content columns 5–12 with paragraphs capped at 62ch. The Stack block has a 1px top rule, 1px rules between rows, a 140px label column in grotesque 500 `small` `ink-muted`, and values in grotesque 400 `ui` `ink`.

### Projects entry, desktop (each of three) and mobile

```
DESKTOP, content columns 5–12 (8 cols split 4 / 4)
──────────────────────────────────────────────────────────────────────────────────────
Smart Learn LMS                         Stack   React, Node.js, MongoDB, JWT, REST API
A learning management system built                                             (2 lines)
around authentication, video           Live    (row omitted: no live URL)
courses, quizzes, and discussion
forums. It is designed for             Source  github.com/aakashstha1/EduPal_FYP ↗
academic and skill-based learning
in one place.

MOBILE
Smart Learn LMS
A learning management system built around authentication, video courses,
quizzes, and discussion forums. ...
Stack     React, Node.js, MongoDB, JWT, REST API
Source    github.com/aakashstha1/EduPal_FYP ↗
```

Entry padding-block 40px/44px; 1px top rule on the first entry and after the last; title and description left, spec table right, top-aligned; spec table is label column 72px + value column, 44px minimum row height, 1px rules between rows and a 1px rule on top. No left, right, or bottom border, no background.

### Contact, desktop (lg+)

```
┌────────────────────────────────────────────────────────────────────────────────────┐
│ Contact                            aabhushan.dhakal.sgc@gmail.com                  │ 1.25–2.75rem serif, cobalt, underlined
│ Open to opportunities and          The fastest way to reach me is email.  [Copy email]
│ collaborations.                    GitHub ↗     LinkedIn ↗     Download CV           │
│ ─────────────────────────────────────────────────────────────────────────────────── │
│ © 2026 Aabhushan Dhakal                                           Back to top      │
└────────────────────────────────────────────────────────────────────────────────────┘
```

In the DOM and in visible order the confirmation text ("Copied to clipboard") appears directly after the Copy email button as a `surface` chip; the copy button is served by the small client island described in §13.

---

## 8. Section-by-section direction

### Navigation and header

- **Structure:** fixed `<header>` 64px (60px below 768px) with `paper` background and a permanent 1px `line` bottom rule. No scroll listener, no blur, no shadow, no second variant.
- **Wordmark:** `<a href="#home">` reading "Aabhushan Dhakal" in Source Serif 4, 600, 1.0625rem, `ink`. No brackets, no dot, no accent. Hover: `cobalt-deep`. Focus ring visible.
- **Desktop nav (≥768px):** three links, About, Projects, Contact, in grotesque 500 0.9375rem, `ink-muted`, 28px gap, each a 44px-tall target. Hover: `ink`. Active section (tracked with IntersectionObserver, `rootMargin` tuned so a section is active when its heading is in the upper third): `ink` text plus a 2px `cobalt` underline, offset 6px, and `aria-current="location"` on the link. The brand covers "Home"; there is no fourth link.
- **Desktop CV action:** ink primary button, compact variant (36px tall, 0.875rem, horizontal padding 14px), label "Download CV" with a 16px download glyph. It downloads `/aabhuCv.pdf`.
- **Mobile header (<768px):** wordmark left, 44 × 44px Menu button right (two horizontal strokes, stroke 1.75, `ink`). No CV button in the mobile bar because the hero's Download CV button is in the first viewport directly below it; the drawer repeats it.
- **Mobile drawer:** full-screen `paper` panel, not a dialog over a scrim, no blur. Top row repeats the wordmark and a 44 × 44px close button. Then the three section links as large serif rows (Source Serif 4, 600, 2rem, `ink`, minimum 56px tall, 1px `line` rule under the group only), then a 1px rule, an ink "Download CV" button, the email as a cobalt text link, and GitHub / LinkedIn as cobalt text links with ↗. Active section: `cobalt` text and `aria-current="location"`. When closed the panel is `hidden` (removed from the accessibility tree); when open it is `role="dialog" aria-modal="true" aria-label="Menu"`, traps Tab and Shift+Tab, closes on Escape or link activation, locks body scroll, and returns focus to the Menu button. Opening is the only drawer motion (see §10).
- **Anchors:** all four sections carry `id` (`home`, `about`, `projects`, `contact`) and `scroll-margin-top: 5rem`. The skip link targets `#main`; `<main id="main" tabIndex={-1}>` receives focus.

### Home (hero, `#home`)

**Reader question it answers:** Who is this, what does he actually build, and how do I get the CV?

**Content order:** `h1` name → positioning paragraph → actions (primary "Download CV", text action "View projects") → figure → figure caption.

**Proposed copy**
- `h1`: "Aabhushan Dhakal", with "Aabhushan" and "Dhakal" on separate block lines.
- Positioning (serif lead, max 44ch): "Backend-focused full-stack developer and computer science student. I build the parts of web applications that hold up: data models, APIs, authentication, and the services around them."
- Actions: "Download CV" (button, download glyph left of label, `href="/aabhuCv.pdf"`, `download`, no arrow) and "View projects" (text link to `#projects`, no glyph).
- Caption: "**Figure 1.** A sketch of how I think about an app: what it stores and how the parts connect. The three projects below are variations on it." The "Figure 1." part is grotesque 600 `ink`; the rest is grotesque 400 `ink-muted`; max 52ch; margin-top 16px.

**Behavior:** none beyond link behavior and the single load moment in the figure. No scroll hint, no available badge, no rotating titles, no side text, no stats.

**Do not add:** a portrait in the hero, a location pill, a typing cursor, a tagline badge, a second button style, a logo strip.

### Figure anatomy (the one bold element)

- **Type:** inline, server-rendered SVG, no JavaScript, no `<foreignObject>`. Shipped as two compositions from the same eight entities: a wide version at `md` and up (rendered 588–620px wide, viewBox about 620 × 500) and a tall version below 768px (rendered at container width up to 328px, viewBox about 340 × 470). Each is wrapped in a `<figure>`; only the composition matching the breakpoint is displayed (the other is `display: none` via `hidden md:block` / `md:hidden` so it leaves the accessibility tree). Each SVG has `role="img"` plus `<title>` and `<desc>`: for example, "Entity sketch: a user has many courses, rooms, and posts; courses have quizzes and discussions; rooms have messages; posts have comments."
- **Nodes:** eight mini-tables, lowercase singular identifiers: `user` (note: "sign in"), `course` (note: "video"), `quiz`, `discussion`, `room` (note: "presence"), `message`, `post` (note: "likes"), `comment`. Leaf nodes are a title band only. Every node is: 1px `cobalt` border, 2px corner radius, a `cobalt` title band 26–28px tall with `paper` text, then zero to one `surface` body row 24–26px tall with 13–14px `ink-muted` note text, separated from the title band and any other row by a 1px `line` rule. Widths 136–150 user units on the wide composition. Text is left-padded 10 units.
- **Wide composition:** `user` sits at the left center. Relationship lines run right from it and split to three branch roots in a middle column: `course` (upper), `room` (middle), `post` (lower). The right column holds their children: `quiz` and `discussion` beside `course`, `message` beside `room`, `comment` beside `post`. Positions are fixed numbers; the drawing is not auto-laid-out.
- **Tall composition:** `user` at top left; a single vertical trunk runs down the left edge from the user with short horizontal branches into three stacked groups: `course` with `quiz` and `discussion` side by side below it, then `room` with `message` below it, then `post` with `comment` below it. Same 8 nodes, same notes.
- **Lines and cardinality:** 1.25px `cobalt`, orthogonal routing with 6px rounded elbows, `stroke-linecap: round`. Parent end: a short perpendicular bar. Child end: a three-prong crow's foot. Lines sit beneath node fills (nodes have solid `surface` bodies and solid `cobalt` bands so lines never show through). No labels on lines; the caption explains the drawing.
- **Figure caption:** sits below the figure in both compositions; includes the bold-ish "Figure 1." label described above. On the wide composition the caption is directly below the drawing, left aligned with the figure's left edge.
- **Truthfulness:** this is a conceptual sketch derived from listed features (authentication, video courses, quizzes, discussion forums, rooms, presence, persistent history, posts, likes, comments, shares), not a claim about a literal database schema. It is labelled "a sketch", and the owner confirms the entity set before launch (§12).

### About (`#about`)

**Reader question:** Who is he, what has he actually worked on, and what tools can he use on day one?

**Content order:** rail (h2 "About", deck, portrait, caption) → bio paragraphs → Stack block.

**Desktop (lg+):** rail in columns 1–3 with the portrait at full rail width (282px, `aspect-ratio: 3 / 4`, so about 376px tall), `object-fit: cover`, `object-position: 50% 32%`; the image is wrapped in a `surface` mat of 8px with a 1px `line` border, 2px radius, and a `small` `ink-muted` caption "Aabhushan Dhakal" 10px below the mat. Content in columns 5–12; paragraphs max 62ch. The Stack block follows the bio after 44px.

**Mobile and tablet (<lg):** h2, deck, portrait at 240px wide (max-width 60%, never full width), caption, then bio, then Stack. Portrait sits between the deck and the bio in DOM order so it appears the same way at every width.

**Proposed bio copy** (three paragraphs, derived only from current copy):
1. "I'm Aabhushan Dhakal, a computer science student and full-stack developer. I work mainly in the MERN stack, with NestJS, Django, and PostgreSQL, and I spend most of my time on the backend: data models, REST APIs, authentication, file handling, and cloud integrations."
2. "Right now I'm building Smart Learn LMS, a learning management system that brings academic courses and skill-based lessons together with video, quizzes, and discussion forums."
3. "Alongside that, I'm studying data structures and algorithms, network security, and DevOps. My goal is to become a backend and DevOps engineer who builds reliable, secure systems."

In paragraph 2, "Smart Learn LMS" is wrapped in a single `<mark>` (background `mark`, `ink` text, padding `0 0.12em`, square corners, no animation). This is the only highlight on the page.

**Stack block:** `h3` "Stack" in Source Serif 4, 600, 1.125rem, `ink`, above a 1px `line` top rule. Three definition rows (`dl`) on desktop with a 140px label column; on mobile the label sits above its value. Labels are grotesque 500 `small` `ink-muted`; values are grotesque 400 `ui` `ink`; rows are 44px minimum tall, separated by 1px `line` rules. No pills, no logos, no hover states, no proficiency indicators.

| Label | Values |
| --- | --- |
| Languages | JavaScript (ES6+), TypeScript, Python, C / C++, C# |
| Frameworks & runtimes | React.js, Next.js, Node.js, NestJS, Django, .NET |
| Databases | PostgreSQL, MySQL, MongoDB |

MongoDB is added to this list because it appears in all three project stack lists; that is recorded as a content change in §12.

**Do not add:** the stats row, corner brackets, an image badge repeating his name, a "Download CV" duplicate, skill bars, a timeline or numbered milestones, a location line (unless the owner supplies one, §12).

### Projects (`#projects`)

**Reader question:** What did he build, with what, and where can I open it or read the code?

**Content order:** rail (h2 "Projects", deck) → three ruled entries → "More repositories on GitHub" link.

**Desktop (lg+):** rail columns 1–3; entries in columns 5–12, each entry an 8-column nested grid split 4 / 4 (title + description left; spec table right), 24px inner gap. Entries are open on the paper: no background, no border except a 1px `line` top rule on each entry; the final entry's bottom rule doubles as the top of the closing link row. Entry padding-block 40px and 44px. On <lg, the title+description stack above the spec table; full-width within the content column.

**Spec table:** `<dl>` per entry, two columns: label 72px, value flexible. Label grotesque 500 `small` `ink-muted`; value grotesque 400 `ui` `ink`; minimum 44px rows; 1px `line` rules between rows and a 1px rule at the top of the table; no side or bottom borders; no background. Rows appear in this fixed order and are **omitted entirely when empty**: `Stack`, `Live`, `Source`. Link values are the real destination text (for example `chat-app-olive-psi.vercel.app`) in `cobalt`, underlined 1px with 4px offset, followed by a 12px ↗ external-link glyph; hover is `cobalt-deep` with 2px underline. External links open in a new tab with `rel="noopener noreferrer"` and include an `sr-only` "(opens in a new tab)". Project titles are plain `h3` elements, not links, so each destination is offered once with an explicit label.

**Proposed copy** (shortened from current copy, no new claims):

| Entry | Title | Description | Stack | Live | Source |
| --- | --- | --- | --- | --- | --- |
| 1 | Smart Learn LMS | "A learning management system organized around authentication, video courses, quizzes, and discussion forums, with academic and skill-based learning in one place." | React, Node.js, MongoDB, JWT, REST API | omitted (no live URL in repo) | `github.com/aakashstha1/EduPal_FYP` (label and ownership to confirm, §12) |
| 2 | Chat Application | "Real-time chat with rooms, presence indicators, and persistent message history. Includes a theme toggle and backend message handling with Express and Socket.io." | React, Express, Socket.io, MongoDB | `chat-app-olive-psi.vercel.app` | omitted (none in repo) |
| 3 | Social Media | "A social app where people post, like, comment, and share. Includes authentication, real-time updates, and a responsive interface." | React, Tailwind, MongoDB, Socket.io, Node.js | `app-wine-nine.vercel.app` | omitted (none in repo) |

Normalize tech casing when the content file is written: MongoDB, Socket.io, NestJS. Project names and their links stay as the owner supplies them; if better names or additional links exist, update `src/content/portfolio.ts` only.

**Closing link:** after the last rule, a text link "More repositories on GitHub" (`https://github.com/aabhushanCD`, external ↗, sr-only note) in grotesque 500 `ui`, `cobalt`, 44px tall, with a 24px top margin.

**Rail deck:** "Three projects, with what each one does and the stack behind it."

**Do not add:** screenshots or generated mockups unless the owner supplies real ones; a filter or tag bar; a grid of cards; "Project 01"; a brand-new "case study" narrative; outcome metrics; a fourth project pulled from nowhere.

### Contact (`#contact`)

**Reader question:** How do I reach him, and where else can I find him?

**Content order:** rail (h2 "Contact", deck) → standalone email link → practical line and Copy email button → link row → footer.

**Rail deck:** "Open to opportunities and collaborations." This line stays only if the owner confirms availability (§12). Until confirmed, use "For questions about my work and collaborations." or leave the deck off.

**Content (columns 5–12):**
1. Email link: `<a href="mailto:aabhushan.dhakal.sgc@gmail.com">` reading "aabhushan.dhakal.sgc@gmail.com" in Source Serif 4, 600, the `email` scale, `cobalt`, underlined 2px with 6px offset; hover `cobalt-deep`. A `<wbr>` may follow `aabhushan.dhakal.sgc` so it wraps after the dot segment on narrow screens. Focus ring visible.
2. A row with the sentence "The fastest way to reach me is email." in grotesque 400 `ui` `ink-muted` and a secondary button "Copy email": paper background, 1px `ink` border, `ink` text, 44px tall, 4px radius, grotesque 500 0.9375rem. On activation the label and status change to a `surface` chip with a 1px `line` border reading "Copied to clipboard" (`ink` text, grotesque 500 `small`), announced through a polite `aria-live="polite"` region, and reset after 2 seconds. No animation on the chip; it appears as text. If clipboard access fails, the status reads "Couldn't copy. Select the address above." in plain text.
3. Link row, 32px gap, wraps on mobile, each link a 44px-tall target in grotesque 500 `ui` `cobalt` with a 1px underline at 4px offset: "GitHub ↗", "LinkedIn ↗" (external, sr-only notes, actual profile URLs), and "Download CV" (no glyph; `download` to `/aabhuCv.pdf`).

No form (static export cannot process it; it would need invented endpoints). No "or find me on" divider, no social cards, no glow, no availability pill.

**Proposed link display text:** "GitHub" and "LinkedIn". Do not show the long LinkedIn slug in the visible text.

### Footer, 404, and page metadata

- **Footer:** inside the page flow after Contact, a 1px `line` top rule across the container, padding 32px top and 40px bottom. Left: "© 2026 Aabhushan Dhakal" in grotesque 400 `small` `ink-muted` (year computed at build time). Right: "Back to top" text link to `#home` in the same size, `cobalt`, underlined, 44px target. No "Built with" line, no tagline, no side decoration.
- **404 (`/404.html` in the static export):** paper ground, slim header with the wordmark linking `/#home`? Use the root path with hash on the home page. Left-aligned within the container: `h1` "Page not found" in Source Serif 4 600 `h3` scale, one sentence in serif body ("This address isn't part of the portfolio."), and a text link "Go to the home page" with the same link styling. No drawing, no illustration.
- **Metadata:** title "Aabhushan Dhakal | Backend-focused full-stack developer". Description: "Portfolio of Aabhushan Dhakal, a computer science student and backend-focused full-stack developer working with the MERN stack, NestJS, Django, PostgreSQL, and MySQL. Projects, CV, and contact details." `theme-color` `#E9EDE5`.
- **Favicon:** 32 × 32 SVG, `cobalt` rounded square (4px radius) with a lowercase "a" in Source Serif 4, `paper`, optically centered. This is a file icon, not an in-page mark; do not bring the letter back into the header. Owner may supply a preferred file instead.
- **OG image (optional, recommended):** a static 1200 × 630 asset rendered from the hero composition (paper, name, figure) exported to `public/`. No stock imagery.

---

## 9. Components and surfaces

### Radii, borders, elevation

| Token | Value | Applies to |
| --- | --- | --- |
| `radius-control` | 4px | Buttons (Download CV, Copy email), confirmation chip, favicon |
| `radius-plate` | 2px | Photo mat, diagram nodes |
| Everything else | 0 | Rules, tables, sections, drawer, mark highlight, inputs |

- Nothing on the page has a radius above 8px. No pill or capsule shapes anywhere (`border-radius: 999px` is banned).
- **Borders:** 1px `line` for structural rules; 1px `ink` only on the secondary Copy button; 1px `cobalt` on diagram nodes; 2px `cobalt` focus outline; 2px `cobalt` active nav underline; 1px/2px underline text decoration for links. Never put a border on both a parent and its children; no double rules where two rules would touch.
- **Elevation:** none. Zero `box-shadow` values, zero `filter`/`backdrop-filter` effects in the entire page. Layers are communicated by `paper` vs `surface` and 1px rules.
- **Cards:** not used. The only bordered, filled boxes are SVG entity nodes, the 8px photo mat, the mobile drawer (full-screen), and the "Copied" chip. Project entries, the Stack block, and the spec table are open on the paper with rules only.

### Buttons and links

| Element | Spec | States |
| --- | --- | --- |
| Primary button ("Download CV") | `ink` fill, `paper` label, grotesque 500 0.9375rem, 44px tall, 0 18px padding, 4px radius, 8px gap to a 16px download glyph (stroke 1.75). Header variant: 36px tall, 0.875rem, 0 14px padding, 0 12px on the left to sit inside the header rhythm. Label never changes: "Download CV". | Hover: `cobalt-deep` fill. Active: `cobalt-deep` fill. Focus: 2px `cobalt` outline, 3px offset. No translate, no shadow, no glow. |
| Secondary button ("Copy email") | `paper` fill, 1px `ink` border, `ink` label, grotesque 500 0.9375rem, 44px tall, 0 16px padding, 4px radius. | Hover: `surface` fill. Focus: 2px `cobalt` outline, 3px offset. |
| Text action beside a button ("View projects") | Grotesque 500 `ui`, `cobalt`, underlined 1px at 4px offset, min-height 44px inline-flex, no icon. | Hover: `cobalt-deep`, underline 2px. Focus: 2px `cobalt` outline, 3px offset. Active: same as hover. |
| Body/prose link (real email, email in the drawer) | Same color/underline tokens as text action; in the drawer an underlined cobalt text link rather than a large standalone `email`-scale element. | Same as text action. Visited stays `cobalt`. |
| External link (GitHub, LinkedIn, live URLs, source URLs, "More repositories on GitHub") | Grotesque 400/500 `ui` (table value uses 400), `cobalt`, 1px underline at 4px offset; a 12px ↗ glyph (stroke 1.75, `aria-hidden`) placed 4px after the text; `target="_blank" rel="noopener noreferrer"` plus `sr-only` "(opens in a new tab)". | Hover: `cobalt-deep`, underline 2px. Focus ring. |
| Nav link | Grotesque 500 0.9375rem, `ink-muted`, 44px target, no underline at rest except the active indicator. | Hover: `ink`. Active section: `ink` + 2px `cobalt` underline offset 6px. Focus ring. |
| Mobile link rows | Source Serif 4, 600, 2rem, `ink`, 56px minimum height, left aligned, no chevrons, no numbers. | Pressed/hover: `cobalt-deep`. Focus ring. |
| Skip link | Visually hidden until focused; then fixed at 12px from top and left inside a 4px-radius `ink` box with `paper` text, grotesque 500 `ui`, 12px 16px padding, above the header in stacking order. | Always visible on focus. Label: "Skip to main content". |

No button contains an appended arrow. The only glyphs in the whole page are: download, external link, menu (two lines), close, and the favicon. All are inline SVG components (16/20px, `stroke="currentColor"`, stroke 1.75, `aria-hidden`, focusable false). `react-icons` is removed.

### Focus, selection, skip, and keyboard

- Global: `:focus-visible { outline: 2px solid var(--color-cobalt); outline-offset: 3px; border-radius: 2px; }`. Never remove an outline without replacing it. The focus ring must remain visible on `paper`, `surface`, `ink` fills, and `cobalt` link text (the 3px offset keeps it on the paper around any element).
- `::selection { background: var(--color-mark); color: var(--color-ink); }`.
- Tab order follows DOM order: skip link, wordmark, nav links, header CV button, hero actions, hero figure caption has no focusable element (figure is static), About portrait is non-interactive, project links in row order, contact links and Copy email, footer link. The figure contains no links, so it never adds hidden tab stops.
- The mobile drawer traps focus while open and makes the page behind it `inert`; the trigger exposes `aria-expanded` and `aria-controls`.
- Headings: one `h1` (hero name); `h2` per section (About, Projects, Contact) in the rail and linked to the section through `aria-labelledby`; `h3` for each project title and "Stack". No heading levels skipped; the figure's label is a `<figcaption>`, not a heading.

### Content surfaces

- **Data lists:** semantic `<dl>` for spec tables and the Stack block; `<ul>` for the rail link lists in the drawer. Each label/value pair stays a `dt`/`dd`.
- **Photo:** `width="966" height="1280"`, `aspect-ratio: 3 / 4`, `object-fit: cover`, `alt="Aabhushan Dhakal"`, `loading="lazy"`, `decoding="async"`. No hover zoom, no gradient overlay, no rounded-full crop, no decorative corners.
- **Figure:** see "Figure anatomy". No `filter: drop-shadow`; no glow.
- **Confirmation chip:** `surface` fill, 1px `line` border, 4px radius, grotesque 500 `small` `ink`, padding 8px 12px, inline after the button, 12px gap. Appears instantly and is announced politely.

### Do not add (guardrails against drift)

Dark mode or a theme toggle; a contact form; testimonials, client logos, or placeholder quotes; stat counters or percentage bars; a marquee tech ticker; particles, orbs, noise, or grid backgrounds; glassmorphism; scroll-progress bars; a custom cursor; a page-load overlay; a command palette; 3D effects; confetti; a cookie banner; stock illustrations or generated UI mockups for projects; numbered steps or section numbers.

---

## 10. Motion

The page has no infinite animations. Nothing loops, pulses, floats, blinks, or scrolls on its own.

### The one load moment: the drawing's lines

- On first paint at each breakpoint, the relationship lines in the visible figure draw once from parent to child. Implementation is CSS only, no client component: every relationship path gets `pathLength="1"`, `stroke-dasharray: 1`, `stroke-dashoffset: 1`, and a `line-draw` keyframe animating dashoffset to 0, with `animation-fill-mode: forwards`, `cubic-bezier(0.2, 0.6, 0.2, 1)`, duration 600ms, delay 120ms for the first branch, 200ms for the second, 280ms for the third. Everything is complete by about 880ms.
- Nodes, labels, captions, headings, text, buttons, the portrait, and the header never animate in. They are visible in their final state from the first paint, so a slow connection, a background tab, or JavaScript being disabled cannot hide content.
- The animation is declared only inside `@media (prefers-reduced-motion: no-preference)`. Under `reduce`, no dash rules are applied and lines are fully drawn in their final state. Because CSS animations do not depend on JavaScript, no JavaScript fallback is needed.

### Interaction feedback

- Link hover: color `cobalt` to `cobalt-deep`, underline thickness 1px to 2px, 140ms ease-out. Hovering never moves, scales, or lights up an element.
- Primary button hover: background `ink` to `cobalt-deep`, 140ms ease-out. Active state uses the same color, no press transform.
- Secondary button hover: background `paper` to `surface`, 140ms ease-out.
- Nav link hover: color change only, 120ms.
- Figure: static. No hover highlight, no tooltip, no node links, no animation replay on scroll.
- Mobile drawer: one transition, `transform: translateX(100%)` to `translateX(0)`, 200ms `cubic-bezier(0.2, 0, 0, 1)` with `opacity` optional at the same timing. Closing uses the same 180ms reversed. Under `prefers-reduced-motion: reduce`, the drawer opens and closes instantly (`transition: none`).
- Smooth scrolling: `html { scroll-behavior: smooth }` only inside `@media (prefers-reduced-motion: no-preference)`. Anchor offsets are handled by `scroll-margin-top`, not by JavaScript.
- Copy email confirmation: text and chip appear immediately and are removed after 2 seconds. That is state, not motion; no fade, slide, or toast.
- No Framer Motion, no IntersectionObserver reveals, no scroll-linked effects, no View Transitions in this release.

### Retired from the current site

- **Custom cursor:** does not survive. `CustomCursor.tsx`, the `cursor: none` rule, and the blurred trail are deleted. The native cursor is always visible.
- **Typewriter:** does not survive. Hero role cycling, the "I'm a" prefix, the blinking caret, and the `roles` array are deleted, along with its client state and timers. The positioning is one static paragraph.
- **Section and card reveals:** all `fade-up`, `card-reveal`, `c-reveal`, `header-reveal`, `.r1–.r5`, `.cd1–.cd3`, `.cr1–.cr5` IntersectionObserver hooks are deleted.
- **Pulses and floats:** the status dot pulse, orb drift, scroll-line pulse, and hover glow spots are deleted.
- **Hover translation and zoom:** every `translateY(-6px)`, `translateY(-3px)`, `scale(1.04)` image zoom, and gap-shift on links is deleted.

### Reduced-motion acceptance

With `prefers-reduced-motion: reduce` set: no lines animate (they appear complete), the drawer opens instantly, smooth scrolling is off, and no other motion exists anywhere. QA checks this by emulating the media feature in Playwright.

---

## 11. What to remove from the current site, and why

| Current item | File(s) | Why it goes |
| --- | --- | --- |
| Custom blurred cursor, `cursor: none` | `components/CustomCursor.tsx`, `App.tsx`, `App.css` | Forbidden by `AGENTS.md`; hides the pointer and adds a decorative blob. |
| Center-locked `#root` and gradient wrapper (`from-slate-950 via-blue-950 to-black`, `overflow-x-hidden`, `pt-20`) | `App.css`, `components/Layout.tsx` | Root cause of the generic dark look and centered layout; `overflow-x-hidden` masks overflow rather than fixing it; `pt-20` shifts the header offset problem onto the whole page. |
| Typewriter roles, timers, client state, "I'm a" label | `sections/Hero.tsx` | Invented identities; needless client JavaScript; replaced by one static sentence. |
| Hero layers: animated grid, amber and blue orbs, noise, side text "Aabhushan · Portfolio · 2025", scroll hint and scroll line | `sections/Hero.tsx` | Decoration with no information; the noise, orbs, and floats are the stock dark-dev-portfolio look; "2025" is stale. |
| "Hey there — I'm" eyebrow with lines, "Aabhushan." dot, location badge with pulsing dot ("Available for opportunities") | `sections/Hero.tsx` | Eyebrow and dot are template chrome; the pulsing badge is unverified availability repeated in three places. |
| Pill CTAs with glow and `translateY` hover, staggered `.reveal .r1–.r5` | `sections/Hero.tsx` | Pill shapes, glow shadows, hover lift, and entrance staggers are defaults; buttons are now one ink button plus one underlined text link. |
| Inline `<style>` blocks containing Google Fonts `@import` (repeated in every section), plus `Syne` and `DM Sans` | `Hero.tsx`, `About.tsx`, `Projects.tsx`, `ProjectCard.tsx`, `Contact.tsx`, `Navbar.tsx` | Violates the repo rule against `<style>` blocks; four duplicate remote font requests; replaced by two self-hosted families through `next/font`. |
| Stats row ("10+ Projects Built", "12+ Tech Stack", "Backend" Focus) and glass stat cards | `sections/About.tsx` | Unsourced number, meaningless count, word used as a metric; glass cards are the SaaS kit. |
| About eyebrow ("About Me"), underline accent on a heading word, image glow, gradient overlay, hover zoom, corner decorations, overlay name badge | `sections/About.tsx` | Template chrome and duplicated identity; the portrait is now a plain matted print with a caption. |
| Tech pills with hover lift, gradient divider, IntersectionObserver fade-ups | `sections/About.tsx` | Pills and hover effects are the card-kit default; replaced by a ruled definition list. |
| "Selected Work" eyebrow, oversized two-line "Things I've built." heading, intro sub | `sections/Projects.tsx` | Eyebrow chrome and slogan-scale heading competing with content; section name is now "Projects" with one plain deck. |
| Rounded glass project cards with "Project 01" labels, uppercase tech chips, glow spot, `translateY(-6px)` hover, 20px radius, per-card box shadow | `components/ProjectCard.tsx`, `sections/Projects.tsx` | Numbering without a sequence, identical card kit, hover glow; replaced by ruled entries with a specification table. |
| Inline style props (`maxWidth`, `marginBottom`) inside the section wrapper | `sections/Projects.tsx` | Not tokens; replaced by the shared container and spacing rules. |
| Bracket logo `[Aabhushan]`, "Open to work" pulsing pill, blurred mobile overlay with numbered giant links, scroll-driven blur and shadow | `components/Navbar.tsx` | Monogram brackets, pulse, numbered menu, and glass nav are tells; replaced by the plain typeset name, solid paper header, and un-numbered drawer. |
| Placeholder email `your-email@example.com`, placeholder Twitter (`@your_twitter`), social cards, "or find me on" divider, glow, "Let's build something great." heading with a dark-muted line | `sections/Contact.tsx` | Placeholders are broken links; the rest is stock centered contact chrome; replaced by the real email and three plain links. |
| Footer "© 2025", grey text, "Built with React + Tailwind" | `sections/Contact.tsx` | Stale year and stack; footer tagline is a stock accessory. |
| `framer-motion`, `react-icons`, `gh-pages` review | `package.json` | Not needed in the approved design: remove Framer Motion and react-icons when the Next.js app is set up. Keep deployment tooling as the migration decides. |
| Empty favicon `href=""` and title "aabhushan" | `index.html` (retired in migration) | Broken icon and unfinished title. |

**What survives from the current site:** the single-page Home, About, Projects, Contact structure and its anchors; the professional name and positioning; the bio facts; the three projects, their copy substance, and links; the tech list; GitHub, LinkedIn, and email; the CV file; the portrait; the fixed header with active-section awareness and a mobile menu; and the idea of a large personality-setting name at the top.

---

## 12. Content fixes and owner decisions

**These are content, link, and repository corrections, not design decisions.** None of them change the visual direction; they are listed separately so they are not lost.

### A. Corrections that must be made regardless of design

1. **Placeholder email.** `sections/Contact.tsx` uses `mailto:your-email@example.com`. Replace with `aabhushan.dhakal.sgc@gmail.com` everywhere (contact and drawer).
2. **Placeholder Twitter.** `sections/Contact.tsx` lists "Twitter", `@your_twitter`, `https://twitter.com/your_twitter`. Delete it. Only GitHub and LinkedIn are real.
3. **CV file location and label.** The file lives at `src/assets/aabhuCv.pdf`; the site must serve it at `/aabhuCv.pdf`, so move it to `public/aabhuCv.pdf`. Use the label "Download CV" everywhere (the current header says "Resume"), and add the `download` attribute so the click saves the PDF. Optional but recommended: rename the file to `aabhushan-dhakal-cv.pdf` and point the site at `/aabhushan-dhakal-cv.pdf`. Do not use the browser's default "open in tab" behavior for the primary CV action.
4. **Portrait asset location and name.** The portrait is `src/assets/whatshero.jpg` (966 × 1280). Move it to `public/` with a descriptive file name, for example `aabhushan-dhakal.jpg`, and set `alt="Aabhushan Dhakal"`. The current alt is just "Aabhushan".
5. **Stale year and stack in footer.** "© 2025" and "Built with React + Tailwind" are removed; the year is generated at build time.
6. **Missing favicon and unfinished title/metadata.** `index.html` has `<link rel="icon" href="" />` and `<title>aabhushan</title>`. Supply the favicon and metadata described in §8.
7. **Tech-name casing.** Normalize "MongoDb" to "MongoDB", "socket.io" to "Socket.io", "Nest.js" to "NestJS", and split "C# & .NET" so C# sits under Languages and .NET under Frameworks & runtimes (as shown in §8).
8. **Stats.** Remove "10+ Projects Built" and "12+ Tech Stack". Only three projects are listed in the repository, so "10+" is not supported; if the owner supplies a verifiable count (for example, a public GitHub repository count with a date), it can be considered later, not now.
9. **Project URLs.** The Smart Learn LMS link points to `github.com/aakashstha1/EduPal_FYP`, which is outside Aabhushan's GitHub account and gives no live demo; the chat and social projects have live Vercel URLs but no source links. Confirm the facts before launch (see C).
10. **Copy housed in components.** Copy, links, and tech lists are hard-coded inside section components. During migration, move them into `src/content/portfolio.ts` as the single source of truth so that every later content fix happens in one file.

### B. Proposed wording changes to confirm

These are the copy edits embedded in §8. They use only facts already in the repository, but they are wording changes and the owner should approve them before launch.

- Hero positioning replaced the "scalable systems, secure architectures, modern interactive web experiences" line with a shorter, concrete sentence.
- About bio tightened from three long paragraphs into three shorter ones; "passionate" and "production-ready" claims are dropped because the repository does not substantiate them.
- Project descriptions drop "Full-featured", "feature-rich", "modern UI", and "real-world" filler and keep only listed features.
- Contact heading "Let's build something great." is removed; the email becomes the headline and "Say Hello" becomes "Copy email".
- Section names are plainly "About", "Projects", "Contact".
- The hero intro currently says "with the MERN stack"; the proposed card list adds MongoDB to About's Databases row because MongoDB appears in all three project stacks. Confirm.

### C. Owner decisions and confirmations needed before launch

1. **Availability and work types.** The current site claims "Available for opportunities", "Open to work", and openness to "collaboration, freelance work". Confirm what is true now, and whether the Contact deck may read "Open to opportunities and collaborations." If reading time or response expectations are to be stated, the owner must supply them; do not invent them.
2. **Location and work preferences.** Nothing in the repository states a city, country, time zone, or remote preference. Decide whether to add a plain line (for example, in the Contact rail or About deck) or leave it out. It is omitted in this design.
3. **Smart Learn LMS.** Confirm the relationship to `github.com/aakashstha1/EduPal_FYP` (is this the shared project repository, and what was Aabhushan's role?), whether a live demo exists, and whether the project may be described as a final-year or team project. Until confirmed, keep the description feature-based as written and show the link only if the owner accepts it as-is.
4. **Project names and additional links.** "Chat Application" and "Social Media" look like working titles. Confirm final names, any source repositories for them, and any updated live URLs. Do not add entries beyond these three without content from the owner.
5. **Figure accuracy.** The drawing is a conceptual sketch derived from listed features: `user`, `course`, `quiz`, `discussion`, `room`, `message`, `post`, `comment`, with `likes` as a note on `post`. Confirm the entities and relationships read correctly for the three projects, or supply the real table names and a preferred cardinality (for example, whether a user belongs to many rooms, and whether discussion posts are separate from comments). The drawing stays labelled "A sketch" unless the owner supplies literal schema details.
6. **Portrait.** Confirm the current photo (casual indoor snapshot, mint wall, 966 × 1280) is acceptable as the small matted image in About, or provide a replacement with a similar 3:4 crop. Confirm the alt text "Aabhushan Dhakal".
7. **CV file.** Confirm `/aabhuCv.pdf` is the current CV, that it lists the same email, and that the name "Aabhushan Dhakal" appears as intended. Decide whether the file may be renamed to `aabhushan-dhakal-cv.pdf` (recommended). The recommended behavior is a download, not opening in a new tab.
8. **Stack list.** Confirm the final, honest list and groupings: the current 12 items, MongoDB added from project tags, NestJS spelling, Django kept, and .NET grouped under frameworks/runtimes. Remove anything he would not want to be interviewed on.
9. **Favicon and OG image.** Approve the simple "a" on cobalt favicon and a rendered OG image, or supply preferred replacements.
10. **LinkedIn display.** Keep visible link text as "LinkedIn" linking to the full profile URL. Confirm the URL is current; no slug shortening is invented.

### D. Repository and deployment notes discovered while reading (not design decisions)

- `README.md` is still the unmodified Vite starter template and does not explain local development, QA, or the Cloudflare + GitHub Pages setup required by `AGENTS.md`.
- `package.json` sets `"homepage": "https://aabhushanCD.github.io/portfolio"` and deploys with `gh-pages -d dist`, while `AGENTS.md` states production is the custom domain at the site root with a Next.js export into `out/`. These need reconciling by the owner or the implementation pass.
- `public/` currently contains only `vite.svg`: there is no `public/CNAME` in this repository even though `AGENTS.md` describes one as production-critical. Confirm it exists in the deployed branch or add it before release.
- The source files are a Vite SPA (`src/sections`, `src/components`, `src/App.tsx`), not yet the `src/app` + `src/sections` + `src/content` + `public/` Next.js layout described in `AGENTS.md`. This design targets that Next.js structure.
- `AGENTS.md` mentions `.opencode/skills/frontend-design`; the `.opencode` directory is not present in this working tree at the time of writing. This does not affect the design.

**Implementation update (post-migration):** the notes above record the pre-implementation audit and are now resolved: the README is rewritten, the app runs on Next.js with static export, `public/` contains the CV, portrait, favicon, OG image, and `CNAME`, `.opencode/` contains the vendored skills and agents, and the source is in `src/app`, `src/components`, `src/sections`, and `src/content`. Choices kept from the existing site where no separate owner answer was available: "Open to opportunities and collaborations" in Contact, the `/aabhuCv.pdf` filename, the supplied Smart Learn LMS source link, and the portrait at `/aabhushan-dhakal.jpg`. Location remains omitted.

---

## 13. Build notes (Tailwind CSS 4 + Next.js App Router)

### Tokens (`src/app/globals.css`)

```css
@import "tailwindcss";

@theme {
  --color-paper: #e9ede5;
  --color-surface: #f5f7f2;
  --color-ink: #14201a;
  --color-ink-muted: #4b5a51;
  --color-cobalt: #1f3fc4;
  --color-cobalt-deep: #142b96;
  --color-line: #c5cec2;
  --color-mark: #f2d264;

  --font-serif: var(--font-source-serif), Georgia, "Times New Roman", serif;
  --font-sans: var(--font-familjen), ui-sans-serif, system-ui, sans-serif;

  --radius-control: 4px;
  --radius-plate: 2px;
}

@layer base {
  html { background: var(--color-paper); }
  body {
    background: var(--color-paper);
    color: var(--color-ink);
    font-family: var(--font-serif);
    -webkit-font-smoothing: antialiased;
  }
  ::selection { background: var(--color-mark); color: var(--color-ink); }
  :focus-visible { outline: 2px solid var(--color-cobalt); outline-offset: 3px; }
  section[id] { scroll-margin-top: 5rem; }
  @media (prefers-reduced-motion: no-preference) {
    html { scroll-behavior: smooth; }
  }
}
```

Notes:
- Use `@theme` (not `@theme inline`) for the color and font tokens above unless a token needs to reference another runtime variable; the font variables do, so `--font-serif` and `--font-sans` may move to `@theme inline` if the plain block does not resolve them. The values are the source of truth; the exact Tailwind syntax detail is the implementer's check.
- One small layout class in `globals.css` is fine: `.shell { width: 100%; max-width: 1200px; margin-inline: auto; padding-inline: 20px; }` with 40px at `md` and 48px at `lg`. Everything else is Tailwind utilities.
- No `<style>` tags in components. SVG geometry values may be inline attributes or CSS custom properties; they are drawing data, not stylesheet blocks.
- Keep the existing `scroll-margin-top` on all four sections; the fixed header is 64px (60px mobile).

### Component map

| Piece | Type | Notes |
| --- | --- | --- |
| Skip link, Header shell, Wordmark, Hero copy, Figure (two SVGs), Figure caption, SectionHeader (rail h2 + deck), About portrait, StackList, ProjectEntry, SpecTable, Contact block (minus CopyEmail), Footer | Server Components | Static markup, no client state. |
| `SiteNav` | Client island | Owns the mobile drawer state and active-section tracking for the desktop nav; IntersectionObserver over `#about`, `#projects`, `#contact`; Escape, focus trap, `inert` on the page behind the drawer, scroll lock, `aria-expanded`, focus return. No animation library. |
| `CopyEmail` | Client island | `navigator.clipboard.writeText`, polite live status, 2-second reset, failure message. Renders the Copy button beside the server-rendered email link. |

- No other client components. No `framer-motion`, no `react-icons`, no `next/headers`, no dynamic image optimisation, no API routes, no Server Actions.
- The figure is pure SVG + CSS: `pathLength={1}` on each animated relationship path; animation only in a `prefers-reduced-motion: no-preference` media query. Ensure the two breakpoint variants are toggled with utilities that apply `display: none`, so the hidden one is removed from the accessibility tree and does not run its animation.
- `src/content/portfolio.ts` holds: identity (name, email, CV path, GitHub, LinkedIn), hero copy, figure entities and captions (or those stay in the figure component), about paragraphs, stack groups, projects (with optional `live` and `source` fields so empty rows are omitted), contact copy, and metadata strings. `Stats` and the old role list do not exist in it.

### Visual QA checklist

- First viewport at 1440 × 900, 1280 × 720, 768 × 1024, 390 × 844, and 360 × 800: name, positioning, "Download CV", and at least the top of the figure (or the full figure + caption where the spec promises it) are visible; nothing is clipped or overlapped by the header.
- No horizontal overflow at 360px, 768px, 1024px, and 1440px with the figure bleed present only at 1536px and above.
- Figure text renders at 12px or larger at 768–1440px; the tall figure fits at 320px content width without text collisions.
- Every focus stop shows the cobalt ring, including the drawer, the copy chip state, and the footer link; keyboard-only pass completes skip link, navigation, project links, copy email, and drawer.
- Mobile drawer: opens from the Menu button, traps focus, closes on Escape and on link activation, returns focus, locks scroll, is absent from the tab order when closed.
- `prefers-reduced-motion: reduce`: lines are fully drawn with no animation, the drawer opens instantly, no smooth scroll; with motion allowed, lines draw once within about 900ms and nothing else animates.
- Contrast pairs match §5 (ink 14.15, ink-muted 6.15, cobalt 6.90, cobalt-deep 9.75, paper on cobalt 6.90, ink on mark 11.33). `line` is never used as the only carrier of meaning.
- CV link downloads `/aabhuCv.pdf` (or the approved renamed file) from header, hero, drawer, and contact; the email link opens a message to `aabhushan.dhakal.sgc@gmail.com`; external links open in a new tab and announce it; no link points to `example.com` or `twitter.com`.
- No console errors on `/` or `/404.html`; headings read h1 → h2 → h3 in order; there is one `h1`.
- Zoom to 200% at 1280px: text reflows without clipping or horizontal scroll; the figure stays inside the viewport.

---

## 14. Projects expansion — ten project records

This section updates the original three-project scope after the owner asked to add the wider body of work. Where it conflicts with the three-project wording above, this section wins.

### Structure

The Projects section now has three layers inside the existing content column:

1. **Project index** — a two-column anchor list of all ten projects with their current status. No filter UI and no client JavaScript; the list works without JavaScript.
2. **Selected case files** — three featured records in full: SPIMS, CamBridge, and Aashrya. Each has a serif title, status, sans tagline, a full-width figure, summary, three verified highlights, and the existing spec table (Stack, Status, Live/Preview, Source).
3. **Grouped register** — the remaining seven records as compact ruled rows, grouped under sans-serif h3 labels: Web platforms, AI & automation, and Systems & tools. Each row uses a 4/8 split (title + status + status note / summary + stack + links).

Heading order is h2 Projects → h3 group labels → h4 project names. Featured records use figures numbered after the hero: Figure 2 SPIMS, Figure 3 CamBridge, Figure 4 Aashrya.

### Figures and assets

- SPIMS uses the real dashboard screenshot from its README, cropped to 1200×580 and encoded as `public/projects/spims-dashboard.webp`.
- Aashrya uses the real landing screenshot from `docs/screenshots`, resized to 1200×750 and encoded as `public/projects/aashrya-home.webp`.
- CamBridge uses a server-rendered HTML/SVG-style architecture figure (`CambridgeDiagram.tsx`) that reuses the hero's cobalt node-and-connector language: Android phone → transport → Windows desktop, plus verified metrics and planned scope. It is a diagram, not a fake product screenshot.
- No generated UI mockups are used for any project. Projects without real screenshots stay typographic.

### Status and link policy

- **SPIMS** — Live demo — `https://spims-rmuk.vercel.app/` and source.
- **CamBridge** — In progress; private case study; no source link. Source note: private repository, walkthrough on request.
- **Aashrya** — In development; interface preview (`https://v0-aashram-lfc.vercel.app/`) plus source. The status note makes clear that the backend runtime is unverified and several flows are still in progress. Never label it a complete live demo.
- **Social Media Platform** — Live prototype and source; status note calls it an early MVP.
- **Chat Application** — Source only. Its hosted API was returning 503 when checked, so no live link is shown.
- **E-commerce Platform** — Source only; local Docker Compose setup; no Redis in the actual stack.
- **EduPal LMS** — One final-year team record (merging the old "Smart Learn LMS" entry and the LMS repository; they are the same project). No source link until identity-document uploads are removed from history; status note says three contributors and source available on request.
- **Interview Evaluation AI** — Source only; needs a Groq API key and local backend.
- **Café QR Ordering** — Source only; 81 automated tests including WebSockets.
- **Payroll** — Live demo (`https://payroll-three-mocha.vercel.app/`) and source; seeded dummy data.

Status text is never color-only. External links keep the ↗ glyph and sr-only new-tab note.

### Copy and content changes

- Hero figure caption now says "Most of the systems below start from this shape" instead of referring to three projects.
- About bio paragraph 2 names SPIMS and CamBridge; "SPIMS" carries the single `<mark>`.
- Stack rows expand to Languages, Frameworks & runtimes, and Data & messaging, including Rust, Kotlin, FastAPI, Tauri 2, Redis, SQLite, and Socket.IO.
- Metadata description now reads: a computer science student and backend-focused full-stack developer working with TypeScript, Python, and Rust across web platforms, applied AI, and systems projects.
- The Projects deck reads: "A record of web platforms, applied AI, and systems I've built, with working links where they exist."

### QA additions

- Verify all ten project anchors from the project index, the project count (10 articles), heading order, and no-JavaScript visibility.
- Test every external URL and every internal anchor. Do not ship a live link for ChatApp unless its API is restored; recheck Aashrya as preview only.
- Check first viewport, index, featured images, CamBridge diagram, compact rows, mobile stacking, and no overflow at 320–1440px.
- Keep the previous QA fixes: active nav must reach Contact, drawer focus wraps and returns to the Menu button, drawer active link is cobalt, copy-email errors announce once, 404 has its own title, tall hero figure caps at 328px.

---

## 15. Motion system — "drawn, not decorated"

This section supersedes the narrower motion notes in §10 and the "no other client components" line in §13. The visual system stays the same; motion now makes the technical-record idea legible instead of adding decoration.

### Principles and tokens

- Motion verbs: **draw** (rules, underlines, diagram lines), **settle** (plates, bullets, rows, stages), **snap** (hover/focus colour and underline feedback), **acknowledge** (project target rule, copy check, drawer).
- No animation library, no custom cursor, no particles, no marquee, no scroll-jacking, no parallax, no hover lift/zoom, no bouncing springs, no looping animations, and no character-level headline splitting.
- Hero `h1` and lead stay visible in the first paint; they are never animated with opacity/transform, protecting LCP.
- Tokens live in `:root` in `globals.css`: `--motion-fast: 140ms`, `--motion-base: 240ms`, `--motion-reveal: 640ms`, `--motion-draw: 700ms`; `--ease-standard`, `--ease-settle`, `--ease-draw`.
- Staggers stay small: drawer 35ms per item, bullets 55ms, table rows 40ms, CamBridge stages 70ms. No sequence exceeds roughly 900ms.

### Trigger map

| Element | Trigger | Behaviour |
| --- | --- | --- |
| Header rule | Load | `scaleX(0 → 1)` left to right, 520ms. |
| Hero entity figure | First view | Lines draw parent to child; nodes settle from 5px with staggered `--node-delay`; caption follows. Lines wait until the figure enters view, so mobile does not play the moment off-screen. |
| Nav underline | Active-section change | 2px cobalt line scales from left; inactive lines exist only at rest. |
| Project index links | Hover / focus | Cobalt underline draws left to right over the resting line. |
| Project target | Index click or direct `#project-*` load | Cobalt rule sweeps across the article top and fades, starting after smooth scroll settles (`data-target-active`, handled in `MotionController`). |
| About portrait | First view | Image reveals via clip inside the already-visible plate and settles from 1.025 to 1. |
| SPIMS / Aashrya plates | First view | The plate frame stays put; only the image clips in and settles from 1.025 to 1, then the caption fades/rises. |
| CamBridge diagram | First view | Stages settle at 0/70/140ms, transport lines scale from their outer ends, and the verified/planned notes follow at 260ms. |
| Highlight bullets | First view | Cobalt square grows from 0 width, text settles 6px; 55ms stagger. |
| Spec tables and About Stack | First view | Top rule draws via `scaleX`; rows follow at 0/50/90/130/170ms. |
| Contact email | First view | Underline fades in through `text-decoration-color`; hover colour stays fast. |
| Copy email | Copied state | Checkmark strokes in over 280ms; live region and 2-second reset remain unchanged. |
| Mobile drawer | Open | Panel slides as before; links and footer group stagger at 90/125/160/195ms. Closing is 180ms with no item stagger. |

### Implementation

- `src/app/layout.tsx`: an inline script before page content adds `motion-ready` to `<html>` only when JavaScript, IntersectionObserver, and motion-allowed preferences are present. It must run before paint so reveal states do not flash.
- `src/components/MotionController.tsx`: client island, renders nothing. It adds `data-inview` once to each `[data-motion]` element and handles the project target highlight with requestAnimationFrame detection of scroll settling.
- `data-motion` values: `figure`, `plate`, `reveal`, `bullet`, `table`, `diagram`, `email`. CSS owns every visual state; the controller only toggles attributes.
- Without `motion-ready` (JavaScript disabled or reduced motion), content is fully visible in final state. Print CSS forces reveal states visible.
- Image plates clip and transform the `<img>`, never the observed wrapper, because a clipped IntersectionObserver target never triggers.

### Guardrails and QA

- No opacity/transform animation on the hero name or lead; focus rings never animate; no essential information is motion-only.
- `prefers-reduced-motion: reduce`: inline script does not add `motion-ready`; all animations/transitions and delays are disabled; drawer opens/closes instantly; copy check is fully drawn.
- Reduced-motion, no-JavaScript, and print checks are release gates.
- Playwright QA verifies every `[data-motion]` reaches `data-inview` after scrolling and settles at opacity 1, clip-path none, transform none/identity; no horizontal overflow at 320–1440px; no console or hydration errors; target highlight starts only after the scroll settles; previous nav, drawer focus, copy status, and 404 checks still pass.

**Post-QA hardening (applied after the first motion QA pass):**

- The inline script now sets a 1.2s failsafe: if `MotionController` has not set `data-motion-active="true"` by then, `motion-ready` is removed and all content falls back to its final visible state. This protects against blocked or failed JS chunks, not just JavaScript being fully disabled.
- Project index links rest on a 1px cobalt underline (6.9:1) and grow to 2px on hover/focus, so touch users still see them as links.
- Featured and compact project summaries, taglines, and highlights are capped at 62ch on tablet widths.
- The tall hero figure's note text is 14.8 user units, keeping it at 12.2px even at a 320px viewport without collisions.

**Second QA hardening pass:**

- Focus-visible elements disable transitions, so the 2px cobalt focus ring is immediate and never animates its outline colour.
- Direct `#project-*` page loads use the same scroll-settle detector as index clicks before starting the target rule sweep.
- Print CSS resets `::before`/`::after` transforms and transitions and restores the email underline, so unscrolled prints show bullet squares and table/Stack rules.
- External-link arrows no longer translate on hover or focus; feedback stays colour and underline only, matching the "snap" motion verb.
