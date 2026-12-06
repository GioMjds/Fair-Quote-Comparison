import "server-only";
import { selfRoleSchema } from "@/lib/schemas/user";
import { mockState, PERSONA_ROLE, setPersona, type Persona } from "@/lib/api/mock/store";

type Ctx = { userId: string; params: string[]; body: unknown };
type Reply = { status: number; body?: unknown };
type Route = [method: string, pattern: RegExp, handler: (ctx: Ctx) => Reply];

function me(userId: string): Reply {
  const persona = mockState.personas.get(userId);
  return {
    status: 200,
    body: { id: `mock-${persona ?? "new"}`, role: persona ? PERSONA_ROLE[persona] : null },
  };
}

// Stands in for the API routes the web app calls; mock only, never used against real data.
const routes: Route[] = [
  ["GET", /^\/me$/, ({ userId }) => me(userId)],
  [
    "POST",
    /^\/me\/role$/,
    ({ userId, body }) => {
      if (mockState.personas.has(userId)) return { status: 409 };
      const role = selfRoleSchema.safeParse((body as { role?: unknown })?.role);
      if (!role.success) return { status: 400 };
      const persona: Persona = role.data === "homeowner" ? "homeowner" : "contractorPending";
      setPersona(userId, persona);
      return me(userId);
    },
  ],
];

export async function mockFetch(
  userId: string | null,
  method: string,
  path: string,
  body: unknown,
): Promise<Response> {
  if (!userId) return Response.json(null, { status: 401 });
  for (const [routeMethod, pattern, handler] of routes) {
    const match = pattern.exec(path);
    if (routeMethod !== method || !match) continue;
    const reply = handler({ userId, params: match.slice(1), body });
    return Response.json(reply.body ?? null, { status: reply.status });
  }
  return Response.json(null, { status: 404 });
}
