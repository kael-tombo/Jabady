import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Jabady Consulting — AI, Automation & Digital Transformation',
    short_name: 'Jabady',
    description:
      'Build intelligent systems that automate your business. AI, automation, and digital transformation consulting.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0D3B2E',
    theme_color: '#0D3B2E',
    icons: [
      { src: '/logo.svg', sizes: 'any', type: 'image/svg+xml' },
    ],
    categories: ['business', 'productivity', 'developer'],
  };
}
