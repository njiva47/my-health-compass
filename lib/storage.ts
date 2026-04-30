import { UserProfile } from './types';
import { mockUserProfile } from './mockData';

const STORAGE_KEY = 'wellness_user_profile';
const AUTH_KEY = 'wellness_auth';

export interface AuthData {
  isLoggedIn: boolean;
  userId: string;
  userEmail: string;
}

// User Profile Storage
export const getStoredProfile = (): UserProfile | null => {
  if (typeof window === 'undefined') return null;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    console.error('Failed to get stored profile:', error);
    return null;
  }
};

export const setStoredProfile = (profile: UserProfile): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch (error) {
    console.error('Failed to save profile:', error);
  }
};

export const initializeDefaultProfile = (): UserProfile => {
  const profile = { ...mockUserProfile };
  setStoredProfile(profile);
  return profile;
};

// Auth Storage
export const getAuthData = (): AuthData | null => {
  if (typeof window === 'undefined') return null;
  try {
    const stored = localStorage.getItem(AUTH_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    console.error('Failed to get auth data:', error);
    return null;
  }
};

export const setAuthData = (auth: AuthData): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
  } catch (error) {
    console.error('Failed to save auth data:', error);
  }
};

export const clearAuth = (): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(AUTH_KEY);
  } catch (error) {
    console.error('Failed to clear auth:', error);
  }
};

export const isAuthenticated = (): boolean => {
  const auth = getAuthData();
  return auth ? auth.isLoggedIn : false;
};
