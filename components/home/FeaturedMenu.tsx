'use client';

import { useRef, useState } from 'react';
import { featuredProducts } from '@/data/home';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useOrder } from '@/features/order/CartProvider';

export function FeaturedMenu() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { openCustomizer } = useOrder();
  const visualRef = useRef<HTMLDivElement>(null);
  const active = featuredProducts[activeIndex];

  const selectProduct = (index: number) => {
    setActiveIndex(index);

    if (index !== activeIndex && window.matchMedia('(max-width: 900px)').matches) {
      window.requestAnimationFrame(() => {
        visualRef.current?.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 'auto'
            : 'smooth',
          block: 'start',
        });
      });
    }
  };

  return (
    <section className="featured section" aria-labelledby="featured-title">
      <div className="shell">
        <SectionHeading
          eyebrow="The heavy hitters"
          title="Start with the must-tries"
          copy="Five Philliez signatures. One difficult decision."
        />

        <div className="featured__layout">
          <div className="featured__visual" ref={visualRef}>
            <img
              key={active.name}
              src={active.image}
              style={{ objectPosition: active.imagePosition }}
              alt={`${active.name} from Philliez Chester Hill`}
            />
            <span className="featured__tag">★︎ {active.tag}</span>
            <div className="featured__price display">{active.price}</div>
          </div>

          <div className="featured__content">
            <p className="featured__counter">
              0{activeIndex + 1} <span>/ 0{featuredProducts.length}</span>
            </p>
            <h3 className="display">{active.name}</h3>
            <p>{active.description}</p>
            <button type="button" className="text-link text-link--button" onClick={() => openCustomizer(active.id)}>
              Add this favourite <span aria-hidden="true">＋</span>
            </button>

            <div className="featured__selector" role="tablist" aria-label="Featured menu items">
              {featuredProducts.map((product, index) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={index === activeIndex}
                  className={index === activeIndex ? 'is-active' : ''}
                  onClick={() => selectProduct(index)}
                  key={product.name}
                >
                  <span>0{index + 1}</span>
                  {product.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
