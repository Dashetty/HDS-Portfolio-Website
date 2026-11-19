# Portfolio Migration Plan — Static HTML → Next.js + Motion

Status: **Phases 0–5 implemented and visually verified; audio library and real assets still pending.**
Source: `legacy/index.html` (793 lines), `legacy/styles.css` (132), `legacy/app.js` (311), `README.md`.

---

## 0. Progress (as built)

### Done

- Baseline tagged `v0-static`; legacy files moved to `legacy/`.
- Scaffold: Next.js 16.4.6 (App Router, Turbopack), React 19.3, TypeScript strict, Tailwind v4.3.3.
- Deps: `motion` 14.14, `next-themes`, `radix-ui`, `lucide-react`, `clsx`, `tailwind-merge`.
- `layout.tsx` with `next/font` variables, metadata, Person JSON-LD, `Providers` (next-themes + `MotionConfig reducedMotion="user"`).
- Content modules: `site.ts`, `projects.ts`, `posters.ts`; accent maps in `lib/accents.ts`; motion tokens in `lib/motion.ts`.
- `globals.css`: Tailwind v4 import, `@custom-variant dark`, notebook tokens, dot grid, halftone, masking tape, handwriting font utility.
- Header (`site-header`, live `ist-clock`, `theme-toggle`), hero (`notebook-card` with typewriter/scribble/marker sequence, `floating-doodles`, `poster-wall` + Radix `Dialog`), projects (`projects-section`, `project-card`, `project-mockup`), footer.
- `useTypewriter` (count + `onChar`/`onComplete`/`replay`), `useTypingSound` (mute persistence, no-op `play`), `useMounted`.
- Local placeholders replaced with the real assets, self-hosted: `public/avatar.png`, `public/doodles/{brain,book,knight}.png`, and the four poster photos in `public/posters/` (used by the dialog). Swap any file in place to change it — no code edits.
- Verified in Chromium at 390 / 768 / 1133 / 1440 in dark + light, poster dialog open/close and Escape, no console errors. `tsc`, `eslint`, `next build` clean.

### Still open

- **Audio**: name/library + files. Replace the `play` body in `src/hooks/use-typing-sound.ts`.
- Optional: generated OG image, `sitemap.ts`, `robots.ts` (Phase 6).
- Optional: Prettier + `prettier-plugin-tailwindcss`, Playwright smoke tests (Phase 7).

### Deviations from the plan below

- Nav has 4 links (`home`, `work`, `repos`, `github`); the legacy `craft` link was duplicated/pointless.
- `notebook-card`, `poster-wall`, and `project-mockup` are single client/server files instead of the finer split listed in §3 — smaller surface, same output.
- No separate `lib/audio/typing-sound.ts`; the adapter is `hooks/use-typing-sound.ts`.
- Hero keeps the legacy `min-h-[560px]` and lets the poster column overlap the section boundary, matching the original layout.


---

## 1. Current state audit

### What exists

| Area | Implementation | Notes |
|---|---|---|
| Framework | None. 4 static files | No `package.json`, no git repo, no build step |
| Styling | Tailwind **CDN** + inline `tailwind.config` in `index.html` | Runtime JIT, config lives in HTML, blocks first paint |
| Custom CSS | `styles.css` | Dot grid, halftone, masking tape, 3 float keyframes, scribble, poster hover, theme transitions |
| Fonts | Google Fonts `@import` (Gloria Hallelujah, JetBrains Mono, Inter) | Render-blocking third-party request, no `display` control |
| JS | `app.js`, 4 `init*` functions on `DOMContentLoaded` | Direct DOM mutation, global `audioCtx`/`isMuted` |
| Content | Hard-coded in markup | Project cards repeat ~90 lines of identical markup |
| Assets | Remote hotlinks (`garvitsingla.in` doodles + posters, GitHub avatar, Unsplash modal fallbacks) | Fragile: upstream can 403/remove; no optimization |

### Features to preserve (1:1)

