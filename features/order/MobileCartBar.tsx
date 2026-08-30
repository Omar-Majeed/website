'use client';

import { usePathname } from 'next/navigation';
import { formatMoney } from './catalogue';
import { useOrder } from './CartProvider';

export function MobileCartBar() {
  const pathname = usePathname();
  const { itemCount, subtotalCents, openCart, cartOpen, customizer } = useOrder();
  if (!itemCount || cartOpen || customizer || pathname.startsWith('/checkout') || pathname.startsWith('/order/')) return null;

  return (
    <button className="mobile-cart-bar" type="button" onClick={openCart}>
      <span><b>{itemCount}</b> View order</span>
      <strong>{formatMoney(subtotalCents)}</strong>
    </button>
  );
}
