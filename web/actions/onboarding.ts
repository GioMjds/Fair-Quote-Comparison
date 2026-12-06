"use server";

import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { setMyRole } from "@/lib/api/me";
import { logger } from "@/lib/logger";
import { homeFor } from "@/lib/roles";
import { selfRoleSchema } from "@/lib/schemas/user";
import { m } from "@/messages/en";

export type OnboardingState = { error: string } | null;

// Sets the first role only; the API refuses admin and changes to an existing role.
export async function setRole(
  _prev: OnboardingState,
  formData: FormData,
): Promise<OnboardingState> {
  const { userId } = await auth();
  if (!userId) {
    logger.warn("onboarding.refused", { reason: "signed_out" });
    return { error: m.onboarding.errors.signedOut };
  }

  const parsed = selfRoleSchema.safeParse(formData.get("role"));
  if (!parsed.success) {
    logger.warn("onboarding.refused", { reason: "invalid_role", userId });
    return { error: m.onboarding.errors.invalid };
  }

  const result = await setMyRole(parsed.data);
  if (!result.ok) {
    logger.warn("onboarding.refused", { reason: `status_${result.status}`, userId });
    if (result.status === 409) return { error: m.onboarding.errors.alreadySet };
    if (result.status === 401) return { error: m.onboarding.errors.signedOut };
    return { error: m.onboarding.errors.failed };
  }
  logger.info("onboarding.role_set", { role: parsed.data, userId });
  redirect(homeFor(result.data.role));
}
