import { useEffect, useRef, useState } from 'react';
import { FACEBOOK_URL, INSTAGRAM_URL, NAV_PAGES } from '../data/profileData';
import { assetUrl, routeUrl } from '../utils/assets';
import { CloseIcon, FacebookIcon, InstagramIcon, MenuIcon } from './Icons';

export function Navbar({ currentPath, onNavigate }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeBtnRef = useRef(null);
  const openBtnRef = useRef(null);

  const isHome = currentPath === '/';

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 28 || !isHome);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    if (drawerOpen) {
      closeBtnRef.current?.focus();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        openBtnRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
    openBtnRef.current?.focus();
  };

  const handleLinkClick = (e, path) => {
    e.preventDefault();
    setDrawerOpen(false);
    onNavigate(path);
  };

  return (
    <>
      <header className={`navbar ${isScrolled ? 'is-scrolled' : ''}`.trim()} id="navbar">
        <div className="container navbar__inner">
          <a
            className="brand"
            href={routeUrl('/')}
            aria-label="Pulimamidi Raju Home"
            onClick={(e) => handleLinkClick(e, '/')}
          >
            <span className="brand__avatar-wrap">
              <img
                className="brand__avatar"
                src={assetUrl('/assets/images/raju-portrait.webp')}
                alt="Sri Pulimamidi Raju"
                width="42"
                height="42"
              />
            </span>
            <span className="brand__text">
              <span className="brand__name">Pulimamidi Raju</span>
              <span className="brand__loc">Sadashivpet · Sangareddy</span>
            </span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="nav-links" id="nav-links">
              {NAV_PAGES.map((link) => (
                <li key={link.path}>
                  <a
                    href={routeUrl(link.path)}
                    className={currentPath === link.path ? 'is-active' : ''}
                    onClick={(e) => handleLinkClick(e, link.path)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <div className="nav-social">
              <a
                className="icon-btn"
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pulimamidi Raju on Instagram"
              >
                <InstagramIcon size={16} />
              </a>
              <a
                className="icon-btn"
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pulimamidi Raju on Facebook"
              >
                <FacebookIcon size={16} />
              </a>
            </div>
            <button
              ref={openBtnRef}
              type="button"
              className="hamburger"
              id="menu-open"
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              onClick={() => setDrawerOpen(true)}
            >
              <MenuIcon size={22} />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-drawer ${drawerOpen ? 'is-open' : ''}`.trim()}
        id="mobile-drawer"
        aria-hidden={!drawerOpen}
        onClick={(e) => {
          if (e.target === e.currentTarget) handleCloseDrawer();
        }}
      >
        <div className="mobile-drawer__panel" role="dialog" aria-label="Mobile Navigation">
          <div>
            <div className="mobile-drawer__top">
              <div className="brand">
                <span className="brand__avatar-wrap">
                  <img
                    className="brand__avatar"
                    src={assetUrl('/assets/images/raju-portrait.webp')}
                    alt="Sri Pulimamidi Raju"
                    width="36"
                    height="36"
                  />
                </span>
                <span className="brand__name">Pulimamidi Raju</span>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="icon-btn"
                id="menu-close"
                aria-label="Close menu"
                onClick={handleCloseDrawer}
              >
                <CloseIcon size={18} />
              </button>
            </div>
            <ul className="mobile-nav">
              {NAV_PAGES.map((link) => (
                <li key={link.path}>
                  <a
                    href={routeUrl(link.path)}
                    className={currentPath === link.path ? 'is-active' : ''}
                    onClick={(e) => handleLinkClick(e, link.path)}
                  >
                    {link.mobileLabel} <span>&rarr;</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/developers"
                  className={currentPath === '/developers' ? 'is-active' : ''}
                  onClick={(e) => handleLinkClick(e, '/developers')}
                >
                  Developers &amp; Research <span>&rarr;</span>
                </a>
              </li>
              <li>
                <a
                  href="/copyright"
                  className={currentPath === '/copyright' ? 'is-active' : ''}
                  onClick={(e) => handleLinkClick(e, '/copyright')}
                >
                  Copyright Notice <span>&rarr;</span>
                </a>
              </li>
            </ul>
          </div>
          <div className="mobile-drawer__foot">
            <p className="mobile-drawer__loc">Sadashivpet, Sangareddy District, Telangana</p>
            <a
              className="btn btn--primary"
              style={{ width: '100%' }}
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
            >
              Connect with Pulimamidi Raju
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
