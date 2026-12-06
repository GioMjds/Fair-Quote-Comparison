import type { Role } from "@/lib/schemas/user";

const HOME: Record<Role, string> = {
  homeowner: "/requests",
  contractor: "/contractor/jobs",
  admin: "/admin/contractors",
};

// The page a user lands on after sign-in; users without a role go to onboarding.
export function homeFor(role: Role | null): string {
  return role ? HOME[role] : "/onboarding";
}

// Where to send a user who may not view a page meant for `required`, or null when allowed.
export function gate(role: Role | null, required: Role | "any"): string | null {
  if (!role) return "/onboarding";
  if (required === "any" || role === required) return null;
  return HOME[role];
}
