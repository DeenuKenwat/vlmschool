import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from '@/lib/firebase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [adminProfile, setAdminProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState('');
  const [unregisteredUser, setUnregisteredUser] = useState(null);

  const loadAdminProfile = useCallback(async (authUser) => {
    if (!authUser || !db) {
      setAdminProfile(null);
      setUnregisteredUser(null);
      return null;
    }
    try {
      const snap = await getDoc(doc(db, 'admin_users', authUser.uid));
      if (!snap.exists()) {
        setAdminProfile(null);
        setUnregisteredUser({
          uid: authUser.uid,
          email: authUser.email || '',
        });
        setAuthError(
          `Signed in as ${authUser.email || authUser.uid}, but no admin_users/${authUser.uid} document exists in Cloud Firestore yet.`
        );
        return null;
      }
      const profile = { id: snap.id, ...snap.data() };
      setAuthError('');
      setUnregisteredUser(null);
      setAdminProfile(profile);
      return profile;
    } catch (err) {
      setAdminProfile(null);
      setUnregisteredUser({
        uid: authUser.uid,
        email: authUser.email || '',
      });
      setAuthError(err.message || 'Could not verify admin privileges in Firestore.');
      return null;
    }
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setLoading(false);
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        await loadAdminProfile(currentUser);
      } else {
        setAdminProfile(null);
        setAuthError('');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [loadAdminProfile]);

  const signIn = async (email, password) => {
    if (!isFirebaseConfigured || !auth) {
      throw new Error('Firebase is not configured. Add VITE_FIREBASE_* keys to .env.');
    }
    setAuthError('');
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const profile = await loadAdminProfile(cred.user);
    if (!profile) {
      throw new Error(
        `Signed in (UID: ${cred.user.uid}), but no matching document exists at admin_users/${cred.user.uid} in Firestore.`
      );
    }
    return profile;
  };

  const signInWithGoogle = async () => {
    if (!isFirebaseConfigured || !auth) {
      throw new Error('Firebase is not configured. Add VITE_FIREBASE_* keys to .env.');
    }
    setAuthError('');
    setUnregisteredUser(null);
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const profile = await loadAdminProfile(result.user);
      if (!profile) {
        throw new Error(
          `Signed in with Google (${result.user.email}), but admin_users/${result.user.uid} is not added in Firestore yet.`
        );
      }
      return profile;
    } catch (err) {
      if (err.code === 'auth/unauthorized-domain') {
        throw new Error(
          'Domain not authorized for Google Sign-In. Add "localhost" (without http:// or port) in Firebase Console → Authentication → Settings → Authorized domains.'
        );
      }
      if (err.code === 'auth/popup-closed-by-user') {
        throw new Error('Google sign-in popup was closed before finishing.');
      }
      throw err;
    }
  };

  const signOut = async () => {
    if (auth) {
      await firebaseSignOut(auth);
    }
    setUser(null);
    setAdminProfile(null);
    setUnregisteredUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        adminProfile,
        loading,
        authError,
        unregisteredUser,
        isAuthenticated: Boolean(user && adminProfile),
        isConfigured: isFirebaseConfigured,
        signIn,
        signInWithGoogle,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
