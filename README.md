# Sri Pulimamidi Raju (PMR) — Personal Leadership Portfolio (React + Vite)

A modern, responsive React application presenting the public profile, community service, chronological journey, regional connection to Sadashivpet and Sangareddy, authentic photo archive, and verified media coverage of **Sri Pulimamidi Raju**.

## Project Structure

```text
pulimamidi-raju/
├── index.html                        # Vite HTML entry point (SEO, Open Graph, Google Fonts)
├── package.json                      # React 18 + Vite 6 dependencies & scripts
├── vite.config.js                    # Vite React configuration
├── README.md                         # Documentation & setup instructions
├── public/
│   ├── 404.html                      # Custom static 404 fallback page
│   ├── robots.txt                    # Search engine crawler instructions
│   ├── sitemap.xml                   # XML sitemap (update canonical domain before deploy)
│   └── assets/
│       ├── icons/
│       │   ├── favicon.svg           # Saffron & gold PR monogram favicon
│       │   └── lotus-divider.svg     # Subtle editorial section divider
│       └── images/                   # 25 optimized WebP photographs
└── src/
    ├── main.jsx                      # React root mount
    ├── App.jsx                       # Section composition & active nav observer
    ├── styles/
    │   └── global.css                # Saffron-ivory design tokens, layouts & responsiveness
    ├── data/
    │   └── profileData.js            # Chronologically & reverse-chronologically sorted data
    ├── hooks/
    │   └── useRevealOnScroll.js      # Reusable IntersectionObserver scroll reveal hook
    └── components/
        ├── Icons.jsx                 # Reusable SVG icons
        ├── SectionHeader.jsx         # Shared Reveal wrapper & editorial section header
        ├── Navbar.jsx                # Sticky transparent-to-ivory navbar & mobile drawer
        ├── Hero.jsx                  # Hero portrait & introduction
        ├── About.jsx                 # Personal profile & biographical overview
        ├── Journey.jsx               # Chronological timeline (1995–2026)
        ├── PublicEngagement.jsx      # Community service & PMR Foundation activities
        ├── RegionalIdentity.jsx      # Sadashivpet & Sangareddy corridor schematic & photos
        ├── PhotoGallery.jsx          # Filterable masonry-style photo archive
        ├── Lightbox.jsx              # Keyboard-accessible photograph lightbox
        ├── MediaNews.jsx             # Verified English & Telugu press coverage (newest first)
        ├── SocialPresence.jsx        # Verified Facebook, YouTube & news channels
        ├── ContactSection.jsx        # Sadashivpet camp office details & enquiry composer
        └── Footer.jsx                # Minimal editorial footer
```

## Setup & Deployment

### Development
```bash
npm install
npm run dev
```

### Production Build
```bash
npm run build
npm run preview
```
Deploy the generated `dist/` folder directly to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, or Nginx/Apache). Before publishing, replace the placeholder canonical URL `https://pulimamidiraju.in/` in `index.html`, `public/robots.txt`, and `public/sitemap.xml` with your live domain.

## Verified Social & Media Sources

- **Facebook Profile:** https://www.facebook.com/profile.php?id=100083814886649
- **YouTube Regional Coverage:** https://www.youtube.com/watch?v=jOSoOw4CUhw, https://www.youtube.com/watch?v=8wya1qaEink
- **Telangana Today (Apr 13, 2024):** https://telanganatoday.com/bjp-leader-joins-congress-in-sangareddy
- **The New Indian Express (Apr 14, 2024):** https://www.newindianexpress.com/states/telangana/2024/Apr/14/telangana-bjp-leader-joins-congress
- **Deccan Chronicle (Sep 12, 2023):** https://www.deccanchronicle.com/nation/politics/120923/union-mos-says-mudiraj-voters-will-help-bjp-win.html
- **NewsPage (Oct–Dec 2026):** https://www.newspage.co.in/2026/12/sangareddy-leader-pulimamidi-raju-today-news-updates.html
- **Aadab Hyderabad (Nov 8, 2026):** https://aadabhyderabad.in/pulimamidi-raju-diwali-lakshmi-puja-sadashivapet/

> **Note on Instagram & X (Twitter):** No public Instagram or X handle could be independently verified from public web search indexes without login access, so unverified handles were omitted rather than guessed.
