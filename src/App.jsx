import { useEffect, useState } from 'react';
import { About } from './components/About';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Journey } from './components/Journey';
import { MediaNews } from './components/MediaNews';
import { Navbar } from './components/Navbar';
import { PhotoGallery } from './components/PhotoGallery';
import { PublicEngagement } from './components/PublicEngagement';
import { RegionalIdentity } from './components/RegionalIdentity';
import { SocialPresence } from './components/SocialPresence';
import { NAV_LINKS } from './data/profileData';

export default function App() {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const sectionEls = NAV_LINKS.map((link) =>
      document.querySelector(link.href)
    ).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sectionEls.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <Hero />
        <About />
        <Journey />
        <PublicEngagement />
        <RegionalIdentity />
        <PhotoGallery />
        <MediaNews />
        <SocialPresence />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