1. **Navbar** — floating glass pill, 5 links, live IST clock (`Asia/Kolkata`, 1s tick), sun/moon theme switch with `localStorage`.
2. **Hero notebook card** — masking tape, polaroid avatar with halftone overlay + hover tilt, handwritten H1 with highlighter block, SVG scribble underline, role badge, replay + mute buttons.
3. **Typewriter + typing sound** — types `hardeep shetty` at 70ms/char, then underline draws, then highlight spans stagger in. The pencil-scratch Web Audio synth is **dropped**; sound will come from your chosen audio library (TBD).
4. **Bio** — 3 mono paragraphs, 8 animated highlighter spans with per-span rotation.
5. **Social pills** — 4 hand-drawn SVG icon pills, natural tilt → hover straighten.
6. **Floating doodles (left, `md+`)** — brain, book + "my repos" badge, chess knight; 3 infinite float loops.
7. **Poster wall (right, `md+`)** — 4 tilted CSS posters, hover lift, click → modal with image + story.
8. **Projects section** — 4 cards (Rohit Contracting, GetMeContext, WhatsApp Sidebar Hover, YouTube Grid Fix), each with terminal/browser mockup, tape strip, meta line, stamp, title, subtitle, description, tech pills, footer links.
9. **Theme system** — `class` dark mode, dot grid variants, color-scheme, 400ms body transition.

### Problems the port must fix

- **Runtime Tailwind CDN** → must become a compiled build (Tailwind v4).
- **Hydration hazards** → clock, theme, audio, and typewriter all touch browser APIs on load.
- **Duplicated markup** → 4 near-identical project cards, repeated tape/pill/highlight blocks.
- **No semantic/SEO surface** → no Open Graph, no JSON-LD, no sitemap, no canonical.
- **Accessibility gaps** → modal has no focus trap/scroll lock/`aria-modal`; theme switch is hand-rolled; animations ignore `prefers-reduced-motion`.
- **External asset dependency** → doodles/posters hotlinked from someone else's domain.
- **No version control** → port should start with `git init` + baseline commit.

---

## 2. Target stack (recommended)

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js (current stable, App Router) + React 19 + TypeScript strict** | RSC for content, tiny client islands for interactivity, first-class metadata/OG |
| Styling | **Tailwind CSS v4** (CSS-first `@theme`) | Kills CDN; tokens in one place; v4 `@custom-variant dark` replaces `darkMode: 'class'` |
| Motion | **Motion** (`motion` package, `import { motion, AnimatePresence } from "motion/react"`) | Replace CSS keyframes + manual class toggles with declarative, interruptible animation |
| Theme | **next-themes** (`attribute="class"`, `defaultTheme="dark"`) | No FOUC, no hydration mismatch, no hand-rolled localStorage logic |
| Fonts | **next/font/google** → CSS vars | Self-hosted, zero layout shift, no render-blocking `@import` |
| Icons | **lucide-react** for UI icons; keep the custom hand-drawn social SVGs | House style keeps hand-drawn feel where it matters |
| Modal/dialog | **Radix Dialog** (or Base UI) + `AnimatePresence` | Focus trap, Escape, scroll lock, `aria-modal` for free |
| Motion utilities | `MotionConfig reducedMotion="user"` + `LazyMotion` if bundle grows | Respects OS setting globally |
| Component kits | **None wholesale.** Cherry-pick only if a specific effect earns it (Spell UI / beUI, see §2b) | Neither kit's aesthetic matches the paper/notebook style |
| Audio | **Your library — TBD** (see §8) | Pencil synth removed by request |
| Lint/format | ESLint (`next/core-web-vitals`) + Prettier (+ `prettier-plugin-tailwindcss`) | Baseline hygiene |
| Deploy | **Vercel** | Zero-config, image optimization, previews |
| Optional later | `next-mdx-remote` / Content Collections for `writings`, `shelf` | Nav already advertises those routes |
| Optional later | Vercel Analytics or Plausible | Privacy-friendly traffic |

**Deliberately not adding:** state library (nothing is global), a full UI kit (would fight the aesthetic), GSAP (Motion covers everything here), Framer Motion v11 (deprecated in favor of `motion`).

### 2b. Spell UI vs beUI vs hand-built Motion

