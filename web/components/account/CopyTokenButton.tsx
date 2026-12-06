"use client";

import { useAuth } from "@clerk/nextjs";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { m } from "@/messages/en";

const LABELS = {
  idle: "",
  copied: m.account.tokenCopied,
  failed: m.account.tokenFailed,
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
        {m.account.copyToken}
      </Button>
      <span role="status" className="text-sm text-muted-foreground">
        {LABELS[status]}
      </span>
    </div>
  );
}
