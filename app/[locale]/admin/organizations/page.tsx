import { createServiceClient } from "@/lib/supabase/service";
import { isSupabaseConfigured } from "@/lib/config";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { setPlan } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminOrganizationsPage() {
  if (!isSupabaseConfigured()) {
    return <PageHeader title="Organizations" description="Supabase is not configured." />;
  }

  const svc = createServiceClient();
  const { data: orgs } = await svc
    .from("organizations")
    .select("id, name, plan, created_at")
    .order("created_at", { ascending: false });
  const { data: mems } = await svc.from("org_members").select("org_id");

  const memberCount = (id: string) =>
    mems?.filter((m) => m.org_id === id).length ?? 0;

  return (
    <>
      <PageHeader
        title="Organizations"
        description="Every customer account. Change plans here."
      />

      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead className="w-24 text-center">Members</TableHead>
                <TableHead className="w-32">Created</TableHead>
                <TableHead className="w-64">Plan</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(orgs ?? []).map((o) => (
                <TableRow key={o.id}>
                  <TableCell className="font-medium">{o.name}</TableCell>
                  <TableCell className="text-center">
                    {memberCount(o.id)}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {new Date(o.created_at).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <form action={setPlan} className="flex items-center gap-2">
                      <input type="hidden" name="orgId" value={o.id} />
                      <select
                        name="plan"
                        defaultValue={o.plan}
                        className="rounded-md border bg-background px-2 py-1.5 text-sm"
                      >
                        <option value="free">Free</option>
                        <option value="pro">Pro</option>
                        <option value="agency">Agency</option>
                      </select>
                      <Button type="submit" size="sm" variant="outline">
                        Save
                      </Button>
                    </form>
                  </TableCell>
                </TableRow>
              ))}
              {(!orgs || orgs.length === 0) && (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="text-center text-sm text-muted-foreground"
                  >
                    No organizations yet.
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