Both are **copy-paste component collections**, not animation engines. Under the hood they are Motion + Tailwind. Adopting either wholesale would mean fighting its house style on every component. The right call for this site is **Motion directly**, with maybe one or two components copied in.

| | Spell UI (`spell.sh`) | beUI (`beui.dev`) |
|---|---|---|
| What it is | "Refined UI components for Design Engineers" — a component gallery installed by copy/paste | 159 animated React components + blocks, installed via shadcn registry (`shadcn add @beui/...`) |
| Built on | React + Motion + Tailwind | React 19 + Tailwind 4 + Motion, MIT for the free tier |
| Visual language | Showy, effects-first: Perspective Book, Light Rays, Exploding Input, Spotify Card, Animated Gradient | Product/SaaS motion: morphing modal, dynamic island, command palette, tabs, toasts, charts |
| Fit for a scrapbook portfolio | Low for backgrounds/effects; **Signature / handwriting-style components are the only interesting overlap** | Low for cards/pills/nav; **Center Morph Modal** is the one plausible reuse |
| Risk | Adds WebGL/shader weight and a very different vibe | Pulls the design toward glassy, springy SaaS; drags in token setup |
| Verdict | **Don't adopt.** Optionally inspect `Signature` later | **Don't adopt.** Build the poster dialog on Radix + Motion, ~40 lines |

Why hand-built wins here:
- The whole aesthetic is bespoke by design: masking tape, halftone, dot grid, tilted polaroids, marker highlights, hand-drawn SVG icons. Imported components would arrive with their own border radii, shadows, and easing.
- Keep bundles honest. The port's goal is *less* JS than the CDN site, not a component catalogue's worth.
- Motion primitives are small and legible: `motion.span` scaleX for highlights, `motion.path` pathLength for the scribble, `AnimatePresence` for the dialog, `whileHover` springs for posters.

**Worth borrowing as patterns (not dependencies):** beUI's Center Morph Modal for the dialog transition, Spell UI's Signature for a future handwriting section, and either kit's reduced-motion conventions. If you want, I can vendor one of those files into `components/ui/` with its license header.

**On your audio library:** send the name/package before Phase 5. The integration shape depends on it:
- `use-sound` / `howler` → preload one scratch loop, fire short bursts per char
- `Tone.js` → synth the scratch, but that's what we're removing
- `soundeffects`/asset-based → we need the audio files in `public/audio/`
Until then `useTypewriter` takes an injected `onChar` callback, so the sound layer is swappable.


---

## 3. Target structure

```
portfolio/
├─ package.json
├─ next.config.ts
├─ tsconfig.json
├─ postcss.config.mjs
├─ eslint.config.mjs
├─ public/
│  ├─ doodles/{brain,book,knight}.png        # downloaded from source, self-hosted
│  ├─ posters/{motto,ppo,process,drive}.webp # or replaced with CSS-only posters
│  └─ hardeep.jpg                            # local avatar (fallback: GitHub URL)
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx            # fonts, ThemeProvider, metadata, JSON-LD
│  │  ├─ page.tsx              # Server Component: composes sections
│  │  ├─ globals.css           # Tailwind v4 import + @theme tokens + base
│  │  ├─ opengraph-image.tsx   # generated OG card
│  │  ├─ sitemap.ts
│  │  └─ robots.ts
│  ├─ components/
│  │  ├─ site/
│  │  │  ├─ site-header.tsx        # server shell
│  │  │  ├─ nav-links.tsx          # server
│  │  │  ├─ ist-clock.tsx          # "use client"
│  │  │  └─ theme-toggle.tsx       # "use client" (next-themes + Motion)
│  │  ├─ hero/
│  │  │  ├─ hero.tsx               # layout grid: doodles | card | posters
│  │  │  ├─ notebook-card.tsx      # server (static shell)
│  │  │  ├─ polaroid-avatar.tsx    # client (replay trigger)
│  │  │  ├─ handwritten-headline.tsx # "use client" (typewriter + audio)
│  │  │  ├─ scribble-underline.tsx # client (Motion pathLength)
│  │  │  ├─ audio-controls.tsx     # client
│  │  │  ├─ bio.tsx                # server
│  │  │  ├─ marker-highlight.tsx   # client wrapper for animated spans
│  │  │  ├─ social-pills.tsx       # server
│  │  │  ├─ floating-doodles.tsx   # client (float loops)
│  │  │  ├─ poster-wall.tsx        # client (owns selected poster state)
│  │  │  ├─ poster-card.tsx        # client
│  │  │  └─ poster-dialog.tsx      # client (Radix + AnimatePresence)
│  │  ├─ projects/
│  │  │  ├─ projects-section.tsx   # server
│  │  │  ├─ project-card.tsx       # server
│  │  │  ├─ window-mockup.tsx      # server, variant="browser" | "terminal"
│  │  │  └─ tech-pill.tsx          # server
│  │  └─ ui/
│  │     ├─ tape.tsx               # masking tape primitive
│  │     ├─ pill.tsx
│  │     └─ section-heading.tsx
│  ├─ content/
│  │  ├─ site.ts                   # name, role, location, socials, nav
│  │  ├─ projects.ts               # 4 projects, typed
│  │  └─ posters.ts                # 4 posters, typed
│  ├─ hooks/
│  │  ├─ use-typewriter.ts
│  │  └─ use-typing-sound.ts        # adapter around chosen audio lib (TBD)
│  ├─ lib/
│  │  ├─ audio/typing-sound.ts     # thin wrapper; swap-in point for your library
│  │  └─ motion.ts                 # shared variants/easings/durations
│  └─ fonts.ts
```

