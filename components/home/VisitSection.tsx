import { business } from '@/data/site';

const directionsUrl =
  'https://www.google.com/maps/dir/?api=1&destination=188+Waldron+Rd,+Chester+Hill+NSW+2162';

export function VisitSection() {
  return (
    <section className="visit section" id="visit" aria-labelledby="visit-title">
      <div className="visit__grid shell">
        <div className="visit__map" aria-hidden="true">
          <div className="map-road map-road--one" />
          <div className="map-road map-road--two" />
          <div className="map-road map-road--three" />
          <div className="map-route" />
          <div className="map-pin"><span>★︎</span></div>
          <span className="map-label">Waldron Rd</span>
          <span className="map-label map-label--station">Chester Hill</span>
        </div>

        <div className="visit__content">
          <p className="eyebrow">Come hungry</p>
          <h2 className="display" id="visit-title">Find your Philly fix</h2>
          <address>{business.address}</address>
          <div className="visit__status"><i /> Open late · hours vary by day</div>

          <div className="visit__services">
            <span>Dine in</span><span>Takeaway</span><span>Delivery</span>
          </div>

          <div className="visit__actions">
            <a className="button button--primary" href={directionsUrl} target="_blank" rel="noreferrer">
              Get directions ↗︎
            </a>
            <a className="button button--secondary" href={`tel:${business.phone.replaceAll(' ', '')}`}>
              Call {business.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
