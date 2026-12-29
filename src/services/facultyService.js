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
import { SEED_FACULTY } from '@/data/seedData';

const COL = 'faculty';

export async function getFaculty({ includeUnpublished = false } = {}) {
  if (!isFirebaseConfigured || !db) {
    return includeUnpublished ? SEED_FACULTY : SEED_FACULTY.filter((f) => f.is_published);
  }
  try {
    const q = includeUnpublished
      ? collection(db, COL)
      : query(collection(db, COL), where('is_published', '==', true));
    const snap = await getDocs(q);
    const items = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => {
        const ord = (a.display_order ?? 0) - (b.display_order ?? 0);
        return ord !== 0 ? ord : String(a.name || '').localeCompare(String(b.name || ''));
      });
    return items.length || includeUnpublished ? items : SEED_FACULTY;
  } catch (err) {
    console.warn('getFaculty fallback to seed:', err.message);
    return SEED_FACULTY;
  }
}

export async function createFaculty(payload) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Connect Firebase in .env to add faculty.');
  }
  const now = new Date().toISOString();
  const data = { ...payload, created_at: now, updated_at: now };
  const ref = await addDoc(collection(db, COL), data);
  return { id: ref.id, ...data };
}

export async function updateFaculty(id, payload) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Connect Firebase in .env to update faculty.');
  }
  const updated = { ...payload, updated_at: new Date().toISOString() };
  await updateDoc(doc(db, COL, id), updated);
  return { id, ...updated };
}

export async function deleteFaculty(id) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Connect Firebase in .env to delete faculty.');
  }
  await deleteDoc(doc(db, COL, id));
}
