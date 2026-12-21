// Usage: npm run admin:create -- <email> <password> [--remote] [--role=super_admin]
import { webcrypto as crypto } from "node:crypto";
import { execFileSync } from "node:child_process";

const [email, password, ...flags] = process.argv.slice(2);
if (!email || !password) {
  console.error("Usage: npm run admin:create -- <email> <password> [--remote] [--role=super_admin]");
  process.exit(1);
}
const remote = flags.includes("--remote");
const role = (flags.find((f) => f.startsWith("--role=")) ?? "--role=admin").slice(7);
const hex = (b) => Buffer.from(b).toString("hex");
const salt = crypto.getRandomValues(new Uint8Array(16));
const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: 100000 }, key, 256);
const q = (s) => `'${String(s).replace(/'/g, "''")}'`;
const sql = `INSERT INTO users (email, password_hash, salt, role) VALUES (${q(email.toLowerCase())}, ${q(hex(bits))}, ${q(hex(salt))}, ${q(role)})
ON CONFLICT(email) DO UPDATE SET password_hash=excluded.password_hash, salt=excluded.salt, role=excluded.role;
DELETE FROM sessions WHERE user_id = (SELECT id FROM users WHERE email=${q(email.toLowerCase())});`;
execFileSync("npx", ["wrangler", "d1", "execute", "DB", remote ? "--remote" : "--local", "--command", sql], { stdio: "inherit", shell: true });
console.log(`Saved ${email} (${role}) ${remote ? "on remote" : "locally"}.`);
