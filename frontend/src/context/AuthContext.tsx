import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Profile } from '../types';
import { api } from '../services/api';

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  token: string | null;
  isLoading: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  refreshProfile: () => Promise<void>;
  updateCurrentExam: (examId: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(localStorage.getItem('exambridge_token'));
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const login = (newToken: string, newUser: User) => {
    localStorage.setItem('exambridge_token', newToken);
    setToken(newToken);
    setUser(newUser);
    refreshProfile();
  };

  const logout = () => {
    localStorage.removeItem('exambridge_token');
    setToken(null);
    setUser(null);
    setProfile(null);
  };

  const refreshProfile = async () => {
    try {
      const data = await api.getProfile();
      setProfile(data);
      if (!user) {
        setUser({
          user_id: data.user_id,
          email: `${data.full_name.toLowerCase().replace(/\s+/g, '')}@example.com`,
          full_name: data.full_name,
          has_profile: true
        });
      }
    } catch (e) {
      console.error('Error refreshing profile:', e);
    }
  };

  const updateCurrentExam = async (examId: string) => {
    if (!profile) return;
    try {
      const updated = await api.saveProfile({
        ...profile,
        current_exam_id: examId
      });
      setProfile(updated);
    } catch (e) {
      console.error('Failed to update current exam', e);
    }
  };

  useEffect(() => {
    const initAuth = async () => {
      setIsLoading(true);
      try {
        await refreshProfile();
      } catch (e) {
        console.log('No active session or guest mode initialized');
      } finally {
        setIsLoading(false);
      }
    };
    initAuth();
  }, [token]);

  return (
    <AuthContext.Provider value={{ user, profile, token, isLoading, login, logout, refreshProfile, updateCurrentExam }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
