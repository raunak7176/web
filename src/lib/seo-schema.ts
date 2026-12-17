import type { Metadata } from 'next';

export const BASE_URL = 'https://truejobsindia.com';

export function toIsoDate(value: unknown): string | undefined {
  if (!value) return undefined;
  if (typeof value === 'object' && value !== null) {
    const maybeTs = value as { toDate?: () => Date; seconds?: number };
    if (typeof maybeTs.toDate === 'function') {
      const d = maybeTs.toDate();
      if (!isNaN(d.getTime())) return d.toISOString();
    }
    if (typeof maybeTs.seconds === 'number') {
      const d = new Date(maybeTs.seconds * 1000);
      if (!isNaN(d.getTime())) return d.toISOString();
    }
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return undefined;

    // Handle Indian DD-MM-YYYY or DD/MM/YYYY format before native Date parsing
    const dmyMatch = trimmed.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
    if (dmyMatch) {
      const day = parseInt(dmyMatch[1], 10);
      const month = parseInt(dmyMatch[2], 10);
      const year = parseInt(dmyMatch[3], 10);
      if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
        const d = new Date(Date.UTC(year, month - 1, day));
        if (!isNaN(d.getTime())) return d.toISOString();
      }
    }

    const d = new Date(trimmed);
    if (!isNaN(d.getTime())) return d.toISOString();
  }
  if (typeof value === 'number') {
    const d = new Date(value);
    if (!isNaN(d.getTime())) return d.toISOString();
  }
  return undefined;
}

export function stripHtml(text?: string): string {
  if (!text || typeof text !== 'string') return '';
  return text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function resolveCanonical(rawCanonical: unknown, route: string, slug: string): string {
  const fallback = `${BASE_URL}/${route}/${slug}`;
  if (typeof rawCanonical !== 'string' || !rawCanonical.trim()) {
    return fallback;
  }
  const trimmed = rawCanonical.trim();
  if (trimmed.startsWith('/')) {
    return `${BASE_URL}${trimmed}`;
  }
  return trimmed
    .replace(/^https?:\/\/(www\.)?truejobsindia\.in/i, BASE_URL)
    .replace(/^https?:\/\/www\.truejobsindia\.com/i, BASE_URL);
}

function parseRobots(robotsValue: unknown): Metadata['robots'] {
  if (typeof robotsValue === 'string' && robotsValue.trim().length > 0) {
    const lower = robotsValue.toLowerCase();
    return {
      index: !lower.includes('noindex'),
      follow: !lower.includes('nofollow'),
    };
  }
  return { index: true, follow: true };
}

export function buildDetailMetadata(
  doc: Record<string, any>,
  options: {
    route: string;
    slug: string;
    fallbackTitleSuffix?: string;
    defaultDescription: string;
  }
): Metadata {
  const rawTitle =
    doc.metaTitle ||
    doc.meta_title ||
    (options.fallbackTitleSuffix ? `${doc.title} ${options.fallbackTitleSuffix}` : doc.title);

  const rawDescription =
    doc.metaDescription ||
    doc.meta_description ||
    doc.shortInfo ||
    doc.description ||
    options.defaultDescription;

  const description = stripHtml(String(rawDescription)).slice(0, 320) || options.defaultDescription;
  const canonical = resolveCanonical(doc.canonicalUrl, options.route, options.slug);

  return {
    title: String(rawTitle),
    description,
    robots: parseRobots(doc.robots),
    openGraph: {
      title: String(rawTitle),
      description,
      url: canonical,
      siteName: 'True Jobs India',
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: String(rawTitle),
      description,
    },
    alternates: {
      canonical,
    },
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildArticleSchema(
  doc: Record<string, any>,
  options: {
    url: string;
    fallbackDescription: string;
  }
) {
  const datePublished =
    toIsoDate(doc.postedDate) ||
    toIsoDate(doc.releaseDate) ||
    toIsoDate(doc.resultDate) ||
    toIsoDate(doc.createdAt) ||
    new Date().toISOString();

  const dateModified =
    toIsoDate(doc.updatedAt) ||
    toIsoDate(doc.postedDate) ||
    toIsoDate(doc.createdAt) ||
    datePublished;

  const description =
    stripHtml(
      doc.metaDescription ||
        doc.meta_description ||
        doc.shortInfo ||
        doc.description ||
        options.fallbackDescription
    ) || options.fallbackDescription;

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: doc.metaTitle || doc.meta_title || doc.title,
    description,
    datePublished,
    dateModified,
    author: {
      '@type': 'Organization',
      name: doc.organization || doc.authority || 'True Jobs India',
    },
    publisher: {
      '@type': 'Organization',
      name: 'True Jobs India',
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/icon.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': options.url,
    },
  };
}

function extractBaseSalary(doc: Record<string, any>) {
  const raw = doc.salary ?? doc.payScale;
  if (raw === undefined || raw === null) return undefined;
  const str = String(raw).replace(/,/g, '');
  const matches = str.match(/\d+(\.\d+)?/g);
  if (!matches || matches.length === 0) return undefined;

  const nums = matches.map(Number).filter((n) => !isNaN(n) && n > 0);
  if (nums.length === 0) return undefined;

  const valueObj =
    nums.length >= 2
      ? {
          '@type': 'QuantitativeValue',
          minValue: Math.min(nums[0], nums[1]),
          maxValue: Math.max(nums[0], nums[1]),
          unitText: 'MONTH',
        }
      : {
          '@type': 'QuantitativeValue',
          value: nums[0],
          unitText: 'MONTH',
        };

  return {
    '@type': 'MonetaryAmount',
    currency: 'INR',
    value: valueObj,
  };
}

export function buildJobPostingSchema(doc: Record<string, any>, url: string) {
  const datePosted =
    toIsoDate(doc.postedDate) ||
    toIsoDate(doc.createdAt) ||
    toIsoDate(doc.updatedAt) ||
    new Date().toISOString();

  const rawLastDate =
    doc.lastDate ||
    doc.last_date ||
    doc.dates?.find?.((d: any) => typeof d?.title === 'string' && d.title.toLowerCase().includes('last'))?.value ||
    doc.importantDates?.find?.((d: any) => typeof d?.title === 'string' && d.title.toLowerCase().includes('last'))?.date;
  const validThrough = toIsoDate(rawLastDate);

  const baseSalary = extractBaseSalary(doc);

  const schema: Record<string, any> = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: doc.title,
    description:
      stripHtml(doc.metaDescription || doc.meta_description || doc.shortInfo || doc.description || doc.title) ||
      doc.title,
    datePosted,
    employmentType: doc.employmentType || 'FULL_TIME',
    hiringOrganization: {
      '@type': 'Organization',
      name: doc.organization || doc.authority || 'Government of India',
      sameAs: doc.officialWebsite || BASE_URL,
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressRegion: doc.state || 'India',
        addressCountry: 'IN',
      },
    },
    url,
  };

  if (validThrough) {
    schema.validThrough = validThrough;
  }
  if (baseSalary) {
    schema.baseSalary = baseSalary;
  }

  return schema;
}
