import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getCurrentUser, loginUser, logoutUser, registerUser, updateUserProfile } from '../lib/backend';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    const sessionUser = getCurrentUser();
    setUser(sessionUser);
    setIsReady(true);
  }, []);

  const value = useMemo(() => ({
    user,
    isReady,
    isAuthed: Boolean(user),
    isOnboarded: Boolean(user?.profile?.onboardingCompleted),
    authError,
    clearAuthError: () => setAuthError(''),
    login: async (payload) => {
      try {
        const loggedIn = loginUser(payload);
        setUser(loggedIn);
        setAuthError('');
        return loggedIn;
      } catch (error) {
        setAuthError(error.message);
        throw error;
      }
    },
    signup: async (payload) => {
      try {
        const created = registerUser(payload);
        setUser(created);
        setAuthError('');
        return created;
      } catch (error) {
        setAuthError(error.message);
        throw error;
      }
    },
    completeOnboarding: async (payload = {}) => {
      if (!user) return null;
      const result = updateUserProfile(user.id, { ...payload, onboardingCompleted: true });
      setUser(result.user);
      return result.user;
    },
    refreshUser: () => setUser(getCurrentUser()),
    logout: () => {
      logoutUser();
      setUser(null);
      setAuthError('');
    },
  }), [user, isReady, authError]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuthContext = () => useContext(AuthContext);
