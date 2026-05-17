"use client";

import {
  createContext, useContext, useState, useEffect, useCallback, ReactNode,
} from "react";

/* ── Types ───────────────────────────────────────── */
export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  joinedAt: string;
}

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signup: (name: string, email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
}

/* ── Context ─────────────────────────────────────── */
const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be inside <AuthProvider>");
  return ctx;
}

/* ── Helpers ─────────────────────────────────────── */
const USERS_KEY = "reducateai_users";
const SESSION_KEY = "reducateai_session";

function getUsers(): Record<string, { name: string; email: string; passwordHash: string }> {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "{}");
  } catch {
    return {};
  }
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

/* Simple hash (demo only — use bcrypt/Argon2 in production) */
async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password + "reducateai_salt");
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/* ── Provider ────────────────────────────────────── */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  /* Restore session on mount */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setLoading(false);
  }, []);

  const login = useCallback(
    async (email: string, password: string): Promise<{ ok: boolean; error?: string }> => {
      const users = getUsers();
      const key = email.toLowerCase().trim();
      const stored = users[key];
      if (!stored) return { ok: false, error: "No account found with this email." };

      const hash = await hashPassword(password);
      if (hash !== stored.passwordHash) return { ok: false, error: "Incorrect password." };

      const u: User = {
        id: key,
        name: stored.name,
        email: stored.email,
        avatar: getInitials(stored.name),
        joinedAt: new Date().toISOString(),
      };
      setUser(u);
      localStorage.setItem(SESSION_KEY, JSON.stringify(u));
      return { ok: true };
    },
    []
  );

  const signup = useCallback(
    async (name: string, email: string, password: string): Promise<{ ok: boolean; error?: string }> => {
      if (!name.trim() || name.trim().length < 2)
        return { ok: false, error: "Name must be at least 2 characters." };
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
        return { ok: false, error: "Invalid email address." };
      if (password.length < 6)
        return { ok: false, error: "Password must be at least 6 characters." };

      const users = getUsers();
      const key = email.toLowerCase().trim();
      if (users[key]) return { ok: false, error: "An account with this email already exists." };

      const passwordHash = await hashPassword(password);
      users[key] = { name: name.trim(), email: key, passwordHash };
      localStorage.setItem(USERS_KEY, JSON.stringify(users));

      const u: User = {
        id: key,
        name: name.trim(),
        email: key,
        avatar: getInitials(name),
        joinedAt: new Date().toISOString(),
      };
      setUser(u);
      localStorage.setItem(SESSION_KEY, JSON.stringify(u));
      return { ok: true };
    },
    []
  );

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
