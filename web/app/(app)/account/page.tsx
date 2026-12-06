import { Suspense } from "react";
import { AccountSummary } from "@/components/account/AccountSummary";
import { PageHeader } from "@/components/shell/PageHeader";
import { Loading } from "@/components/shell/StatusMessage";
import { m } from "@/messages/en";

export default function AccountPage() {
  return (
    <>
      <PageHeader title={m.account.title} />
      <Suspense fallback={<Loading />}>
        <AccountSummary />
      </Suspense>
    </>
  );
}
