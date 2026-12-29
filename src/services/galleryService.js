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
import { SEED_GALLERY } from '@/data/seedData';

const COL = 'gallery_items';

export async function getGalleryItems({ includeUnpublished = false, category = 'all' } = {}) {
  if (!isFirebaseConfigured || !db) {
    return SEED_GALLERY.filter((g) => {
      if (!includeUnpublished && !g.is_published) return false;
      if (category && category !== 'all' && g.category !== category) return false;
      return true;
    });
  }
  try {
    const q = includeUnpublished
      ? collection(db, COL)
      : query(collection(db, COL), where('is_published', '==', true));
    const snap = await getDocs(q);
    let items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    if (category && category !== 'all') {
      items = items.filter((g) => g.category === category);
    }
    items.sort((a, b) => {
      if (Boolean(b.is_featured) !== Boolean(a.is_featured)) {
        return b.is_featured ? 1 : -1;
      }
      return String(b.event_date || b.created_at || '').localeCompare(
        String(a.event_date || a.created_at || '')
      );
    });
    return items.length || includeUnpublished
      ? items
      : SEED_GALLERY.filter((g) => category === 'all' || g.category === category);
  } catch (err) {
    console.warn('getGalleryItems fallback to seed:', err.message);
    return SEED_GALLERY;
  }
}

export async function createGalleryItem(payload) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Connect Firebase in .env to add gallery items.');
  }
  const now = new Date().toISOString();
  const data = { ...payload, created_at: now, updated_at: now };
  const ref = await addDoc(collection(db, COL), data);
  return { id: ref.id, ...data };
}

export async function updateGalleryItem(id, payload) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Connect Firebase in .env to update gallery items.');
  }
  const updated = { ...payload, updated_at: new Date().toISOString() };
  await updateDoc(doc(db, COL, id), updated);
  return { id, ...updated };
}

export async function deleteGalleryItem(id) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Connect Firebase in .env to delete gallery items.');
  }
  await deleteDoc(doc(db, COL, id));
}
