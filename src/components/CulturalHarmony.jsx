import { HARMONY_INITIATIVES } from '../data/profileData';
import { assetUrl } from '../utils/assets';
import { Reveal, SectionHeader } from './SectionHeader';

export function CulturalHarmony() {
  return (
    <section className="section section--ivory" id="harmony">
      <div className="container">
        <SectionHeader
          center
          eyebrow="Devotion & Inclusivity"
          title="Cultural Heritage & Interfaith Harmony"
          subtitle="Preserving spiritual landmarks and temple traditions in Sadashivpet while extending equal support to mosques and churches across the mandal."
        />

        <div className="cards-grid">
          {HARMONY_INITIATIVES.map((item) => (
            <Reveal as="article" className="engage-card engage-card--white" key={item.title}>
              <div className="engage-card__media">
                <img
                  src={assetUrl(item.image)}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                />
              </div>
              <div className="engage-card__body">
                <span className="engage-card__eyebrow">{item.subtitle}</span>
                <h3 className="engage-card__title">{item.title}</h3>
                <p className="engage-card__text">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
