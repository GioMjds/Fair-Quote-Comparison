import { z } from "zod";

// Roles a user may pick for themselves; admin is assigned by staff only.
export const selfRoleSchema = z.enum(["homeowner", "contractor"]);

export const roleSchema = z.enum(["homeowner", "contractor", "admin"]);

// The API currently returns id and role; email is optional until it does.
export const meSchema = z.object({
  id: z.string(),
  role: roleSchema,
  email: z.string().optional(),
});

export type Me = z.infer<typeof meSchema>;
