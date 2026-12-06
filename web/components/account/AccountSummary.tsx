import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { getMe } from "@/lib/api/users";
import { buttonVariants } from "@/components/ui/button";
import { CopyTokenButton } from "@/components/account/CopyTokenButton";

const ERRORS: Record<number, string> = {
  401: "The service did not accept your session. Sign out, sign back in, and try again.",
  403: "Your account has no role yet. Finish onboarding to continue.",
  404: "The service has no account record for you yet.",
};

// Loads the signed-in user's account from the API and shows it or a readable error.
export async function AccountSummary() {
  const { isAuthenticated, redirectToSignIn } = await auth();
  if (!isAuthenticated) return redirectToSignIn();

  const result = await getMe();

  return (
    <>
      {result.data ? (
        <dl className="mt-6 grid grid-cols-[max-content_1fr] gap-x-6 gap-y-3 rounded-lg border p-6">
          <dt className="text-muted-foreground">Role</dt>
          <dd className="font-medium capitalize">{result.data.role}</dd>
          {result.data.email && (
            <>
              <dt className="text-muted-foreground">Email</dt>
              <dd>{result.data.email}</dd>
            </>
          )}
          <dt className="text-muted-foreground">Account ID</dt>
          <dd className="font-mono text-sm break-all">{result.data.id}</dd>
        </dl>
      ) : (
        <div role="alert" className="mt-6 flex flex-col items-start gap-4 rounded-lg border p-6">
          <p>
            {ERRORS[result.status] ??
              "We could not load your account. Try again later."}
          </p>
          {result.status === 403 && (
            <Link href="/onboarding" className={buttonVariants()}>
              Finish onboarding
            </Link>
          )}
        </div>
      )}

      {process.env.NODE_ENV !== "production" && (
        <details className="mt-8 rounded-lg border border-dashed p-4">
          <summary className="cursor-pointer text-sm font-medium">
            Developer details (dev only)
          </summary>
          <div className="mt-4 flex flex-col gap-4">
            <p className="text-sm">
              <code>GET /users/me</code> returned status{" "}
              <code className="font-semibold">{result.status}</code>
            </p>
            <pre className="overflow-x-auto rounded-md bg-muted p-3 text-xs">
              {JSON.stringify(result.raw, null, 2)}
            </pre>
            <CopyTokenButton />
          </div>
        </details>
      )}
    </>
  );
}
