import { z } from "zod";

// Roles a user may pick for themselves; admin is assigned by staff only.
export const selfRoleSchema = z.enum(["homeowner", "contractor"]);

export const roleSchema = z.enum(["homeowner", "contractor", "admin"]);

// A null role means the user has not finished onboarding.
export const meSchema = z.object({
  id: z.string(),
  role: roleSchema.nullable(),
});

export type Role = z.infer<typeof roleSchema>;
export type SelfRole = z.infer<typeof selfRoleSchema>;
export type Me = z.infer<typeof meSchema>;
