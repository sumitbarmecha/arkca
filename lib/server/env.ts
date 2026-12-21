import { getCloudflareContext } from "@opennextjs/cloudflare";

/** Minimal D1 typing (avoids pulling workers-types into the DOM-typed app). */
export interface D1Database {
  prepare(sql: string): D1Statement;
}
interface D1Statement {
  bind(...v: (string | number | null)[]): D1Statement;
  first<T = unknown>(): Promise<T | null>;
  all<T = unknown>(): Promise<{ results: T[] }>;
  run(): Promise<unknown>;
}

export type Env = {
  DB: D1Database;
  TURNSTILE_SECRET_KEY?: string;
  RESEND_API_KEY?: string;
  NOTIFY_TO?: string;
  NOTIFY_FROM?: string;
};

export async function getEnv(): Promise<Env> {
  const { env } = await getCloudflareContext({ async: true });
  return env as unknown as Env;
}

