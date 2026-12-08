import { HOME_HIGHLIGHTS } from '../data/profileData';
import { Reveal, SectionHeader } from './SectionHeader';

export function HomeHighlights({ onNavigate }) {
  return (
    <section className="section section--ivory" id="explore">
      <div className="container">
        <SectionHeader
          center
          eyebrow="Explore Portfolio"
          title="Navigate Every Chapter"
          subtitle="Explore Sri Pulimamidi Raju’s profile, development priorities in education and healthcare, horizontal journey timeline, humanitarian service, photo archive, and verified media."
        />

        <div className="highlights-grid">
          {HOME_HIGHLIGHTS.map((item) => (
            <Reveal as="article" className="highlight-card" key={item.path}>
              <h3 className="highlight-card__title">{item.title}</h3>
              <p className="highlight-card__summary">{item.summary}</p>
              <a
                href={item.path}
                className="highlight-card__cta"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.path);
                }}
              >
                {item.cta} &rarr;
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
