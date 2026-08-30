import { business } from '@/data/site';

export function AboutLocal() {
  return (
    <section className="about-local section" aria-labelledby="about-local-title">
      <div className="shell about-local__grid">
        <div className="about-local__photos"><figure><img src="/assets/menu-items/ultimate-sides-platter.jpg" alt="Philliez Ultimate Sides Platter" /></figure><figure><img src="/assets/menu-items/churros.jpg" alt="Philliez churros" /></figure><span className="display">CH</span></div>
        <div><p className="eyebrow">The local address</p><h2 className="display" id="about-local-title">Chester Hill is where the feed lands.</h2><p>Find Philliez at {business.address}. Drop in for dine-in or takeaway, order for delivery, or make it the late stop when an ordinary meal is not going to do the job.</p><div><a className="button button--primary" href="/visit">Plan your visit</a><a className="button button--secondary" href={business.directionsUrl} target="_blank" rel="noreferrer">Get directions</a></div></div>
      </div>
    </section>
  );
}

