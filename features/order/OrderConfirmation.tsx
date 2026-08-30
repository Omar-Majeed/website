'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { formatMoney } from './catalogue';
import type { OrderReceipt } from './types';

export function OrderConfirmation() {
  const params = useSearchParams();
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    try {
      const stored = window.sessionStorage.getItem('philliez-last-order');
      if (stored) setReceipt(JSON.parse(stored) as OrderReceipt);
    } catch {
      window.sessionStorage.removeItem('philliez-last-order');
    }
  }, []);

  const orderId = receipt?.orderId ?? params.get('order');

  return (
    <section className="confirmation shell">
      <div className="confirmation__stamp" aria-hidden="true">✓</div>
      <p>{receipt?.preview ? 'Ordering preview' : 'Order received'}</p>
      <h1 className="display">That&apos;s a serious feed.</h1>
      {receipt?.preview ? (
        <div className="confirmation__preview"><strong>Preview only</strong><span>No payment was taken and this order was not sent to the restaurant. Connect the restaurant&apos;s provider to activate live ordering.</span></div>
      ) : <p className="confirmation__lead">Thanks {receipt?.customerName}. The restaurant has received your order.</p>}
      {orderId && <div className="confirmation__number"><span>Order reference</span><strong>{orderId}</strong></div>}

      {receipt && (
        <div className="confirmation__card">
          <div><span>Fulfilment</span><strong>{receipt.fulfillment === 'pickup' ? 'Pickup · 188 Waldron Road' : 'Delivery'}</strong><small>{receipt.timingLabel}</small></div>
          <div className="confirmation__lines">
            {receipt.lines.map((line) => <p key={line.id}><span>{line.quantity}× {line.name}</span><strong>{formatMoney((line.unitPriceCents + line.modifiers.reduce((sum, modifier) => sum + modifier.priceCents, 0)) * line.quantity)}</strong></p>)}
          </div>
          <div className="confirmation__total"><span>Subtotal</span><strong>{formatMoney(receipt.subtotalCents)}</strong></div>
        </div>
      )}

      <div className="confirmation__actions"><a className="button button--primary" href="/menu">Back to the menu</a><a className="button button--secondary" href="tel:+61296446661">Call Philliez</a></div>
    </section>
  );
}
