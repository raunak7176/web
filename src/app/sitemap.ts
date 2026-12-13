import { MetadataRoute } from 'next';
import { collection, getDocs, query, limit, getFirestore } from 'firebase/firestore';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { firebaseConfig } from '@/firebase/config';
import { isPubliclyPublished } from '@/lib/db';

export const revalidate = 3600;

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

function parseFirestoreDate(value: unknown): Date {
  if (!value) return new Date();
  if (typeof value === 'object' && value !== null) {
    const maybeTs = value as { toDate?: () => Date; seconds?: number };
    if (typeof maybeTs.toDate === 'function') {
      const d = maybeTs.toDate();
      if (!isNaN(d.getTime())) return d;
    }
    if (typeof maybeTs.seconds === 'number') {
      const d = new Date(maybeTs.seconds * 1000);
      if (!isNaN(d.getTime())) return d;
    }
  }
  if (typeof value === 'string' || typeof value === 'number') {
    const d = new Date(value);
    if (!isNaN(d.getTime())) return d;
  }
  return new Date();
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://truejobsindia.com';

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: 'hourly', priority: 1.0 },
    { url: `${baseUrl}/jobs`, changeFrequency: 'hourly', priority: 0.9 },
    { url: `${baseUrl}/results`, changeFrequency: 'hourly', priority: 0.9 },
    { url: `${baseUrl}/admit-cards`, changeFrequency: 'hourly', priority: 0.9 },
    { url: `${baseUrl}/answer-keys`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/syllabus`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/other-exams`, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/notifications`, changeFrequency: 'hourly', priority: 0.8 },
    { url: `${baseUrl}/about`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/contact`, changeFrequency: 'monthly', priority: 0.5 },
  ];

  const collections = [
    { name: 'jobs', path: 'jobs' },
    { name: 'results', path: 'results' },
    { name: 'admit_cards', path: 'admit-cards' },
    { name: 'answer-keys', path: 'answer-keys' },
    { name: 'syllabus', path: 'syllabus' },
    { name: 'other_exams', path: 'other-exams' },
  ];

  const dynamicPages: MetadataRoute.Sitemap = [];

  for (const col of collections) {
    try {
      const q = query(collection(db, col.name), limit(1000));
      const snapshot = await getDocs(q);
      snapshot.forEach((doc) => {
        const data = doc.data();
        if (data.slug && isPubliclyPublished(data.status)) {
          dynamicPages.push({
            url: `${baseUrl}/${col.path}/${data.slug}`,
            lastModified: parseFirestoreDate(data.updatedAt || data.createdAt || data.postedDate),
            changeFrequency: 'daily',
            priority: 0.8,
          });
        }
      });
    } catch (e) {
      console.error(`Failed to fetch sitemap data for ${col.name}:`, e);
    }
  }

  return [...staticPages, ...dynamicPages];
}
