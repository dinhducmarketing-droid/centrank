import { createBrowserClient } from "@supabase/ssr";
import { config } from "@/lib/config";

/** Supabase client cho phía trình duyệt (client components). */
export function createClient() {
  return createBrowserClient(config.supabase.url, config.supabase.anonKey);
}
