import { doc, setDoc } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase';
import {
  SEED_CAMPUSES,
  SEED_DOCUMENTS,
  SEED_FACULTY,
  SEED_GALLERY,
  SEED_LEADERSHIP,
  SEED_NOTICES,
  SEED_SETTINGS,
} from '@/data/seedData';

/**
 * One-click idempotent Firestore seed utility for authenticated admins.
 * Uses deterministic document IDs so re-running never creates duplicate rows.
 */
export async function seedFirestoreDatabase() {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Connect Firebase in .env before seeding Firestore.');
  }
  const now = new Date().toISOString();

  await setDoc(
    doc(db, 'site_settings', 'main'),
    { ...SEED_SETTINGS, id: 'main', updated_at: now },
    { merge: true }
  );

  await Promise.all([
    ...SEED_CAMPUSES.map((c) =>
      setDoc(doc(db, 'campuses', c.id), { ...c, created_at: now, updated_at: now }, { merge: true })
    ),
    ...SEED_NOTICES.map((n) =>
      setDoc(doc(db, 'notices', n.id), { ...n, created_at: now, updated_at: now }, { merge: true })
    ),
    ...SEED_LEADERSHIP.map((l) =>
      setDoc(
        doc(db, 'leadership_messages', l.id),
        { ...l, created_at: now, updated_at: now },
        { merge: true }
      )
    ),
    ...SEED_DOCUMENTS.map((d) =>
      setDoc(doc(db, 'documents', d.id), { ...d, created_at: now, updated_at: now }, { merge: true })
    ),
    ...SEED_GALLERY.map((g) =>
      setDoc(
        doc(db, 'gallery_items', g.id),
        { ...g, created_at: now, updated_at: now },
        { merge: true }
      )
    ),
    ...SEED_FACULTY.map((f) =>
      setDoc(doc(db, 'faculty', f.id), { ...f, created_at: now, updated_at: now }, { merge: true })
    ),
  ]);

  return {
    campuses: SEED_CAMPUSES.length,
    notices: SEED_NOTICES.length,
    leadership: SEED_LEADERSHIP.length,
    documents: SEED_DOCUMENTS.length,
    gallery: SEED_GALLERY.length,
    faculty: SEED_FACULTY.length,
  };
}
