"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { getCurrentOrgId } from "@/lib/db/projects";

export type AddState = { ok: boolean } | null;

/** Thêm website mới cho org hiện tại (dùng với useActionState). */
export async function addProject(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _prev: AddState,
  formData: FormData,
): Promise<AddState> {
  const name = String(formData.get("name") ?? "").trim();
  const domain = String(formData.get("domain") ?? "").trim();
  if (!name || !domain) return { ok: false };
  try {
    const supabase = await createClient();
    const orgId = await getCurrentOrgId();
    if (!orgId) return { ok: false };
    // RLS: chỉ chèn được vào org mà user là thành viên.
    const { error } = await supabase
      .from("projects")
      .insert({ org_id: orgId, name, domain });
    if (error) return { ok: false };
  } catch {
    return { ok: false };
  }
  revalidatePath("/projects");
  return { ok: true };
}

/** Xoá 1 website. */
export async function deleteProject(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  try {
    const supabase = await createClient();
    await supabase.from("projects").delete().eq("id", id);
  } catch {
    // bỏ qua — trang tự đọc lại
  }
  revalidatePath("/projects");
}
