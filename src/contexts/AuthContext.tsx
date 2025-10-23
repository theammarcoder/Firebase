'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import { useUser } from '@/firebase'; // Using the user from our Firebase provider
import type { User } from 'firebase/auth';

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  isUserLoading: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({
  children
}: {
  children: ReactNode;
}) => {
  const { user, isUserLoading } = useUser();

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user && !isUserLoading, isUserLoading }}>
      {children}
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
