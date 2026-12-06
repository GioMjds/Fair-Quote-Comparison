import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6 px-6 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">
        Fair Quote Comparison
      </h1>
      <p className="text-muted-foreground">
        Sign in, choose your role, then open your dashboard.
      </p>
      <nav aria-label="Main" className="flex gap-3">
        <Link href="/dashboard" className={buttonVariants({ size: "lg" })}>
          Dashboard
        </Link>
        <Link
          href="/onboarding"
          className={buttonVariants({ variant: "outline", size: "lg" })}
        >
          Onboarding
        </Link>
      </nav>
    </main>
  );
}
