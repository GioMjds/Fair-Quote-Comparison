"use client";

import { useActionState } from "react";
import { setRole } from "@/actions/onboarding";
import { Button } from "@/components/ui/button";

const OPTIONS = [
  {
    value: "homeowner",
    label: "Homeowner",
    hint: "I collect quotes for work on my home.",
  },
  {
    value: "contractor",
    label: "Contractor",
    hint: "I send quotes to homeowners.",
  },
] as const;

export function RoleForm() {
  const [state, action, pending] = useActionState(setRole, null);

  return (
    <form action={action} className="mt-6 flex flex-col gap-4">
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-2 font-medium">Which describes you?</legend>
        {OPTIONS.map((o) => (
          <label
            key={o.value}
            className="flex cursor-pointer items-start gap-3 rounded-lg border p-4 has-checked:border-primary has-checked:bg-muted"
          >
            <input
              type="radio"
              name="role"
              value={o.value}
              required
              className="mt-1"
            />
            <span>
              <span className="block font-medium">{o.label}</span>
              <span className="block text-sm text-muted-foreground">
                {o.hint}
              </span>
            </span>
          </label>
        ))}
      </fieldset>
      {state && (
        <p role="alert" className="text-sm text-destructive">
          {state.error}
        </p>
      )}
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? "Saving..." : "Continue"}
      </Button>
    </form>
  );
}
