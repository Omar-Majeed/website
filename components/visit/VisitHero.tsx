import { business } from '@/data/site';
import { VisitLiveStatus } from './VisitLiveStatus';

export function VisitHero() {
  return (
    <section className="visit-hero" aria-labelledby="visit-page-title">
      <div className="visit-hero__gridlines" aria-hidden="true" />
      <div className="shell visit-hero__inner">
        <div className="visit-hero__copy">
          <p className="eyebrow">Come hungry · leave philled</p>
          <h1 className="display" id="visit-page-title">Your Philly fix is<span>on Waldron Road.</span></h1>
          <address>{business.address}</address>
          <VisitLiveStatus />
          <div className="visit-hero__actions"><a className="button button--primary" href={business.directionsUrl} target="_blank" rel="noreferrer">Get directions <span aria-hidden="true">↗︎</span></a><a className="button button--secondary" href={`tel:${business.phone.replaceAll(' ', '')}`}>Call {business.phone}</a></div>
        </div>
        <div className="visit-hero__map" aria-label="Stylised map showing Philliez on Waldron Road">
          <div className="visit-hero__road visit-hero__road--one" /><div className="visit-hero__road visit-hero__road--two" /><div className="visit-hero__road visit-hero__road--three" />
          <span className="visit-hero__road-label">Waldron Rd</span><span className="visit-hero__road-label visit-hero__road-label--station">Chester Hill</span>
          <div className="visit-hero__pin"><img src="/assets/philliez-logo-transparent.png" alt="Philliez" /><span>188</span></div>
        </div>
      </div>
    </section>
  );
}

