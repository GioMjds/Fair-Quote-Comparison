import { z } from "zod";

const isMock = process.env.NEXT_PUBLIC_API_MOCK === "1";

// Public env vars must be referenced literally so Next can inline them; the API URL is optional in mock mode.
export const env = z
  .object({
    NEXT_PUBLIC_API_MOCK: z.boolean(),
    NEXT_PUBLIC_API_URL: isMock ? z.string().default("") : z.url(),
  })
  .parse({
    NEXT_PUBLIC_API_MOCK: isMock,
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  });
