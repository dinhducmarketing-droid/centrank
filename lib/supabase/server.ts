import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { config } from "@/lib/config";
import { safeFetch } from "@/lib/supabase/safe-fetch";

/** Supabase client cho phía server (server components, route handlers). */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(config.supabase.url, config.supabase.anonKey, {
    global: { fetch: safeFetch },
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // Được gọi từ Server Component — bỏ qua, middleware sẽ làm mới session.
        }
      },
    },
  });
}
