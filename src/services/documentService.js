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
import { SEED_DOCUMENTS } from '@/data/seedData';

const COL = 'documents';

export async function getDocuments({ includeUnpublished = false, category } = {}) {
  if (!isFirebaseConfigured || !db) {
    return SEED_DOCUMENTS.filter((d) => {
      if (!includeUnpublished && !d.is_published) return false;
      if (category && d.category !== category) return false;
      return true;
    });
  }
  try {
    const q = includeUnpublished
      ? collection(db, COL)
      : query(collection(db, COL), where('is_published', '==', true));
    const snap = await getDocs(q);
    let items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    if (category) {
      items = items.filter((d) => d.category === category);
    }
    items.sort((a, b) => String(b.created_at || '').localeCompare(String(a.created_at || '')));
    return items.length || includeUnpublished
      ? items
      : SEED_DOCUMENTS.filter((d) => !category || d.category === category);
  } catch (err) {
    console.warn('getDocuments fallback to seed:', err.message);
    return SEED_DOCUMENTS;
  }
}

export async function createDocument(payload) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Connect Firebase in .env to add documents.');
  }
  const now = new Date().toISOString();
  const data = { ...payload, created_at: now, updated_at: now };
  const ref = await addDoc(collection(db, COL), data);
  return { id: ref.id, ...data };
}

export async function updateDocument(id, payload) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Connect Firebase in .env to update documents.');
  }
  const updated = { ...payload, updated_at: new Date().toISOString() };
  await updateDoc(doc(db, COL, id), updated);
  return { id, ...updated };
}

export async function deleteDocument(id) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Connect Firebase in .env to delete documents.');
  }
  await deleteDoc(doc(db, COL, id));
}
