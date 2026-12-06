import "server-only";
import { apiFetch, type ApiResult } from "@/lib/api/client";
import { meSchema, type Me, type SelfRole } from "@/lib/schemas/user";

// GET /me: the signed-in user's id and role; role is null until onboarding.
export function getMe(): Promise<ApiResult<Me>> {
  return apiFetch("/me", meSchema);
}

// POST /me/role: sets the role once; 409 when it is already set.
export function setMyRole(role: SelfRole): Promise<ApiResult<Me>> {
  return apiFetch("/me/role", meSchema, { method: "POST", body: { role } });
}
