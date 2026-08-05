# Bộ nhận diện Centrank (Brand Kit)

## Màu thương hiệu
- Gradient chính: **#5B46F0** (Indigo) → **#A845D8** (Violet), hướng chéo góc.
- Chữ trên nền sáng: `#17171C` · Chữ phụ/tagline: `#6B7280`
- Biểu tượng luôn màu trắng trên nền gradient.

## Font
Wordmark dùng sans-serif đậm (Segoe UI / Arial / Inter), weight 800, letter-spacing hơi âm.

## Các file
| File | Dùng cho |
|---|---|
| `centrank-mark.svg` | Biểu tượng vector (in ấn, phóng to vô hạn) |
| `centrank-mark-{16..1024}.png` | Biểu tượng PNG theo cỡ (app, avatar, favicon) |
| `centrank-horizontal.svg` / `.png` | Logo ngang (biểu tượng + chữ) nền sáng |
| `centrank-horizontal-white.svg` | Logo ngang chữ trắng — dùng trên nền tối |
| `apple-touch-icon.png` | Icon 180px cho iOS |
| `centrank-og-1200x630.png` | Ảnh chia sẻ mạng xã hội (Facebook, Zalo, LinkedIn) |

## Khoảng thở & nền
- Chừa lề trống quanh logo tối thiểu bằng ½ chiều cao biểu tượng.
- Trên ảnh/nền rối: dùng biểu tượng trên tile gradient (đã có sẵn nền).
- Không đổi màu, không kéo méo, không thêm viền/đổ bóng vào biểu tượng.

## Tạo lại
Chỉnh trong `scripts/export-logo.mjs` rồi chạy: `node scripts/export-logo.mjs`
