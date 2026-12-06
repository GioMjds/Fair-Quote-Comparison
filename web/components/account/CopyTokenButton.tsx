"use client";

import { useAuth } from "@clerk/nextjs";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const LABELS = {
  idle: "",
  copied: "Copied. The token expires in about a minute.",
  failed: "Could not copy the token.",
} as const;

// Dev-only helper for curl tests; the token goes to the clipboard and nowhere else.
export function CopyTokenButton() {
  const { getToken } = useAuth();
  const [status, setStatus] = useState<keyof typeof LABELS>("idle");

  async function copy() {
    const token = await getToken();
    if (!token) return setStatus("failed");
    await navigator.clipboard.writeText(token).then(
      () => setStatus("copied"),
      () => setStatus("failed"),
    );
  }

  return (
    <div className="flex items-center gap-3">
      <Button variant="outline" size="sm" onClick={copy}>
        Copy session token
      </Button>
      <span role="status" className="text-sm text-muted-foreground">
        {LABELS[status]}
      </span>
    </div>
  );
}
