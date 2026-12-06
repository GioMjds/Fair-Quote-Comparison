import "server-only";
import { cache } from "react";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { unwrap } from "@/lib/api/client";
import { getMe } from "@/lib/api/me";
import { gate } from "@/lib/roles";
import type { Me, Role } from "@/lib/schemas/user";

// Loads the signed-in user once per request; signed-out visitors go to sign-in.
export const getCurrentMe = cache(async (): Promise<Me> => {
  const { isAuthenticated } = await auth();
  if (!isAuthenticated) redirect("/sign-in");
  return unwrap(await getMe());
});

// Returns the user when their role may view the page, otherwise redirects; cosmetic, the API enforces access.
export async function requireRole(required: Role | "any"): Promise<Me & { role: Role }> {
  const me = await getCurrentMe();
  const target = gate(me.role, required);
  if (target) redirect(target);
  return me as Me & { role: Role };
}
