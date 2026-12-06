"use server";

import { auth, clerkClient } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { selfRoleSchema } from "@/lib/schemas/user";

export type OnboardingState = { error: string } | null;

// Sets the first role only; admin and changes to an existing role are refused.
export async function setRole(
  _prev: OnboardingState,
  formData: FormData,
): Promise<OnboardingState> {
  const { userId } = await auth();
  if (!userId) return { error: "You are signed out. Sign in and try again." };

  const parsed = selfRoleSchema.safeParse(formData.get("role"));
  if (!parsed.success) return { error: "Choose homeowner or contractor." };

  const client = await clerkClient();
  const user = await client.users.getUser(userId);
  if (user.publicMetadata.role) return { error: "Your role is already set." };

  await client.users.updateUserMetadata(userId, {
    publicMetadata: { role: parsed.data },
  });
  redirect("/dashboard");
}
