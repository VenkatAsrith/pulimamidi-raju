import { PHILANTHROPY_INITIATIVES } from '../data/profileData';
import { assetUrl } from '../utils/assets';
import { Reveal, SectionHeader } from './SectionHeader';

export function Philanthropy() {
  return (
    <section className="section section--white page-section" id="philanthropy">
      <div className="container">
        <SectionHeader
          eyebrow="Humanitarian Seva"
          title="Social Activities & Public Welfare"
          subtitle="Direct personal and PMR Foundation initiatives delivering clean water, permanent food support, dignified weddings, rural mobility, and crisis relief across Sangareddy district."
        />

        <div className="cards-grid">
          {PHILANTHROPY_INITIATIVES.map((item) => (
            <Reveal as="article" className="engage-card" key={item.title}>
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
