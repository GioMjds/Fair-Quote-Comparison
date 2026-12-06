"use client";

import { useActionState } from "react";
import { Info } from "lucide-react";
import { setRole } from "@/actions/onboarding";
import { Button } from "@/components/ui/button";
import { m } from "@/messages/en";

const OPTIONS = ["homeowner", "contractor"] as const;

export function RoleForm() {
  const [state, action, pending] = useActionState(setRole, null);

  return (
    <form action={action} className="mt-6 flex flex-col gap-4">
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-2 font-medium">{m.onboarding.legend}</legend>
        {OPTIONS.map((value) => (
          <label
            key={value}
            className="flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border p-4 has-checked:border-primary has-checked:bg-muted has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
          >
            <input
              type="radio"
              name="role"
              value={value}
              required
              className="mt-1 size-4 accent-primary"
            />
            <span>
              <span className="block font-medium">{m.onboarding.options[value].label}</span>
              <span className="block text-sm text-muted-foreground">
                {m.onboarding.options[value].hint}
              </span>
            </span>
          </label>
        ))}
      </fieldset>
      <p className="flex gap-2 text-sm">
        <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
        {m.onboarding.permanent}
      </p>
      {state && (
        <p role="alert" className="text-sm text-destructive">
          {state.error}
        </p>
      )}
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? m.onboarding.submitting : m.onboarding.submit}
      </Button>
    </form>
  );
}
