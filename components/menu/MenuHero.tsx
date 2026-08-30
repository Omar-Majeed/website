export function MenuHero() {
  return (
    <section className="menu-hero" aria-labelledby="menu-page-title">
      <div className="menu-hero__grid" aria-hidden="true" />
      <div className="menu-hero__inner shell">
        <div className="menu-hero__copy">
          <p className="eyebrow">The full Philliez line-up</p>
          <h1 className="display" id="menu-page-title">
            Pick your <span>craving</span>
          </h1>
          <p>
            Cheesesteaks, stacked burgers, hot dogs, loaded fries and sweet
            finishes. Search it, filter it, then build your feed.
          </p>
          <div className="menu-hero__actions">
            <a className="button button--primary" href="#browse-menu">
              Browse the menu <span aria-hidden="true">↓︎</span>
            </a>
            <a className="button button--secondary" href="/#order">
              Order online <span aria-hidden="true">↗︎</span>
            </a>
          </div>
        </div>

        <div className="menu-hero__stack" aria-label="A selection of Philliez favourites">
          <figure className="menu-hero__card menu-hero__card--one">
            <img src="/assets/menu-items/philly-cheese-steak.jpg" alt="Philly Cheese Steak" />
            <figcaption>Philly Cheese Steak</figcaption>
          </figure>
          <figure className="menu-hero__card menu-hero__card--two">
            <img src="/assets/menu-items/juicy-lucy.jpg" alt="Juicy Lucy burger" />
            <figcaption>Juicy Lucy</figcaption>
          </figure>
          <figure className="menu-hero__card menu-hero__card--three">
            <img src="/assets/menu-items/pulled-beef-n-gravy-fries.jpg" alt="Pulled Beef and Gravy Fries" />
            <figcaption>Loaded favourites</figcaption>
          </figure>
          <span className="menu-hero__stamp display">Made for serious cravings</span>
        </div>
      </div>

      <div className="menu-hero__ticker" aria-hidden="true">
        <div>
          <span>Cheesesteaks</span><b>✦︎</b><span>Burgers</span><b>✦︎</b><span>Hot dogs</span><b>✦︎</b><span>Loaded fries</span><b>✦︎</b><span>Shakes</span><b>✦︎</b>
          <span>Cheesesteaks</span><b>✦︎</b><span>Burgers</span><b>✦︎</b><span>Hot dogs</span><b>✦︎</b><span>Loaded fries</span><b>✦︎</b><span>Shakes</span><b>✦︎</b>
        </div>
      </div>
    </section>
  );
}
