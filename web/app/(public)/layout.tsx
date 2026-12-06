import { Suspense } from "react";
import Link from "next/link";
import { Show, UserButton } from "@clerk/nextjs";
import { Brand } from "@/components/shell/Brand";
import { buttonVariants } from "@/components/ui/button";
import { m } from "@/messages/en";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="border-b">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4 px-4 py-2">
          <Brand href="/" />
          <div className="flex items-center gap-2">
            <Suspense fallback={null}>
              <Show when="signed-out">
                <Link href="/sign-in" className={buttonVariants({ variant: "ghost" })}>
                  {m.common.signIn}
                </Link>
              </Show>
              <Show when="signed-in">
                <Link href="/dashboard" className={buttonVariants({ variant: "ghost" })}>
                  {m.common.openApp}
                </Link>
                <UserButton />
              </Show>
            </Suspense>
          </div>
        </div>
      </header>
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-10 outline-none"
      >
        {children}
      </main>
    </>
  );
}
