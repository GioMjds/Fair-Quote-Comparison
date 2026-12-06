import "server-only";

type Fields = Record<string, string | number | boolean | undefined>;

// Writes one JSON line per event; callers must never pass tokens, emails or bodies.
function write(level: "info" | "warn" | "error", event: string, fields?: Fields) {
  const line = JSON.stringify({ t: new Date().toISOString(), level, event, ...fields });
  if (level === "error") console.error(line);
  else if (level === "warn") console.warn(line);
  else console.log(line);
}

export const logger = {
  info: (event: string, fields?: Fields) => write("info", event, fields),
  warn: (event: string, fields?: Fields) => write("warn", event, fields),
  error: (event: string, fields?: Fields) => write("error", event, fields),
};
