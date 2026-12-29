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

const COL = 'inquiries';
const LOCAL_KEY = 'vlm_preview_inquiries_v1';

function readLocalInquiries() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]');
  } catch {
    return [];
  }
}

function writeLocalInquiries(rows) {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(rows));
  } catch {
    // ignore storage quota errors
  }
}

export async function submitInquiry(payload) {
  const reference_code = payload.reference_code || generateReferenceCode('VLM');
  const now = new Date().toISOString();

  // Matches strict Firestore rules `hasOnly` allowlist for public inquiry create
  const record = {
    reference_code,
    campus_id: payload.campus_id || null,
    campus_name: payload.campus_name || null,
    parent_name: payload.parent_name.trim(),
    student_name: payload.student_name.trim(),
    target_class: payload.target_class,
    phone: payload.phone.trim(),
    email: payload.email?.trim() || null,
    message: payload.message?.trim() || null,
    source: payload.source || 'website_form',
    status: 'new',
    created_at: now,
    updated_at: now,
  };

  if (!isFirebaseConfigured || !db) {
    const localRecord = {
      ...record,
      id: `preview-${Date.now()}`,
      preview_mode: true,
    };
    const existing = readLocalInquiries();
    writeLocalInquiries([localRecord, ...existing]);
    return localRecord;
  }

  // Public users have CREATE-only permission (no read/list), so we do not read back.
  const ref = await addDoc(collection(db, COL), record);
  return { id: ref.id, ...record };
}

export async function getInquiries() {
  if (!isFirebaseConfigured || !db) {
    return readLocalInquiries();
  }
  const q = query(collection(db, COL), orderBy('created_at', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => {
    const data = d.data();
    return {
      id: d.id,
      ...data,
      campuses: data.campus_id
        ? { id: data.campus_id, short_name: data.campus_name || 'Campus' }
        : null,
    };
  });
}

export async function updateInquiry(id, updates) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Connect Firebase in .env to manage inquiries.');
  }
  const payload = { ...updates, updated_at: new Date().toISOString() };
  await updateDoc(doc(db, COL, id), payload);
  return { id, ...payload };
}

export async function deleteInquiry(id) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Connect Firebase in .env to delete inquiries.');
  }
  await deleteDoc(doc(db, COL, id));
}
