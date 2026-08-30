export function AboutHero() {
  return (
    <section className="about-hero" aria-labelledby="about-page-title">
      <div className="about-hero__lines" aria-hidden="true" />
      <div className="about-hero__inner shell">
        <div className="about-hero__copy">
          <p className="eyebrow">American inspired · Chester Hill</p>
          <h1 className="display" id="about-page-title">Built to satisfy.<span>Made to stand out.</span></h1>
          <p>Philliez is big-flavour comfort food with a local address—cheesesteaks, stacked burgers, loaded sides and signature sauces made for serious cravings.</p>
          <div><a className="button button--primary" href="#our-story">Meet Philliez <span aria-hidden="true">↓︎</span></a><a className="button button--secondary" href="/menu">See the full menu</a></div>
        </div>
        <div className="about-hero__collage" aria-label="A selection of Philliez signature food">
          <figure className="about-hero__image about-hero__image--main"><img src="/assets/menu-items/philly-cheese-steak.jpg" alt="Philliez Philly Cheese Steak" /><figcaption>The signature</figcaption></figure>
          <figure className="about-hero__image about-hero__image--side"><img src="/assets/menu-items/juicy-lucy.jpg" alt="Philliez Juicy Lucy burger" /><figcaption>Stacked loud</figcaption></figure>
          <span className="about-hero__stamp display">Phillin&apos; like Philliez</span>
        </div>
      </div>
      <div className="about-hero__marquee" aria-hidden="true"><div><span>Cheesesteaks</span><b>✦︎</b><span>Burgers</span><b>✦︎</b><span>Loaded sides</span><b>✦︎</b><span>Signature sauces</span><b>✦︎</b><span>Cheesesteaks</span><b>✦︎</b><span>Burgers</span><b>✦︎</b><span>Loaded sides</span><b>✦︎</b><span>Signature sauces</span><b>✦︎</b></div></div>
    </section>
  );
}

