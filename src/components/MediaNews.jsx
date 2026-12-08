import { MEDIA_ARTICLES } from '../data/profileData';
import { assetUrl } from '../utils/assets';
import { Reveal, SectionHeader } from './SectionHeader';

export function MediaNews() {
  return (
    <section className="section section--ivory" id="media">
      <div className="container">
        <SectionHeader
          eyebrow="Press & Coverage"
          title="Verified Media Coverage"
          subtitle="Credible English and Telugu press reports and regional event coverage documenting Sri Pulimamidi Raju’s public journey from 2024 through late 2026."
        />

        <div className="news-grid">
          {MEDIA_ARTICLES.map((article) => (
            <Reveal as="article" className="news-card" key={article.url}>
              <div className="news-card__thumb">
                <img
                  src={assetUrl(article.image)}
                  alt={article.alt}
                  width={article.width}
                  height={article.height}
                  loading="lazy"
                />
              </div>
              <div className="news-card__body">
                <div className="news-card__meta">
                  <span className="news-card__pub">{article.publication}</span>
                  <span className="news-card__date">{article.date}</span>
                </div>
                <h3 className="news-card__title">{article.title}</h3>
                <p className="news-card__summary">{article.summary}</p>
                <a
                  className="news-card__link"
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {article.cta} &rarr;
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
