import { SOCIAL_CHANNELS } from '../data/profileData';
import { FacebookIcon, NewsIcon, YouTubeIcon } from './Icons';
import { Reveal, SectionHeader } from './SectionHeader';

function ChannelIcon({ type }) {
  if (type === 'facebook') return <FacebookIcon size={22} />;
  if (type === 'youtube') return <YouTubeIcon size={22} />;
  return <NewsIcon size={22} />;
}

export function SocialPresence() {
  return (
    <section className="section section--white" id="social">
      <div className="container">
        <SectionHeader
          center
          eyebrow="Digital Presence"
          title="Verified Profiles & Media Channels"
          subtitle="Only independently verified profiles and authentic media links are published here. Official regional video coverage is accessible directly via verified broadcast channels."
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
