# Parth Shah: Portfolio 2.0, Final Blueprint

Date: 13 December 2026. Replaces the earlier blueprint. Informed by the Antigravity read-only audit.
Live URL: https://parthshahprofile.vercel.app

## 1. Ground rules

- Single page. No per-project pages. Architecture and decisions live in each repo's README.
- Warm, editorial, content first. No particles, neon, glow or heavy gradients.
- Responsive, no horizontal overflow, touch and keyboard friendly, respects `prefers-reduced-motion`.
- Stack stays: Next.js, React, TypeScript, Tailwind. No Three.js. Minimal new dependencies.
- Only real, defensible content.
- Work on a `redesign` branch. `main` auto-deploys.

## 2. Theme

| Token | Light | Dark |
|---|---|---|
| Background | #F5F1E9 | #1C1917 |
| Text | #28231F | #F5F1E9 |
| Secondary text | #716B62 | #B5ADA3 |
| Accent, large | #B76543 | #D18461 |
| Accent, small text | #A0522F | #D18461 |

Serif headings (Lora), sans-serif body (Inter). Theme is applied before first paint.

## 3. Sections, in order

**Navigation.** Sticky, smooth scroll, active section, theme toggle, compact mobile menu, skip link.
Links: About, Skills, Projects, Experience, Achievements, Contact. Education has no link of its own.

**Hero.** About 60/40. Availability ribbon, name, headline, typewriter, three buttons
(View Projects, Download Resume, Let's Talk). Use the same headline in the page title and social metadata.
- Headline: Computer Engineering Student | Backend, Data & AI Systems
- Typewriter: Building backend systems. / Working with data pipelines. / Exploring AI applications. / Solving problems with code.
- Avatar: pre-rendered transparent image, shoulder-up, no frame, slight float or cursor tilt.
  Keep a good photo as the fallback.

**About.** One short, specific paragraph (rewrite the current one). No diagrams or workflow cards.

**Skills.** List about 60%, globe about 40%.
- Categories: Programming Languages; Backend & Databases; Data Engineering & Analytics;
  AI & Machine Learning; Tools & Platforms.
- Remove LeetCode and HackerRank from skills.
- Globe: custom DOM tag cloud, lazy-loaded, max 25 labels, short labels for long names,
  drag to rotate, faded back labels, highlights the selected category, pauses off screen.
  Simplified on mobile.

**Projects.** 2x2 grid, one column on mobile.
- Arrows move four at a time, with "01–04 / 06" indicator, swipe and arrow keys.
  Arrows hidden at four or fewer. Grid height stays stable.
- Card: thumbnail, status, name, 1–2 line description, one technical highlight, stack,
  GitHub, live demo.
- No video yet: static thumbnail, no play icon. No link yet: no button.
- Video modal: close by X, Escape or outside click; focus returns to the card;
  no autoplay with sound; video loads only when opened.
- Videos: H.264 MP4, 720p, 30–45 s, captions or on-screen text, 3 MB or less each,
  stored in `public/videos/`.
- Adding a project means adding one data entry.

**Experience.** Horizontal clickable timeline with one detail panel, scrollable on mobile.
Entries: PASC (Sep 2025 – Present), TEDxPICT (Jul 2026 – Present).
No "Independent Engineer" entry.

**Education.** One compact card: B.Tech Computer Engineering, PICT, 2025–2029, current CGPA.
HSC is dropped.

**Achievements and Certifications.** Split screen, compact rows (name, issuer, year, link), stacked on mobile.
- Add: HireHustle win at Pulzion, Oracle Agentic AI Certified Foundations Associate.
- Use current, verified LeetCode figures, matching the resume.
- A row without a proof link shows no link.

**Contact.** Keep three columns. Show "Parth Shah" as the LinkedIn label.

**Footer.** Designed & built by Parth Shah · 2026

## 4. Build order

Each phase must leave the site working.

1. **Foundation and fixes.** Theme tokens and dark variant, theme flash, navigation and accessibility,
   footer, contact label, typos, `metadataBase`, robots and sitemap domain, real 1200x630 social image,
   redacted resume, remove old resumes, workflow diagram, particle background and unused files.
2. **Projects.** Data schema, 2x2 grid, pagination, video modal with fallbacks.
3. **Experience, Education, Achievements.**
4. **Skills and globe.**
5. **Hero and avatar.**

After each phase: run the build, check mobile width, both themes and keyboard use.

## 5. Assets and content to provide

- [ ] Transparent avatar, about 900x900, 250 KB or less
- [ ] Project thumbnails, 1280x720, 150 KB or less
- [ ] Project videos
- [ ] Social image, 1200x630
- [ ] Public resume without phone number
- [ ] One technical highlight per project
- [ ] Project order (first four are what most visitors see)
- [ ] Credential links
- [ ] About paragraph

## 6. Check before launch

- [ ] Every live demo link opens, including `synapssync.streamlit.app` (check the spelling)
- [ ] Every featured README has the architecture and key decisions
- [ ] Site and resume agree on dates and numbers
- [ ] You can explain the code of every featured project
