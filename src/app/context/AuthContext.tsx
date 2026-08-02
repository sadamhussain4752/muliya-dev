"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { toast } from "sonner";
import { ApiError, apiFetch, getStoredToken, setStoredToken } from "@/lib/apiClient";

export interface User {
  id: string;
  name: string;
  firstname: string;
  lastname: string;
  email: string;
  phone: string;
  UserType?: string;
  loyaltyPoints?: number;
}

interface AuthResponse {
  success: boolean;
  token: string;
  user: User;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  /** False until the stored session has been checked, so guards don't flash. */
  isReady: boolean;
  login: (emailOrPhone: string, password: string) => Promise<boolean>;
  register: (name: string, phone: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USER_STORAGE_KEY = "muliya_user";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isReady, setIsReady] = useState(false);

  // Restore the session from the stored token. The server is the authority —
  // a cached user object alone is never trusted.
  useEffect(() => {
    let alive = true;

    const restore = async () => {
      if (!getStoredToken()) {
        if (alive) setIsReady(true);
        return;
      }

      // Show the cached user immediately so the header doesn't flicker,
      // then confirm against the server.
      const cached = localStorage.getItem(USER_STORAGE_KEY);
      if (cached && alive) {
        try {
          setUser(JSON.parse(cached));
        } catch {
          localStorage.removeItem(USER_STORAGE_KEY);
        }
      }

      try {
        const data = await apiFetch<{ success: boolean; user: User }>("/api/user/me");
        if (!alive) return;
        setUser(data.user);
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(data.user));
      } catch (err) {
        if (!alive) return;
        // Only clear on an auth failure — a network blip shouldn't sign people out.
        if (err instanceof ApiError && err.status === 401) {
          setStoredToken(null);
          localStorage.removeItem(USER_STORAGE_KEY);
          setUser(null);
        }
      } finally {
        if (alive) setIsReady(true);
      }
    };

    restore();
    return () => {
      alive = false;
    };
  }, []);

  const persistSession = useCallback((data: AuthResponse) => {
    setStoredToken(data.token);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(data.user));
    setUser(data.user);
  }, []);

  const login = useCallback(
    async (emailOrPhone: string, password: string): Promise<boolean> => {
      try {
        const data = await apiFetch<AuthResponse>("/api/user/login", {
          method: "POST",
          auth: false,
          body: { emailOrPhone, password },
        });

        persistSession(data);
        toast.success(`Welcome back${data.user.firstname ? `, ${data.user.firstname}` : ""}!`);
        return true;
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Could not sign you in");
        return false;
      }
    },
    [persistSession]
  );

  const register = useCallback(
    async (name: string, phone: string, email: string, password: string): Promise<boolean> => {
      try {
        const data = await apiFetch<AuthResponse>("/api/user/register", {
          method: "POST",
          auth: false,
          body: { name, phone, email, password },
        });

        persistSession(data);
        toast.success("Account created — you're signed in.");
        return true;
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Could not create your account");
        return false;
      }
    },
    [persistSession]
  );

  const logout = useCallback(() => {
    setStoredToken(null);
    localStorage.removeItem(USER_STORAGE_KEY);
    setUser(null);
    toast.success("Signed out");
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: !!user, isReady, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
