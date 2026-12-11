import { createServiceClient } from "@/lib/supabase/service";
import { isSupabaseConfigured } from "@/lib/config";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ShieldCheck } from "lucide-react";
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
        description={`${users.length} registered account${users.length === 1 ? "" : "s"}.`}
      />

      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Email</TableHead>
                <TableHead className="w-28">Provider</TableHead>
                <TableHead className="w-28">Created</TableHead>
                <TableHead className="w-24">Role</TableHead>
                <TableHead className="w-32 text-right">Admin</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((u) => {
                const isAdmin = adminSet.has(u.id);
                return (
                  <TableRow key={u.id}>
                    <TableCell className="font-medium">
                      {u.email ?? "—"}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">
                        {(u.app_metadata?.provider as string) ?? "email"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {u.created_at
                        ? new Date(u.created_at).toLocaleDateString()
                        : "—"}
                    </TableCell>
                    <TableCell>
                      {isAdmin ? (
                        <Badge className="bg-primary">
                          <ShieldCheck className="size-3" /> Admin
                        </Badge>
                      ) : (
                        <span className="text-sm text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <form action={setAdmin}>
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
              {users.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="text-center text-sm text-muted-foreground"
                  >
                    No users yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
