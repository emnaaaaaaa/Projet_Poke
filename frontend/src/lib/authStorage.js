const TOKEN_KEY = "spacedex_token";
const CURRENT_USER_KEY = "spacedex_current_user";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

export async function registerUser({ username, email, password, personnageChoisi }) {
  try {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, email, password, personnageChoisi }),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: data.message || "Erreur lors de l’inscription.",
      };
    }

    localStorage.setItem(TOKEN_KEY, data.token);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(data.user));

    return {
      success: true,
      user: data.user,
    };
  } catch {
    return {
      success: false,
      message: "Impossible de joindre le backend.",
    };
  }
}

export async function loginUser({ email, password }) {
  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: data.message || "Erreur lors de la connexion.",
      };
    }

    localStorage.setItem(TOKEN_KEY, data.token);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(data.user));

    return {
      success: true,
      user: data.user,
    };
  } catch {
    return {
      success: false,
      message: "Impossible de joindre le backend.",
    };
  }
}

export function getCurrentUser() {
  const raw = localStorage.getItem(CURRENT_USER_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export async function fetchCurrentUser() {
  const token = getToken();
  if (!token) return null;

  try {
    const response = await fetch(`${API_URL}/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      logoutUser();
      return null;
    }

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(data.user));
    return data.user;
  } catch {
    return null;
  }
}

export function logoutUser() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(CURRENT_USER_KEY);
}

export function isLoggedIn() {
  return !!getToken();
}