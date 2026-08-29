import type { Metadata } from 'next';
import './globals.css';
import '@/styles/home-sections.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://philliez-chester-hill.omar369730.chatgpt.site'),
  title: 'Philliez Chester Hill | American Inspired',
  description:
    'Cheesesteaks, stacked burgers, loaded fries, ribs and hot dogs in Chester Hill.',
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
