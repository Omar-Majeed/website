'use client';

import { useOrder } from '@/features/order/CartProvider';
import { formatMoney } from '@/features/order/catalogue';

export function DealsOrderCta() {
  const { itemCount, subtotalCents, openCart } = useOrder();
  return (
    <section className="deals-order section" aria-labelledby="deals-order-title">
      <div className="deals-order__burst" aria-hidden="true" />
      <div className="shell deals-order__inner">
        <p>{itemCount ? `${itemCount} ${itemCount === 1 ? 'item' : 'items'} waiting · ${formatMoney(subtotalCents)}` : 'Still feeling hungry?'}</p>
        <h2 className="display" id="deals-order-title">Found your feed?</h2>
        <div>{itemCount ? <button className="button deals-order__primary" type="button" onClick={openCart}>View your order</button> : <a className="button deals-order__primary" href="/menu#browse-menu">Build from the menu</a>}<a className="button deals-order__secondary" href="/menu">Explore everything</a></div>
      </div>
    </section>
  );
}

