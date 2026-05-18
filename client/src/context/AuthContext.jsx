import { createContext, useContext, useState, useEffect } from 'react';
import api from '../lib/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('kwachagrow_user'));
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      if (user?.token) {
        try {
          const { data } = await api.get('/auth/me');
          const updated = { ...user, ...data };
          setUser(updated);
          localStorage.setItem('kwachagrow_user', JSON.stringify(updated));
        } catch {
          logout();
        }
      }
      setLoading(false);
    };
    init();
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    setUser(data);
    localStorage.setItem('kwachagrow_user', JSON.stringify(data));
    return data;
  };

  const register = async (fullName, email, password) => {
    const { data } = await api.post('/auth/register', { fullName, email, password });
    setUser(data);
    localStorage.setItem('kwachagrow_user', JSON.stringify(data));
    return data;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('kwachagrow_user');
  };

  const updateProfile = async (id, payload) => {
    const { data } = await api.put(`/users/${id}`, payload);
    const updated = { ...user, ...data };
    setUser(updated);
    localStorage.setItem('kwachagrow_user', JSON.stringify(updated));
    return data;
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile, isAdmin: user?.role === 'admin' }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
