import React, { createContext, useContext, useState, ReactNode } from 'react';
import { UserRole, User } from '../types';

interface ThemeContextType {
  isPlatformTheme: boolean; // true for SUPER_ADMIN (white/wireframe), false for others (blue)
  setIsPlatformTheme: (v: boolean) => void;
  currentUser: User | null;
  setCurrentUser: (u: User | null) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isPlatformTheme, setIsPlatformTheme] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  return (
    <ThemeContext.Provider value={{ isPlatformTheme, setIsPlatformTheme, currentUser, setCurrentUser }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
