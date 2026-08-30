import type { Metadata } from 'next';
import { Suspense } from 'react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { OrderConfirmation } from '@/features/order/OrderConfirmation';

export const metadata: Metadata = {
  title: 'Order confirmation | Philliez Chester Hill',
  robots: { index: false, follow: false },
};

export default function ConfirmationPage() {
  return (
    <main className="confirmation-page">
      <SiteHeader />
      <Suspense fallback={<div className="confirmation shell">Loading order…</div>}><OrderConfirmation /></Suspense>
      <SiteFooter />
    </main>
  );
}
