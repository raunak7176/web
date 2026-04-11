import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.truejobsindia.com'

  const staticPages = [
    '/',
    '/about',
    '/contact',
    '/disclaimer',
    '/help',
    '/privacy',
    '/terms',
    '/jobs',
    '/results',
    '/admit-cards',
    '/answer-keys',
    '/syllabus',
    '/other-exams',
    '/notifications',
    '/breaking-news',
    '/sitemap',
  ];

  const categoryPages = [
    'ssc',
    'railway',
    'banking',
    'defence',
    'police',
    'state-govt',
    'teaching',
    'engineering',
    'medical',
    'agriculture',
  ];

  const staticUrls = staticPages.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'daily' as const,
    priority: path === '/' ? 1.0 : 0.8,
  }));

  const categoryUrls = categoryPages.map((slug) => ({
    url: `${baseUrl}/category/${slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [
    ...staticUrls,
    ...categoryUrls,
  ];
}
