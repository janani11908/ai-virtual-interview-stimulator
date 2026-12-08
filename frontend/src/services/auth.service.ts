import type { AuthToken, User } from "@/types/auth";
import { apiRequest } from "@/services/api";

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export function register(payload: RegisterPayload) {
  return apiRequest<User>("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  }, null);
}

export function login(payload: LoginPayload) {
  return apiRequest<AuthToken>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  }, null);
}

export function getCurrentUser(token?: string | null) {
  return apiRequest<User>("/api/auth/me", {}, token);
}