**Server/client split rule:** only leaf components that need state, refs, or browser APIs get `"use client"`. Hero card shell, bio, socials, project cards, and all content stay server-rendered (zero JS).

---

## 4. Component ↔ markup mapping

| `index.html` block | New component | RSC? |
|---|---|---|
| `<header>` navbar shell | `SiteHeader` | server |
| nav links | `NavLinks` | server |
| `#ist-clock` + widget | `IstClock` | client |
| `#theme-toggle` | `ThemeToggle` | client |
| left doodle column | `FloatingDoodles` | client (float) |
| notebook card frame + tape | `NotebookCard` | server |
| `#polaroid-card` | `PolaroidAvatar` | client (click) |
| H1 + `#headline-name` + scribble | `HandwrittenHeadline` | client |
| replay/mute buttons | `AudioControls` | client |
| bio paragraphs + 8 spans | `Bio` + `MarkerHighlight` | server shell / client wrapper |
| social pills | `SocialPills` | server |
| right poster column ×4 | `PosterWall` / `PosterCard` | client |
| `#poster-modal` | `PosterDialog` | client |
| 4 × project `<article>` | `ProjectCard` mapped over `projects.ts` | server |
| inline window mockups | `WindowMockup` | server |
| tech tag spans | `TechPill` | server |

Rough net: **3 client islands** for always-on UI (clock, theme, typewriter/audio) + 3 for the hero gallery (doodles, poster wall, avatar click). Everything else is static HTML from the server.

---

## 5. Motion plan (what changes from CSS/JS to Motion)

| Interaction | Current | New |
|---|---|---|
| Typewriter | `setInterval` + `textContent +=` | `useTypewriter` char index state; `aria-hidden` ghost text for screen readers; respects reduced motion |
| Scribble underline | `stroke-dasharray` class toggle | `motion.path` with `pathLength: 0 → 1`, 0.8s `easeInOut` |
| Highlighter spans | inline styles + `setTimeout` stagger | `motion.span` `scaleX: 0 → 1`, `transformOrigin: left`, `staggerChildren: 0.18` |
| Floating doodles | 3 CSS keyframes | `animate={{ y: [0,-10,0], rotate: [-3,-1,-3] }}` `repeat: Infinity`, `ease: "easeInOut"`, per-item duration/delay |
| Nav/toggle hover | CSS transition | `whileHover={{ scale: 1.05 }}` + spring; keep CSS transitions where Motion adds nothing |
| Theme thumb | inline `transform` in JS | `motion.span` `layout` or `animate={{ x: isDark ? 28 : 0 }}` |
| Poster hover | CSS `transform !important` | `whileHover={{ y: -6, scale: 1.05, rotate: 0, zIndex: 30 }}` spring |
| Poster modal | `hidden`/`flex` class swap | `AnimatePresence` + Radix Dialog: backdrop fade, card `scale 0.96 → 1` + fade |
| Section entrance | none | Variants: fade + 12px rise, `viewport={{ once: true, margin: "-80px" }}` |
| Reduced motion | ignored | `<MotionConfig reducedMotion="user">` + gate typewriter/audio/highlight stagger |

