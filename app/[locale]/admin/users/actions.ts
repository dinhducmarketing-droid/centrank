"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/admin";
import { createServiceClient } from "@/lib/supabase/service";

/** Cấp hoặc thu quyền super-admin cho một user (chỉ admin mới gọi được). */
export async function setAdmin(formData: FormData) {
  await requireAdmin();
  const userId = String(formData.get("userId") ?? "");
  const makeAdmin = String(formData.get("makeAdmin") ?? "") === "1";
  if (!userId) return;

  const svc = createServiceClient();
  if (makeAdmin) {
    await svc.from("admins").upsert({ user_id: userId }, { onConflict: "user_id" });
  } else {
    await svc.from("admins").delete().eq("user_id", userId);
  }
  revalidatePath("/admin/users");
}
