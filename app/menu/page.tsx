import type { Metadata } from 'next';
import { FeedBuilder } from '@/components/menu/FeedBuilder';
import { MenuExplorer } from '@/components/menu/MenuExplorer';
import { MenuHero } from '@/components/menu/MenuHero';
import { MenuNotes } from '@/components/menu/MenuNotes';
import { MenuOrderCta } from '@/components/menu/MenuOrderCta';
import { MobileDock } from '@/components/layout/MobileDock';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';

export const metadata: Metadata = {
  title: 'Menu | Philliez Chester Hill',
  description: 'Explore cheesesteaks, burgers, hot dogs, loaded fries, sides, shakes and more from Philliez Chester Hill.',
  alternates: { canonical: 'https://philliez.com/menu' },
  openGraph: {
    title: 'Philliez Chester Hill Menu',
    description: 'Search and explore the full Philliez menu, from signature cheesesteaks to loaded fries and shakes.',
    url: 'https://philliez.com/menu',
  },
  twitter: {
    title: 'Philliez Chester Hill Menu',
    description: 'Search and explore the full Philliez menu, from signature cheesesteaks to loaded fries and shakes.',
  },
};

export default function MenuPage() {
  return (
    <main className="menu-page">
      <SiteHeader />
      <MenuHero />
      <MenuExplorer />
      <FeedBuilder />
      <MenuNotes />
      <MenuOrderCta />
      <SiteFooter />
      <MobileDock />
    </main>
  );
}
