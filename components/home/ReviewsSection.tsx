'use client';

import { useState } from 'react';
import { reviews } from '@/data/home';
import { SectionHeading } from '@/components/ui/SectionHeading';

const mapsUrl = 'https://maps.app.goo.gl/R1x3223ehDxtvvtk8?g_st=iwb';

export function ReviewsSection() {
  const [active, setActive] = useState(0);

  const move = (direction: number) => {
    setActive((current) => (current + direction + reviews.length) % reviews.length);
  };

  return (
    <section className="reviews section" aria-labelledby="reviews-title">
      <div className="shell">
        <div className="reviews__top">
          <SectionHeading
            eyebrow="Real words. Real feeds."
            title="Chester Hill has spoken"
            copy="A few favourites from recent Google reviews."
          />
          <div className="reviews__rating">
            <strong className="display">3.9</strong>
            <span>★︎★︎★︎★︎★︎</span>
            <p>672+ Google reviews</p>
          </div>
        </div>

        <div className="review-stage" aria-live="polite">
          {reviews.map((review, index) => {
            const offset = (index - active + reviews.length) % reviews.length;
            return (
              <article
                className={`review-card review-card--${offset}`}
                aria-hidden={offset !== 0}
                key={review.name}
              >
                <span className="review-card__quote">“</span>
                <p>{review.copy}</p>
                <footer>
                  <strong>{review.name}</strong>
                  <span>{review.meta}</span>
                </footer>
              </article>
            );
          })}
        </div>

        <div className="reviews__controls">
          <button type="button" onClick={() => move(-1)} aria-label="Previous review">←︎</button>
          <div aria-label={`Review ${active + 1} of ${reviews.length}`}>
            {reviews.map((review, index) => (
              <i className={active === index ? 'is-active' : ''} key={review.name} />
            ))}
          </div>
          <button type="button" onClick={() => move(1)} aria-label="Next review">→︎</button>
          <a href={mapsUrl} target="_blank" rel="noreferrer">Read all on Google ↗︎</a>
        </div>
      </div>
    </section>
  );
}
