import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/config";

/** Người dùng hiện tại có phải admin không (đọc bảng `admins`). */
export async function checkIsAdmin(): Promise<boolean> {
  if (!isSupabaseConfigured()) return false;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return false;
  const { data } = await supabase
    .from("admins")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();
  return Boolean(data);
}

/** Chặn truy cập nếu không phải admin (dùng đầu các trang/layout admin). */
export async function requireAdmin() {
  const ok = await checkIsAdmin();
  if (!ok) redirect("/dashboard");
}
