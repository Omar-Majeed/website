'use client';

import { useState } from 'react';
import { useOrder } from '@/features/order/CartProvider';

const mains = [
  { id: 'philly-cheese-steak', name: 'Philly Cheese Steak', image: '/assets/menu-items/philly-cheese-steak.jpg' },
  { id: 'juicy-lucy', name: 'Juicy Lucy', image: '/assets/menu-items/juicy-lucy.jpg' },
  { id: 'southern-fried-burger', name: 'Southern Fried Burger', image: '/assets/menu-items/southern-fried-burger.jpg' },
];
const sides = ['Waffle Fries', 'Magic Mushrooms', 'Onion Rings'];
const sauces = ['Philly Sauce', 'Mac Daddy Sauce', 'Smoky West BBQ'];

export function FeedBuilder() {
  const [main, setMain] = useState(0);
  const [side, setSide] = useState(0);
  const [sauce, setSauce] = useState(0);
  const { openCustomizer } = useOrder();

  return (
    <section className="feed-builder section" aria-labelledby="feed-builder-title">
      <div className="feed-builder__grid shell">
        <div className="feed-builder__intro">
          <p className="eyebrow">Build your feed</p>
          <h2 className="display" id="feed-builder-title">Three picks. One serious craving.</h2>
          <p>Mix a main, side and sauce for a little ordering inspiration.</p>
          <div className="feed-builder__image">
            <img key={mains[main].name} src={mains[main].image} alt={mains[main].name} />
          </div>
        </div>

        <div className="feed-builder__steps">
          <fieldset>
            <legend><span>01</span> Pick a main</legend>
            <div>{mains.map((choice, index) => <button type="button" className={main === index ? 'is-active' : ''} aria-pressed={main === index} onClick={() => setMain(index)} key={choice.name}>{choice.name}</button>)}</div>
          </fieldset>
          <fieldset>
            <legend><span>02</span> Add a side</legend>
            <div>{sides.map((choice, index) => <button type="button" className={side === index ? 'is-active' : ''} aria-pressed={side === index} onClick={() => setSide(index)} key={choice}>{choice}</button>)}</div>
          </fieldset>
          <fieldset>
            <legend><span>03</span> Choose your sauce</legend>
            <div>{sauces.map((choice, index) => <button type="button" className={sauce === index ? 'is-active' : ''} aria-pressed={sauce === index} onClick={() => setSauce(index)} key={choice}>{choice}</button>)}</div>
          </fieldset>

          <div className="feed-ticket" aria-live="polite">
            <span>Your Philliez pick</span>
            <strong className="display">{mains[main].name}</strong>
            <p>with {sides[side]} + {sauces[sauce]}</p>
            <button className="button button--primary" type="button" onClick={() => openCustomizer(mains[main].id)}>Start with this main <span aria-hidden="true">＋</span></button>
          </div>
        </div>
      </div>
    </section>
  );
}
