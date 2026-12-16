# Hardeep Dilip Shetty — Portfolio

My personal portfolio site: a fast, accessible single-page site built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4. It covers my experience, selected projects, open-source work, background, and writing.

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-087ea4?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://hds-portfolio-website.vercel.app)

**[Live site →](https://hds-portfolio-website.vercel.app)**

![Portfolio home page](public/previews/home.jpg)

## About

I am a software engineer based in Manipal, India. I build reliable backends, applied AI tools, and clean web apps. This site is where I keep that work in one place: a short resume-style timeline, the projects I care about, the open-source I contribute to, and my writing.

- **Email:** [hardeep.d.shetty@gmail.com](mailto:hardeep.d.shetty@gmail.com)
- **GitHub:** [@Dashetty](https://github.com/Dashetty)
- **LinkedIn:** [hardeep-shetty](https://www.linkedin.com/in/hardeep-shetty-aa5587396)
- **Blog:** [Skald by Dash](https://skaldbydash.pages.dev/)
- **Resume:** [PDF](public/HARDEEP_DILIP_SHETTY_Resume.pdf)

## What's on the page

| Section | What it shows |
| --- | --- |
| Hero | Name, role, portrait, and links to resume, email, GitHub, LinkedIn, and blog |
| Stack band | Scrolling band of the languages, frameworks, and tools I work with |
| Experience | Roles and internships with the work I actually did in each |
| Work | Selected projects with stack, focus, and result for each |
| Open source | Repositories I have contributed to or published |
| Background | Education and certifications |
| Writing | Latest posts from my blog |

## Highlights

- **Content lives in data, not markup.** Every section reads from `src/content/site.ts` and `src/content/projects.ts`, so updating the site means editing a typed object.
- **Floating pill navigation.** A dock-style header that tracks the section you are reading, plus a compact dock on mobile.
- **Live IST clock.** The header shows the current time in Indian Standard Time.
- **Link previews on hover.** Project and blog links show a screenshot preview on hover on desktop.
- **Motion with restraint.** Small reveal, marquee, and morph animations built on `motion`, with reduced-motion support.
- **Self-hosted fonts.** Nohemi, Inter, and JetBrains Mono are served from the app, so there are no third-party font requests.
- **Copy email in one click.** The footer copies my address to the clipboard instead of opening a mail client.
- **Web Analytics.** Page views are measured with `@vercel/analytics`, which needs no cookie banner.

## Tech stack

- **Framework:** Next.js 16 (App Router, Turbopack, Cache Components)
- **UI:** React 19, TypeScript, Tailwind CSS v4
- **Animation:** Motion (`motion/react`)
- **Icons:** Lucide
- **Analytics:** Vercel Web Analytics
- **Deployment:** Vercel

## Project structure

```
src/
├── app/                  # App Router entry: layout, page, global styles, fonts
├── components/
│   ├── hero/             # Hero section and role morph
│   ├── experience/       # Experience and background sections
│   ├── projects/         # Work and open-source sections
│   ├── site/             # Header, footer, IST clock, writing, stack band
│   ├── motion/           # Marquee, dock, text morph
│   └── ui/               # Reveal, highlighted text, link preview, tape
├── content/              # site.ts and projects.ts — all copy and data
├── lib/                  # Utilities, easing, motion presets
└── fonts.ts              # Font configuration
public/                   # Portrait, resume, posters, and link previews
```

## Running locally

You need Node.js 20 or newer and pnpm.

```bash
# install dependencies
pnpm install

# start the dev server on http://localhost:3000
pnpm dev

# production build and serve
pnpm build
pnpm start

# lint
pnpm lint
```

## Editing content

- `src/content/site.ts` — name, role, contact links, nav items, experience, skills, and education.
- `src/content/projects.ts` — project cards: title, summary, chips, stack, and links.
- `src/app/globals.css` — colors, spacing, and theme tokens.
- `public/` — portrait, resume PDF, and hover preview images.

## Analytics

Page views are collected with Vercel Web Analytics. The `<Analytics />` component is mounted in `src/app/layout.tsx`, and data appears in the Vercel dashboard under the project's **Analytics** tab. It only reports on Vercel deployments; locally it stays silent.

## Deployment

The site deploys to Vercel on every push to `main`. Any host that supports Next.js works too: run `pnpm build` and serve the result with `pnpm start`.
