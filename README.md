# Sri Pulimamidi Raju (PMR) — Personal Leadership Portfolio

A modern, multi-page responsive **React + Vite** leadership portfolio presenting the early life, Vision for Education & Healthcare, Mudiraj Sangam community leadership, GSAP ScrollTrigger horizontal journey timeline, humanitarian philanthropy, cultural & interfaith harmony, regional identity, authentic photo gallery, verified press coverage, and dedicated Developers & Copyright pages for **Sri Pulimamidi Raju**.

## Multi-Page Routes & Structure

- `/` — **Home**: Preloader text animation, Hero portrait & introduction, scroll-triggered Impact Metrics, and page navigation hub.
- `/about` — **About & Leadership**: Pathakeri roots (Dec 15, 1980), Zilla Parishad Boys’ High School (1995–96), PMR Developer Infrastructure, Biodata Specifications, and Mudiraj Sangam / Five-Constituency District Leadership.
- `/vision` — **Vision & Priorities**: Dedicated priorities for **Education**, the **Health Sector**, and regional civic infrastructure.
- `/journey` — **Journey Timeline**: GSAP ScrollTrigger horizontal scrub timeline (1995–2026) with clean typographic milestones and interactive year scrubber.
- `/service` — **Social Service & Harmony**: Humanitarian seva (Govt. Hospital water plant, 30–40 village borewells, permanent Annadanam, Kambala wedding hall, disability autos, Vaikuntha chariots, memorial arches, COVID-19 aid), Cultural & Interfaith Harmony (54-ft Maddikunta Hanuman statue, ₹1 Cr temple preservation, 10 village mosques, church support), and Sadashivpet–Sangareddy regional schematic.
- `/gallery` — **Photo Gallery**: Filterable masonry gallery with keyboard-accessible lightbox.
- `/media` — **Media & Social**: Reverse-chronological press coverage plus Instagram and Facebook channels.
- `/contact` — **Connect**: Direct connect with Sri Pulimamidi Raju (`8317671751` / `+91 83176 71751`) and Guru Nagar Colony, Sadashivpet camp office details.
- `/developers` — **Developers, Design & Research**: Dedicated credits page for Lead Developer Venkat Asrith and Website Designer, Research & Author Sunny Pendela.
- `/copyright` — **Copyright & Attribution**: Official copyright notice, authentic photography attribution, and editorial standards.
- `*` — **404 Page Not Found**: In-app `NotFound` component and static `public/404.html` fallback.

## Key Engineering Highlights & Removal of AI-Slop Patterns

- **Clean Editorial Horizontal Timeline:** Removed redundant time/badge tags and repetitive vertical AI-slop cards in favor of a pinned GSAP `ScrollTrigger` horizontal rail with interactive year-scrubber controls.
- **No Unwanted Boilerplate or Clutter:** Removed floating card-corner pill tags over photos, generic contact forms, social links from the Contact page, YouTube links, and unverified dossier/legal badges.
- **Preserved Saffron & Ivory Design System:** Warm Ivory (`#FFF9EF`), Pure White (`#FFFFFF`), Soft Gold (`#C9A45C`), Light Beige (`#F4EBDD`), Charcoal (`#252525`), and Deep Saffron (`#D97706`).
- **Portrait Branding & SEO:** Circular portrait tab favicon (`public/assets/icons/favicon.png`), navbar portrait avatar, expanded `<meta name="keywords">`, and JSON-LD `Person` schema.

## Setup & Deployment

```bash
npm install
npm run dev       # Local development server
npm run build     # Production bundle into dist/
npm run preview   # Preview production build
```

### GitHub Actions CI & Pages Deployment
- `.github/workflows/ci.yml` — Runs `npm ci`, `npm run build`, and verifies `dist/` output on pushes and pull requests to `main`.
- `.github/workflows/deploy-pages.yml` — Builds and deploys `dist/` to GitHub Pages on pushes to `main` or manual dispatch.

## Credits

- **Lead Developer:** [Venkat Asrith](https://www.linkedin.com/in/venkatasrith)
- **Website Designer, Research & Author:** [Sunny Pendela](https://www.linkedin.com/in/sunny-pendela/)
