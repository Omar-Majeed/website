'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { formatMoney } from './catalogue';
import { useOrder } from './CartProvider';
import type { OrderContact, OrderReceipt } from './types';

const emptyContact: OrderContact = { name: '', phone: '', email: '', address: '', suburb: '', postcode: '', instructions: '' };

export function CheckoutExperience() {
  const router = useRouter();
  const { lines, ready, subtotalCents, fulfillment, setFulfillment, clearCart, openCart } = useOrder();
  const [timing, setTiming] = useState<'asap' | 'scheduled'>('asap');
  const [scheduledFor, setScheduledFor] = useState('');
  const [contact, setContact] = useState<OrderContact>(emptyContact);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const updateContact = (field: keyof OrderContact, value: string) => setContact((current) => ({ ...current, [field]: value }));

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    if (!lines.length) return setError('Add at least one item before checking out.');
    if (!contact.name.trim() || !contact.phone.trim() || !contact.email.trim()) return setError('Please enter your name, phone and email.');
    if (fulfillment === 'delivery' && (!contact.address?.trim() || !contact.postcode?.trim())) return setError('Please enter a delivery address and postcode.');
    if (timing === 'scheduled' && !scheduledFor) return setError('Choose a requested order time.');

    setSubmitting(true);
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          lines: lines.map((line) => line.lineType === 'deal'
            ? { lineType: 'deal' as const, dealId: line.dealId, quantity: line.quantity, modifiers: line.modifiers, notes: line.notes }
            : { lineType: 'menu-item' as const, itemId: line.itemId, variantId: line.variantId, quantity: line.quantity, modifiers: line.modifiers, notes: line.notes }),
          fulfillment: { mode: fulfillment, timing, scheduledFor: timing === 'scheduled' ? scheduledFor : undefined },
          contact,
        }),
      });
      const result = await response.json() as { error?: string; checkoutUrl?: string; receipt?: OrderReceipt };
      if (!response.ok || !result.receipt) throw new Error(result.error || 'The order could not be prepared.');
      if (result.checkoutUrl) {
        window.location.assign(result.checkoutUrl);
        return;
      }
      window.sessionStorage.setItem('philliez-last-order', JSON.stringify(result.receipt));
      clearCart();
      router.push(`/order/confirmation?order=${encodeURIComponent(result.receipt.orderId)}`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'The order could not be prepared.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!ready) {
    return <section className="checkout-loading shell" aria-live="polite">Loading your order…</section>;
  }

  if (!lines.length) {
    return (
      <section className="checkout-empty shell">
        <span className="display">Nothing to checkout</span>
        <p>Your cart is waiting for its first serious feed.</p>
        <Link className="button button--primary" href="/menu#browse-menu">Browse the menu</Link>
      </section>
    );
  }

  return (
    <form className="checkout-layout shell" onSubmit={submit}>
      <div className="checkout-main">
        <header className="checkout-heading">
          <p>Secure guest checkout</p>
          <h1 className="display">Finish your feed</h1>
          <span>No account needed. Review everything before payment.</span>
        </header>

        <section className="checkout-card" aria-labelledby="fulfillment-title">
          <div className="checkout-card__title"><span>01</span><div><h2 id="fulfillment-title">How are you getting it?</h2><p>Choose pickup or delivery.</p></div></div>
          <div className="checkout-choice-grid">
            <button type="button" className={fulfillment === 'pickup' ? 'is-active' : ''} onClick={() => setFulfillment('pickup')}>
              <strong>Pickup</strong><span>188 Waldron Road, Chester Hill</span>
            </button>
            <button type="button" className={fulfillment === 'delivery' ? 'is-active' : ''} onClick={() => setFulfillment('delivery')}>
              <strong>Delivery</strong><span>Address and fee confirmed before payment</span>
            </button>
          </div>
          <div className="checkout-timing">
            <label><input type="radio" name="timing" checked={timing === 'asap'} onChange={() => setTiming('asap')} /> As soon as possible</label>
            <label><input type="radio" name="timing" checked={timing === 'scheduled'} onChange={() => setTiming('scheduled')} /> Schedule a time</label>
            {timing === 'scheduled' && <input type="datetime-local" value={scheduledFor} onChange={(event) => setScheduledFor(event.target.value)} required />}
          </div>
        </section>

        <section className="checkout-card" aria-labelledby="details-title">
          <div className="checkout-card__title"><span>02</span><div><h2 id="details-title">Your details</h2><p>So the team can confirm your order.</p></div></div>
          <div className="checkout-fields">
            <label><span>Name</span><input autoComplete="name" value={contact.name} onChange={(event) => updateContact('name', event.target.value)} required /></label>
            <label><span>Phone</span><input type="tel" autoComplete="tel" value={contact.phone} onChange={(event) => updateContact('phone', event.target.value)} required /></label>
            <label className="is-wide"><span>Email</span><input type="email" autoComplete="email" value={contact.email} onChange={(event) => updateContact('email', event.target.value)} required /></label>
            {fulfillment === 'delivery' && (
              <>
                <label className="is-wide"><span>Street address</span><input autoComplete="street-address" value={contact.address} onChange={(event) => updateContact('address', event.target.value)} required /></label>
                <label><span>Suburb</span><input autoComplete="address-level2" value={contact.suburb} onChange={(event) => updateContact('suburb', event.target.value)} required /></label>
                <label><span>Postcode</span><input inputMode="numeric" autoComplete="postal-code" value={contact.postcode} onChange={(event) => updateContact('postcode', event.target.value)} required /></label>
              </>
            )}
            <label className="is-wide"><span>{fulfillment === 'delivery' ? 'Delivery' : 'Pickup'} instructions <small>Optional</small></span><textarea value={contact.instructions} onChange={(event) => updateContact('instructions', event.target.value)} maxLength={300} /></label>
          </div>
        </section>

        <section className="checkout-card checkout-payment" aria-labelledby="payment-title">
          <div className="checkout-card__title"><span>03</span><div><h2 id="payment-title">Secure payment</h2><p>The connected payment provider handles card and wallet details.</p></div></div>
          <div className="payment-placeholder">
            <span aria-hidden="true">◎</span>
            <div><strong>Payment connection</strong><p>Apple Pay, Google Pay and card methods appear here when the restaurant provider is connected.</p></div>
          </div>
        </section>

        {error && <p className="checkout-error" role="alert">{error}</p>}
      </div>

      <aside className="checkout-summary">
        <div className="checkout-summary__head"><div><span>Your order</span><h2 className="display">The line-up</h2></div><button type="button" onClick={openCart}>Edit cart</button></div>
        <div className="checkout-summary__lines">
          {lines.map((line) => (
            <article key={line.id}>
              <img src={line.image} alt="" />
              <div><strong><span>{line.quantity}×</span>{line.name}</strong>{line.lineType === 'menu-item' && line.variantLabel !== 'Standard' && <small>{line.variantLabel}</small>}{line.lineType === 'deal' && <small>Deal bundle</small>}{line.modifiers.map((modifier) => <small key={`${modifier.groupId}-${modifier.optionId}`}>{modifier.optionLabel}</small>)}</div>
              <b>{formatMoney((line.unitPriceCents + line.modifiers.reduce((sum, modifier) => sum + modifier.priceCents, 0)) * line.quantity)}</b>
            </article>
          ))}
        </div>
        <div className="checkout-summary__totals"><p><span>Subtotal</span><strong>{formatMoney(subtotalCents)}</strong></p><p><span>{fulfillment === 'delivery' ? 'Delivery' : 'Pickup'}</span><strong>{fulfillment === 'delivery' ? 'To confirm' : 'Free'}</strong></p><div><span>Total before delivery</span><strong>{formatMoney(subtotalCents)}</strong></div></div>
        <p className="checkout-summary__notice">Any delivery fee or applicable surcharge must be shown before payment. Nothing is charged by this screen alone.</p>
        <button className="button button--primary checkout-submit" type="submit" disabled={submitting}>{submitting ? 'Preparing order…' : process.env.NODE_ENV === 'production' ? 'Continue to secure payment' : 'Preview confirmation'}</button>
      </aside>
    </form>
  );
}
