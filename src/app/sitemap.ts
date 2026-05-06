import { MetadataRoute } from 'next'
import { collection, getDocs, query, where, getFirestore } from 'firebase/firestore'
import { initializeApp, getApps, getApp } from 'firebase/app';
import { firebaseConfig } from '@/firebase/config';

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://truejobsindia.com'
  
  // Static pages
  const staticPages = [
    { url: baseUrl, priority: 1.0 },
    { url: `${baseUrl}/jobs`, priority: 0.9 },
    { url: `${baseUrl}/results`, priority: 0.9 },
    { url: `${baseUrl}/admit-cards`, priority: 0.9 },
    { url: `${baseUrl}/answer-keys`, priority: 0.9 },
    { url: `${baseUrl}/syllabus`, priority: 0.9 },
  ]
  
  // Collections fetch karo
  const collections = [
    { name: 'jobs', path: 'jobs' },
    { name: 'results', path: 'results' },
    { name: 'admit_cards', path: 'admit-cards' },
    { name: 'answer_keys', path: 'answer-keys' },
    { name: 'syllabus', path: 'syllabus' },
  ]
  
  const dynamicPages: MetadataRoute.Sitemap = []
  
  for (const col of collections) {
    try {
      // Trying "published" (lowercase) first as requested
      const q = query(
        collection(db, col.name),
        where('status', 'in', ['published', 'Published'])
      )
      const snapshot = await getDocs(q)
      snapshot.forEach(doc => {
        const data = doc.data()
        if (data.slug) {
          // Attempt to get a valid date
          let lastModified = new Date();
          if (data.updatedAt?.toDate) {
            lastModified = data.updatedAt.toDate();
          } else if (data.createdAt?.toDate) {
            lastModified = data.createdAt.toDate();
          }

          dynamicPages.push({
            url: `${baseUrl}/${col.path}/${data.slug}`,
            lastModified: lastModified,
            changeFrequency: 'daily' as const,
            priority: 0.8,
          })
        }
      })
    } catch (e) {
      console.error(`Failed to fetch sitemap data for ${col.name}:`, e);
    }
  }
  
  return [...staticPages, ...dynamicPages]
}
