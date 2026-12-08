# Sri Pulimamidi Raju (PMR) — Personal Leadership Portfolio

A modern, responsive **React + Vite** leadership portfolio presenting the early life, Vision for Education & Healthcare, Mudiraj Sangam community leadership, GSAP ScrollTrigger horizontal journey timeline, humanitarian philanthropy, cultural & interfaith harmony, regional connection to Sadashivpet and Sangareddy, authentic photo gallery, and verified press coverage of **Sri Pulimamidi Raju**.

## Key Features & Architecture

1. **Preserved Saffron & Ivory Visual Identity**
   - Uses Warm Ivory (`#FFF9EF`), Pure White (`#FFFFFF`), Soft Gold (`#C9A45C`), Light Beige (`#F4EBDD`), Charcoal (`#252525`), and restrained Deep Saffron (`#D97706` / `#F59E0B`).
   - Portrait-based circular tab favicon (`public/assets/icons/favicon.png` & `apple-touch-icon.png`) and circular portrait avatar in the navigation bar.

2. **GSAP Loading & Scroll-Triggered Animations**
   - **Preloader Curtain (`Preloader.jsx`)**: Warm-ivory intro curtain with word-by-word reveal and progress sweep, respecting `prefers-reduced-motion`.
   - **Scroll-Triggered Text & Metric Animations (`AnimatedText.jsx`, `ImpactMetrics.jsx`)**: Word-level headline reveals and animated regional impact counters (`30–40` villages, `54 ft` Maddikunta Hanuman landmark, `₹1 Cr+` temple preservation, `10` village mosques, `8` Vaikuntha chariots).
   - **GSAP ScrollTrigger Horizontal Timeline (`Journey.jsx`)**: Replaces generic vertical card stacks with a pinned horizontal scrub timeline on desktop (`>= 900px`), interactive year-scrubber pills, Prev/Next buttons, and a touch-friendly horizontal scroll-snap track on mobile.
   - **Reading Progress & Back-to-Top (`ScrollProgress.jsx`)**: Hairline saffron-gold scroll progress bar and smooth return-to-top button.

3. **Dedicated Separate Sections**
   - **Hero (`Hero.jsx`)** — Portrait, Sadashivpet/Sangareddy identity, quick facts, and CTAs.
   - **About & Biodata (`About.jsx`)** — Pathakeri roots (Dec 15, 1980), Zilla Parishad Boys' High School (1995–96), PMR Developer Infrastructure, and structured biodata specs.
   - **Vision & Priorities (`VisionPriorities.jsx`)** — Dedicated focus on **Education** and the **Health Sector**, alongside regional civic infrastructure.
   - **Mudiraj Sangam Leadership (`CommunityLeadership.jsx`)** — 2021 Sangareddy District President & Five-Constituency Mudiraj Sangham mandate, trust, advocacy, and unity pillars.
   - **Horizontal Journey (`Journey.jsx`)** — Scroll-triggered chronological milestones (1995–2026).
   - **Philanthropy & Social Service (`Philanthropy.jsx`)** — Government Hospital water plant, 30–40 village borewells, permanent Annadanam facility, Kambala wedding hall, disability autos, maternal care, Vaikuntha chariots, memorial arches, and COVID-19 relief.
   - **Cultural & Interfaith Harmony (`CulturalHarmony.jsx`)** — 54-ft Maddikunta Hanuman landmark, ₹1 Cr Hindu temple preservation, Chhatrapati Shivaji Maharaj statue donation, 10 village mosques, and church support.
   - **Regional Identity (`RegionalIdentity.jsx`)** — Custom NH-65 corridor schematic for Pathakeri, Sadashivpet, Maddikunta, Kambala, and Sangareddy.
   - **Filterable Photo Gallery & Keyboard Lightbox (`PhotoGallery.jsx`, `Lightbox.jsx`)** — Authentic WebP photographs.
   - **Verified Media Coverage (`MediaNews.jsx`)** — Reverse-chronological press reports (NewsPage, Aadab Hyderabad, Telangana Today).
   - **Social Presence & Contact (`SocialPresence.jsx`, `ContactSection.jsx`)** — Instagram and Facebook integration (YouTube removed per request), plus Guru Nagar Colony Sadashivpet office details and community note composer.
   - **404 Route & Fallback (`NotFound.jsx`, `public/404.html`)** — In-app 404 handler and static fallback page.

4. **Removal of Generic AI-Slop Patterns & Tags**
   - Removed all placeholder/generic boilerplate tags, unverified ECI/legal dossier badges (`Zero Criminal Cases`, `MyNeta`, `The Leaders Page` footer links), and repetitive vertical timeline card stacks.
   - Replaced stock imagery with 25 locally optimized, verified `.webp` photographs of Sri Pulimamidi Raju and regional events.
   - Every factual claim, date, and external press URL is traced to verified regional sources.

## Setup & Deployment

```bash
npm install
npm run dev       # Local development server
npm run build     # Production bundle into dist/
npm run preview   # Preview production build
```

Deploy `dist/` to Netlify, Vercel, Cloudflare Pages, or Nginx/Apache. Update the placeholder canonical URL `https://pulimamidiraju.in/` in `index.html`, `public/robots.txt`, and `public/sitemap.xml` before publishing. If Sri Pulimamidi Raju’s exact Instagram `@username` is supplied, update `INSTAGRAM_URL` in `src/data/profileData.js`.

### GitHub Actions CI & Pages Deployment
- `.github/workflows/ci.yml` — Runs `npm ci`, `npm run build`, and verifies critical `dist/` artifacts on pushes and pull requests to `main`.
- `.github/workflows/deploy-pages.yml` — Builds and deploys the production `dist/` bundle to GitHub Pages on pushes to `main` or manual dispatch.

## Credits

- **Lead Developer (MERN Stack Architecture & Engineering):** [Venkat Asrith](https://www.linkedin.com/in/venkatasrith)
- **Research & Content Verification:** [Sunny Pendela](https://www.linkedin.com/in/sunny-pendela/)
