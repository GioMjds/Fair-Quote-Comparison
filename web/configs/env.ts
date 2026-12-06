import { z } from "zod";

// Public env vars must be referenced literally so Next can inline them.
export const env = z
  .object({ NEXT_PUBLIC_API_URL: z.url() })
  .parse({ NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL });
