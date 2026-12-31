import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/data/site';
import { SECTORS } from '@/lib/data/sectors';
import { getAllProjects, getNews } from '@/lib/cms';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, news] = await Promise.all([getAllProjects(), getNews()]);
  const now = new Date();
  const base = SITE.url;

  const staticRoutes = ['', '/about', '/services', '/projects', '/clients', '/commitments', '/credentials', '/news', '/careers', '/contact'].map(
    (path) => ({
      url: `${base}${path}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: path === '' ? 1 : 0.8,
    }),
  );

  const sectorRoutes = SECTORS.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const projectRoutes = projects.map((p) => ({
    url: `${base}/projects/${p.slug}`,
    lastModified: now,
    changeFrequency: 'yearly' as const,
    priority: 0.6,
  }));

  const newsRoutes = news.map((post) => ({
    url: `${base}/news/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'yearly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...sectorRoutes, ...projectRoutes, ...newsRoutes];
}
