"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import * as authService from "@/services/auth.service";
import { ApiError } from "@/services/api";
import type { LoginPayload, RegisterPayload } from "@/services/auth.service";
import type { User } from "@/types/auth";

const TOKEN_KEY = "interviewly_access_token";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const clearSession = useCallback(() => {
    window.sessionStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }, []);

  useEffect(() => {
    let active = true;
    const token = window.sessionStorage.getItem(TOKEN_KEY);

    const handleUnauthorized = () => {
      if (window.sessionStorage.getItem(TOKEN_KEY)) clearSession();
    };
    window.addEventListener("interviewly:unauthorized", handleUnauthorized);

    const timer = window.setTimeout(() => {
      if (!token) {
        setLoading(false);
        return;
      }
      void authService
        .getCurrentUser(token)
        .then((currentUser) => {
          if (active) setUser(currentUser);
        })
        .catch(() => {
          if (active) clearSession();
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, 0);

    return () => {
      active = false;
      window.clearTimeout(timer);
      window.removeEventListener("interviewly:unauthorized", handleUnauthorized);
    };
  }, [clearSession]);

  const login = useCallback(async (payload: LoginPayload) => {
    const tokenResponse = await authService.login(payload);
    window.sessionStorage.setItem(TOKEN_KEY, tokenResponse.access_token);
    try {
      const currentUser = await authService.getCurrentUser(tokenResponse.access_token);
      setUser(currentUser);
    } catch (error) {
      window.sessionStorage.removeItem(TOKEN_KEY);
      if (error instanceof ApiError && error.status === 401) {
        throw new ApiError("Login succeeded, but the profile request was unauthorized.", 401);
      }
      throw error;
    }
  }, []);

  const register = useCallback(
    async (payload: RegisterPayload) => {
      await authService.register(payload);
      await login({ email: payload.email, password: payload.password });
    },
    [login],
  );

  const logout = useCallback(() => clearSession(), [clearSession]);

  const value = useMemo(
    () => ({ user, loading, login, register, logout }),
    [user, loading, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
