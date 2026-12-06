import { Suspense } from "react";
import { redirect } from "next/navigation";
import { Loading } from "@/components/shell/StatusMessage";
import { homeFor } from "@/lib/roles";
import { getCurrentMe } from "@/lib/session";

// Sends each user to their role's home page; Clerk redirects here after sign-in.
async function RoleRedirect() {
  const me = await getCurrentMe();
  redirect(homeFor(me.role));
  return null;
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<Loading />}>
      <RoleRedirect />
    </Suspense>
  );
}
