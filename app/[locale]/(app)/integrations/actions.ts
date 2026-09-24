"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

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
