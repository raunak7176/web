import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, collection, getDocs, query, where } from 'firebase/firestore';
import { firebaseConfig } from './src/firebase/config';

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

async function test() {
  const cols = ['jobs', 'results', 'admit_cards', 'answer-keys', 'answer_keys', 'syllabus'];
  for (const c of cols) {
    try {
      console.log(`Testing collection: ${c}`);
      const q = query(collection(db, c), where('status', 'in', ['published', 'Published']));
      const snap = await getDocs(q);
      console.log(`- Success! Found ${snap.size} docs in ${c}`);
    } catch (e: any) {
      console.error(`- Failed to fetch ${c}: ${e.message}`);
    }
    
    try {
      const q2 = query(collection(db, c), where('status', '==', 'published'));
      const snap2 = await getDocs(q2);
      console.log(`- Success (== published)! Found ${snap2.size} docs in ${c}`);
    } catch (e: any) {
      console.error(`- Failed to fetch (== published) ${c}: ${e.message}`);
    }
    
    try {
      const q3 = query(collection(db, c), where('status', '==', 'Published'));
      const snap3 = await getDocs(q3);
      console.log(`- Success (== Published)! Found ${snap3.size} docs in ${c}`);
    } catch (e: any) {
      console.error(`- Failed to fetch (== Published) ${c}: ${e.message}`);
    }
  }
  process.exit(0);
}

test();
