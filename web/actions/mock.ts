"use server";

import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { z } from "zod";
import { env } from "@/configs/env";
import { PERSONAS, setPersona } from "@/lib/api/mock/store";

const personaSchema = z.enum([...PERSONAS, "none"]);

// Prototype only: switches which sample persona the signed-in user sees.
export async function switchPersona(formData: FormData) {
  if (!env.NEXT_PUBLIC_API_MOCK) return;
  const { userId } = await auth();
  if (!userId) return;
  const parsed = personaSchema.safeParse(formData.get("persona"));
  if (!parsed.success) return;
  setPersona(userId, parsed.data === "none" ? null : parsed.data);
  redirect("/dashboard");
}
