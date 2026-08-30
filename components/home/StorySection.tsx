export function StorySection() {
  return (
    <section className="story section" id="about" aria-labelledby="story-title">
      <div className="story__grid shell">
        <div className="story__mark">
          <div className="story__ring" aria-hidden="true" />
          <img src="/assets/philliez-logo.png" alt="Philliez — American Inspired" loading="lazy" />
        </div>
        <div className="story__copy">
          <p className="eyebrow">American inspired · local favourite</p>
          <h2 className="display" id="story-title">Phillin' like Philliez</h2>
          <p>
            Big cheesesteaks, stacked burgers, signature sauces and sides made
            for sharing. Philliez brings unapologetic American comfort food to
            the heart of Chester Hill.
          </p>
          <div className="story__facts">
            <span><b>24h</b> slow-cooked beef</span>
            <span><b>11</b> menu boards</span>
            <span><b>Open</b> late</span>
          </div>
          <a className="button button--primary" href="/about">Meet Philliez</a>
        </div>
      </div>
    </section>
  );
}
