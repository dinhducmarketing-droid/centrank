"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { getActiveProjectId } from "@/lib/db/active-project";
import { decryptSecret, isEncryptionConfigured } from "@/lib/crypto";
import { getFirstGa4Property } from "@/lib/google/ga4";

/** Ngắt kết nối một tích hợp (xoá dòng trong bảng `integrations`). */
export async function disconnectIntegration(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  try {
    const supabase = await createClient();
    // RLS đảm bảo user chỉ xoá được tích hợp thuộc tổ chức của mình.
    await supabase.from("integrations").delete().eq("id", id);
  } catch {
    // Bỏ qua — trang sẽ tự đọc lại trạng thái.
  }
  revalidatePath("/integrations");
}

/**
 * Kết nối GA4 cho website đang xem bằng cách TÁI DÙNG token của kết nối
 * Search Console (OAuth đã cấp sẵn scope analytics.readonly). Tự lấy property đầu tiên.
 */
export async function connectGa4() {
  try {
    if (!isEncryptionConfigured()) return;
    const projectId = await getActiveProjectId();
    if (!projectId) return;
    const supabase = await createClient();

    const { data: gsc } = await supabase
      .from("integrations")
      .select("refresh_token_enc")
      .eq("project_id", projectId)
      .eq("type", "gsc")
      .maybeSingle();

    const enc = (gsc as { refresh_token_enc?: string } | null)
      ?.refresh_token_enc;
    if (!enc) return; // cần kết nối Search Console trước

    const token = decryptSecret(enc);
    const prop = await getFirstGa4Property(token);
    if (!prop) return;

    await supabase.from("integrations").upsert(
      {
        project_id: projectId,
        type: "ga4",
        status: "connected",
        account_label: prop.label,
        refresh_token_enc: enc,
        meta: { property: prop.property },
      },
      { onConflict: "project_id,type" },
    );
  } catch {
    // bỏ qua — trang tự đọc lại trạng thái
  }
  revalidatePath("/integrations");
}

/** Chọn site Search Console sẽ dùng cho website đang xem (lưu vào meta.selectedSite). */
export async function setGscSite(formData: FormData) {
  const site = String(formData.get("site") ?? "");
  if (!site) return;
  try {
    const projectId = await getActiveProjectId();
    if (!projectId) return;
    const supabase = await createClient();

    const { data: integ } = await supabase
      .from("integrations")
      .select("id, meta")
      .eq("project_id", projectId)
      .eq("type", "gsc")
      .maybeSingle();
    if (!integ) return;

    const row = integ as { id: string; meta: Record<string, unknown> | null };
    const meta = { ...(row.meta ?? {}), selectedSite: site };
    await supabase.from("integrations").update({ meta }).eq("id", row.id);
  } catch {
    // bỏ qua
  }
  revalidatePath("/integrations");
  revalidatePath("/dashboard");
  revalidatePath("/rank");
}
