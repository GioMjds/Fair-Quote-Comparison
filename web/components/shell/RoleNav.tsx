import { NavLinks } from "@/components/shell/NavLinks";
import { getCurrentMe } from "@/lib/session";

// Navigation for the signed-in user's role; hidden until onboarding is done.
export async function RoleNav() {
  const me = await getCurrentMe();
  return me.role ? <NavLinks role={me.role} /> : null;
}
