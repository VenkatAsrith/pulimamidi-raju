import { PUBLIC_ACTIVITIES } from '../data/profileData';
import { Reveal, SectionHeader } from './SectionHeader';

export function PublicEngagement() {
  return (
    <section className="section section--white" id="engagement">
      <div className="container">
        <SectionHeader
          eyebrow="Public Activities"
          title="Service, Community & Cultural Stewardship"
          subtitle="Documented grassroots initiatives led directly and through the PMR Foundation across Sadashivpet and Sangareddy district."
        />

        <div className="cards-grid">
          {PUBLIC_ACTIVITIES.map((activity) => (
            <Reveal as="article" className="engage-card" key={activity.title}>
              <div className="engage-card__media">
                <img
                  src={activity.image}
                  alt={activity.alt}
                  width={activity.width}
                  height={activity.height}
                  loading="lazy"
                />
                <span className="engage-card__tag">{activity.tag}</span>
              </div>
              <div className="engage-card__body">
                <h3 className="engage-card__title">{activity.title}</h3>
                <p className="engage-card__text">{activity.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
