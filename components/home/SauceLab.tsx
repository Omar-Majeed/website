'use client';

import { useState, type CSSProperties } from 'react';
import { sauces } from '@/data/home';

export function SauceLab() {
  const [selected, setSelected] = useState(0);
  const sauce = sauces[selected];

  return (
    <section
      className="sauce-lab section"
      style={{ '--sauce-accent': sauce.accent } as CSSProperties}
      aria-labelledby="sauce-title"
    >
      <div className="sauce-lab__drip" aria-hidden="true" />
      <div className="sauce-lab__grid shell">
        <div>
          <p className="eyebrow">The signature line-up</p>
          <h2 className="display" id="sauce-title">
            Choose your <span>weapon</span>
          </h2>
          <p className="sauce-lab__intro">
            Pick a sauce to change the mood. The Philly Sauce brings the heat;
            Mac Daddy keeps it smooth.
          </p>

          <div className="sauce-list" role="tablist" aria-label="Signature sauces">
            {sauces.map((item, index) => (
              <button
                type="button"
                role="tab"
                aria-selected={selected === index}
                className={selected === index ? 'is-active' : ''}
                onClick={() => setSelected(index)}
                key={item.name}
              >
                <span>{item.name}</span>
                <b>{item.price}</b>
              </button>
            ))}
          </div>
        </div>

        <div className="sauce-card" aria-live="polite">
          <span className="sauce-card__warning">{sauce.heat > 50 ? '⚠︎ Spicy' : 'Signature sauce'}</span>
          <p className="sauce-card__eyebrow">Selected sauce</p>
          <h3 className="display">{sauce.name}</h3>
          <p>{sauce.flavour}</p>
          <div className="heat-meter">
            <span>Heat level</span>
            <div><i style={{ width: `${sauce.heat}%` }} /></div>
          </div>
          <p className="sauce-card__pairing">
            Best with <strong>{sauce.pairing}</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
