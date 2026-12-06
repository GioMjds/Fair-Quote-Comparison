export interface Env {
  DATABASE_URL: string;
  CLERK_SECRET_KEY: string;
  CLERK_AUTHORIZED_PARTIES: string[];
  PORT: number;
}

// Fails fast at boot when a required variable is missing.
export function validateEnv(raw: Record<string, unknown>): Env {
  const missing = ['DATABASE_URL', 'CLERK_SECRET_KEY', 'CLERK_AUTHORIZED_PARTIES'].filter(
    (key) => typeof raw[key] !== 'string' || raw[key] === '',
  );
  if (missing.length > 0) {
    throw new Error(`Missing environment variables: ${missing.join(', ')}`);
  }
  return {
    DATABASE_URL: raw['DATABASE_URL'] as string,
    CLERK_SECRET_KEY: raw['CLERK_SECRET_KEY'] as string,
    CLERK_AUTHORIZED_PARTIES: (raw['CLERK_AUTHORIZED_PARTIES'] as string)
      .split(',')
      .map((party) => party.trim())
      .filter(Boolean),
    PORT: Number(raw['PORT'] ?? 3000),
  };
}
