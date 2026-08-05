"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/admin";
import { createServiceClient } from "@/lib/supabase/service";

const PLANS = ["free", "pro", "agency"];

/** Đổi gói cước của một tổ chức (chỉ admin). */
export async function setPlan(formData: FormData) {
  await requireAdmin();
  const orgId = String(formData.get("orgId") ?? "");
  const plan = String(formData.get("plan") ?? "");
  if (!orgId || !PLANS.includes(plan)) return;

  const svc = createServiceClient();
  await svc.from("organizations").update({ plan }).eq("id", orgId);
  revalidatePath("/admin/organizations");
}
