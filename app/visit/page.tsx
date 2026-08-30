import type { Metadata } from 'next';
import { MobileDock } from '@/components/layout/MobileDock';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { VisitEssentials } from '@/components/visit/VisitEssentials';
import { VisitHero } from '@/components/visit/VisitHero';
import { VisitMap } from '@/components/visit/VisitMap';
import { VisitOrderCta } from '@/components/visit/VisitOrderCta';
import { VisitPlanner } from '@/components/visit/VisitPlanner';

export const metadata: Metadata = {
  title: 'Visit Philliez | Chester Hill',
  description: 'Find Philliez at 188 Waldron Road, Chester Hill. See opening hours, directions, contact details and ordering options.',
  alternates: { canonical: 'https://philliez.com/visit' },
  openGraph: { title: 'Visit Philliez Chester Hill', description: 'Opening hours, directions and ordering information for Philliez at 188 Waldron Road.', url: 'https://philliez.com/visit' },
};

export default function VisitPage() {
  return (
    <main className="visit-page">
      <SiteHeader />
      <VisitHero />
      <VisitPlanner />
      <VisitMap />
      <VisitEssentials />
      <VisitOrderCta />
      <SiteFooter />
      <MobileDock />
    </main>
  );
}

