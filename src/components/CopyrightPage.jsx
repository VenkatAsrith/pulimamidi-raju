import { CONTACT_INFO, DEVELOPER_CREDITS } from '../data/profileData';
import { Reveal, SectionHeader } from './SectionHeader';

export function CopyrightPage({ onNavigate }) {
  return (
    <section className="section section--white page-section" id="copyright">
      <div className="container">
        <SectionHeader
          center
          eyebrow="Legal & Attribution"
          title="Copyright & Public Information Notice"
          subtitle="Ownership, authentic photography attribution, editorial research standards, and technical credits for the official portfolio of Sri Pulimamidi Raju (PMR)."
        />

        <div className="legal-stack">
          <Reveal className="legal-card">
            <h3>1. Copyright Ownership</h3>
            <p>
              &copy; 2026 <strong>{CONTACT_INFO.name}</strong>, Sadashivpet, Sangareddy District, Telangana. All Rights Reserved. All original editorial text, page layouts, custom SVG schematics, and curated visual compositions on this website are protected under applicable copyright laws.
            </p>
          </Reveal>

          <Reveal className="legal-card">
            <h3>2. Authentic Photography &amp; Regional Press Attribution</h3>
            <p>
              Portraits and public-event photographs featured across this platform depict real public, cultural, and community moments connected to Sri Pulimamidi Raju across Sadashivpet and Sangareddy. External press links direct readers to original regional and national publications including <em>Telangana Today</em>, <em>The New Indian Express</em>, <em>Aadab Hyderabad</em>, and <em>NewsPage</em>.
            </p>
          </Reveal>

          <Reveal className="legal-card">
            <h3>3. Website Design, Research &amp; Editorial Integrity</h3>
            <p>
              Biographical milestones, community leadership roles, and social initiatives presented on this site are authored and verified from publicly documented records. Website design, research, and authoring by{' '}
              <a
                href={DEVELOPER_CREDITS.researcher.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {DEVELOPER_CREDITS.researcher.name}
              </a>
              .
            </p>
          </Reveal>

          <Reveal className="legal-card">
            <h3>4. Engineering &amp; Office Contact</h3>
            <p>
              Engineered by Lead Developer{' '}
              <a
                href={DEVELOPER_CREDITS.leadDeveloper.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {DEVELOPER_CREDITS.leadDeveloper.name}
              </a>
              . For official enquiries regarding public programmes or content updates, please contact the Sadashivpet camp office at{' '}
              <a href={CONTACT_INFO.phoneHref}>{CONTACT_INFO.phoneDisplay}</a> ({CONTACT_INFO.address}).
            </p>
          </Reveal>

          <div className="legal-actions">
            <a
              href="/developers"
              className="btn btn--secondary"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/developers');
              }}
            >
              Meet the Developers &amp; Research Team &rarr;
            </a>
            <a
              href="/"
              className="btn btn--primary"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
            >
              Return Home
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
