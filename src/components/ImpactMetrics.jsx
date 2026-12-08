import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IMPACT_METRICS } from '../data/profileData';

gsap.registerPlugin(ScrollTrigger);

export function ImpactMetrics() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const nums = root.querySelectorAll('.impact-card__num');
      nums.forEach((node) => {
        const target = Number(node.dataset.target || 0);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: root,
            start: 'top 85%',
            once: true,
          },
          onUpdate: () => {
            node.textContent = Math.round(obj.val).toLocaleString('en-IN');
          },
        });
      });

      gsap.fromTo(
        root.querySelectorAll('.impact-card'),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: root,
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="impact-band" ref={sectionRef} aria-label="Documented regional reach">
      <div className="container">
        <div className="impact-grid">
          {IMPACT_METRICS.map((item) => (
            <div className="impact-card" key={item.label}>
              <div className="impact-card__value">
                {item.prefix}
                <span className="impact-card__num" data-target={item.numeric}>
                  {item.numeric}
                </span>
                {item.suffix}
              </div>
              <p className="impact-card__label">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
