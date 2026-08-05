/**
 * Cấu hình tập trung + kiểm tra biến môi trường.
 * Giúp app vẫn chạy (hiện trạng thái "chưa cấu hình") khi thiếu key,
 * thay vì crash — thuận tiện lúc phát triển.
 */

export const config = {
  supabase: {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
    anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
    serviceKey: process.env.SUPABASE_SERVICE_ROLE_KEY ?? "",
  },
  google: {
    clientId: process.env.GOOGLE_CLIENT_ID ?? "",
    clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    redirectUri:
      process.env.GOOGLE_REDIRECT_URI ??
      "http://localhost:3000/api/integrations/google/callback",
  },
  anthropic: {
    apiKey: process.env.ANTHROPIC_API_KEY ?? "",
    model: process.env.ANTHROPIC_MODEL ?? "claude-sonnet-5",
  },
  app: {
    url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
    tokenEncryptionKey: process.env.TOKEN_ENCRYPTION_KEY ?? "",
  },
} as const;

export const isSupabaseConfigured = () =>
  Boolean(config.supabase.url && config.supabase.anonKey);

export const isGoogleConfigured = () =>
  Boolean(config.google.clientId && config.google.clientSecret);

export const isAnthropicConfigured = () => Boolean(config.anthropic.apiKey);
