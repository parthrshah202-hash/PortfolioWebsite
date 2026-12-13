# Parth Shah — Portfolio Website

Personal portfolio for Parth Shah (`Computer Engineering Student | Backend, Data & AI Systems`), built as a single-page editorial Next.js site with light/dark warm themes, alternating section bands, an interactive 3D skill globe, paginated project cards, and lazy-loaded demo video modals.

**Live URL:** https://parthshahprofile.vercel.app

---

## Tech Stack

From `package.json`:

| Layer | Technology & Version |
|---|---|
| Framework | Next.js `16.2.9` (App Router) |
| UI Library | React `19.2.4`, React DOM `19.2.4` |
| Language | TypeScript `^5` |
| Styling | Tailwind CSS `^4` (`@tailwindcss/postcss` `^4`), `clsx` `^2.1.1`, `tailwind-merge` `^3.6.0` |
| Motion & Typewriter | Framer Motion `^12.40.0`, `react-simple-typewriter` `^5.0.1` |
| Icons | `lucide-react` `^1.18.0`, Simple Icons via `cdn.simpleicons.org` |
| Image Optimization | `next/image` with `sharp` `^0.35.1` |
| Linting | ESLint `^9` (`eslint-config-next` `16.2.9`) |

---

## Sections & Features

- **Navigation (`Navbar`)**: Sticky header, smooth scrolling, `IntersectionObserver` active-section highlight, pre-paint `.dark-mode` toggle (warm ivory `#F5F1E9` / espresso `#1C1917`, terracotta `#B76543` / `#D18461`), skip link, and keyboard-accessible mobile drawer (`Escape` closes and restores focus).
- **Hero**: ~60/40 desktop split with availability ribbon, name, headline, reduced-motion-safe typewriter, CTAs (`View Projects`, `Download Resume`, `Let's Talk`), and a 5-layer CSS 3D breakout arch portrait (`avatar.webp` with `profile.png` fallback).
- **About**: Concise single-paragraph introduction on a warm sand band (`bg-sand`).
- **Skills & 3D Globe**: 5 skill categories (21 skills) alongside a lazy-loaded custom DOM + `<canvas>` wireframe globe (no Three.js) with curved terracotta connection arcs, pointer drag-to-rotate, category highlight filtering, off-screen `IntersectionObserver` pause, and `prefers-reduced-motion` support.
- **Projects**: 2×2 desktop / 1-column mobile grid with 4-per-page arrow, keyboard (`ArrowLeft` / `ArrowRight`), and touch-swipe pagination (`01–04 / 06`), stable grid height across pages, `next/image` screenshots with theme fallbacks, and an accessible portal `<video>` modal (lazy-loaded on click, closes via `X`, `Escape`, or backdrop click, restores focus).
- **Experience**: Horizontal clickable timeline (`PICT ACM Student Chapter`, `TEDxPICT`) with a shared detail panel, arrow-key navigation, and horizontal scroll on mobile.
- **Education**: Compact card (`Pune Institute of Computer Technology`, `B.Tech, Computer Engineering`, `2025–2029`, `CGPA 9.85/10`).
- **Achievements & Certifications**: Two-column split (6 achievements left, 4 certifications right; stacked on mobile) with optional external credential links.
- **Contact & Footer**: 3-column contact cards (Email, GitHub, LinkedIn) and minimal footer (`Designed & built by Parth Shah · 2026`).
- **Dividers & Accessibility**: Full-width seam-aligned `SectionDivider` (`────────○────────◎────────○────────`) with a single traveling pulse dot (skipped under `prefers-reduced-motion`), Lora serif headings, Inter body text, and JetBrains Mono metadata.

---

## Folder Structure

