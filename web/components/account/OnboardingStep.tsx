import { redirect } from "next/navigation";
import { RoleForm } from "@/components/account/RoleForm";
import { homeFor } from "@/lib/roles";
import { getCurrentMe } from "@/lib/session";

// Shows the role picker once; users who already have a role go to their home page.
export async function OnboardingStep() {
  const me = await getCurrentMe();
  if (me.role) redirect(homeFor(me.role));
  return <RoleForm />;
}
