'use client';

import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { auth, db, googleProvider } from '../lib/firebase';

const BOOTSTRAP_ADMIN_EMAIL = 'tewauri@gmail.com';

/** Turns Firebase error codes into something a customer can act on. */
function signInMessage(code: string): string {
  switch (code) {
    case 'auth/popup-blocked':
      return 'Your browser blocked the sign-in window. Allow pop-ups for this site and try again.';
    case 'auth/network-request-failed':
      return 'We could not reach Google. Check your internet connection and try again.';
    default:
      return 'Google sign-in is not available right now. You can still order, request a quote or message us on WhatsApp without signing in.';
  }
}

interface FirebaseContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<User | null>;
  logOut: () => Promise<void>;
}

const FirebaseContext = createContext<FirebaseContextValue>({
  user: null,
  authReady: false,
  isAdmin: false,
  authError: null,
  signInWithGoogle: async () => null,
  logOut: async () => {},
});

export function FirebaseProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthError(null);

      if (!nextUser) {
        setIsAdmin(false);
        setAuthReady(true);
        return;
      }

      if (nextUser.emailVerified && nextUser.email?.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL) {
        setIsAdmin(true);
        setAuthReady(true);
        return;
      }

      if (nextUser.emailVerified) {
        try {
          const adminDoc = await getDoc(doc(db, 'admins', nextUser.uid));
          setIsAdmin(adminDoc.exists());
        } catch {
          setIsAdmin(false);
        }
      } else {
        setIsAdmin(false);
      }
      setAuthReady(true);
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async (): Promise<User | null> => {
    setAuthError(null);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      return cred.user;
    } catch (error) {
      const code = (error as { code?: string })?.code || '';
      if (code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') {
        console.error('Google sign-in failed:', code || error);
        setAuthError(signInMessage(code));
      }
      return null;
    }
  };

  const logOut = async () => {
    setAuthError(null);
    await signOut(auth);
  };

  return (
    <FirebaseContext.Provider
      value={{ user, authReady, isAdmin, authError, signInWithGoogle, logOut }}
    >
      {children}
    </FirebaseContext.Provider>
  );
}

/** Shows why Google sign-in failed. Place it next to a sign-in button. */
export function AuthErrorMessage() {
  const { authError } = useFirebaseAuth();
  return authError ? (
    <p role="alert" className="text-sm font-bold text-red-800 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
      {authError}
    </p>
  ) : null;
}

export function useFirebaseAuth() {
  return useContext(FirebaseContext);
}
