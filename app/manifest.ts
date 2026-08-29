import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Philliez Chester Hill',
    short_name: 'Philliez',
    description:
      'American-inspired cheesesteaks, stacked burgers, loaded fries and more in Chester Hill.',
    start_url: '/',
    display: 'standalone',
    background_color: '#090909',
    theme_color: '#c8102e',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
