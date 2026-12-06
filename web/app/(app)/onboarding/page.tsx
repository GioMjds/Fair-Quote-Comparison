import { Suspense } from "react";
import { OnboardingStep } from "@/components/account/OnboardingStep";
import { PageHeader } from "@/components/shell/PageHeader";
import { Loading } from "@/components/shell/StatusMessage";
import { m } from "@/messages/en";

export default function OnboardingPage() {
  return (
    <div className="mx-auto max-w-md">
      <PageHeader title={m.onboarding.title} description={m.onboarding.lead} />
      <Suspense fallback={<Loading />}>
        <OnboardingStep />
      </Suspense>
    </div>
  );
}
