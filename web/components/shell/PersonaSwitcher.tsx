import { auth } from "@clerk/nextjs/server";
import { switchPersona } from "@/actions/mock";
import { Button } from "@/components/ui/button";
import { mockState, PERSONAS } from "@/lib/api/mock/store";
import { m } from "@/messages/en";

// Prototype only: lets one account demo every role. Rendered only when NEXT_PUBLIC_API_MOCK=1.
export async function PersonaSwitcher() {
  const { userId } = await auth();
  if (!userId) return null;
  const current = mockState.personas.get(userId) ?? "none";

  return (
    <form action={switchPersona} className="flex items-center gap-2 text-sm">
      <label htmlFor="persona" className="text-muted-foreground">
        {m.mock.switchLabel}
      </label>
      <select
        id="persona"
        name="persona"
        defaultValue={current}
        className="h-9 rounded-lg border bg-background px-2 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {(["none", ...PERSONAS] as const).map((p) => (
          <option key={p} value={p}>
            {m.mock.personas[p]}
          </option>
        ))}
      </select>
      <Button type="submit" variant="outline" size="sm">
        {m.mock.switchAction}
      </Button>
    </form>
  );
}
