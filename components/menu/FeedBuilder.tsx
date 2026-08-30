'use client';

import { useState } from 'react';

const mains = [
  { name: 'Philly Cheese Steak', image: '/assets/menu-items/philly-cheese-steak.jpg' },
  { name: 'Juicy Lucy', image: '/assets/menu-items/juicy-lucy.jpg' },
  { name: 'Southern Fried Burger', image: '/assets/menu-items/southern-fried-burger.jpg' },
];
const sides = ['Waffle Fries', 'Magic Mushrooms', 'Onion Rings'];
const sauces = ['Philly Sauce', 'Mac Daddy Sauce', 'Smoky West BBQ'];
const orderUrl = 'https://www.ubereats.com/au/store/philliez-chester-hill/2-izWMt8WVKqLqY7ojiRoQ';

export function FeedBuilder() {
  const [main, setMain] = useState(0);
  const [side, setSide] = useState(0);
  const [sauce, setSauce] = useState(0);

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
            <a className="button button--primary" href={orderUrl} target="_blank" rel="noreferrer">Order this feed <span aria-hidden="true">↗︎</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
