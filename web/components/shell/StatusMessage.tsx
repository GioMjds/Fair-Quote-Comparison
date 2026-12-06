import { m } from "@/messages/en";

// Inline loading text for Suspense fallbacks.
export function Loading({ label = m.common.loading }: { label?: string }) {
  return (
    <p role="status" className="mt-6 text-muted-foreground">
      {label}
    </p>
  );
}
