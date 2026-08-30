import { business } from '@/data/site';

export function VisitMap() {
  const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(business.address)}&output=embed`;
  return (
    <section className="visit-map-section section" aria-labelledby="visit-map-title">
      <div className="shell visit-map-section__grid">
        <div className="visit-map-section__frame"><iframe src={mapEmbed} title="Map showing Philliez Chester Hill" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
        <div className="visit-map-section__content"><p className="eyebrow">The exact spot</p><h2 className="display" id="visit-map-title">Meet us at 188.</h2><address>{business.address}</address><div className="visit-map-section__services">{business.services.map((service) => <span key={service}>{service}</span>)}</div><p>Use live directions for the best route from your current location. If you are making a special trip or visiting on a public holiday, call ahead to confirm trading hours.</p><div><a className="button button--primary" href={business.directionsUrl} target="_blank" rel="noreferrer">Start directions</a><a className="button button--secondary" href={business.mapsUrl} target="_blank" rel="noreferrer">Open in Google Maps</a></div></div>
      </div>
    </section>
  );
}

