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
import { Building2 } from "lucide-react";
import { setPlan } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminOrganizationsPage() {
  if (!isSupabaseConfigured()) {
    return (
      <PageHeader
        title="Organizations"
        description="Supabase is not configured."
      />
    );
  }

  const svc = createServiceClient();
  const { data: orgs } = await svc
    .from("organizations")
    .select("id, name, plan, created_at")
    .order("created_at", { ascending: false });
  const { data: mems } = await svc.from("org_members").select("org_id");

  const memberCount = (id: string) =>
    mems?.filter((m) => m.org_id === id).length ?? 0;

  const list = orgs ?? [];

  return (
    <>
      <PageHeader
        title="Organizations"
        description="Every customer account. Change plans here."
        action={
          <span className="inline-flex items-center rounded-full border bg-card px-3 py-1 text-sm font-medium text-muted-foreground">
            {list.length.toLocaleString()} total
          </span>
        }
      />

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        {list.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="pl-5">Organization</TableHead>
                <TableHead className="w-24 text-center">Members</TableHead>
                <TableHead className="w-36">Created</TableHead>
                <TableHead className="w-64 pr-5">Plan</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {list.map((o) => (
                <TableRow key={o.id} className="hover:bg-muted/40">
                  <TableCell className="pl-5">
                    <div className="flex items-center gap-3">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                        {(o.name ?? "?").charAt(0).toUpperCase()}
                      </span>
                      <span className="font-medium">{o.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-center tabular-nums">
                    {memberCount(o.id)}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {new Date(o.created_at).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="pr-5">
                    <form
                      action={setPlan}
                      className="flex items-center gap-2"
                    >
                      <input type="hidden" name="orgId" value={o.id} />
                      <select
                        name="plan"
                        defaultValue={o.plan}
                        className="h-8 rounded-md border bg-background px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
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
            </TableBody>
          </Table>
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 px-5 py-16 text-center">
            <span className="inline-flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <Building2 className="size-6" />
            </span>
            <p className="text-sm font-medium">No organizations yet</p>
            <p className="max-w-xs text-xs text-muted-foreground">
              Each new sign-up automatically creates an organization that will
              show up here.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
