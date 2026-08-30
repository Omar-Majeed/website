'use client';

import { useOrder } from '@/features/order/CartProvider';

export function MobileDock() {
  const { itemCount, openCart } = useOrder();
  return (
    <nav className="mobile-dock" aria-label="Quick actions">
      <a href="/menu"><span aria-hidden="true">▤</span>Menu</a>
      <a href="/visit"><span aria-hidden="true">⌖</span>Directions</a>
      <button type="button" onClick={openCart}><span aria-hidden="true">▣︎</span>{itemCount ? `Order (${itemCount})` : 'Order'}</button>
    </nav>
  );
}
