import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, collection, getDocs, query, where } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAL307WehYK2BCkjAM4WmWlqCbQ08IkVvs",
  authDomain: "true-jobs-india.firebaseapp.com",
  projectId: "true-jobs-india",
  storageBucket: "true-jobs-india.firebasestorage.app",
  messagingSenderId: "411601050907",
  appId: "1:411601050907:web:89bbc3c9c7307b11db87be",
  measurementId: "G-P8WNE38B1L"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

async function test() {
  const cols = ['jobs', 'results', 'admit_cards', 'answer-keys', 'answer_keys', 'syllabus'];
  for (const c of cols) {
    try {
      console.log(`Testing collection: ${c}`);
      
      const q = query(collection(db, c));
      const snap = await getDocs(q);
      
      let pubCount = 0;
      let capPubCount = 0;
      let otherCount = 0;
      snap.forEach(doc => {
        const status = doc.data().status;
        if (status === 'published') pubCount++;
        else if (status === 'Published') capPubCount++;
        else otherCount++;
      });
      console.log(`- Found ${snap.size} docs in ${c}`);
      console.log(`  - published: ${pubCount}`);
      console.log(`  - Published: ${capPubCount}`);
      console.log(`  - other/missing: ${otherCount}`);
    } catch (e) {
      console.error(`- Failed to fetch ${c}: ${e.message}`);
    }
  }
  process.exit(0);
}

test();
