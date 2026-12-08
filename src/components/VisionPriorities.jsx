import { VISION_PILLARS } from '../data/profileData';
import { Reveal, SectionHeader } from './SectionHeader';

export function VisionPriorities() {
  return (
    <section className="section section--ivory" id="vision">
      <div className="container">
        <SectionHeader
          eyebrow="Development Vision"
          title="Priority Focus: Education, Healthcare & Civic Growth"
          subtitle="A people-first roadmap for Sadashivpet and Sangareddy—prioritizing accessible public schooling, preventive healthcare, clean drinking water, and dignified civic infrastructure."
        />

        <div className="vision-grid">
          {VISION_PILLARS.map((pillar) => (
            <Reveal as="article" className="vision-card" key={pillar.number}>
              <div className="vision-card__top">
                <span className="vision-card__num">{pillar.number}</span>
                <span className="vision-card__badge">{pillar.badge}</span>
              </div>
              <h3 className="vision-card__title">{pillar.title}</h3>
              <p className="vision-card__summary">{pillar.summary}</p>
              <ul className="vision-card__list">
                {pillar.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
