import "server-only";
import { auth } from "@clerk/nextjs/server";
import { env } from "@/configs/env";
import { meSchema, type Me } from "@/lib/schemas/user";

export type MeResult =
  | { status: 200; data: Me; raw: unknown }
  | { status: number; data: null; raw: unknown };

// Calls GET /users/me with the Clerk session token; never logs the token or body.
export async function getMe(): Promise<MeResult> {
  const token = await (await auth()).getToken();
  const res = await fetch(`${env.NEXT_PUBLIC_API_URL}/users/me`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    cache: "no-store",
  });
  const raw: unknown = await res.json().catch(() => null);

  if (res.status !== 200) return { status: res.status, data: null, raw };
  const parsed = meSchema.safeParse(raw);
  return parsed.success
    ? { status: 200, data: parsed.data, raw }
    : { status: 502, data: null, raw };
}
