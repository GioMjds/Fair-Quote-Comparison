import { Suspense } from "react";
import { OnboardingStep } from "@/components/account/OnboardingStep";

export default function OnboardingPage() {
  return (
    <main className="mx-auto w-full max-w-md flex-1 px-6 py-12">
      <h1 className="text-2xl font-semibold">Set up your account</h1>
      <p className="mt-2 text-muted-foreground">
        Tell us how you will use Fair Quote Comparison.
      </p>
      <Suspense
        fallback={<p className="mt-6 text-muted-foreground">Loading...</p>}
      >
        <OnboardingStep />
      </Suspense>
    </main>
  );
}
