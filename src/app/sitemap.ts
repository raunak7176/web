import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.truejobsindia.com'

  const mainPages = ['/jobs', '/results', '/admit-cards', '/answer-keys'];
  const secondaryPages = [
    '/syllabus',
    '/other-exams',
    '/notifications',
    '/breaking-news',
    '/contact',
    '/about',
  ];
  const utilityPages = ['/privacy', '/terms', '/disclaimer', '/help', '/sitemap'];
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

  const mainUrls = mainPages.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'daily' as const,
    priority: 0.9,
  }));
  
  const secondaryUrls = secondaryPages.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const utilityUrls = utilityPages.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  }));

  const categoryUrls = categoryPages.map((slug) => ({
    url: `${baseUrl}/category/${slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const homeUrl = {
    url: baseUrl,
    lastModified: new Date().toISOString(),
    changeFrequency: 'daily' as const,
    priority: 1.0,
  };

  return [
    homeUrl,
    ...mainUrls,
    ...secondaryUrls,
    ...categoryUrls,
    ...utilityUrls,
  ];
}
