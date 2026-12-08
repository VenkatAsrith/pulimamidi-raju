import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TIMELINE_MILESTONES } from '../data/profileData';
import { SectionHeader } from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

export function Journey() {
  const sectionRef = useRef(null);
  const pinWrapRef = useRef(null);
  const trackRef = useRef(null);
  const scrollTriggerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const pinWrap = pinWrapRef.current;
    const track = trackRef.current;
    if (!section || !pinWrap || !track) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mm = gsap.matchMedia();

    if (!prefersReduced) {
      mm.add('(min-width: 900px)', () => {
        const getDistance = () => Math.max(0, track.scrollWidth - pinWrap.clientWidth + 64);

        const tween = gsap.to(track, {
          x: () => -getDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: pinWrap,
            start: 'top 84px',
            end: () => `+=${Math.max(900, getDistance())}`,
            pin: true,
            scrub: 0.85,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              setProgress(self.progress);
              const idx = Math.min(
                TIMELINE_MILESTONES.length - 1,
                Math.floor(self.progress * TIMELINE_MILESTONES.length)
              );
              setActiveIndex(idx);
            },
          },
        });

        scrollTriggerRef.current = tween.scrollTrigger;
        return () => {
          scrollTriggerRef.current = null;
        };
      });
    }

    return () => mm.revert();
  }, []);

  const jumpToMilestone = (idx) => {
    setActiveIndex(idx);
    const st = scrollTriggerRef.current;
    if (st && window.innerWidth >= 900) {
      const targetRatio =
        TIMELINE_MILESTONES.length > 1 ? idx / (TIMELINE_MILESTONES.length - 1) : 0;
      const targetY = st.start + (st.end - st.start) * targetRatio;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
      return;
    }

    const track = trackRef.current;
    const card = track?.children[idx];
    if (card && track) {
      card.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    }
  };

  return (
    <section className="section section--beige h-timeline-section" id="journey" ref={sectionRef}>
      <div className="h-timeline__pin" ref={pinWrapRef}>
        <div className="container">
          <div className="h-timeline__head">
            <SectionHeader
              eyebrow="Scroll-Triggered Chronology"
              title="Journey Through the Years"
              subtitle="Scroll down to glide horizontally across Sri Pulimamidi Raju’s documented milestones—or select any year below to jump directly."
            />

            <div className="h-timeline__controls" aria-label="Timeline milestone navigation">
              <button
                type="button"
                className="icon-btn"
                aria-label="Previous milestone"
                onClick={() => jumpToMilestone(Math.max(0, activeIndex - 1))}
              >
                &#8249;
              </button>
              <span className="h-timeline__counter">
                {String(activeIndex + 1).padStart(2, '0')} / {String(TIMELINE_MILESTONES.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                className="icon-btn"
                aria-label="Next milestone"
                onClick={() =>
                  jumpToMilestone(Math.min(TIMELINE_MILESTONES.length - 1, activeIndex + 1))
                }
              >
                &#8250;
              </button>
            </div>
          </div>

          <div className="h-timeline__scrubber" role="tablist" aria-label="Jump to timeline year">
            {TIMELINE_MILESTONES.map((item, idx) => (
              <button
                key={item.year}
                type="button"
                role="tab"
                aria-selected={activeIndex === idx}
                className={`scrubber-pill ${activeIndex === idx ? 'is-active' : ''}`.trim()}
                onClick={() => jumpToMilestone(idx)}
              >
                {item.year}
              </button>
            ))}
          </div>

          <div className="h-timeline__rail" aria-hidden="true">
            <span
              className="h-timeline__rail-fill"
              style={{ width: `${Math.max(8, progress * 100)}%` }}
            />
          </div>
        </div>

        <div className="h-timeline__viewport">
          <div className="h-timeline__track" ref={trackRef}>
            {TIMELINE_MILESTONES.map((item, idx) => (
              <article
                key={item.year}
                className={`h-card ${activeIndex === idx ? 'is-focused' : ''}`.trim()}
              >
                <div className="h-card__meta">
                  <span className="h-card__step">{item.step}</span>
                  <span className="h-card__tag">{item.tag}</span>
                </div>
                <div className="h-card__year">{item.year}</div>
                <h3 className="h-card__title">{item.title}</h3>
                <p className="h-card__sub">{item.subtitle}</p>
                <p className="h-card__desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
