/**
 * Auth utilities for localStorage-based authentication simulation.
 * In production, replace with secure backend (JWT, httpOnly cookies).
 */

const AUTH_KEY = 'netflix_auth';
const USERS_KEY = 'netflix_users';

/**
 * Get stored users array (for signup/login validation).
 * @returns {Array<{ fullName: string, email: string, password: string }>}
 */
export const getStoredUsers = () => {
  try {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

/**
 * Save a new user to localStorage (used on signup).
 * @param {string} fullName
 * @param {string} email
 * @param {string} password
 */
export const signupUser = (fullName, email, password) => {
  const users = getStoredUsers();
  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    return { success: false, error: 'An account with this email already exists.' };
  }
  users.push({ fullName, email: email.trim().toLowerCase(), password });
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return { success: true };
};

/**
 * Validate credentials and set auth state in localStorage.
 * @param {string} email
 * @param {string} password
 * @returns {{ success: boolean, error?: string }}
 */
export const loginUser = (email, password) => {
  const users = getStoredUsers();
  const normalizedEmail = email.trim().toLowerCase();
  const user = users.find(
    (u) => u.email === normalizedEmail && u.password === password
  );
  if (!user) {
    return { success: false, error: 'Invalid email or password.' };
  }
  localStorage.setItem(
    AUTH_KEY,
    JSON.stringify({ isAuthenticated: true, email: user.email })
  );
  return { success: true };
};

/**
 * Check if user is authenticated (reads from localStorage).
 * @returns {boolean}
 */
export const isAuthenticated = () => {
  try {
    const data = localStorage.getItem(AUTH_KEY);
    if (!data) return false;
    const auth = JSON.parse(data);
    return auth?.isAuthenticated === true;
  } catch {
    return false;
  }
};

/**
 * Clear auth data and redirect state (logout).
 */
export const logout = () => {
  localStorage.removeItem(AUTH_KEY);
};
