import {
  collection,
  doc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase';
import { generateReferenceCode } from '@/lib/formatters';

const COL = 'grievances';

export async function submitGrievance(payload) {
  const reference_code = payload.reference_code || generateReferenceCode('GRV');
  const now = new Date().toISOString();

  // Matches strict Firestore rules `hasOnly` allowlist for public grievance create
  const record = {
    reference_code,
    campus_id: payload.campus_id || null,
    campus_name: payload.campus_name || null,
    reporter_name: payload.reporter_name.trim(),
    phone_or_email: payload.phone_or_email.trim(),
    category: payload.category || 'General Grievance',
    details: payload.details.trim(),
    status: 'submitted',
    created_at: now,
    updated_at: now,
  };

  if (!isFirebaseConfigured || !db) {
    return {
      ...record,
      id: `preview-grv-${Date.now()}`,
      preview_mode: true,
    };
  }

  const ref = await addDoc(collection(db, COL), record);
  return { id: ref.id, ...record };
}

export async function getGrievances() {
  if (!isFirebaseConfigured || !db) return [];
  const q = query(collection(db, COL), orderBy('created_at', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => {
    const data = d.data();
    return {
      id: d.id,
      ...data,
      campuses: data.campus_id
        ? { id: data.campus_id, short_name: data.campus_name || 'All Campuses' }
        : null,
    };
  });
}

export async function updateGrievance(id, updates) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Connect Firebase in .env to update grievances.');
  }
  const payload = { ...updates, updated_at: new Date().toISOString() };
  await updateDoc(doc(db, COL, id), payload);
  return { id, ...payload };
}

export async function deleteGrievance(id) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Connect Firebase in .env to delete grievances.');
  }
  await deleteDoc(doc(db, COL, id));
}
