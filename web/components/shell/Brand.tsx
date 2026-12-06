import Link from "next/link";
import { Scale } from "lucide-react";
import { m } from "@/messages/en";

export function Brand({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center gap-2 rounded-lg font-semibold outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <Scale aria-hidden className="size-5 text-primary" />
      {m.app.name}
    </Link>
  );
}
