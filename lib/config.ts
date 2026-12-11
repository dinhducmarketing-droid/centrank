/**
 * Cấu hình tập trung + kiểm tra biến môi trường.
 * Giúp app vẫn chạy (hiện trạng thái "chưa cấu hình") khi thiếu key,
 * thay vì crash — thuận tiện lúc phát triển.
 */

/**
 * Giá trị Supabase PUBLIC (không phải bí mật): URL dự án + anon key.
 * Anon key vốn được nhúng công khai trong bundle trình duyệt và bảo vệ bằng RLS,
 * nên đặt fallback ở đây là an toàn. Dùng làm "lưới an toàn" khi biến môi trường
 * trên hosting bị thiếu / dán cụt / lẫn ký tự lạ. KHÔNG bao giờ đặt service key
 * (bí mật) ở đây.
 */
const SUPABASE_URL_FALLBACK = "https://zvzkarvmuzgyguypxiys.supabase.co";
const SUPABASE_ANON_FALLBACK =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp2emthcnZtdXpneWd1eXB4aXlzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUyMDM4MTcsImV4cCI6MjEwMDc3OTgxN30.iKNQ4iVd4OixH-CHyMY0P-bhyG8zufV3er8aY7X3Y_0";

/** Dọn khoảng trắng + ký tự phi-ASCII (vd "•") thường lẫn khi copy/paste. */
const clean = (v: string | undefined) => (v ?? "").trim().replace(/[^\x20-\x7e]/g, "");

/** JWT hợp lệ: bắt đầu "eyJ", có 3 phần ngăn bởi ".", đủ dài. */
const looksLikeJwt = (v: string) =>
  v.startsWith("eyJ") && v.split(".").length === 3 && v.length > 100;

const looksLikeSupabaseUrl = (v: string) =>
  /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(v);

/** Chọn env nếu hợp lệ, ngược lại dùng fallback (env cụt/hỏng => tự phục hồi). */
const anonKeyEnv = clean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
const supaUrlEnv = clean(process.env.NEXT_PUBLIC_SUPABASE_URL);

/**
 * URL gốc của app ở môi trường hiện tại. Ưu tiên biến cấu hình,
 * rồi domain production do Vercel cấp, cuối cùng mới là localhost (chỉ khi dev).
 * Nhờ vậy phần OAuth không còn "rơi" về localhost trên production.
 */
const appUrl =
  clean(process.env.NEXT_PUBLIC_APP_URL) ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${clean(process.env.VERCEL_PROJECT_PRODUCTION_URL)}`
    : "") ||
  "http://localhost:3000";

export const config = {
  supabase: {
    url: looksLikeSupabaseUrl(supaUrlEnv) ? supaUrlEnv : SUPABASE_URL_FALLBACK,
    anonKey: looksLikeJwt(anonKeyEnv) ? anonKeyEnv : SUPABASE_ANON_FALLBACK,
    serviceKey: process.env.SUPABASE_SERVICE_ROLE_KEY ?? "",
  },
  google: {
    clientId: process.env.GOOGLE_CLIENT_ID ?? "",
    clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    redirectUri:
      clean(process.env.GOOGLE_REDIRECT_URI) ||
      `${appUrl}/api/integrations/google/callback`,
  },
  anthropic: {
    apiKey: process.env.ANTHROPIC_API_KEY ?? "",
    model: process.env.ANTHROPIC_MODEL ?? "claude-sonnet-5",
  },
  app: {
    url: appUrl,
    tokenEncryptionKey: process.env.TOKEN_ENCRYPTION_KEY ?? "",
  },
} as const;

export const isSupabaseConfigured = () =>
  Boolean(config.supabase.url && config.supabase.anonKey);

export const isGoogleConfigured = () =>
  Boolean(config.google.clientId && config.google.clientSecret);

export const isAnthropicConfigured = () => Boolean(config.anthropic.apiKey);
