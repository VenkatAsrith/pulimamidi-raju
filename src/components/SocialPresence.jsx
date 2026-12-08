import { SOCIAL_CHANNELS } from '../data/profileData';
import { FacebookIcon, InstagramIcon, NewsIcon } from './Icons';
import { Reveal, SectionHeader } from './SectionHeader';

function ChannelIcon({ type }) {
  if (type === 'instagram') return <InstagramIcon size={22} />;
  if (type === 'facebook') return <FacebookIcon size={22} />;
  return <NewsIcon size={22} />;
}

export function SocialPresence() {
  return (
    <section className="section section--white" id="social">
      <div className="container">
        <SectionHeader
          center
          eyebrow="Digital Presence"
          title="Social Profiles & Regional Coverage"
          subtitle="Stay connected with Sri Pulimamidi Raju’s community announcements, Sadashivpet events, and regional news updates across Instagram, Facebook, and local publications."
        />

        <div className="social-grid">
          {SOCIAL_CHANNELS.map((channel) => (
            <Reveal as="article" className="social-card" key={channel.title}>
              <div className="social-card__icon" aria-hidden="true">
                <ChannelIcon type={channel.type} />
              </div>
              <h3>{channel.title}</h3>
              <p>{channel.description}</p>
              <a
                className="social-card__cta"
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {channel.cta} &rarr;
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
