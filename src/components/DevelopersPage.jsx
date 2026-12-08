import { DEVELOPER_CREDITS } from '../data/profileData';
import { Reveal, SectionHeader } from './SectionHeader';

const TECH_PILLARS = [
  {
    title: 'Modular React 18 & Vite 6 Architecture',
    detail:
      'Engineered with React 18, Vite 6, structured data separation, and client-side multi-page routing for fast, smooth navigation across devices.',
  },
  {
    title: 'GSAP ScrollTrigger & Typography Motion',
    detail:
      'Features a warm-ivory preloader, word-level headline reveals, scroll-triggered numeric counters, and a pinned horizontal chronology rail.',
  },
  {
    title: 'UI/UX Design & Responsive Precision',
    detail:
      'Designed with a refined saffron-and-ivory palette, 25 locally curated WebP photographs, portrait favicon, custom NH-65 regional SVG schematic, and zero horizontal overflow across viewports.',
  },
  {
    title: 'SEO Sitemap & Automated CI/CD',
    detail:
      'Includes a complete XML sitemap mapping Pulimamidi Raju, Sadashivpet, and Sangareddy routes, JSON-LD Person metadata, custom 404 handling, and GitHub Actions deployment.',
  },
];

export function DevelopersPage({ onNavigate }) {
  const { leadDeveloper, researcher } = DEVELOPER_CREDITS;

  return (
    <section className="section section--ivory page-section" id="developers">
      <div className="container">
        <SectionHeader
          center
          eyebrow="Engineering, Design & Research"
          title="Developers, Design & Editorial Credits"
          subtitle="Built with modern frontend craftsmanship, dedicated website design, verified public-record research, and authentic regional storytelling for Sri Pulimamidi Raju."
        />

        <div className="team-grid">
          <Reveal as="article" className="team-card">
            <span className="team-card__role">{leadDeveloper.role}</span>
            <h3 className="team-card__name">{leadDeveloper.name}</h3>
            <p className="team-card__stack">{leadDeveloper.stack}</p>
            <p className="team-card__bio">{leadDeveloper.bio}</p>
            <a
              className="btn btn--primary"
              href={leadDeveloper.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Connect on LinkedIn &rarr;
            </a>
          </Reveal>

          <Reveal as="article" className="team-card">
            <span className="team-card__role">{researcher.role}</span>
            <h3 className="team-card__name">{researcher.name}</h3>
            <p className="team-card__stack">{researcher.stack}</p>
            <p className="team-card__bio">{researcher.bio}</p>
            <a
              className="btn btn--secondary"
              href={researcher.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Connect on LinkedIn &rarr;
            </a>
          </Reveal>
        </div>

        <Reveal className="tech-panel">
          <h3 className="tech-panel__title">Platform Architecture &amp; Engineering Standards</h3>
          <div className="tech-grid">
            {TECH_PILLARS.map((item) => (
              <div className="tech-item" key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
          <div className="tech-panel__actions">
            <a
              href="/copyright"
              className="btn btn--secondary"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/copyright');
              }}
            >
              View Copyright &amp; Attribution &rarr;
            </a>
            <a
              href="/"
              className="btn btn--primary"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
            >
              Back to Home
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
