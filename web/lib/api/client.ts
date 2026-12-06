import "server-only";
import { auth } from "@clerk/nextjs/server";
import { notFound, redirect } from "next/navigation";
import { z } from "zod";
import { env } from "@/configs/env";
import { logger } from "@/lib/logger";
import { mockFetch } from "@/lib/api/mock/router";

export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; lineErrors?: Record<string, string> };

type Init = { method?: "GET" | "POST" | "PUT"; body?: unknown };

const errorBodySchema = z.object({
  lineErrors: z.record(z.string(), z.string()).optional(),
});

// Calls the API with the Clerk session token, or the in-memory mock when NEXT_PUBLIC_API_MOCK=1; never logs tokens or bodies.
export async function apiFetch<T>(
  path: string,
  schema: z.ZodType<T>,
  init: Init = {},
): Promise<ApiResult<T>> {
  const method = init.method ?? "GET";
  const { userId, getToken } = await auth();
  const start = Date.now();

  let res: Response;
  try {
    if (env.NEXT_PUBLIC_API_MOCK) {
      res = await mockFetch(userId, method, path, init.body);
    } else {
      const token = await getToken();
      const headers: Record<string, string> = {};
      if (token) headers.Authorization = `Bearer ${token}`;
      if (init.body !== undefined) headers["Content-Type"] = "application/json";
      res = await fetch(`${env.NEXT_PUBLIC_API_URL}${path}`, {
        method,
        headers,
        body: init.body === undefined ? undefined : JSON.stringify(init.body),
        cache: "no-store",
      });
    }
  } catch (error) {
    logger.error("api.unreachable", {
      method,
      path,
      ms: Date.now() - start,
      cause: error instanceof Error ? error.name : "unknown",
    });
    throw error;
  }

  const ms = Date.now() - start;
  const requestId = res.headers.get("x-request-id") ?? undefined;
  const raw: unknown = await res.json().catch(() => null);

  if (!res.ok) {
    logger.warn("api.rejected", { method, path, status: res.status, ms, requestId });
    const body = errorBodySchema.safeParse(raw);
    return {
      ok: false,
      status: res.status,
      lineErrors: body.success ? body.data.lineErrors : undefined,
    };
  }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    logger.error("api.bad_shape", { method, path, ms, requestId });
    return { ok: false, status: 502 };
  }
  logger.info("api.ok", { method, path, status: res.status, ms, requestId });
  return { ok: true, data: parsed.data };
}

// Returns the data for page reads: 404 shows the not-found page, 401 goes to sign-in, anything else hits error.tsx.
export function unwrap<T>(result: ApiResult<T>): T {
  if (result.ok) return result.data;
  if (result.status === 404) notFound();
  if (result.status === 401) redirect("/sign-in");
  throw new Error(`API request failed with status ${result.status}`);
}
