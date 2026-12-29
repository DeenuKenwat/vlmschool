import { doc, getDoc, setDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage, isFirebaseConfigured } from '@/lib/firebase';
import { SEED_SETTINGS } from '@/data/seedData';

const SETTINGS_DOC = ['site_settings', 'main'];

export async function getSiteSettings() {
  if (!isFirebaseConfigured || !db) {
    return SEED_SETTINGS;
  }
  try {
    const snap = await getDoc(doc(db, ...SETTINGS_DOC));
    if (!snap.exists()) {
      return SEED_SETTINGS;
    }
    return { ...SEED_SETTINGS, ...snap.data() };
  } catch (err) {
    console.warn('getSiteSettings fallback to seed:', err.message);
    return SEED_SETTINGS;
  }
}

export async function updateSiteSettings(payload) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Connect Firebase in .env to save settings.');
  }
  const data = { ...payload, id: 'main', updated_at: new Date().toISOString() };
  await setDoc(doc(db, ...SETTINGS_DOC), data, { merge: true });
  return data;
}

export async function uploadAsset(bucket, file, folder = 'uploads') {
  if (!isFirebaseConfigured || !storage) {
    throw new Error('Connect Firebase in .env to upload files to Firebase Storage.');
  }
  const ext = file.name.split('.').pop()?.toLowerCase() || 'bin';
  const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  // Folder path maps directly to storage.rules match blocks: /school-media/** and /school-documents/**
  const filePath = `${bucket}/${folder}/${safeName}`;
  const storageRef = ref(storage, filePath);

  await uploadBytes(storageRef, file, {
    contentType: file.type || (ext === 'pdf' ? 'application/pdf' : 'application/octet-stream'),
    cacheControl: 'public, max-age=3600',
  });

  const publicUrl = await getDownloadURL(storageRef);
  return { path: filePath, publicUrl };
}
