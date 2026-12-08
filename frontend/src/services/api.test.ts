import { afterEach, describe, expect, it, vi } from "vitest";
import { ApiError, apiRequest, getApiBaseUrl } from "@/services/api";

describe("API client", () => {
  afterEach(() => {
    window.sessionStorage.clear();
    vi.unstubAllEnvs();
  });

  it("uses the configured base URL and attaches the session bearer token", async () => {
    vi.stubEnv("NEXT_PUBLIC_API_URL", "https://api.example.test/");
    window.sessionStorage.setItem("interviewly_access_token", "session-token");
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ status: "ok" }), { status: 200 }),
    );
    vi.stubGlobal("fetch", fetchMock);

    await expect(apiRequest<{ status: string }>("/api/health")).resolves.toEqual({ status: "ok" });

    expect(getApiBaseUrl()).toBe("https://api.example.test");
    const [, options] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(new Headers(options.headers).get("Authorization")).toBe("Bearer session-token");
  });

  it("surfaces API validation errors with their HTTP status", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ detail: "Email is already registered" }), { status: 409 }),
      ),
    );

    await expect(apiRequest("/api/auth/register", { method: "POST", body: "{}" })).rejects.toMatchObject({
      name: "ApiError",
      status: 409,
      message: "Email is already registered",
    } satisfies Partial<ApiError>);
  });
});
