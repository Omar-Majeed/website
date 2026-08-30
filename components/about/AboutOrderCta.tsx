'use client';

import { useOrder } from '@/features/order/CartProvider';
import { formatMoney } from '@/features/order/catalogue';

export function AboutOrderCta() {
  const { itemCount, subtotalCents, openCart } = useOrder();
  return (
    <section className="about-order section" aria-labelledby="about-order-title"><div className="about-order__burst" aria-hidden="true" /><div className="shell about-order__inner"><p>{itemCount ? `Your feed is already moving · ${formatMoney(subtotalCents)}` : 'The story makes more sense with food'}</p><h2 className="display" id="about-order-title">Taste what we mean.</h2><div>{itemCount ? <button className="button about-order__primary" type="button" onClick={openCart}>View your order · {itemCount}</button> : <a className="button about-order__primary" href="/menu#browse-menu">Build your order</a>}<a className="button about-order__secondary" href="/deals">See the deal board</a></div></div></section>
  );
}

