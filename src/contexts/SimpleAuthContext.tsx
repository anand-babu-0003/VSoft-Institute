"use client";

import React, { createContext, useContext, useState } from 'react';

interface User {
  uid: string;
  name: string;
  email: string;
  role: 'admin' | 'instructor' | 'student';
}

interface SimpleAuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const SimpleAuthContext = createContext<SimpleAuthContextType | undefined>(undefined);

export function SimpleAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  const signIn = async (email: string, password: string) => {
    setLoading(true);
    try {
      // Simulate login
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock user data
      const mockUser: User = {
        uid: 'test-uid',
        name: 'Test Admin',
        email: email,
        role: 'admin'
      };
      
      setUser(mockUser);
    } catch (error) {
      console.error('Sign in error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setUser(null);
  };

  return (
    <SimpleAuthContext.Provider value={{ user, loading, signIn, logout }}>
      {children}
    </SimpleAuthContext.Provider>
  );
}

export function useSimpleAuthContext() {
  const context = useContext(SimpleAuthContext);
  if (context === undefined) {
    throw new Error('useSimpleAuthContext must be used within a SimpleAuthProvider');
  }
  return context;
}
