import { Suspense } from "react";
import { UserButton } from "@clerk/nextjs";
import { Brand } from "@/components/shell/Brand";
import { PersonaSwitcher } from "@/components/shell/PersonaSwitcher";
import { RoleNav } from "@/components/shell/RoleNav";
import { env } from "@/configs/env";
import { m } from "@/messages/en";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {env.NEXT_PUBLIC_API_MOCK && (
        <aside
          aria-label={m.mock.banner}
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-b bg-muted px-4 py-2 text-sm"
        >
          <p>{m.mock.banner}</p>
          <Suspense fallback={null}>
            <PersonaSwitcher />
          </Suspense>
        </aside>
      )}
      <header className="border-b">
        <div className="mx-auto flex w-full max-w-6xl items-center gap-4 px-4 py-2">
          <Brand href="/dashboard" />
          <div className="flex-1">
            <Suspense fallback={null}>
              <RoleNav />
            </Suspense>
          </div>
          <Suspense fallback={<span className="size-7" />}>
            <UserButton />
          </Suspense>
        </div>
      </header>
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto w-full max-w-6xl flex-1 px-4 pt-8 pb-28 outline-none md:pb-12"
      >
        {children}
      </main>
    </>
  );
}
