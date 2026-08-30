export function AboutStory() {
  return (
    <section className="about-story section" id="our-story" aria-labelledby="about-story-title">
      <div className="shell about-story__grid">
        <div className="about-story__statement">
          <span className="display" aria-hidden="true">“</span>
          <p className="eyebrow">The Philliez point of view</p>
          <h2 className="display" id="about-story-title">Comfort food should feel like an event.</h2>
        </div>
        <div className="about-story__copy">
          <p className="about-story__lead">Philliez takes the recognisable energy of American comfort food and gives Chester Hill its own place to enjoy it.</p>
          <p>The menu starts with cheesesteaks and stacked burgers, then keeps moving through hot dogs, loaded fries, chicken ribs, sides, shakes and sweet finishes. It is designed for the quick solo feed, the late-night craving and the table that wants to try a bit of everything.</p>
          <p>The common thread is choice: different builds, different sizes and signature sauces that let every order land a little differently.</p>
          <a className="text-link" href="/menu">Explore the complete line-up →︎</a>
        </div>
      </div>
    </section>
  );
}

