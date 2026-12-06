import { Suspense, type ReactNode } from "react";
import { PageHeader } from "@/components/shell/PageHeader";
import { Loading } from "@/components/shell/StatusMessage";
import { requireRole } from "@/lib/session";
import type { Role } from "@/lib/schemas/user";

async function Gate({ role, children }: { role: Role | "any"; children: ReactNode }) {
  await requireRole(role);
  return children;
}

// Page frame for signed-in pages: a static header plus role-gated content that streams in.
export function RolePage({
  role,
  title,
  description,
  children,
}: {
  role: Role | "any";
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHeader title={title} description={description} />
      <Suspense fallback={<Loading />}>
        <Gate role={role}>{children}</Gate>
      </Suspense>
    </>
  );
}
