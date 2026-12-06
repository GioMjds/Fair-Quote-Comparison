import "server-only";
import type { Role } from "@/lib/schemas/user";

export const PERSONAS = ["homeowner", "contractor", "contractorPending", "admin"] as const;
export type Persona = (typeof PERSONAS)[number];

export const PERSONA_ROLE: Record<Persona, Role> = {
  homeowner: "homeowner",
  contractor: "contractor",
  contractorPending: "contractor",
  admin: "admin",
};

type MockState = { personas: Map<string, Persona> };

const g = globalThis as typeof globalThis & { __fairQuoteMock?: MockState };

// Mock state survives hot reloads and resets when the server restarts.
export const mockState: MockState = (g.__fairQuoteMock ??= { personas: new Map() });

// Picks which sample persona a signed-in Clerk user sees; null means no role yet.
export function setPersona(clerkUserId: string, persona: Persona | null) {
  if (persona) mockState.personas.set(clerkUserId, persona);
  else mockState.personas.delete(clerkUserId);
}
