import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, collection, query, where, getDocs, limit, doc, getDoc, orderBy } from 'firebase/firestore';
import { firebaseConfig } from '@/firebase/config';

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

const HIDDEN_STATUSES = new Set(['draft', 'archived', 'inactive']);

export function isPubliclyPublished(status?: string): boolean {
  if (!status || typeof status !== 'string') return true;
  const normalized = status.trim().toLowerCase();
  if (!normalized) return true;
  return !HIDDEN_STATUSES.has(normalized);
}

export async function getJobBySlug(slug: string) {
  const q = query(collection(db, 'jobs'), where('slug', '==', slug), limit(1));
  const querySnapshot = await getDocs(q);
  
  if (querySnapshot.empty) {
    // Try to fetch by ID as fallback (for backward compatibility)
    const docRef = doc(db, 'jobs', slug);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      const data = docSnap.data();
      if (!isPubliclyPublished(data?.status)) return null;
      return { id: docSnap.id, ...data };
    }
    return null;
  }
  
  const docSnap = querySnapshot.docs[0];
  const data = docSnap.data();
  if (!isPubliclyPublished(data?.status)) return null;
  return { id: docSnap.id, ...data };
}

export async function getRelatedJobs(category: string, currentId: string, limitCount = 3) {
  const q = query(
    collection(db, 'jobs'),
    where('category', '==', category),
    limit(limitCount + 5)
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs
    .map(doc => ({ id: doc.id, ...doc.data() } as Record<string, any>))
    .filter(job => job.id !== currentId && isPubliclyPublished(job.status))
    .slice(0, limitCount);
}

export async function getEntityBySlug(collectionName: string, slug: string) {
  const q = query(collection(db, collectionName), where('slug', '==', slug), limit(1));
  const querySnapshot = await getDocs(q);
  
  if (querySnapshot.empty) {
    const docRef = doc(db, collectionName, slug);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      const data = docSnap.data();
      if (!isPubliclyPublished(data?.status)) return null;
      return { id: docSnap.id, ...data };
    }
    return null;
  }
  
  const docSnap = querySnapshot.docs[0];
  const data = docSnap.data();
  if (!isPubliclyPublished(data?.status)) return null;
  return { id: docSnap.id, ...data };
}

function serializeValue(value: unknown): unknown {
  if (value === null || value === undefined) return value;
  if (value instanceof Date) {
    return isNaN(value.getTime()) ? null : value.toISOString();
  }
  if (typeof value === 'object') {
    const maybeTs = value as { toDate?: () => Date; seconds?: number; nanoseconds?: number };
    if (typeof maybeTs.toDate === 'function') {
      const d = maybeTs.toDate();
      return isNaN(d.getTime()) ? null : d.toISOString();
    }
    if (typeof maybeTs.seconds === 'number' && typeof maybeTs.nanoseconds === 'number') {
      const d = new Date(maybeTs.seconds * 1000);
      return isNaN(d.getTime()) ? null : d.toISOString();
    }
    if (Array.isArray(value)) {
      return value.map(serializeValue);
    }
    const serializedObj: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      serializedObj[k] = serializeValue(v);
    }
    return serializedObj;
  }
  return value;
}

export function serializeFirestoreDoc<T = Record<string, any>>(
  id: string,
  data: Record<string, any>
): T {
  const serialized = serializeValue(data) as Record<string, unknown>;
  return { id, ...serialized } as T;
}

export async function getPublishedCollection<T = Record<string, any>>(
  collectionName: string,
  maxItems = 100
): Promise<T[]> {
  try {
    let snapshot;
    try {
      const orderedQuery = query(
        collection(db, collectionName),
        orderBy('createdAt', 'desc'),
        limit(maxItems)
      );
      snapshot = await getDocs(orderedQuery);
      if (snapshot.empty) {
        const fallbackQuery = query(collection(db, collectionName), limit(maxItems));
        snapshot = await getDocs(fallbackQuery);
      }
    } catch {
      const fallbackQuery = query(collection(db, collectionName), limit(maxItems));
      snapshot = await getDocs(fallbackQuery);
    }

    return snapshot.docs
      .filter((docSnap) => isPubliclyPublished(docSnap.data()?.status))
      .map((docSnap) => serializeFirestoreDoc<T>(docSnap.id, docSnap.data()));
  } catch (error) {
    console.error(`Failed to fetch published collection ${collectionName}:`, error);
    return [];
  }
}
