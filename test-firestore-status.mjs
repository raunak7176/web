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
  const cols = ['admit_cards', 'answer-keys'];
  for (const c of cols) {
    try {
      const q = query(collection(db, c));
      const snap = await getDocs(q);
      snap.forEach(doc => {
        console.log(`[${c}] Doc ${doc.id}: status = ${doc.data().status}`);
      });
    } catch (e) {
      console.error(e.message);
    }
  }
  process.exit(0);
}

test();
