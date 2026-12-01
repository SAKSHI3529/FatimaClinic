import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('fc_admin_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('fc_admin_token') || null);
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const data = await api.login({ email, password });
      if (data.success && data.token) {
        setUser(data.user);
        setToken(data.token);
        localStorage.setItem('fc_admin_token', data.token);
        localStorage.setItem('fc_admin_user', JSON.stringify(data.user));
        return { success: true };
      }
      return { success: false, message: data.message || "Invalid credentials" };
    } catch (err) {
      return { success: false, message: err.message || "Network error logging in." };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('fc_admin_token');
    localStorage.removeItem('fc_admin_user');
  };

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated: !!token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
