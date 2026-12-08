import { useEffect, useRef } from 'react';
import { assetUrl } from '../utils/assets';

const BLANK_IMG =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

export function Lightbox({ items, currentIndex, onClose, onPrev, onNext }) {
  const isOpen = currentIndex !== null && Boolean(items[currentIndex]);
  const currentItem = isOpen ? items[currentIndex] : null;
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') onPrev();
      else if (e.key === 'ArrowRight') onNext();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose, onPrev, onNext]);

  return (
    <div
      className={`lightbox ${isOpen ? 'is-open' : ''}`.trim()}
      id="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Photograph lightbox"
      aria-hidden={!isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        ref={closeBtnRef}
        type="button"
        className="lightbox__close"
        id="lb-close"
        aria-label="Close lightbox"
        onClick={onClose}
      >
        &times;
      </button>
      <button
        type="button"
        className="lightbox__nav lightbox__prev"
        id="lb-prev"
        aria-label="Previous photograph"
        onClick={onPrev}
      >
        &#8249;
      </button>
      <div className="lightbox__dialog">
        <img
          className="lightbox__img"
          id="lb-img"
          src={currentItem ? assetUrl(currentItem.src) : BLANK_IMG}
          alt={currentItem ? currentItem.alt : ''}
        />
        <div className="lightbox__bar">
          <p className="lightbox__caption" id="lb-caption">
            {currentItem ? currentItem.title : ''}
          </p>
          <p className="lightbox__count" id="lb-count">
            {isOpen ? `${currentIndex + 1} of ${items.length}` : ''}
          </p>
        </div>
      </div>
      <button
        type="button"
        className="lightbox__nav lightbox__next"
        id="lb-next"
        aria-label="Next photograph"
        onClick={onNext}
      >
        &#8250;
      </button>
    </div>
  );
}
