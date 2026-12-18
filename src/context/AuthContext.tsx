import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  setCloudSyncStatusListener,
  startCloudSync,
  stopCloudSync,
  type SyncStatus,
} from '../services/cloudSync';
import {
  auth,
  isFirebaseConfigured,
  signInWithGoogle,
  signOutGoogle,
} from '../services/firebase';

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  syncStatus: SyncStatus;
  isConfigured: boolean;
  authError: string | null;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: false,
  syncStatus: 'local',
  isConfigured: false,
  authError: null,
  signIn: async () => {},
  signOut: async () => {},
  clearError: () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(isFirebaseConfigured);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('local');
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    setCloudSyncStatusListener(setSyncStatus);
    return () => setCloudSyncStatusListener(null);
  }, []);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }

    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
      if (firebaseUser) {
        void startCloudSync(firebaseUser.uid);
      } else {
        stopCloudSync();
      }
    });

    return () => {
      unsub();
      stopCloudSync();
    };
  }, []);

  const signIn = async () => {
    setAuthError(null);
    if (!isFirebaseConfigured) {
      setAuthError(
        'Autenticação Google pronta a ligar: falta configurar as variáveis VITE_FIREBASE_* no projeto Vercel.'
      );
      return;
    }
    try {
      await signInWithGoogle();
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code ?? '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        return;
      }
      if (code === 'auth/unauthorized-domain') {
        setAuthError(
          'Domínio não autorizado no Firebase Auth. Adiciona knowledge-base-mind.vercel.app em Authentication → Settings → Authorized domains.'
        );
        return;
      }
      if (code === 'auth/operation-not-allowed' || code === 'auth/configuration-not-found') {
        setAuthError(
          'O login com Google ainda não está ativado no Firebase Console (Authentication → Sign-in method → Google → Ativar e Guardar).'
        );
        return;
      }
      if (code === 'auth/invalid-api-key') {
        setAuthError(
          'API Key do Firebase inválida. Verifica VITE_FIREBASE_API_KEY na Vercel (sem espaços nem aspas).'
        );
        return;
      }
      setAuthError(
        `Não foi possível iniciar sessão com a Google${code ? ` (${code})` : ''}. Tenta novamente.`
      );
    }
  };

  const signOut = async () => {
    setAuthError(null);
    stopCloudSync();
    await signOutGoogle();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        syncStatus,
        isConfigured: isFirebaseConfigured,
        authError,
        signIn,
        signOut,
        clearError: () => setAuthError(null),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  return useContext(AuthContext);
}