Shared tokens in `lib/motion.ts`: durations `{ fast: 0.18, base: 0.35, slow: 0.8 }`, easings `{ out: [0.2,0.8,0.2,1], spring: { type:"spring", stiffness:300, damping:26 } }`, `fadeUp` variants.

---

## 6. Styling plan (Tailwind v4)

```css
/* globals.css */
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --font-handwriting: var(--font-gloria), cursive;
  --font-mono: var(--font-jetbrains), ui-monospace, monospace;
  --font-sans: var(--font-inter), system-ui, sans-serif;
  --color-notebook-light: #fdfbf7;
  --color-notebook-dark: #12131a;
  --color-ink: #16171d;
}
```

- Move `.dot-grid`, `.halftone-overlay`, `.masking-tape`, `.scribble*`, `.poster-card:hover` from `styles.css` into either `@utility` or plain classes in `globals.css` (keep custom classes for multi-property effects; use Tailwind for one-offs).
- **Dark mode**: replace `html.dark`/`body.dot-grid-*` toggling with next-themes `class` on `<html>` + `dark:` variants. Dot grid becomes `bg-[radial-gradient(...)]` on `<body>` with dark variant, not a JS-swapped class.
- **Fonts**: `next/font/google` in `fonts.ts`, expose `--font-gloria` etc., no network request at runtime.
- Verify v4 renames during port: `shadow-xs`/`rounded-xs` semantics differ from v3 CDN defaults; audit every `shadow-*`, `rounded-*`, `ring-*`, `blur-*` class after migration.
- Colors: consider moving the 8 highlighter colors + 4 project accents into tokens so cards/pills stop hard-coding `amber|purple|sky|emerald` strings twice each.

---

## 7. Data layer

Replace hard-coded repetition with typed content modules:

```ts
// content/projects.ts
export type Project = {
  slug: string; index: string; title: string; emoji: string;
  subtitle: string; description: string;
  meta: string; stamp: string; accent: "amber" | "purple" | "sky" | "emerald";
  mockup: { kind: "browser" | "terminal"; url: string; badge: string; body: MockupBody };
  stack: string[]; links: { label: string; href: string; primary?: boolean }[];
};
```

- Same for `posters.ts` (key, tag, tagColor, quote, quoteStyle, caption, story, image) and `site.ts` (name, role, location, timezone, nav, socials, reposUrl).
- Accent → class maps live in one `accentStyles` object, not per-card strings.
- If content will grow (blog/shelf), add **Zod** validation + a small `content.spec.ts`; otherwise a plain typed const is enough. No CMS.
- This is the single highest-leverage refactor: project section drops from ~350 lines of markup to ~60.

---

## 8. Audio plan (pencil synth removed)

The Web Audio graphite synthesizer is **dropped**. Requirements now:

- `useTypewriter` exposes `onChar` / `onComplete` callbacks; it knows nothing about sound.
- `useTypingSound()` is the only place your library is imported. It returns `{ play, mute, unmute, muted, ready }`.
- First load: typewriter runs silently (autoplay policies block sound anyway). Sound becomes available after the first user gesture — replay button, mute button, or polaroid click.
- Persist mute state in `localStorage` (`portfolio-audio-muted`), hydrate with a mounted guard.
- Cleanup on unmount: stop/dispose sounds, clear timers. Dev HMR must not stack overlapping audio instances.
- Reduced motion: render the full name immediately (no typewriter, no stagger). Sound stays available on manual replay.
- **Blocking question:** which library? If it's asset-based, we need the `.mp3/.wav` files in `public/audio/` plus a license note.
- Because the sound layer is behind one adapter, swapping libraries later is a single-file change.

