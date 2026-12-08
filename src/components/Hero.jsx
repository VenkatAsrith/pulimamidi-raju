import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { HERO_FACTS } from '../data/profileData';
import { assetUrl } from '../utils/assets';
import { LocationPinIcon } from './Icons';

export function Hero({ onNavigate }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const root = heroRef.current;
    if (!root) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-anim',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.09,
          delay: 0.12,
          ease: 'power3.out',
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="hero" ref={heroRef}>
      <div className="container hero__grid">
        <div className="hero__content">
          <div className="hero__location hero-anim">
            <LocationPinIcon size={14} />
            Sadashivpet · Sangareddy · Telangana
          </div>

          <h1 className="hero__title hero-anim">
            Sri Pulimamidi Raju
            <span>
              Mudiraj Sangam Sangareddy District President · Former 12th Ward Councillor · Founder, PMR Foundation
            </span>
          </h1>

          <p className="hero__lead hero-anim">
            Born in Pathakeri and rooted in Sadashivpet of Sangareddy district, Sri Pulimamidi Raju (PMR) is a community leader, entrepreneur behind PMR Developer Infrastructure, and 2023 Sangareddy Assembly candidate—championing public education, accessible healthcare, clean drinking water, and social harmony across Telangana.
          </p>

          <div className="hero__cta hero-anim">
            <a
              className="btn btn--primary"
              href="/vision"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/vision');
              }}
            >
              Explore Vision &amp; Priorities
            </a>
            <a
              className="btn btn--secondary"
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
            >
              Connect with PMR
            </a>
          </div>

          <div className="hero__facts hero-anim">
            {HERO_FACTS.map((fact) => (
              <div key={fact.label}>
                <span className="fact__label">{fact.label}</span>
                <div className="fact__val">{fact.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero__visual">
          <div className="portrait-frame">
            <img
              src={assetUrl('/assets/images/raju-portrait.webp')}
              alt="Portrait of Sri Pulimamidi Raju greeting with folded hands in white linen attire"
              width="954"
              height="1280"
              fetchPriority="high"
            />
            <div className="portrait-caption">
              <div className="portrait-caption__title">Sri Pulimamidi Raju (PMR)</div>
              <div className="portrait-caption__sub">Sadashivpet, Sangareddy District</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
