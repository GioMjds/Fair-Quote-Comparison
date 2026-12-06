import Link from "next/link";
import { auth, currentUser } from "@clerk/nextjs/server";
import { roleSchema } from "@/lib/schemas/user";
import { buttonVariants } from "@/components/ui/button";
import { RoleForm } from "@/components/account/RoleForm";

// Shows the role picker, or the saved role if onboarding is already done.
export async function OnboardingStep() {
  const { isAuthenticated, redirectToSignIn } = await auth();
  if (!isAuthenticated) return redirectToSignIn();

  const user = await currentUser();
  const role = roleSchema.safeParse(user?.publicMetadata.role);
  if (!role.success) return <RoleForm />;

  return (
    <section className="mt-6 flex flex-col gap-4">
      <p>
        You are set up as <strong className="capitalize">{role.data}</strong>.
      </p>
      <Link href="/dashboard" className={buttonVariants({ size: "lg" })}>
        Go to your dashboard
      </Link>
    </section>
  );
}
