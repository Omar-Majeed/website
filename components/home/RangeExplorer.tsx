'use client';

import { useEffect, useRef, useState } from 'react';
import { menuRanges } from '@/data/home';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function RangeExplorer() {
  const [activeRange, setActiveRange] = useState<(typeof menuRanges)[number] | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!activeRange) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveRange(null);
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', closeOnEscape);
    window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
      window.requestAnimationFrame(() => lastTriggerRef.current?.focus());
    };
  }, [activeRange]);

  return (
    <>
      <section className="ranges section" aria-labelledby="ranges-title">
        <div className="shell">
          <SectionHeading
            eyebrow="The full line-up"
            title="Whatever you're craving"
            copy="Tap a board to open that menu range."
          />

          <div className="range-grid">
            {menuRanges.map((range, index) => (
              <button
                className={`range-card range-card--${(index % 4) + 1}`}
                type="button"
                aria-haspopup="dialog"
                aria-label={`Open ${range.name} menu image`}
                onClick={(event) => {
                  lastTriggerRef.current = event.currentTarget;
                  setActiveRange(range);
                }}
                key={range.name}
              >
                <img src={range.image} alt="" loading="lazy" />
                <span className="range-card__shade" />
                <span className="range-card__count">{range.count}</span>
                <strong className="display">{range.name}</strong>
                <i aria-hidden="true">↗︎</i>
              </button>
            ))}
          </div>
        </div>
      </section>

      {activeRange && (
        <div
          className="menu-lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="menu-lightbox-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveRange(null);
          }}
        >
          <div className="menu-lightbox__panel">
            <div className="menu-lightbox__header">
              <div>
                <span>Philliez menu</span>
                <h3 className="display" id="menu-lightbox-title">{activeRange.name}</h3>
              </div>
              <button
                type="button"
                ref={closeButtonRef}
                onClick={() => setActiveRange(null)}
                aria-label="Close menu image"
              >
                ×
              </button>
            </div>
            <div className="menu-lightbox__media">
              <img src={activeRange.image} alt={`${activeRange.name} menu from Philliez`} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
