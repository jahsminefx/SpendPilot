import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  email: string;
  fullName: string;
}

interface Organization {
  id: string;
  name: string;
  currency: string;
  role?: string;
}

interface AuthContextType {
  user: User | null;
  organization: Organization | null;
  token: string | null;
  login: (data: { user: User; token: string; organizations?: Organization[]; organization?: Organization }) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('spendpilot_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [organization, setOrganization] = useState<Organization | null>(() => {
    const saved = localStorage.getItem('spendpilot_org');
    return saved ? JSON.parse(saved) : null;
  });

  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('spendpilot_token');
  });

  const login = (data: { user: User; token: string; organizations?: Organization[]; organization?: Organization }) => {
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
