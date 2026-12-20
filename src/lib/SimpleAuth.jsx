import React, { createContext, useState, useContext, useEffect } from 'react';

const SimpleAuthContext = createContext();

export const SimpleAuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('fc_user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
        setIsAuthenticated(true);
      } catch {}
    }
  }, []);

  const login = (email) => {
    const userData = { email, name: email.split('@')[0] };
    localStorage.setItem('fc_user', JSON.stringify(userData));
    setUser(userData);
    setIsAuthenticated(true);
  };

  const register = (email) => {
    const userData = { email, name: email.split('@')[0] };
    localStorage.setItem('fc_user', JSON.stringify(userData));
    setUser(userData);
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('fc_user');
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <SimpleAuthContext.Provider value={{ user, isAuthenticated, login, register, logout }}>
      {children}
    </SimpleAuthContext.Provider>
  );
};

export const useSimpleAuth = () => {
  const context = useContext(SimpleAuthContext);
  if (!context) throw new Error('useSimpleAuth must be used within a SimpleAuthProvider');
  return context;
};