import { createClient } from "@supabase/supabase-js";
import { config } from "@/lib/config";

/**
 * Supabase client quyền cao (service_role) — CHỈ dùng phía server,
 * sau khi đã xác minh người dùng là admin. Bỏ qua RLS nên rất mạnh.
 */
export function createServiceClient() {
  return createClient(config.supabase.url, config.supabase.serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
