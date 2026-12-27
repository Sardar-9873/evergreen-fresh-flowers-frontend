'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import API from '../lib/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check existing customer session
  const refreshUser = useCallback(async () => {
    try {
      const { data } = await API.get('/auth/me');

      setUser(data.user || null);

      return data.user;
    } catch (error) {
      if (error.response?.status === 401) {
        setUser(null);
        return null;
      }

      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Restore session when application loads
  useEffect(() => {
    refreshUser().catch((error) => {
      console.error('Authentication check failed:', error);
    });
  }, [refreshUser]);

  // Register customer
  const register = async (userData) => {
    const { data } = await API.post('/auth/register', userData);

    setUser(data.user);

    return data;
  };

  // Login customer
  const login = async (credentials) => {
    const { data } = await API.post('/auth/login', credentials);

    setUser(data.user);

    return data;
  };

  // Logout customer
  const logout = async () => {
    await API.post('/auth/logout');

    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      register,
      login,
      logout,
      refreshUser,
    }),
    [user, loading, refreshUser]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom authentication hook
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
}
