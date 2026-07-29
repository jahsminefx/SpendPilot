import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('spendpilot_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [organization, setOrganization] = useState(() => {
    const saved = localStorage.getItem('spendpilot_org');
    return saved ? JSON.parse(saved) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem('spendpilot_token');
  });

  const login = (data) => {
    setUser(data.user);
    setToken(data.token);

    const activeOrg = data.organization || (data.organizations && data.organizations[0]) || null;
    setOrganization(activeOrg);

    localStorage.setItem('spendpilot_user', JSON.stringify(data.user));
    localStorage.setItem('spendpilot_token', data.token);
    if (activeOrg) {
      localStorage.setItem('spendpilot_org', JSON.stringify(activeOrg));
      localStorage.setItem('spendpilot_org_id', activeOrg.id);
    }
  };

  const logout = () => {
    setUser(null);
    setOrganization(null);
    setToken(null);
    localStorage.removeItem('spendpilot_user');
    localStorage.removeItem('spendpilot_token');
    localStorage.removeItem('spendpilot_org');
    localStorage.removeItem('spendpilot_org_id');
  };

  return (
    <AuthContext.Provider value={{ user, organization, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
