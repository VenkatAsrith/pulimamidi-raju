import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { assetUrl } from '../utils/assets';

const WORDS = ['Sri', 'Pulimamidi', 'Raju'];

export function Preloader() {
  const [done, setDone] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDone(true);
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setDone(true),
      });

      tl.fromTo(
        '.preloader__word',
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.45, stagger: 0.08, ease: 'power3.out' }
      )
        .fromTo(
          '.preloader__sub',
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' },
          '-=0.2'
        )
        .fromTo(
          '.preloader__bar-fill',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.45, ease: 'power2.inOut' },
          '-=0.25'
        )
        .to(rootRef.current, {
          yPercent: -100,
          opacity: 0,
          duration: 0.45,
          ease: 'power3.inOut',
        });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  if (done) return null;

  return (
    <div className="preloader" ref={rootRef} aria-hidden="true">
      <div className="preloader__inner">
        <div className="preloader__avatar">
          <img src={assetUrl('/assets/images/raju-portrait.webp')} alt="" width="72" height="72" />
        </div>
        <div className="preloader__title">
          {WORDS.map((word) => (
            <span className="preloader__word-mask" key={word}>
              <span className="preloader__word">{word}</span>
            </span>
          ))}
        </div>
        <p className="preloader__sub">Sadashivpet · Sangareddy · Telangana</p>
        <div className="preloader__bar">
          <span className="preloader__bar-fill" />
        </div>
      </div>
    </div>
  );
}