---

## 9. Accessibility & performance budget

**A11y**
- Dialog: Radix `Dialog` with title/description, initial focus, restore focus, `Escape`, backdrop click, body scroll lock.
- Theme switch: real `role="switch"` with `aria-checked`, keyboard operable, visible focus ring (currently removed with `focus:outline-none` and no replacement).
- Clock: `aria-live="off"`, `title` with full timezone, `dateTime`/text fallback `--:-- IST` before hydration.
- Typewriter: visible text is decorative duplication of the real name — expose a static `h1` text to AT, mark animated span `aria-hidden`, or keep the full string in an `sr-only` sibling.
- Icons: `aria-hidden` on decorative SVGs, accessible names on all icon-only buttons.
- Contrast audit on `neutral-400` handwritten labels over `#fdfbf7` (several are below 4.5:1) — bump to `neutral-500/600`.
- Ensure all animations are transform/opacity only; no layout-affecting keyframes.

**Perf targets (home, mobile)**
- LCP < 2.0s, CLS < 0.05, INP < 200ms.
- First-load JS < 150KB gzip (Motion `LazyMotion` + `m` if needed; Radix dialog only loads in hero client island).
- Zero third-party requests at runtime (fonts, Tailwind, images all local).
- `next/image` for avatar/doodles/posters with explicit width/height; priority only on avatar.
- Preload the handwritten font subset; `display: swap`.

---

## 10. Execution phases

**Phase 0 — Baseline (30 min)**
`git init`, commit current static site as the reference. Keep it on branch `legacy` or tag `v0-static`. Copy source screenshots at 3 breakpoints for visual diffing.

**Phase 1 — Scaffold (1–2 h)**
`create-next-app` (TS, App Router, Tailwind, ESLint, `src/`, alias `@/*`). Add `motion`, `next-themes`, `lucide-react`, `radix-ui` dialog, Prettier + Tailwind plugin. Wire `fonts.ts`, `ThemeProvider` in `layout.tsx`, `globals.css` tokens, metadata + JSON-LD.
✅ Check: blank page renders, dark/light toggles with no FOUC, fonts self-hosted.

**Phase 2 — Content layer (1 h)**
Author `content/site.ts`, `projects.ts`, `posters.ts` by transcribing copy from `index.html`. Create `public/` asset directories and wire local paths **now**, using neutral placeholders until you send the real doodles/posters/avatar. Add `accentStyles` map.
✅ Check: types compile, no content left in JSX.

**Phase 3 — Static shell (2–3 h)**
`SiteHeader`/`NavLinks`, `NotebookCard` (tape, polaroid frame, bio, socials), `ProjectsSection`/`ProjectCard`/`WindowMockup`, footer. Pixel-match at 375 / 768 / 1024 / 1440.
✅ Check: SSR HTML contains all copy; visual diff ≤ few px; no client JS except theme/clock.

**Phase 4 — Client islands (2–3 h)**
`IstClock` (mounted guard, h23), `ThemeToggle` (next-themes + Motion), `FloatingDoodles` (float loops), `PosterWall` + `PosterDialog` (Radix + AnimatePresence), replay/mute audio.
✅ Check: no hydration warnings, modal traps focus, clock ticks, theme persists across reload.

**Phase 5 — Handwriting sequence (2–3 h)**
`useTypewriter`, `HandwrittenHeadline`, `ScribbleUnderline`, `MarkerHighlight`, replay wiring (button + polaroid click + first-load). Wire `useTypingSound` to the `onChar`/`onComplete` callbacks once you name the audio library.
✅ Check: replay restarts cleanly mid-animation, sound only after a gesture, no timer/audio leaks on unmount, reduced-motion path shows full name instantly.

**Phase 6 — Polish pass (2–3 h)**
Section entrance variants, hover springs, focus rings, contrast fixes, mobile spacing audit (currently the hero card is the entire mobile experience — verify doodles/posters hidden correctly and card breathing room at 320px). Add generated OG image, sitemap, robots, favicon.
✅ Check: Lighthouse ≥ 95 perf/a11y/best-practices/SEO; keyboard-only walkthrough passes.

