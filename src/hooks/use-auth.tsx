
"use client";

import type { User } from '@/lib/types';
import { useRouter } from 'next/navigation';
import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';

interface AuthContextType {
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
  signup: (name: string, email: string) => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('dresswave_user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = useCallback((email: string) => {
    const newUser: User = { id: Date.now().toString(), name: email.split('@')[0], email };
    localStorage.setItem('dresswave_user', JSON.stringify(newUser));
    setUser(newUser);
    router.push('/account');
  }, [router]);

  const signup = useCallback((name: string, email: string) => {
    const newUser: User = { id: Date.now().toString(), name, email };
    localStorage.setItem('dresswave_user', JSON.stringify(newUser));
    setUser(newUser);
    router.push('/account');
  }, [router]);

  const logout = useCallback(() => {
    localStorage.removeItem('dresswave_user');
    setUser(null);
    router.push('/login');
  }, [router]);

  return (
    <AuthContext.Provider value={{ user, login, logout, signup, isAuthenticated: !!user }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
