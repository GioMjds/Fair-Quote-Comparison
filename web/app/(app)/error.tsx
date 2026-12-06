"use client";

import { Button } from "@/components/ui/button";
import { m } from "@/messages/en";

export default function AppError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <div className="max-w-md" role="alert">
      <h1 className="text-2xl font-semibold">{m.errors.title}</h1>
      <p className="mt-2 text-muted-foreground">{m.errors.body}</p>
      <Button className="mt-6" onClick={() => retry()}>
        {m.common.tryAgain}
      </Button>
    </div>
  );
}
