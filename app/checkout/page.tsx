import type { Metadata } from 'next';
import { CheckoutExperience } from '@/features/order/CheckoutExperience';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';

export const metadata: Metadata = {
  title: 'Checkout | Philliez Chester Hill',
  description: 'Review your Philliez order and choose pickup or delivery.',
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <main className="checkout-page">
      <SiteHeader />
      <CheckoutExperience />
      <SiteFooter />
    </main>
  );
}
