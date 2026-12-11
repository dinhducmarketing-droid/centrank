import crypto from "node:crypto";

/**
 * Mã hoá đối xứng AES-256-GCM cho các bí mật lưu trong DB (vd: Google refresh token).
 * Khoá lấy từ biến môi trường TOKEN_ENCRYPTION_KEY (đặt trên hosting, KHÔNG commit).
 * Chấp nhận khoá ở bất kỳ định dạng nào — băm SHA-256 để luôn ra 32 byte.
 */

const ALGO = "aes-256-gcm";
const IV_LEN = 12; // GCM khuyến nghị 12 byte
const TAG_LEN = 16;

function getKey(): Buffer {
  const secret = (process.env.TOKEN_ENCRYPTION_KEY ?? "").trim();
  if (!secret) {
    throw new Error("TOKEN_ENCRYPTION_KEY chưa được cấu hình");
  }
  return crypto.createHash("sha256").update(secret).digest(); // 32 byte
}

/** Có khoá mã hoá hay chưa (để quyết định lưu token hay bỏ qua). */
export function isEncryptionConfigured(): boolean {
  return Boolean((process.env.TOKEN_ENCRYPTION_KEY ?? "").trim());
}

/** Mã hoá chuỗi → base64(iv | tag | ciphertext). */
export function encryptSecret(plain: string): string {
  const iv = crypto.randomBytes(IV_LEN);
  const cipher = crypto.createCipheriv(ALGO, getKey(), iv);
  const ct = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([iv, tag, ct]).toString("base64");
}

/** Giải mã chuỗi do encryptSecret tạo ra. */
export function decryptSecret(payload: string): string {
  const buf = Buffer.from(payload, "base64");
  const iv = buf.subarray(0, IV_LEN);
  const tag = buf.subarray(IV_LEN, IV_LEN + TAG_LEN);
  const ct = buf.subarray(IV_LEN + TAG_LEN);
  const decipher = crypto.createDecipheriv(ALGO, getKey(), iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(ct), decipher.final()]).toString("utf8");
}
