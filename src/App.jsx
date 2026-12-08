import { useEffect, useState } from 'react';
import { About } from './components/About';
import { CommunityLeadership } from './components/CommunityLeadership';
import { ContactSection } from './components/ContactSection';
import { CulturalHarmony } from './components/CulturalHarmony';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ImpactMetrics } from './components/ImpactMetrics';
import { Journey } from './components/Journey';
import { MediaNews } from './components/MediaNews';
import { Navbar } from './components/Navbar';
import { NotFound } from './components/NotFound';
import { Philanthropy } from './components/Philanthropy';
import { PhotoGallery } from './components/PhotoGallery';
import { Preloader } from './components/Preloader';
import { RegionalIdentity } from './components/RegionalIdentity';
import { ScrollProgress } from './components/ScrollProgress';
import { SocialPresence } from './components/SocialPresence';
import { VisionPriorities } from './components/VisionPriorities';
import { NAV_LINKS } from './data/profileData';

function isHomePath(pathname) {
  return pathname === '/' || pathname === '/index.html';
}

export default function App() {
  const [activeSection, setActiveSection] = useState('');
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (!isHomePath(pathname) || !('IntersectionObserver' in window)) return;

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
  }, [pathname]);

  if (!isHomePath(pathname)) {
    return (
      <>
        <Navbar activeSection="" />
        <NotFound
          onGoHome={() => {
            window.history.pushState({}, '', '/');
            setPathname('/');
          }}
        />
        <Footer />
      </>
    );
  }

  return (
    <>
      <Preloader />
      <ScrollProgress />

      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <Hero />
        <ImpactMetrics />
        <About />
        <VisionPriorities />
        <CommunityLeadership />
        <Journey />
        <Philanthropy />
        <CulturalHarmony />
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
