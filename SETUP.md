# Hướng dẫn cấu hình Centrank

Dự án đã dựng khung xong (Next.js 16 + Supabase + Claude). App **chạy được ngay**
ở chế độ demo (dữ liệu mẫu). Để dùng dữ liệu thật, làm theo các bước sau.

## 0. Chạy thử (demo)

```bash
cd centrank
npm run dev
```

Mở http://localhost:3000 — xem landing, dashboard demo, trang viết bài, v.v.
Chưa cần key nào; các phần cần key sẽ hiện cảnh báo "chưa cấu hình".

## 1. Tạo file môi trường

```bash
cp .env.example .env.local
```

Rồi điền các giá trị ở các bước dưới.

## 2. Supabase (database + auth)

1. Tạo project tại https://supabase.com → **New project**.
2. Vào **Project Settings > API**, copy:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` (chỉ dùng phía server)
3. Vào **SQL Editor**, dán toàn bộ nội dung `supabase/schema.sql` và chạy
   → tạo bảng, RLS, trigger tự tạo organization khi có user mới.
## 2b. Bật ĐĂNG NHẬP bằng Google (Supabase Auth)

> ⚠️ Lưu ý: có **hai luồng Google OAuth khác nhau**, đừng nhầm:
> - **Đăng nhập** bằng Google → do **Supabase Auth** xử lý (mục 2b này).
> - **Lấy dữ liệu** Search Console/Analytics → app tự xử lý (mục 3).
> Nên tạo **2 OAuth client riêng** trong Google Cloud cho gọn.

1. Trong Google Cloud Console → **Credentials > Create OAuth client ID**
   (Web application). Ở **Authorized redirect URIs**, dán URL callback của
   Supabase (KHÔNG phải localhost):
   `https://<PROJECT_REF>.supabase.co/auth/v1/callback`
   (`<PROJECT_REF>` lấy trong Supabase > Project Settings).
2. Supabase Dashboard → **Authentication > Providers > Google**: bật, dán
   **Client ID** và **Client Secret** vừa tạo, lưu lại.
3. Supabase Dashboard → **Authentication > URL Configuration**:
   - **Site URL**: `http://localhost:3000` (khi chạy local)
   - **Redirect URLs**: thêm `http://localhost:3000/auth/callback`
     (và thêm URL production khi deploy, vd `https://app.cua-ban.com/auth/callback`).

Xong bước này, nút **“Tiếp tục với Google”** ở trang đăng nhập/đăng ký sẽ hoạt
động: Google → Supabase → về `/auth/callback` (route đã có sẵn) → đặt phiên →
vào `/dashboard`.

## 3. Google OAuth (Search Console + Analytics — LẤY DỮ LIỆU)

1. Vào https://console.cloud.google.com → tạo project.
2. **APIs & Services > Library**, bật:
   - **Google Search Console API**
   - **Google Analytics Data API** (cho giai đoạn 2)
3. **APIs & Services > Credentials > Create Credentials > OAuth client ID**:
   - Application type: **Web application**
   - Authorized redirect URI:
     `http://localhost:3000/api/integrations/google/callback`
4. Copy Client ID/Secret vào `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`.
5. Màn hình OAuth consent: thêm scope `webmasters.readonly`, `analytics.readonly`.
   Khi chưa "verify app", thêm email của bạn vào **Test users** để dùng được.

## 4. Anthropic (Claude — viết bài AI)

1. Lấy API key tại https://console.anthropic.com/settings/keys
2. Điền `ANTHROPIC_API_KEY`. (Model mặc định `claude-sonnet-5`, đổi ở
   `ANTHROPIC_MODEL` nếu muốn.)

## 5. Khoá mã hoá token

Sinh chuỗi ngẫu nhiên cho `TOKEN_ENCRYPTION_KEY` (dùng để mã hoá refresh token
Google trước khi lưu DB):

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## 6. Chạy lại

```bash
npm run dev
```

Giờ có thể: đăng ký/đăng nhập, tạo website, kết nối Search Console, viết bài AI.

---

## Cấu trúc thư mục

```
app/
  (auth)/login, signup        đăng nhập / đăng ký
  (app)/dashboard             tổng quan (KPI + biểu đồ)
  (app)/projects              quản lý website
  (app)/rank                  thứ hạng từ khóa
  (app)/content               viết bài AI (pipeline)
  (app)/integrations          kết nối Google
  api/content                 gọi Claude (dàn ý / bài viết)
  api/integrations/google/*   OAuth start + callback
lib/
  config.ts                   đọc & kiểm tra biến môi trường
  supabase/                   client browser + server + proxy session
  google/                     OAuth + Search Console
  anthropic/                  wrapper viết bài Claude
components/                   UI (shadcn) + biểu đồ + sidebar
supabase/schema.sql          bảng + RLS + trigger
proxy.ts                     bảo vệ route (Next 16 gọi là "proxy")
```

## Việc còn lại (theo roadmap trong SPEC.md)

- [ ] Nối các trang demo với dữ liệu thật từ Supabase (CRUD project/keyword).
- [ ] Lưu refresh token Google (mã hoá) + cron đồng bộ Search Console hằng ngày.
- [ ] Giai đoạn 2: Google Analytics 4 + lưu bài viết vào DB.
- [ ] Giai đoạn 3: Google Ads + báo cáo hợp nhất.
- [ ] Thanh toán (Stripe hoặc VNPay/MoMo) + hạn mức theo gói cước.
