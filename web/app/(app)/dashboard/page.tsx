import { Suspense } from "react";
import { AccountSummary } from "@/components/account/AccountSummary";

export default function DashboardPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-12">
      <h1 className="text-2xl font-semibold">Your account</h1>
      <Suspense
        fallback={
          <p className="mt-6 text-muted-foreground" role="status">
            Loading your account...
          </p>
        }
      >
        <AccountSummary />
      </Suspense>
    </main>
  );
}
