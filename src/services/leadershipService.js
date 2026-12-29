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
import { SEED_LEADERSHIP } from '@/data/seedData';

const COL = 'leadership_messages';

export async function getLeadershipMessages({ includeUnpublished = false } = {}) {
  if (!isFirebaseConfigured || !db) {
    return includeUnpublished ? SEED_LEADERSHIP : SEED_LEADERSHIP.filter((l) => l.is_published);
  }
  try {
    const q = includeUnpublished
      ? collection(db, COL)
      : query(collection(db, COL), where('is_published', '==', true));
    const snap = await getDocs(q);
    const items = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));
    return items.length || includeUnpublished ? items : SEED_LEADERSHIP;
  } catch (err) {
    console.warn('getLeadershipMessages fallback to seed:', err.message);
    return SEED_LEADERSHIP;
  }
}

export async function createLeadershipMessage(payload) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Connect Firebase in .env to add messages.');
  }
  const now = new Date().toISOString();
  const data = { ...payload, created_at: now, updated_at: now };
  const ref = await addDoc(collection(db, COL), data);
  return { id: ref.id, ...data };
}

export async function updateLeadershipMessage(id, payload) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Connect Firebase in .env to update messages.');
  }
  const updated = { ...payload, updated_at: new Date().toISOString() };
  await updateDoc(doc(db, COL, id), updated);
  return { id, ...updated };
}

export async function deleteLeadershipMessage(id) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Connect Firebase in .env to delete messages.');
  }
  await deleteDoc(doc(db, COL, id));
}
