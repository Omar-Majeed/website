'use client';

import { useMemo, useState } from 'react';
import { dealCategories, dealSavingsCents } from '@/features/deals/catalogue';
import type { Deal, DealCategory } from '@/features/deals/types';
import { formatMoney } from '@/features/order/catalogue';
import { useOrder } from '@/features/order/CartProvider';

const availabilityLabel = (deal: Deal) => {
  const modes = deal.availability.orderModes.map((mode) => mode === 'pickup' ? 'Pickup' : 'Delivery').join(' + ');
  if (deal.availability.endsAt) {
    const end = new Date(deal.availability.endsAt);
    if (Number.isFinite(end.getTime())) return `${modes} · Ends ${end.toLocaleDateString('en-AU', { day: 'numeric', month: 'short', timeZone: 'Australia/Sydney' })}`;
  }
  return modes;
};

function DealCard({ deal }: { deal: Deal }) {
  const { openDealCustomizer } = useOrder();
  const savings = dealSavingsCents(deal);
  return (
    <article className="deal-card">
      <div className="deal-card__media">
        <img src={deal.imageUrl} alt={deal.title} />
        {deal.badge && <span>{deal.badge}</span>}
        {savings > 0 && <strong>Save {formatMoney(savings)}</strong>}
      </div>
      <div className="deal-card__body">
        <div className="deal-card__heading"><div><p>{availabilityLabel(deal)}</p><h3 className="display">{deal.title}</h3></div><div>{deal.compareAtPriceCents && <del>{formatMoney(deal.compareAtPriceCents)}</del>}<strong>{formatMoney(deal.priceCents)}</strong></div></div>
        <p>{deal.shortDescription}</p>
        <ul>{deal.includedSummary.map((item) => <li key={item}>{item}</li>)}</ul>
        <button className="button button--primary" type="button" onClick={() => openDealCustomizer(deal.id)}>Customise deal <span aria-hidden="true">＋</span></button>
      </div>
    </article>
  );
}

export function DealsExplorer({ deals }: { deals: Deal[] }) {
  const [category, setCategory] = useState<'all' | DealCategory>('all');
  const visibleDeals = useMemo(() => category === 'all' ? deals : deals.filter((deal) => deal.category === category), [category, deals]);
  const featured = visibleDeals.find((deal) => deal.featured);
  const remaining = featured ? visibleDeals.filter((deal) => deal.id !== featured.id) : visibleDeals;
  const hasConcepts = deals.some((deal) => deal.provisional);

  return (
    <section className="deals-explorer" id="live-deals" aria-labelledby="live-deals-title">
      <div className="deals-filter-bar">
        <div className="shell" role="toolbar" aria-label="Filter deals">
          {dealCategories.map((option) => (
            <button type="button" className={category === option.value ? 'is-active' : ''} aria-pressed={category === option.value} onClick={() => setCategory(option.value)} key={option.value}>{option.label}</button>
          ))}
        </div>
      </div>

      <div className="shell deals-explorer__body">
        <header className="deals-section-heading">
          <div><p className="eyebrow">Live right now</p><h2 className="display" id="live-deals-title">Choose your deal.</h2></div>
          <p>{deals.length ? 'Every live offer is checked again before checkout, so pricing and availability stay accurate.' : 'There are no client-approved offers live right now. The board is ready for the next verified drop.'}</p>
        </header>
        {hasConcepts && <div className="deals-concept-note"><strong>Preview concepts</strong><span>These five offer ideas are based on current menu prices and still require approval from Philliez before customers can purchase them.</span></div>}

        {!deals.length ? (
          <div className="deals-empty">
            <div className="deals-empty__mark display" aria-hidden="true">?</div>
            <div><span>Deal board standing by</span><h3 className="display">No fake specials. No expired bait.</h3><p>When Philliez publishes a verified offer, this board, the Home preview and the ordering system update from the same record.</p><a className="button button--primary" href="/menu#browse-menu">Order from the full menu</a></div>
          </div>
        ) : !visibleDeals.length ? (
          <div className="deals-empty deals-empty--small"><div><span>No match</span><h3 className="display">Nothing live in this lane.</h3><button className="button button--primary" type="button" onClick={() => setCategory('all')}>Show all deals</button></div></div>
        ) : (
          <>
            {featured && <div className="deals-featured"><span className="deals-featured__label">Featured drop</span><DealCard deal={featured} /></div>}
            {remaining.length > 0 && <div className="deals-grid">{remaining.map((deal) => <DealCard deal={deal} key={deal.id} />)}</div>}
          </>
        )}
      </div>
    </section>
  );
}
