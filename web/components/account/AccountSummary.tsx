import { currentUser } from "@clerk/nextjs/server";
import { CopyTokenButton } from "@/components/account/CopyTokenButton";
import { requireRole } from "@/lib/session";
import { m } from "@/messages/en";

// Shows the role from the API and the sign-in email from Clerk.
export async function AccountSummary() {
  const [me, user] = await Promise.all([requireRole("any"), currentUser()]);
  const email = user?.primaryEmailAddress?.emailAddress;

  return (
    <>
      <dl className="mt-6 grid max-w-xl grid-cols-[max-content_1fr] gap-x-6 gap-y-3 rounded-lg border p-6">
        <dt className="text-muted-foreground">{m.account.role}</dt>
        <dd className="font-medium">{m.account.roles[me.role]}</dd>
        {email && (
          <>
            <dt className="text-muted-foreground">{m.account.email}</dt>
            <dd className="break-all">{email}</dd>
          </>
        )}
        <dt className="text-muted-foreground">{m.account.accountId}</dt>
        <dd className="font-mono text-sm break-all">{me.id}</dd>
      </dl>

      {process.env.NODE_ENV !== "production" && (
        <details className="mt-8 max-w-xl rounded-lg border border-dashed p-4">
          <summary className="cursor-pointer text-sm font-medium">{m.account.devDetails}</summary>
          <div className="mt-4">
            <CopyTokenButton />
          </div>
        </details>
      )}
    </>
  );
}
