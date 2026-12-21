import { redirect } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { logout, requireUser } from "@/lib/server/auth";
import { getEnv } from "@/lib/server/env";

export const dynamic = "force-dynamic";

const STATUSES = ["new", "contacted", "closed"] as const;
const PAGE = 25;

type Row = { id: number; created_at: string; name: string; phone: string; email: string; service: string; message: string; page_path: string; status: string };

async function setStatus(formData: FormData) {
  "use server";
  await requireUser();
  const status = String(formData.get("status"));
  if (!STATUSES.includes(status as (typeof STATUSES)[number])) return;
  const { DB } = await getEnv();
  await DB.prepare("UPDATE enquiries SET status = ? WHERE id = ?").bind(status, Number(formData.get("id"))).run();
  const back = String(formData.get("back") || "/admin/");
  redirect(back.startsWith("/admin/") ? back : "/admin/");
}

async function signOut() {
  "use server";
  await logout();
  redirect("/admin/login/");
}

export default async function AdminHome({ searchParams }: { searchParams: Promise<{ q?: string; status?: string; page?: string }> }) {
  const user = await requireUser();
  const sp = await searchParams;
  const q = (sp.q ?? "").trim();
  const status = STATUSES.includes(sp.status as (typeof STATUSES)[number]) ? sp.status! : "";
  const page = Math.max(1, Number(sp.page) || 1);

  const where: string[] = [];
  const args: (string | number)[] = [];
  if (status) {
    where.push("status = ?");
    args.push(status);
  }
  if (q) {
    where.push("(name LIKE ? OR email LIKE ? OR phone LIKE ? OR service LIKE ? OR message LIKE ?)");
    args.push(...Array(5).fill(`%${q}%`));
  }
  const w = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const { DB } = await getEnv();
  const total = (await DB.prepare(`SELECT COUNT(*) AS n FROM enquiries ${w}`).bind(...args).first<{ n: number }>())?.n ?? 0;
  const rows = (
    await DB.prepare(
      `SELECT id, created_at, name, phone, email, service, message, page_path, status FROM enquiries ${w} ORDER BY id DESC LIMIT ? OFFSET ?`,
    )
      .bind(...args, PAGE, (page - 1) * PAGE)
      .all<Row>()
  ).results;
  const pages = Math.max(1, Math.ceil(total / PAGE));
  const link = (p: number) => {
    const u = new URLSearchParams();
    if (q) u.set("q", q);
    if (status) u.set("status", status);
    u.set("page", String(p));
    return `/admin/?${u}`;
  };
  const back = link(page);

  return (
    <main className="mx-auto max-w-7xl space-y-4 p-4 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">
          Enquiries <span className="text-base font-normal text-slate-500">({total})</span>
        </h1>
        <form action={signOut} className="flex items-center gap-3 text-sm text-slate-600">
          {user.email}
          <Button variant="outline" className="h-8 px-3 text-xs" type="submit">
            Sign out
          </Button>
        </form>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="sr-only">Filters</CardTitle>
          <form className="flex flex-wrap gap-2">
            <Input name="q" defaultValue={q} placeholder="Search name, email, phone, service..." className="max-w-xs" />
            <select name="status" defaultValue={status} className="h-9 rounded-md border bg-white px-3 text-sm">
              <option value="">All statuses</option>
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <Button type="submit">Filter</Button>
          </form>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Received (UTC)</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Message</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="py-8 text-center text-slate-500">
                    No enquiries found.
                  </TableCell>
                </TableRow>
              )}
              {rows.map((r) => (
                <TableRow key={r.id} className="align-top">
                  <TableCell className="whitespace-nowrap text-xs">{r.created_at}</TableCell>
                  <TableCell>
                    <div className="font-medium">{r.name}</div>
                    <a className="block text-sm text-blue-700" href={`mailto:${r.email}`}>
                      {r.email}
                    </a>
                    <a className="block text-sm text-blue-700" href={`tel:${r.phone}`}>
                      {r.phone}
                    </a>
                  </TableCell>
                  <TableCell className="max-w-48 whitespace-normal">
                    {r.service}
                    <div className="text-xs text-slate-500">{r.page_path}</div>
                  </TableCell>
                  <TableCell className="max-w-sm whitespace-pre-wrap text-sm">{r.message}</TableCell>
                  <TableCell>
                    <form action={setStatus} className="flex items-center gap-1">
                      <input type="hidden" name="id" value={r.id} />
                      <input type="hidden" name="back" value={back} />
                      <Badge variant={r.status === "new" ? "default" : "secondary"}>{r.status}</Badge>
                      <select name="status" defaultValue={r.status} className="h-8 rounded border bg-white text-xs">
                        {STATUSES.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                      <Button className="h-8 px-3 text-xs" variant="outline" type="submit">
                        Save
                      </Button>
                    </form>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between text-sm">
        <span>
          Page {page} of {pages}
        </span>
        <div className="flex gap-2">
          {page > 1 && (
            <Button asChild variant="outline" className="h-8 px-3 text-xs">
              <a href={link(page - 1)}>Previous</a>
            </Button>
          )}
          {page < pages && (
            <Button asChild variant="outline" className="h-8 px-3 text-xs">
              <a href={link(page + 1)}>Next</a>
            </Button>
          )}
        </div>
      </div>
    </main>
  );
}