```text
├── public/
│   ├── avatar.webp                 # Hero transparent portrait cutout
│   ├── profile.png                 # Fallback portrait image
│   ├── images/
│   │   ├── og-image.png            # 1200x630 OpenGraph & Twitter card image
│   │   └── projects/               # Project dashboard screenshots
│   ├── resume/                     # Parth_Shah_Resume.pdf
│   └── videos/                     # Compressed MP4 project demo clips
├── src/
│   ├── app/                        # layout.tsx, page.tsx, globals.css, metadata.ts, robots.ts, sitemap.ts, icons
│   ├── components/
│   │   ├── layout/                 # Navbar, Footer, PageContainer
│   │   ├── motion/                 # FadeInSection
│   │   ├── sections/               # Hero (+ HeroPortrait), About, Skills (+ SkillGlobe, SkillGroup),
│   │   │                           # Projects (+ ProjectEntry, ProjectVideoModal), Experience,
│   │   │                           # Education, Achievements, Contact
│   │   └── ui/                     # LinkButton, SectionDivider, SectionHeading, StatusBadge, Tag
│   ├── content/                    # site.ts, skills.ts, projects.ts, experience.ts, achievements.ts
│   ├── lib/                        # motion.ts, utils.ts
│   └── types/                      # content.ts (TypeScript interfaces)
├── next.config.ts
├── tailwind.config.ts
└── package.json
```

---

## Running Locally

```bash
npm ci          # install dependencies from package-lock.json
npm run dev     # start local development server
npm run lint    # run ESLint
npm run build   # create production build
npm run start   # serve the production build locally
```

---

## Updating Content

### Content Data (`src/content/`)
- `src/content/site.ts` — Name, headline/role (shared with page `<title>` and OG/Twitter metadata), availability ribbon, typewriter lines, About bio, email, and GitHub/LinkedIn URLs.
- `src/content/skills.ts` — Categories, skill names, and optional short `globeLabel` strings (keep total skills ≤ 25 for globe legibility).
- `src/content/projects.ts` — Project entries (`id`, `title`, `status`, `description`, `highlight`, `stack`, `thumbnail`, `videoUrl`, `links`). Array order controls pagination order; arrows hide automatically when there are 4 or fewer projects.
- `src/content/experience.ts` — `experience` timeline entries (oldest first; last item selected by default) and the `education` card data.
- `src/content/achievements.ts` — Items split by `category: "achievement" | "certification"` with optional `link` URLs (rows without `link` show no link icon).

### Multi-File Updates
- **Adding a skill with an icon**: Add `{ name, globeLabel? }` in `src/content/skills.ts`, then add its Simple Icons slug to `explicitMap` or `commonSlugs` (and `DARK_INVERT_PREFIXES` if the SVG is dark) in `src/components/ui/Tag.tsx`. Skills without a mapped slug render cleanly as text-only badges.
- **Adding project thumbnails or demo videos**: Place the image in `public/images/projects/` or the compressed MP4 in `public/videos/`, then set `thumbnail` or `videoUrl` on that project in `src/content/projects.ts`.
- **Replacing the resume PDF**: Overwrite `public/resume/Parth_Shah_Resume.pdf` to keep links unchanged, or update `href` in `src/components/sections/Hero/Hero.tsx` if renaming the file.
- **Changing the canonical domain**: Update `SITE_URL` / `baseUrl` in `src/app/metadata.ts`, `src/app/robots.ts`, `src/app/sitemap.ts`, and `README.md`.
- **Changing theme colors or tokens**: Update CSS variables in `src/app/globals.css` (`:root` and `.dark-mode`), register any new tokens in `tailwind.config.ts`, and update the matching `stoneRgb` / `accentRgb` values in `src/components/sections/Skills/SkillGlobe.tsx`.
- **Changing Contact display handles**: Update profile URLs in `src/content/site.ts` and visible card labels in `src/components/sections/Contact/Contact.tsx`.

---

## Deployment

`next.config.ts` uses default Next.js configuration and `src/app/metadata.ts`, `src/app/robots.ts`, and `src/app/sitemap.ts` configure canonical metadata for `https://parthshahprofile.vercel.app`. No `vercel.json` or CI/CD workflow file is committed in this repository; hosting and branch auto-deployment settings are managed externally on Vercel.
