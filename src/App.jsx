import { useCallback, useEffect, useState } from 'react';
import { About } from './components/About';
import { CommunityLeadership } from './components/CommunityLeadership';
import { ContactSection } from './components/ContactSection';
import { CopyrightPage } from './components/CopyrightPage';
import { CulturalHarmony } from './components/CulturalHarmony';
import { DevelopersPage } from './components/DevelopersPage';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HomeHighlights } from './components/HomeHighlights';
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
import { routeUrl, stripBasePath } from './utils/assets';

const PAGE_TITLES = {
  '/': 'Sri Pulimamidi Raju (PMR) — Public Leader | Sadashivpet & Sangareddy, Telangana',
  '/about': 'About & Leadership — Sri Pulimamidi Raju (PMR)',
  '/vision': 'Vision: Education & Healthcare — Sri Pulimamidi Raju (PMR)',
  '/journey': 'Chronological Journey — Sri Pulimamidi Raju (PMR)',
  '/service': 'Social Service & Harmony — Sri Pulimamidi Raju (PMR)',
  '/gallery': 'Photo Gallery — Sri Pulimamidi Raju (PMR)',
  '/media': 'Media & Social Presence — Sri Pulimamidi Raju (PMR)',
  '/contact': 'Connect with Sri Pulimamidi Raju (PMR)',
  '/developers': 'Developers & Research Credits — Sri Pulimamidi Raju (PMR)',
  '/copyright': 'Copyright & Attribution — Sri Pulimamidi Raju (PMR)',
};

function normalizePath(rawPath) {
  const stripped = stripBasePath(rawPath || '/');
  if (!stripped || stripped === '/index.html') return '/';
  const cleaned = stripped.replace(/\/+$/, '');
  return cleaned || '/';
}

function getInitialPath() {
  if (typeof window === 'undefined') return '/';
  const params = new URLSearchParams(window.location.search);
  const redirected = params.get('p');
  if (redirected) {
    const clean = normalizePath(redirected);
    window.history.replaceState({}, '', routeUrl(clean));
    return clean;
  }
  return normalizePath(window.location.pathname);
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(getInitialPath);

  const navigate = useCallback((to) => {
    const next = normalizePath(to);
    if (next !== currentPath) {
      window.history.pushState({}, '', routeUrl(next));
      setCurrentPath(next);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPath]);

  useEffect(() => {
    const onPopState = () => setCurrentPath(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title =
      PAGE_TITLES[currentPath] || '404 — Page Not Found | Sri Pulimamidi Raju (PMR)';
  }, [currentPath]);

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return (
          <main id="main-content">
            <Hero onNavigate={navigate} />
            <ImpactMetrics />
            <HomeHighlights onNavigate={navigate} />
          </main>
        );
      case '/about':
        return (
          <main id="main-content" className="page-top-pad">
            <About />
            <CommunityLeadership />
          </main>
        );
      case '/vision':
        return (
          <main id="main-content" className="page-top-pad">
            <VisionPriorities />
          </main>
        );
      case '/journey':
        return (
          <main id="main-content" className="page-top-pad">
            <Journey />
          </main>
        );
      case '/service':
        return (
          <main id="main-content" className="page-top-pad">
            <Philanthropy />
            <CulturalHarmony />
            <RegionalIdentity />
          </main>
        );
      case '/gallery':
        return (
          <main id="main-content" className="page-top-pad">
            <PhotoGallery />
          </main>
        );
      case '/media':
        return (
          <main id="main-content" className="page-top-pad">
            <MediaNews />
            <SocialPresence />
          </main>
        );
      case '/contact':
        return (
          <main id="main-content" className="page-top-pad">
            <ContactSection />
          </main>
        );
      case '/developers':
        return (
          <main id="main-content" className="page-top-pad">
            <DevelopersPage onNavigate={navigate} />
          </main>
        );
      case '/copyright':
        return (
          <main id="main-content" className="page-top-pad">
            <CopyrightPage onNavigate={navigate} />
          </main>
        );
      default:
        return <NotFound onGoHome={() => navigate('/')} />;
    }
  };

  return (
    <>
      <Preloader />
      <ScrollProgress />

      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Navbar currentPath={currentPath} onNavigate={navigate} />

      {renderPage()}

      <Footer onNavigate={navigate} />
    </>
  );
}
