import { create } from "zustand";

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthState {
  token: string | null;
  user: User | null;
  setAuth: (payload: { token: string; user: User }) => void;
  logout: () => void;
  hydrate: () => void;
}

const STORAGE_KEY = "intellisqr_auth";

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  setAuth: ({ token, user }) => {
    set({ token, user });
    const toStore = JSON.stringify({ token, user });
    window.localStorage.setItem(STORAGE_KEY, toStore);
  },
  logout: () => {
    window.localStorage.removeItem(STORAGE_KEY);
    set({ token: null, user: null });
  },
  hydrate: () => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as { token: string; user: User };
      set({ token: parsed.token, user: parsed.user });
    } catch {
      // ignore
    }
  }
}));
