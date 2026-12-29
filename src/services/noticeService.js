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
import { SEED_NOTICES } from '@/data/seedData';

const COL = 'notices';

export async function getNotices({ includeUnpublished = false, tickerOnly = false } = {}) {
  if (!isFirebaseConfigured || !db) {
    return SEED_NOTICES.filter((n) => {
      if (!includeUnpublished && !n.is_published) return false;
      if (tickerOnly && !n.show_in_ticker) return false;
      return true;
    });
  }
  try {
    const q = includeUnpublished
      ? collection(db, COL)
      : query(collection(db, COL), where('is_published', '==', true));
    const snap = await getDocs(q);
    let items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    if (tickerOnly) {
      items = items.filter((n) => Boolean(n.show_in_ticker));
    }
    items.sort((a, b) => {
      if (Boolean(b.is_pinned) !== Boolean(a.is_pinned)) {
        return b.is_pinned ? 1 : -1;
      }
      return String(b.publish_date || '').localeCompare(String(a.publish_date || ''));
    });
    return items.length || includeUnpublished ? items : SEED_NOTICES.filter((n) => !tickerOnly || n.show_in_ticker);
  } catch (err) {
    console.warn('getNotices fallback to seed:', err.message);
    return SEED_NOTICES;
  }
}

export async function createNotice(payload) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Connect Firebase in .env to publish notices.');
  }
  const now = new Date().toISOString();
  const data = { ...payload, created_at: now, updated_at: now };
  const ref = await addDoc(collection(db, COL), data);
  return { id: ref.id, ...data };
}

export async function updateNotice(id, payload) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Connect Firebase in .env to update notices.');
  }
  const updated = { ...payload, updated_at: new Date().toISOString() };
  await updateDoc(doc(db, COL, id), updated);
  return { id, ...updated };
}

export async function deleteNotice(id) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Connect Firebase in .env to delete notices.');
  }
  await deleteDoc(doc(db, COL, id));
}
