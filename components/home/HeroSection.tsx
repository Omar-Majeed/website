import { business } from '@/data/site';

export function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__burst" aria-hidden="true" />
      <div className="hero__grid shell">
        <div>
          <p className="eyebrow">American inspired · Chester Hill</p>
          <h1 className="display" id="hero-title">
            Home of the <span>Philly</span> cheesesteak
          </h1>
          <p className="hero__lead">
            Cheesesteaks, stacked burgers, loaded fries, ribs and hot dogs—made
            for serious cravings and served with our signature Philly flavour.
          </p>

          <div className="hero__actions">
            <a className="button button--primary" href="/menu#browse-menu">
              Start an order <span aria-hidden="true">＋</span>
            </a>
            <a className="button button--secondary" href="#menu">
              Explore the menu <span aria-hidden="true">↓︎</span>
            </a>
          </div>

          <div className="hero__trust" aria-label="Restaurant information">
            <span className="trust-chip">
              <strong>★︎ {business.googleRating}</strong> Google ·{' '}
              {business.googleReviewCount} reviews
            </span>
            <span className="trust-chip">● Open late</span>
            <span className="trust-chip">Dine in · Takeaway · Delivery</span>
          </div>
        </div>

        <div className="hero-card" aria-label="Featured Philly Cheese Steak">
          <div className="hero-card__media">
            <img
              src="/assets/menu/menu-8.jpg"
              alt="Philliez cheesesteak range featuring the Philly Cheese Steak"
            />
          </div>
          <div className="spice-note" aria-label="Spicy sauce warning">
            Caution<br />spicy<br />sauce
          </div>
          <div className="hero-card__label">
            <strong>Philly Cheese Steak</strong>
            <span>Must try ★︎</span>
          </div>
        </div>
      </div>
    </section>
  );
}
