import type { Metadata } from 'next';
import { AboutHero } from '@/components/about/AboutHero';
import { AboutFormula } from '@/components/about/AboutFormula';
import { AboutLocal } from '@/components/about/AboutLocal';
import { AboutOrderCta } from '@/components/about/AboutOrderCta';
import { AboutRange } from '@/components/about/AboutRange';
import { AboutStory } from '@/components/about/AboutStory';
import { MobileDock } from '@/components/layout/MobileDock';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';

export const metadata: Metadata = {
  title: 'About Philliez | Chester Hill',
  description: 'Meet Philliez Chester Hill—American-inspired cheesesteaks, stacked burgers, loaded sides and signature sauces.',
  alternates: { canonical: 'https://philliez.com/about' },
  openGraph: { title: 'About Philliez Chester Hill', description: 'Big-flavour American-inspired comfort food with a Chester Hill address.', url: 'https://philliez.com/about' },
};

export default function AboutPage() {
  return (
    <main className="about-page">
      <SiteHeader />
      <AboutHero />
      <AboutStory />
      <AboutFormula />
      <AboutRange />
      <AboutLocal />
      <AboutOrderCta />
      <SiteFooter />
      <MobileDock />
    </main>
  );
}
