import { createServiceClient } from "@/lib/supabase/service";
import { isSupabaseConfigured } from "@/lib/config";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ShieldCheck, Users as UsersIcon } from "lucide-react";
import { setAdmin } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  if (!isSupabaseConfigured()) {
    return <PageHeader title="Users" description="Supabase is not configured." />;
  }

  const svc = createServiceClient();
  const { data } = await svc.auth.admin.listUsers({ page: 1, perPage: 200 });
  const users = data?.users ?? [];

  const { data: adminRows } = await svc.from("admins").select("user_id");
  const adminSet = new Set(
    ((adminRows ?? []) as { user_id: string }[]).map((r) => r.user_id),
  );

  return (
    <>
      <PageHeader
        title="Users"
        description="Every registered account across the system."
        action={
          <span className="inline-flex items-center rounded-full border bg-card px-3 py-1 text-sm font-medium text-muted-foreground">
            {users.length.toLocaleString()} account
            {users.length === 1 ? "" : "s"}
          </span>
        }
      />

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        {users.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="pl-5">User</TableHead>
                <TableHead className="w-28">Provider</TableHead>
                <TableHead className="w-32">Created</TableHead>
                <TableHead className="w-24">Role</TableHead>
                <TableHead className="w-36 pr-5 text-right">Admin</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((u) => {
                const isAdmin = adminSet.has(u.id);
                const email = u.email ?? "—";
                const provider =
                  (u.app_metadata?.provider as string) ?? "email";
                return (
                  <TableRow key={u.id} className="hover:bg-muted/40">
                    <TableCell className="pl-5">
                      <div className="flex items-center gap-3">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold uppercase text-primary">
                          {email.charAt(0)}
                        </span>
                        <span className="font-medium">{email}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="inline-flex items-center rounded-full border bg-muted/50 px-2 py-0.5 text-xs font-medium capitalize text-muted-foreground">
                        {provider}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {u.created_at
                        ? new Date(u.created_at).toLocaleDateString()
                        : "—"}
                    </TableCell>
                    <TableCell>
                      {isAdmin ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                          <ShieldCheck className="size-3" /> Admin
                        </span>
                      ) : (
                        <span className="text-sm text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell className="pr-5 text-right">
                      <form action={setAdmin} className="inline-flex">
                        <input type="hidden" name="userId" value={u.id} />
                        <input
                          type="hidden"
                          name="makeAdmin"
                          value={isAdmin ? "0" : "1"}
                        />
                        <Button
                          type="submit"
                          size="sm"
                          variant={isAdmin ? "ghost" : "outline"}
                        >
                          {isAdmin ? "Revoke" : "Make admin"}
                        </Button>
                      </form>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 px-5 py-16 text-center">
            <span className="inline-flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <UsersIcon className="size-6" />
            </span>
            <p className="text-sm font-medium">No users yet</p>
          </div>
        )}
      </div>
    </>
  );
}
