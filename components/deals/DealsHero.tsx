import type { Deal } from '@/features/deals/types';
import { formatMoney } from '@/features/order/catalogue';

export function DealsHero({ featuredDeal, liveCount }: { featuredDeal?: Deal; liveCount: number }) {
  return (
    <section className="deals-hero" aria-labelledby="deals-page-title">
      <div className="deals-hero__burst" aria-hidden="true" />
      <div className="deals-hero__inner shell">
        <div className="deals-hero__copy">
          <p className="eyebrow">The Philliez deal board</p>
          <h1 className="display" id="deals-page-title">Serious feeds.<span>Better deals.</span></h1>
          <p>Verified offers land here first. Pick a live deal, customise the line-up and add the complete bundle to your order.</p>
          <div className="deals-hero__actions">
            <a className="button button--primary" href="#live-deals">{liveCount ? 'See live deals' : 'Check the deal board'} <span aria-hidden="true">↓︎</span></a>
            <a className="button button--secondary" href="/menu#browse-menu">Browse today&apos;s menu</a>
          </div>
        </div>

        <div className="deals-hero__visual" aria-label={featuredDeal ? `Featured deal: ${featuredDeal.title}` : 'Philliez deal drop preview'}>
          <div className="deals-hero__ticket">
            <span>{featuredDeal?.badge ?? 'Next drop'}</span>
            <strong className="display">{featuredDeal ? formatMoney(featuredDeal.priceCents) : 'Soon'}</strong>
            <p>{featuredDeal?.title ?? 'Something hot is cooking'}</p>
            <small>{featuredDeal?.shortDescription ?? 'Only verified offers appear as live deals.'}</small>
          </div>
          <figure className="deals-hero__photo deals-hero__photo--one"><img src={featuredDeal?.imageUrl ?? '/assets/menu-items/philly-cheese-steak.jpg'} alt="" /></figure>
          <figure className="deals-hero__photo deals-hero__photo--two"><img src="/assets/menu-items/pulled-beef-n-gravy-fries.jpg" alt="" /></figure>
          <span className="deals-hero__status">{liveCount ? `${liveCount} live` : 'No live offers'}</span>
        </div>
      </div>
      <div className="deals-hero__ticker" aria-hidden="true"><div><span>Solo feeds</span><b>✦︎</b><span>Meals for two</span><b>✦︎</b><span>Family feeds</span><b>✦︎</b><span>Limited drops</span><b>✦︎</b><span>Solo feeds</span><b>✦︎</b><span>Meals for two</span><b>✦︎</b><span>Family feeds</span><b>✦︎</b><span>Limited drops</span><b>✦︎</b></div></div>
    </section>
  );
}
