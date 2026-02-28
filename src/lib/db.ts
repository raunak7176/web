
import { PortalItem, BreakingNews, Category } from './types';

// Mock data generator for initial state/fallback
const generateMockItems = (category: Category, count: number): PortalItem[] => {
  return Array.from({ length: count }).map((_, i) => ({
    id: `${category}-${i}`,
    title: `${category.replace('_', ' ').toUpperCase()} Update ${i + 1}: ${['UPSC', 'SSC', 'IBPS', 'Railways', 'State PSC'][i % 5]} recruitment 2024`,
    category,
    publishDate: new Date(Date.now() - i * 86400000).toISOString().split('T')[0],
    description: `Detailed description for ${category} ${i + 1}. Eligibility criteria and application process updates included.`,
    link: '#',
    organization: ['Union Public Service Commission', 'Staff Selection Commission', 'Institute of Banking Personnel Selection', 'Ministry of Railways'][i % 4]
  }));
};

const mockBreakingNews: BreakingNews[] = [
  { id: '1', text: 'SSC CGL Tier 1 Result Declared - Check Now!', timestamp: new Date().toISOString() },
  { id: '2', text: 'UPSC CSE 2024 Notification Out: 1056 Vacancies', timestamp: new Date().toISOString() },
  { id: '3', text: 'Admit Card for IBPS PO Mains available for download.', timestamp: new Date().toISOString() }
];

export async function getPortalItems(category: Category, limit: number = 6): Promise<PortalItem[]> {
  // In a real app, you'd use:
  // const q = query(collection(db, category), orderBy('publishDate', 'desc'), limit(limit));
  // const snapshot = await getDocs(q);
  // return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PortalItem));
  
  // Return mock for now
  return generateMockItems(category, limit);
}

export async function getBreakingNews(): Promise<BreakingNews[]> {
  // Real implementation:
  // const snapshot = await getDocs(collection(db, 'breakingNews'));
  // return snapshot.docs.map(doc => doc.data() as BreakingNews);
  return mockBreakingNews;
}

export async function searchItems(queryStr: string): Promise<PortalItem[]> {
  // Simulating a cross-collection search
  const categories: Category[] = ['jobs', 'results', 'admit_cards'];
  const allItems = (await Promise.all(categories.map(c => getPortalItems(c, 10)))).flat();
  
  const lowerQuery = queryStr.toLowerCase();
  return allItems.filter(item => 
    item.title.toLowerCase().includes(lowerQuery) || 
    item.organization?.toLowerCase().includes(lowerQuery)
  );
}
