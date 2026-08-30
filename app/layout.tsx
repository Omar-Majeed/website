import type { Metadata } from 'next';
import './globals.css';
import '@/styles/home-sections.css';
import '@/styles/menu-page.css';
import '@/styles/order.css';
import '@/styles/deals-page.css';
import '@/styles/brand-pages.css';
import '@/styles/page-transition.css';
import { OrderProvider } from '@/features/order/CartProvider';
import { OrderUI } from '@/features/order/OrderUI';
import { business } from '@/data/site';
import { PageTransition } from '@/components/layout/PageTransition';

export const metadata: Metadata = {
  metadataBase: new URL('https://philliez-chester-hill.omar369730.chatgpt.site'),
  title: 'Philliez Chester Hill | American Inspired',
  description:
    'Cheesesteaks, stacked burgers, loaded fries, ribs and hot dogs in Chester Hill.',
  alternates: {
    canonical: 'https://philliez.com',
  },
  icons: {
    icon: [
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon-48x48.png',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/manifest.webmanifest',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Philliez Chester Hill | Home of the Philly Cheesesteak',
    description:
      'American-inspired cheesesteaks, stacked burgers, loaded fries and more in Chester Hill.',
    images: [{ url: '/og.png', width: 1536, height: 1024 }],
    locale: 'en_AU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Philliez Chester Hill | Home of the Philly Cheesesteak',
    description:
      'American-inspired cheesesteaks, stacked burgers, loaded fries and more in Chester Hill.',
    images: ['/og.png'],
  },
};

const restaurantSchema = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  '@id': 'https://philliez.com/#restaurant',
  name: business.name,
  url: 'https://philliez.com',
  logo: 'https://philliez.com/icon-512.png',
  image: 'https://philliez.com/og.png',
  telephone: business.phone.replaceAll(' ', ''),
  address: {
    '@type': 'PostalAddress',
    streetAddress: '188 Waldron Road',
    addressLocality: 'Chester Hill',
    addressRegion: 'NSW',
    postalCode: '2162',
    addressCountry: 'AU',
  },
  servesCuisine: ['American', 'Fast Food', 'Cheesesteaks', 'Burgers'],
  menu: 'https://philliez.com/menu',
  hasMap: business.mapsUrl,
  openingHoursSpecification: business.hours.map((entry) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: `https://schema.org/${entry.day}`,
    opens: entry.opens,
    closes: entry.closes,
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
        />
        <PageTransition />
        <OrderProvider>
          {children}
          <OrderUI />
        </OrderProvider>
      </body>
    </html>
  );
}
