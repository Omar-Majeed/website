import { SectionHeading } from '@/components/ui/SectionHeading';
import { getActiveDeals } from '@/features/deals/catalogue';
import { formatMoney } from '@/features/order/catalogue';

export function DealsPreview() {
  const activeDeals = getActiveDeals();
  const featured = activeDeals.find((deal) => deal.featured) ?? activeDeals[0];
  return (
    <section className="deals section" id="deals" aria-labelledby="deals-title">
      <div className="shell deals__grid">
        <SectionHeading
          eyebrow="The deal board"
          title="Serious feeds. Better deals."
          copy={featured ? featured.shortDescription : 'New offers are being prepared. Check the dedicated deal board for the next verified drop.'}
          light
        />

        <div className="deal-ticket">
          <div className="deal-ticket__stub">
            <span>{featured?.badge ?? 'Next drop'}</span>
            <strong className="display">{featured ? formatMoney(featured.priceCents) : 'Soon'}</strong>
          </div>
          <div className="deal-ticket__body">
            <span>{featured ? 'Live offer' : 'Limited-time offers'}</span>
            <h3 className="display">{featured?.title ?? 'Something hot is cooking'}</h3>
            <p>{featured?.description ?? 'Deals will appear here the moment they are approved—without rebuilding the page.'}</p>
            <a href="/deals" className="text-link">Open the deal board →︎</a>
          </div>
        </div>
      </div>
    </section>
  );
}
