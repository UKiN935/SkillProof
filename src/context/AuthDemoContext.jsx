import React, { createContext, useContext, useState, useEffect } from 'react';
import { api, setAuthToken, getAuthToken } from '../services/api';

const DEMO_USERS = {
  Candidate: {
    id: "cand-1",
    name: "Alex Morgan",
    role: "Candidate",
    email: "alex.morgan@demo.skillproof.dev",
    headline: "Distributed Systems & Full-Stack Engineer",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
    candidateId: "cand-1"
  },
  Reviewer: {
    id: "rev-1",
    name: "Jordan Lee",
    role: "Reviewer",
    email: "jordan.lee@demo.skillproof.dev",
    headline: "Principal Distributed Systems Architect",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250",
    reviewerId: "rev-1"
  },
  Recruiter: {
    id: "rec-1",
    name: "Taylor Brooks",
    role: "Recruiter",
    email: "taylor.brooks@demo.skillproof.dev",
    headline: "Senior Technical Talent Lead",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250",
    recruiterId: "rec-1"
  },
  Admin: {
    id: "admin-1",
    name: "Demo Admin",
    role: "Admin",
    email: "admin@demo.skillproof.dev",
    headline: "Platform Operations & Moderation",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=250",
    adminId: "admin-1"
  }
};

const DEMO_TOKENS = {
  Candidate: 'demo-token-alex-candidate-st1',
  Reviewer: 'demo-token-jordan-reviewer-st1',
  Recruiter: 'demo-token-taylor-recruiter-st1',
  Admin: 'demo-token-admin-st1'
};

const AuthDemoContext = createContext();

export function AuthDemoProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('skillproof_demo_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEMO_USERS.Candidate;
      }
    }
    return DEMO_USERS.Candidate;
  });

  const [isAuthenticated, setIsAuthenticated] = useState(true);

  // Sync token and user in storage
  useEffect(() => {
    localStorage.setItem('skillproof_demo_user', JSON.stringify(currentUser));
    if (!getAuthToken() && currentUser?.role && DEMO_TOKENS[currentUser.role]) {
      setAuthToken(DEMO_TOKENS[currentUser.role]);
    }
  }, [currentUser]);

  const switchRole = (roleName) => {
    const target = DEMO_USERS[roleName];
    if (target) {
      setCurrentUser(target);
      setIsAuthenticated(true);
      if (DEMO_TOKENS[roleName]) {
        setAuthToken(DEMO_TOKENS[roleName]);
      }
      return target;
    }
    return currentUser;
  };

  const loginAs = (roleName) => {
    return switchRole(roleName);
  };

  const customLogin = async (email, password = 'demo-password-123', role = 'Candidate') => {
    try {
      const response = await api.post('/auth/login', { email, password });
      if (response?.data?.user && response?.data?.token) {
        setAuthToken(response.data.token);
        setCurrentUser(response.data.user);
        setIsAuthenticated(true);
        return response.data.user;
      }
    } catch (err) {
      // Fallback for offline client demo
      console.warn('Backend login fallback:', err.message);
    }

    const existing = Object.values(DEMO_USERS).find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      setCurrentUser(existing);
      setAuthToken(DEMO_TOKENS[existing.role] || 'demo-token-alex-candidate-st1');
    } else {
      const user = {
        id: `user-${Date.now()}`,
        name: email.split('@')[0],
        email: email,
        role: role,
        headline: `${role} on SkillProof`,
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250"
      };
      setCurrentUser(user);
      setAuthToken(`token-${Date.now()}`);
    }
    setIsAuthenticated(true);
  };

  const registerUser = async (name, email, password = 'demo-password-123', role = 'Candidate') => {
    try {
      const response = await api.post('/auth/register', { name, email, password, role });
      if (response?.data?.user && response?.data?.token) {
        setAuthToken(response.data.token);
        setCurrentUser(response.data.user);
        setIsAuthenticated(true);
        return response.data.user;
      }
    } catch (err) {
      console.warn('Backend registration fallback:', err.message);
    }

    const newUser = {
      id: `user-${Date.now()}`,
      name: name,
      email: email,
      role: role,
      headline: `${role} on SkillProof`,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250"
    };
    setCurrentUser(newUser);
    setAuthToken(`token-${Date.now()}`);
    setIsAuthenticated(true);
    return newUser;
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch (e) {
      // Ignore
    }
    setAuthToken(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthDemoContext.Provider
      value={{
        currentUser,
        currentRole: currentUser?.role || 'Candidate',
        isAuthenticated,
        switchRole,
        loginAs,
        customLogin,
        registerUser,
        logout,
        demoUsers: DEMO_USERS
      }}
    >
      {children}
    </AuthDemoContext.Provider>
  );
}

export function useAuthDemo() {
  const context = useContext(AuthDemoContext);
  if (!context) throw new Error('useAuthDemo must be used within AuthDemoProvider');
  return context;
}
