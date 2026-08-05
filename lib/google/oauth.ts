import { google } from "googleapis";
import { config } from "@/lib/config";

/**
 * Scope cần xin để đọc dữ liệu SEO của người dùng.
 * - webmasters.readonly: Search Console (thứ hạng, click, impression)
 * - analytics.readonly: Google Analytics 4 (traffic) — dùng ở giai đoạn 2
 */
export const GOOGLE_SCOPES = [
  "https://www.googleapis.com/auth/webmasters.readonly",
  "https://www.googleapis.com/auth/analytics.readonly",
];

export function getOAuthClient() {
  return new google.auth.OAuth2(
    config.google.clientId,
    config.google.clientSecret,
    config.google.redirectUri,
  );
}

/** Tạo URL để đưa user đi cấp quyền. `state` mang project_id. */
export function getAuthUrl(state: string) {
  const client = getOAuthClient();
  return client.generateAuthUrl({
    access_type: "offline", // để nhận refresh_token
    prompt: "consent",
    scope: GOOGLE_SCOPES,
    state,
  });
}

/** Đổi authorization code lấy token. */
export async function exchangeCode(code: string) {
  const client = getOAuthClient();
  const { tokens } = await client.getToken(code);
  return tokens; // { access_token, refresh_token, expiry_date, ... }
}

/** Tạo client đã xác thực từ refresh token đã lưu. */
export function getAuthedClient(refreshToken: string) {
  const client = getOAuthClient();
  client.setCredentials({ refresh_token: refreshToken });
  return client;
}
