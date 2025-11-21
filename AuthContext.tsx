import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { api, setAuthToken } from '../lib/api';

type AuthContextType = {
  token: string | null;
  user: any | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<any | null>(null);

  useEffect(() => {
    const t = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (t) {
      setToken(t);
      setAuthToken(t);
      // optionally fetch user profile
    }
  }, []);

  const login = async (username: string, password: string) => {
    const res = await api.post('/jwt-auth/v1/token', { username, password });
    const tok = res.data.token;
    localStorage.setItem('token', tok);
    setToken(tok);
    setAuthToken(tok);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setAuthToken(undefined);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};