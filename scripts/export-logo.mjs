// Xuất bộ logo Centrank ra PNG nhiều kích thước + ảnh mạng xã hội (OG).
// Chạy: node scripts/export-logo.mjs
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public", "brand");
await mkdir(out, { recursive: true });

const GRAD = ["#5B46F0", "#A845D8"];

// SVG biểu tượng (mark) — nền gradient bo góc + hub kết nối.
function markSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${GRAD[0]}"/><stop offset="1" stop-color="${GRAD[1]}"/>
    </linearGradient></defs>
    <rect width="64" height="64" rx="15" fill="url(#g)"/>
    <g stroke="#fff" stroke-width="2.6" stroke-linecap="round">
      <line x1="32" y1="32" x2="32" y2="15"/>
      <line x1="32" y1="32" x2="16" y2="43"/>
      <line x1="32" y1="32" x2="48" y2="43"/>
    </g>
    <circle cx="32" cy="15" r="3.4" fill="#fff"/>
    <circle cx="16" cy="43" r="3.4" fill="#fff"/>
    <circle cx="48" cy="43" r="3.4" fill="#fff"/>
    <circle cx="32" cy="32" r="5.6" fill="#fff"/>
  </svg>`;
}

const markBuf = Buffer.from(markSvg());

// 1) PNG biểu tượng nhiều cỡ (nền trong suốt quanh tile bo góc)
const sizes = [16, 32, 64, 128, 180, 256, 512, 1024];
for (const s of sizes) {
  await sharp(markBuf, { density: 400 })
    .resize(s, s)
    .png()
    .toFile(join(out, `centrank-mark-${s}.png`));
}
console.log("✔ PNG biểu tượng:", sizes.join(", "));

// 2) Apple touch icon (180, nền tile đã có sẵn)
await sharp(markBuf, { density: 400 })
  .resize(180, 180)
  .png()
  .toFile(join(out, "apple-touch-icon.png"));

// 3) Ảnh mạng xã hội (Open Graph 1200x630) — nền trắng, logo + tên + tagline
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#ffffff"/>
  <g transform="translate(430,150) scale(2.6)">
    <defs><linearGradient id="og" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${GRAD[0]}"/><stop offset="1" stop-color="${GRAD[1]}"/>
    </linearGradient></defs>
    <rect width="64" height="64" rx="15" fill="url(#og)"/>
    <g stroke="#fff" stroke-width="2.6" stroke-linecap="round">
      <line x1="32" y1="32" x2="32" y2="15"/>
      <line x1="32" y1="32" x2="16" y2="43"/>
      <line x1="32" y1="32" x2="48" y2="43"/>
    </g>
    <circle cx="32" cy="15" r="3.4" fill="#fff"/>
    <circle cx="16" cy="43" r="3.4" fill="#fff"/>
    <circle cx="48" cy="43" r="3.4" fill="#fff"/>
    <circle cx="32" cy="32" r="5.6" fill="#fff"/>
  </g>
  <text x="600" y="420" text-anchor="middle" font-family="'Segoe UI',Arial,sans-serif" font-size="84" font-weight="800" letter-spacing="-2" fill="#17171c">Centrank</text>
  <text x="600" y="480" text-anchor="middle" font-family="'Segoe UI',Arial,sans-serif" font-size="30" fill="#6b7280">Cổng quản lý SEO &amp; Marketing hợp nhất</text>
</svg>`;
await sharp(Buffer.from(og)).png().toFile(join(out, "centrank-og-1200x630.png"));
console.log("✔ Apple touch icon + OG 1200x630");

// 4) PNG logo ngang (nền trong suốt) từ file SVG có sẵn
await sharp(join(out, "centrank-horizontal.svg"), { density: 400 })
  .resize({ width: 1000 })
  .png()
  .toFile(join(out, "centrank-horizontal.png"));
console.log("✔ Logo ngang PNG");

console.log("Xong! Tất cả nằm trong public/brand/");
