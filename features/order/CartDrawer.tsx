'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { formatMoney } from './catalogue';
import { useOrder } from './CartProvider';

export function CartDrawer() {
  const {
    cartOpen,
    closeCart,
    lines,
    itemCount,
    subtotalCents,
    fulfillment,
    setFulfillment,
    updateQuantity,
    removeLine,
    openCustomizer,
    openDealCustomizer,
  } = useOrder();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!cartOpen) return;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    window.requestAnimationFrame(() => closeRef.current?.focus());
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [cartOpen, closeCart]);

  if (!cartOpen) return null;

  return (
    <div className="cart-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeCart(); }}>
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <header className="cart-drawer__header">
          <div>
            <span>Your Philliez order</span>
            <h2 className="display" id="cart-title">The feed</h2>
          </div>
          <button type="button" onClick={closeCart} ref={closeRef} aria-label="Close cart">×</button>
        </header>

        <div className="fulfillment-toggle" aria-label="Fulfilment method">
          <button type="button" className={fulfillment === 'pickup' ? 'is-active' : ''} aria-pressed={fulfillment === 'pickup'} onClick={() => setFulfillment('pickup')}>
            <span>Pickup</span><small>188 Waldron Road</small>
          </button>
          <button type="button" className={fulfillment === 'delivery' ? 'is-active' : ''} aria-pressed={fulfillment === 'delivery'} onClick={() => setFulfillment('delivery')}>
            <span>Delivery</span><small>Fee confirmed at checkout</small>
          </button>
        </div>

        <div className="cart-drawer__body">
          {!lines.length ? (
            <div className="cart-empty">
              <span aria-hidden="true">＋</span>
              <h3 className="display">Your feed is empty</h3>
              <p>Pick a cheesesteak, burger, side or sweet finish to get started.</p>
              <Link className="button button--primary" href="/menu#browse-menu" onClick={closeCart}>Browse the menu</Link>
            </div>
          ) : lines.map((line) => {
            const lineTotal = (line.unitPriceCents + line.modifiers.reduce((sum, modifier) => sum + modifier.priceCents, 0)) * line.quantity;
            return (
              <article className="cart-line" key={line.id}>
                <img src={line.image} alt="" />
                <div className="cart-line__content">
                  <div><h3>{line.name}</h3><strong>{formatMoney(lineTotal)}</strong></div>
                  {line.lineType === 'menu-item' && line.variantLabel !== 'Standard' && <p>{line.variantLabel}</p>}
                  {line.modifiers.map((modifier) => <p key={`${modifier.groupId}-${modifier.optionId}`}>{modifier.optionLabel}</p>)}
                  {line.notes && <p className="cart-line__notes">“{line.notes}”</p>}
                  <div className="cart-line__actions">
                    <div className="quantity-control quantity-control--small">
                      <button type="button" onClick={() => updateQuantity(line.id, line.quantity - 1)} aria-label={`Decrease ${line.name} quantity`}>−</button>
                      <strong>{line.quantity}</strong>
                      <button type="button" onClick={() => updateQuantity(line.id, line.quantity + 1)} aria-label={`Increase ${line.name} quantity`}>＋</button>
                    </div>
                    <button type="button" onClick={() => line.lineType === 'deal' ? openDealCustomizer(line.dealId, line.id) : openCustomizer(line.itemId, line.id)}>Edit</button>
                    <button type="button" onClick={() => removeLine(line.id)}>Remove</button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {lines.length > 0 && (
          <footer className="cart-drawer__footer">
            <div><span>Subtotal · {itemCount} {itemCount === 1 ? 'item' : 'items'}</span><strong>{formatMoney(subtotalCents)}</strong></div>
            <p>Delivery fees and any applicable surcharges are shown before payment.</p>
            <Link className="button button--primary" href="/checkout" onClick={closeCart}>Continue to checkout</Link>
          </footer>
        )}
      </aside>
    </div>
  );
}
