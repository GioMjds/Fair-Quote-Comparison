import Link from "next/link";
import { LockKeyhole } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { m } from "@/messages/en";

export default function Home() {
  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-4">
        <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {m.landing.title}
        </h1>
        <p className="max-w-prose text-lg text-muted-foreground">{m.landing.lead}</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/sign-up" className={buttonVariants({ size: "lg" })}>
            {m.common.signUp}
          </Link>
          <Link href="/sign-in" className={buttonVariants({ variant: "outline", size: "lg" })}>
            {m.common.signIn}
          </Link>
        </div>
      </section>

      <section aria-labelledby="how-it-works">
        <h2 id="how-it-works" className="text-lg font-semibold">
          {m.landing.stepsLabel}
        </h2>
        <ol className="mt-3 flex flex-col gap-3">
          {m.landing.steps.map((step, i) => (
            <li key={step} className="flex gap-3">
              <span
                aria-hidden
                className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold tabular-nums"
              >
                {i + 1}
              </span>
              <span className="max-w-prose">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="flex gap-3 rounded-lg border p-4">
        <LockKeyhole aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
        <p className="max-w-prose">
          {m.landing.privacy}{" "}
          <Link href="/privacy" className="font-medium text-primary underline underline-offset-4">
            {m.landing.privacyLink}
          </Link>
        </p>
      </section>
    </div>
  );
}
