import {
  collection,
  doc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase';
import { SEED_CAMPUSES } from '@/data/seedData';

const COL = 'campuses';

function mapDoc(snap) {
  return { id: snap.id, ...snap.data() };
}

export async function getCampuses({ includeInactive = false } = {}) {
  if (!isFirebaseConfigured || !db) {
    return includeInactive ? SEED_CAMPUSES : SEED_CAMPUSES.filter((c) => c.is_active);
  }
  try {
    const q = includeInactive
      ? collection(db, COL)
      : query(collection(db, COL), where('is_active', '==', true));
    const snap = await getDocs(q);
    const items = snap.docs
      .map(mapDoc)
      .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));
    return items.length ? items : SEED_CAMPUSES;
  } catch (err) {
    console.warn('getCampuses fallback to seed:', err.message);
    return SEED_CAMPUSES;
  }
}

export async function createCampus(payload) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Connect Firebase in .env to save changes.');
  }
  const now = new Date().toISOString();
  const data = { ...payload, created_at: now, updated_at: now };
  const ref = await addDoc(collection(db, COL), data);
  return { id: ref.id, ...data };
}

export async function updateCampus(id, payload) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Connect Firebase in .env to update campuses.');
  }
  const updated = { ...payload, updated_at: new Date().toISOString() };
  await updateDoc(doc(db, COL, id), updated);
  return { id, ...updated };
}

export async function deleteCampus(id) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Connect Firebase in .env to delete campuses.');
  }
  await deleteDoc(doc(db, COL, id));
}
