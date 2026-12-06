import "server-only";
import { auth } from "@clerk/nextjs/server";
import { env } from "@/configs/env";
import { logger } from "@/lib/logger";
import { meSchema, type Me } from "@/lib/schemas/user";

export type MeResult =
  | { status: 200; data: Me; raw: unknown }
  | { status: number; data: null; raw: unknown };

// Calls GET /users/me with the Clerk session token; never logs the token or body.
export async function getMe(): Promise<MeResult> {
  const token = await (await auth()).getToken();
  if (!token) logger.warn("api.users.me.no_token");

  const start = Date.now();
  let res: Response;
  try {
    res = await fetch(`${env.NEXT_PUBLIC_API_URL}/users/me`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      cache: "no-store",
    });
  } catch (error) {
    logger.error("api.users.me.unreachable", {
      ms: Date.now() - start,
      cause: error instanceof Error ? error.name : "unknown",
    });
    throw error;
  }
  const ms = Date.now() - start;
  const requestId = res.headers.get("x-request-id") ?? undefined;
  const raw: unknown = await res.json().catch(() => null);

  if (res.status !== 200) {
    logger.warn("api.users.me.rejected", { status: res.status, ms, requestId });
    return { status: res.status, data: null, raw };
  }
  const parsed = meSchema.safeParse(raw);
  if (!parsed.success) {
    logger.error("api.users.me.bad_shape", { ms, requestId });
    return { status: 502, data: null, raw };
  }
  logger.info("api.users.me.ok", { status: 200, ms, requestId });
  return { status: 200, data: parsed.data, raw };
}
