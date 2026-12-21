# ARKCA: Cloudflare deployment

1. `npm i`, then `npx wrangler login` (needs **Node 22+**; this machine has Node 20).
2. `npx wrangler d1 create arkca-db`, then put the printed `database_id` in `wrangler.jsonc`.
3. `npm run db:migrate:remote`
4. Create the super admin: `npm run admin:create -- sumitbarmecha12@gmail.com "<password>" --remote --role=super_admin`
   (Re-running with the same email changes the password and signs that user out everywhere.)
5. Secrets: `npx wrangler secret put TURNSTILE_SECRET_KEY` and `... RESEND_API_KEY`.
   Build-time public vars (Cloudflare dashboard > Build variables): `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`.
6. `npm run cf:deploy`. Admin is at `/admin/`.
7. Resend: verify the `arkcacorporate.com` domain so `NOTIFY_FROM` works.

Local test: copy `.dev.vars.example` to `.dev.vars`, `npm run db:migrate:local`, `npm run admin:create -- you@x.com pass`, `npm run dev`.
Enquiries are stored even if Resend or Turnstile is not configured (each is skipped when its key is missing).
