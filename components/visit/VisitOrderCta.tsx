'use client';

import { business } from '@/data/site';
import { useOrder } from '@/features/order/CartProvider';
import { formatMoney } from '@/features/order/catalogue';

export function VisitOrderCta() {
  const { itemCount, subtotalCents, openCart } = useOrder();
  return (
    <section className="visit-order section" aria-labelledby="visit-order-title"><div className="visit-order__route" aria-hidden="true" /><div className="shell visit-order__inner"><p>{itemCount ? `${itemCount} ${itemCount === 1 ? 'item' : 'items'} ready to review · ${formatMoney(subtotalCents)}` : '188 Waldron Road · Chester Hill'}</p><h2 className="display" id="visit-order-title">See you when you&apos;re hungry.</h2><div>{itemCount ? <button className="button visit-order__primary" type="button" onClick={openCart}>Open your order</button> : <a className="button visit-order__primary" href="/menu#browse-menu">Start an order</a>}<a className="button visit-order__secondary" href={`tel:${business.phone.replaceAll(' ', '')}`}>Call Philliez</a></div></div></section>
  );
}

