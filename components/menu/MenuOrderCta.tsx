import { business } from '@/data/site';

const orderUrl = 'https://www.ubereats.com/au/store/philliez-chester-hill/2-izWMt8WVKqLqY7ojiRoQ';
const directionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=188+Waldron+Rd,+Chester+Hill+NSW+2162';

export function MenuOrderCta() {
  return (
    <section className="menu-order section" aria-labelledby="menu-order-title">
      <div className="menu-order__burst" aria-hidden="true" />
      <div className="menu-order__inner shell">
        <p>Found your Philly fix?</p>
        <h2 className="display" id="menu-order-title">Make the craving real.</h2>
        <div>
          <a className="button menu-order__primary" href={orderUrl} target="_blank" rel="noreferrer">Order delivery <span aria-hidden="true">↗︎</span></a>
          <a className="button menu-order__secondary" href={directionsUrl} target="_blank" rel="noreferrer">Get directions <span aria-hidden="true">↗︎</span></a>
          <a className="button menu-order__secondary" href={`tel:${business.phone.replaceAll(' ', '')}`}>Call {business.phone}</a>
        </div>
      </div>
    </section>
  );
}