**Phase 7 — Harden & ship (1–2 h)**
Playwright smoke tests: page renders name, theme toggle persists, modal opens/closes via click + Escape, no console errors. Deploy to Vercel, set domain, verify OG/Twitter cards and `prefers-reduced-motion` build.
✅ Check: production URL passes smoke suite; legacy branch archived.

**Optional Phase 8 — Expand**
Route stubs for `writings` (MDX) and `shelf`; `/work/[slug]` detail pages from `projects.ts`; a real `wins` section; RSS; contact form (Resend) or keep mailto.

Estimated total: **~2 working days for a faithful port**, +1–2 days for polish/extras.

---

## 11. Risks & gotchas

1. **Tailwind CDN → v4 visual drift.** The CDN runs v3 semantics. `rounded-xs`, `shadow-xs`, `backdrop-blur-xs`, and default ring widths changed. Budget one visual QA pass per breakpoint; diff against the legacy screenshots.
2. **Hydration mismatches.** Clock time, random cassette tilts, `localStorage` theme, and audio state must not render differently on server. Use mounted guards or render neutral placeholders.
3. **React Strict Mode double-effects.** Typewriter intervals and `AudioContext` creation will fire twice in dev — every effect needs a cleanup that cancels timers and does not create duplicate contexts.
4. **Autoplay policy.** The current site attempts sound on load; Chrome/Safari block it. Port must gate audio on a gesture or it will look broken/console-noisy.
5. **Hotlinked assets.** `garvitsingla.in` doodles/posters can disappear or hotlink-block. Download them, or better: rebuild the 4 posters as pure CSS/SVG (they already are CSS inside the card; only the modal images are external). Decide before Phase 2.
6. **Motion bundle size.** Import from `motion/react` (not legacy `framer-motion`), keep `AnimatePresence` scoped to the poster island, and use `LazyMotion` if the hero island exceeds budget.
7. **`!important` hover transform.** `.poster-card:hover` uses `!important`; translate it to `whileHover`/spring rather than copying the CSS, or it will fight Motion.
8. **No git history.** Initialize before touching files so the original design is recoverable.
9. **README is for Garvit.** Rewrite it as your own project documentation (setup, stack, structure, deploy).

---

## 12. Decisions (updated)

| # | Decision | Status |
|---|---|---|
| 1 | Notebook/scrapbook aesthetic | **Locked: keep 1:1.** Low risk — 90% is markup/CSS copy; the work is state + motion, not visual redesign |
| 2 | Tailwind version | **Locked: v4** |
| 3 | Posters/doodles/avatar | **Locked: local assets.** Paths wired with placeholders; you provide the files later |
| 4 | Pencil synth | **Locked: removed.** Your audio library, name TBD |
| 5 | Routing | **Locked: single scrolling page.** No `/work`/`/writings`/`/shelf` routes yet |
| 6 | Spell UI / beUI | **Locked: not used wholesale**; optional cherry-pick only (see §2b) |
| 7 | Analytics | Vercel Analytics, opt-in later |
| 8 | Deployment / repo name | Vercel, `hardeep-portfolio` (confirm) |

Still open: **audio library name/files**, final asset files, and whether to add a footer/contact block on the single page (currently there is no footer).

---

## 13. Definition of done

- No CDN Tailwind, no Google Fonts `@import`, no remote image hotlinks.
- Home page output is server-rendered; only clock, theme, hero animation, and poster gallery ship JS.
- All 9 features above behave identically (or better) at 320 / 375 / 768 / 1024 / 1440.
- No hydration warnings, no console errors, no leaked intervals or audio instances.
- Keyboard-only: nav → toggle → replay/mute → poster cards → dialog → close all operable with visible focus.
- `prefers-reduced-motion` renders the full name and stable layout with no looping motion.
- Lighthouse mobile ≥ 95 in all four categories; OG/sitemap/robots present.
- Legacy static site preserved on a `legacy` branch/tag.
