import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { m } from "@/messages/en";

export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-12">
      <h1 className="text-2xl font-semibold">{m.errors.notFoundTitle}</h1>
      <p className="mt-2 text-muted-foreground">{m.errors.notFoundBody}</p>
      <Link href="/dashboard" className={buttonVariants({ className: "mt-6 self-start" })}>
        {m.errors.notFoundAction}
      </Link>
    </main>
  );
}
