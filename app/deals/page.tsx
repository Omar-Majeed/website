import type { Metadata } from 'next';
import { DealsExplorer } from '@/components/deals/DealsExplorer';
import { DealsHero } from '@/components/deals/DealsHero';
import { DealsOrderCta } from '@/components/deals/DealsOrderCta';
import { DealsRadar } from '@/components/deals/DealsRadar';
import { DealsTerms } from '@/components/deals/DealsTerms';
import { MobileDock } from '@/components/layout/MobileDock';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { getActiveDeals, getScheduledDeals } from '@/features/deals/catalogue';

export const metadata: Metadata = {
  title: 'Deals | Philliez Chester Hill',
  description: 'See verified Philliez Chester Hill meal deals, limited drops and bundle offers.',
  alternates: { canonical: 'https://philliez.com/deals' },
  openGraph: {
    title: 'Philliez Chester Hill Deals',
    description: 'Verified meal deals, limited drops and serious feeds from Philliez Chester Hill.',
    url: 'https://philliez.com/deals',
  },
  twitter: {
    title: 'Philliez Chester Hill Deals',
    description: 'Verified meal deals, limited drops and serious feeds from Philliez Chester Hill.',
  },
};

export default function DealsPage() {
  const liveDeals = getActiveDeals();
  const scheduledDeals = getScheduledDeals();
  const featuredDeal = liveDeals.find((deal) => deal.featured) ?? liveDeals[0];

  return (
    <main className="deals-page">
      <SiteHeader />
      <DealsHero featuredDeal={featuredDeal} liveCount={liveDeals.length} />
      <DealsExplorer deals={liveDeals} />
      <DealsRadar liveDeals={liveDeals} scheduledDeals={scheduledDeals} />
      <DealsTerms />
      <DealsOrderCta />
      <SiteFooter />
      <MobileDock />
    </main>
  );
}

