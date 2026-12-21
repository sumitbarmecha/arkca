import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getEnv } from "./env";

const COOKIE = "arkca_admin";
const DAYS = 7;
const enc = new TextEncoder();
const hex = (b: ArrayBuffer | Uint8Array) => Array.from(new Uint8Array(b as ArrayBuffer), (x) => x.toString(16).padStart(2, "0")).join("");

async function sha256(s: string) {
  return hex(await crypto.subtle.digest("SHA-256", enc.encode(s)));
}

async function pbkdf2(password: string, saltHex: string) {
  const salt = new Uint8Array(saltHex.match(/../g)!.map((h) => parseInt(h, 16)));
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: 100000 }, key, 256));
}

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

export async function login(email: string, password: string): Promise<boolean> {
  const { DB } = await getEnv();
  const u = await DB.prepare("SELECT id, password_hash, salt FROM users WHERE email = ?")
    .bind(email.trim().toLowerCase())
    .first<{ id: number; password_hash: string; salt: string }>();
  // Always do the hash work so timing does not reveal whether the email exists.
  const hash = await pbkdf2(password, u?.salt ?? "00".repeat(16));
  if (!u || !safeEqual(hash, u.password_hash)) return false;

  const token = hex(crypto.getRandomValues(new Uint8Array(32)));
  const expires = new Date(Date.now() + DAYS * 864e5);
  await DB.prepare("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)")
    .bind(await sha256(token), u.id, expires.toISOString())
    .run();
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    expires,
  });
  return true;
}

export async function currentUser() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const { DB } = await getEnv();
  return DB.prepare(
    "SELECT u.id, u.email, u.role FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > ?",
  )
    .bind(await sha256(token), new Date().toISOString())
    .first<{ id: number; email: string; role: string }>();
}

/** Call at the top of every admin page and server action. */
export async function requireUser() {
  const u = await currentUser();
  if (!u) redirect("/admin/login/");
  return u;
}

export async function logout() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) {
    const { DB } = await getEnv();
    await DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(await sha256(token)).run();
  }
  jar.set(COOKIE, "", { path: "/admin", maxAge: 0 });
}

export { sha256 };
