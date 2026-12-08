import { useMemo, useState } from 'react';
import { GALLERY_FILTERS, GALLERY_ITEMS } from '../data/profileData';
import { Lightbox } from './Lightbox';
import { Reveal, SectionHeader } from './SectionHeader';

export function PhotoGallery() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visibleItems = useMemo(() => {
    if (activeFilter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const handleOpen = (index) => setLightboxIndex(index);
  const handleClose = () => setLightboxIndex(null);
  const handlePrev = () =>
    setLightboxIndex((prev) => (prev - 1 + visibleItems.length) % visibleItems.length);
  const handleNext = () =>
    setLightboxIndex((prev) => (prev + 1) % visibleItems.length);

  return (
    <section className="section section--white" id="gallery">
      <div className="container">
        <SectionHeader
          center
          eyebrow="Authentic Archive"
          title="Moments from Public Life"
          subtitle="Selected photographs from public assemblies, cultural tributes, village gatherings, and community celebrations across Sangareddy and Sadashivpet. Click any photograph to inspect in full view."
        />

        <div className="gallery-filters" role="tablist" aria-label="Filter gallery by category">
          {GALLERY_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                className={`filter-btn ${isSelected ? 'is-active' : ''}`.trim()}
                data-filter={filter.key}
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveFilter(filter.key);
                  setLightboxIndex(null);
                }}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="gallery-grid" id="gallery-grid">
          {visibleItems.map((item, idx) => (
            <Reveal
              as="figure"
              className="gallery-item"
              key={item.id}
              data-category={item.category}
              tabIndex={0}
              onClick={() => handleOpen(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpen(idx);
                }
              }}
            >
              <img
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="lazy"
              />
              <figcaption className="gallery-item__caption">
                <span className="gallery-item__cat">{item.tag}</span>
                <span className="gallery-item__title">{item.title}</span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>

      <Lightbox
        items={visibleItems}
        currentIndex={lightboxIndex}
        onClose={handleClose}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
