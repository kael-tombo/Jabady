import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://jabady.com';

  const routes = [
    '',
    '/about',
    '/services',
    '/industries',
    '/solutions',
    '/case-studies',
    '/resources',
    '/blog',
    '/contact',
    '/book-consultation',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : route === '/blog' ? 'daily' : 'monthly',
    priority: route === '' ? 1 : route === '/services' ? 0.9 : route === '/contact' || route === '/book-consultation' ? 0.9 : 0.8,
  }));
}
