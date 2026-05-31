import React, {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {User} from 'firebase/auth';

import {
  clearLocalSession,
  getLocalSession,
  loginWithEmail,
  logoutFromFirebase,
  registerWithEmail,
  saveLocalSession,
  subscribeToAuthChanges,
} from '../services';
import {AuthContextValue} from '../types';

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({
  children,
}: PropsWithChildren): React.JSX.Element {
  const [user, setUser] = useState<User | null>(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function bootstrapSession(): Promise<void> {
      try {
        await getLocalSession();
      } catch (error) {
        console.log('Error reading local session:', error);
      }
    }

    bootstrapSession();

    const unsubscribe = subscribeToAuthChanges(firebaseUser => {
      if (!isMounted) {
        return;
      }

      setUser(firebaseUser);
      setInitializing(false);
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  const login = async (
    email: string,
    password: string,
  ): Promise<void> => {
    await loginWithEmail(email, password);
    await saveLocalSession();
  };

  const register = async (
    email: string,
    password: string,
  ): Promise<void> => {
    await registerWithEmail(email, password);
    await saveLocalSession();
  };

  const logout = async (): Promise<void> => {
    await logoutFromFirebase();
    await clearLocalSession();
    setUser(null);
  };

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      initializing,
      login,
      register,
      logout,
    }),
    [user, initializing],
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth debe utilizarse dentro de AuthProvider.');
  }

  return context;
}