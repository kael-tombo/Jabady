import { MetadataRoute } from 'next';
import { blogPosts } from '@/data/content';
import { teamMembers } from '@/data/content';
import { caseStudies } from '@/data/content';

const BASE_URL = 'https://jabady.com';

// Use a fixed "site last updated" reference date so crawlers see stable timestamps
// per route. Update this whenever you ship a meaningful change to the site.
const SITE_LAST_UPDATED = new Date('2025-08-31');

const staticRoutes: { path: string; lastModified: Date; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']; priority: number }[] = [
  { path: '', lastModified: SITE_LAST_UPDATED, changeFrequency: 'weekly', priority: 1 },
  { path: '/about', lastModified: SITE_LAST_UPDATED, changeFrequency: 'monthly', priority: 0.9 },
  { path: '/services', lastModified: SITE_LAST_UPDATED, changeFrequency: 'monthly', priority: 0.9 },
  { path: '/industries', lastModified: SITE_LAST_UPDATED, changeFrequency: 'monthly', priority: 0.9 },
  { path: '/solutions', lastModified: SITE_LAST_UPDATED, changeFrequency: 'monthly', priority: 0.9 },
  { path: '/case-studies', lastModified: SITE_LAST_UPDATED, changeFrequency: 'weekly', priority: 0.9 },
  { path: '/resources', lastModified: SITE_LAST_UPDATED, changeFrequency: 'weekly', priority: 0.8 },
  { path: '/blog', lastModified: SITE_LAST_UPDATED, changeFrequency: 'daily', priority: 0.9 },
  { path: '/careers', lastModified: SITE_LAST_UPDATED, changeFrequency: 'weekly', priority: 0.7 },
  { path: '/contact', lastModified: SITE_LAST_UPDATED, changeFrequency: 'monthly', priority: 0.9 },
  { path: '/book-consultation', lastModified: SITE_LAST_UPDATED, changeFrequency: 'monthly', priority: 0.9 },
  { path: '/legal/privacy', lastModified: SITE_LAST_UPDATED, changeFrequency: 'yearly', priority: 0.3 },
  { path: '/legal/terms', lastModified: SITE_LAST_UPDATED, changeFrequency: 'yearly', priority: 0.3 },
  { path: '/legal/cookies', lastModified: SITE_LAST_UPDATED, changeFrequency: 'yearly', priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  // Static routes
  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((r) => ({
    url: `${BASE_URL}${r.path}`,
    lastModified: r.lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  // Blog posts
  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.id}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  // Team member profiles
  const teamEntries: MetadataRoute.Sitemap = teamMembers.map((member) => ({
    url: `${BASE_URL}/team/${member.slug}`,
    lastModified: SITE_LAST_UPDATED,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  // Case study detail pages
  const caseStudyEntries: MetadataRoute.Sitemap = caseStudies.map((cs) => ({
    url: `${BASE_URL}/case-studies/${cs.id}`,
    lastModified: SITE_LAST_UPDATED,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticEntries, ...blogEntries, ...teamEntries, ...caseStudyEntries];
}
