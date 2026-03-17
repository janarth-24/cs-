import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  // Mock user for MVP. In production, this would be fetched via Supabase/Firebase.
  const [user, setUser] = useState({
    id: 'u-123',
    name: 'Alex Student',
    role: 'student', // 'teacher' or 'student'
    email: 'alex@example.com'
  });

  const login = (role) => {
    setUser({
      id: 'u-999',
      name: role === 'teacher' ? 'Prof. Smith' : 'Alex Student',
      role,
      email: `${role}@example.com`
    });
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
