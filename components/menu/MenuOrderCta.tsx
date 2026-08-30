import { business } from '@/data/site';

export function MenuOrderCta() {
  return (
    <section className="menu-order section" aria-labelledby="menu-order-title">
      <div className="menu-order__burst" aria-hidden="true" />
      <div className="menu-order__inner shell">
        <p>Found your Philly fix?</p>
        <h2 className="display" id="menu-order-title">Make the craving real.</h2>
        <div>
          <a className="button menu-order__primary" href="#browse-menu">Build your order <span aria-hidden="true">↑︎</span></a>
          <a className="button menu-order__secondary" href={business.directionsUrl} target="_blank" rel="noreferrer">Get directions <span aria-hidden="true">↗︎</span></a>
          <a className="button menu-order__secondary" href={`tel:${business.phone.replaceAll(' ', '')}`}>Call {business.phone}</a>
        </div>
      </div>
    </section>
  );
}
