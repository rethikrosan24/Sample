import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile } from '../types';
import { getJSON, setJSON, removeKey } from '../services/storageService';

interface StoredUser extends UserProfile {
  password: string;
}

const USERS_KEY = '@burnoutradar_users';
const SESSION_KEY = '@burnoutradar_session';

interface AuthContextValue {
  user: UserProfile | null;
  isLoading: boolean;
  isNewRegistration: boolean;
  clearNewRegistration: () => void;
  login: (email: string, password: string, rememberMe?: boolean) => Promise<{ ok: boolean; error?: string }>;
  register: (payload: {
    fullName: string;
    email: string;
    password: string;
    organization?: string;
    jobRole?: string;
  }) => Promise<{ ok: boolean; error?: string }>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
  deleteAccount: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  isLoading: true,
  isNewRegistration: false,
  clearNewRegistration: () => {},
  login: async () => ({ ok: false }),
  register: async () => ({ ok: false }),
  updateProfile: async () => {},
  changePassword: async () => ({ ok: false }),
  logout: async () => {},
  deleteAccount: async () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isNewRegistration, setIsNewRegistration] = useState(false);

  useEffect(() => {
    (async () => {
      const session = await getJSON<{ userId: string } | null>(SESSION_KEY, null);
      if (session?.userId) {
        const users = await getJSON<StoredUser[]>(USERS_KEY, []);
        const found = users.find((u) => u.id === session.userId);
        if (found) {
          const { password: _, ...profile } = found;
          setUser(profile);
        }
      }
      setIsLoading(false);
    })();
  }, []);

  const login = async (email: string, password: string, rememberMe = true) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = await getJSON<StoredUser[]>(USERS_KEY, []);
    const found = users.find(
      (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
    );
    if (!found) {
      return { ok: false, error: 'Invalid email or password. Please try again.' };
    }
    const { password: _, ...profile } = found;
    setUser(profile);
    if (rememberMe) {
      await setJSON(SESSION_KEY, { userId: profile.id });
    }
    return { ok: true };
  };

  const register = async (payload: {
    fullName: string;
    email: string;
    password: string;
    organization?: string;
    jobRole?: string;
  }) => {
    const normalizedEmail = payload.email.trim().toLowerCase();
    const users = await getJSON<StoredUser[]>(USERS_KEY, []);
    if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      return { ok: false, error: 'An account with this email already exists.' };
    }

    const newUser: StoredUser = {
      id: `usr_${Date.now()}`,
      fullName: payload.fullName.trim(),
      email: normalizedEmail,
      password: payload.password,
      organization: payload.organization?.trim() || undefined,
      jobRole: payload.jobRole?.trim() || undefined,
      preferredCheckinDay: 'Sunday',
      notificationsEnabled: true,
      createdAt: new Date().toISOString(),
    };

    await setJSON(USERS_KEY, [...users, newUser]);
    const { password: _, ...profile } = newUser;
    setUser(profile);
    setIsNewRegistration(true);
    await setJSON(SESSION_KEY, { userId: profile.id });
    return { ok: true };
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!user) return;
    const users = await getJSON<StoredUser[]>(USERS_KEY, []);
    const updatedUsers = users.map((u) => (u.id === user.id ? { ...u, ...updates } : u));
    await setJSON(USERS_KEY, updatedUsers);
    setUser({ ...user, ...updates });
  };

  const changePassword = async (currentPassword: string, newPassword: string) => {
    if (!user) return { ok: false, error: 'Not signed in.' };
    const users = await getJSON<StoredUser[]>(USERS_KEY, []);
    const found = users.find((u) => u.id === user.id);
    if (!found || found.password !== currentPassword) {
      return { ok: false, error: 'Current password is incorrect.' };
    }
    const updatedUsers = users.map((u) =>
      u.id === user.id ? { ...u, password: newPassword } : u
    );
    await setJSON(USERS_KEY, updatedUsers);
    return { ok: true };
  };

  const logout = async () => {
    setUser(null);
    setIsNewRegistration(false);
    await removeKey(SESSION_KEY);
  };

  const deleteAccount = async () => {
    if (!user) return;
    const users = await getJSON<StoredUser[]>(USERS_KEY, []);
    await setJSON(
      USERS_KEY,
      users.filter((u) => u.id !== user.id)
    );
    await removeKey(`@burnoutradar_data_${user.id}`);
    await removeKey(SESSION_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isNewRegistration,
        clearNewRegistration: () => setIsNewRegistration(false),
        login,
        register,
        updateProfile,
        changePassword,
        logout,
        deleteAccount,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
