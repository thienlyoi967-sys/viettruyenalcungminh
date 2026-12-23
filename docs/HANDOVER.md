# VietTruyen AI – Tài liệu bàn giao

## 1. Tình trạng kiểm thử (đọc trước)
Mã nguồn được viết và rà soát trong môi trường **không có mạng, không có Supabase, không có API key**, nên **chưa được chạy thực tế**. Đã làm:
- Kiểm tra cú pháp TypeScript toàn bộ `src/` và Edge Function bằng `tsc` (không có lỗi cú pháp).
- Kiểm tra tĩnh: mọi import trỏ đúng tệp và đúng export; mọi đường dẫn nội bộ đều có route; không có từ khóa/chức năng bị cấm (cộng đồng, VIP, thanh toán, điểm thưởng…); không có API key hay service-role key trong `src/`.
- Đọc lại thủ công SQL và logic phân quyền.

Chưa làm được (bạn cần chạy): `npm install`, `npm run typecheck`, `npm run build`, chạy toàn bộ SQL, triển khai Edge Function và kiểm thử theo `docs/TESTING.md`. File SQL **chưa được chạy trên PostgreSQL thật**; hãy chạy lần lượt và gửi lại thông báo lỗi nếu có.

## 2. Danh sách trang đã triển khai
| Khu vực | Đường dẫn | Chức năng |
|---|---|---|
| Xác thực | /dang-nhap, /dang-ky, /quen-mat-khau, /dat-lai-mat-khau | Đăng nhập, đăng ký + xác thực email, quên/đặt lại mật khẩu, ghi nhớ đăng nhập |
| Tổng quan (trang chủ + dashboard) | / | Thống kê cá nhân, truyện của tôi, truyện mới, được đọc nhiều, thể loại phổ biến |
| AI Story Studio | /studio | Tạo truyện, ý tưởng/phác thảo bằng AI |
| Trình soạn thảo | /trinh-soan-thao, /trinh-soan-thao/:id | Viết chương, tự lưu, lịch sử phiên bản, xuất .txt, trợ lý AI |
| Character Studio | /nhan-vat | Hồ sơ nhân vật, quan hệ, AI điền hồ sơ |
| World Builder | /the-gioi | Thế giới, bản đồ, địa điểm, lịch sử, phép thuật, AI |
| Thư viện | /thu-vien, /thu-vien/:id, /doc/:storyId/:chapterId | Tìm/lọc/sắp xếp, chi tiết, đọc, yêu thích, lịch sử đọc, đánh giá, báo cáo |
| Cài đặt | /cai-dat | Hồ sơ, giao diện, thông báo, quyền riêng tư, mật khẩu, thiết bị, xóa tài khoản |
| Thông báo | /thong-bao | Lọc, đánh dấu đã đọc, xóa |
| Admin | /admin, /admin/truyen, /admin/nguoi-dung, /admin/nhan-vat, /admin/ai, /admin/noi-dung | 6 module quản trị |

Không có: cộng đồng, diễn đàn, nhắn tin, theo dõi, VIP/Premium, thanh toán, điểm thưởng. Đăng nhập chỉ bằng email + mật khẩu.

## 3. Cấu trúc thư mục
```
.env.example
.gitignore
README.md
index.html
netlify.toml
package.json
postcss.config.js
src/App.tsx
src/components/AIPanel.tsx
src/components/AdminLayout.tsx
src/components/AppLayout.tsx
src/components/AuthLayout.tsx
src/components/HomeShelves.tsx
src/components/LineChart.tsx
src/components/Logo.tsx
src/components/MyStories.tsx
src/components/PasswordInput.tsx
src/components/RouteGuards.tsx
src/components/StoryCard.tsx
src/components/ThemeToggle.tsx
src/components/Toast.tsx
src/components/ui.tsx
src/context/AuthContext.tsx
src/context/ThemeContext.tsx
src/index.css
src/lib/admin.ts
src/lib/ai.ts
src/lib/errors.ts
src/lib/library.ts
src/lib/sanitize.ts
src/lib/storage.ts
src/lib/supabase.ts
src/main.tsx
src/pages/CharacterStudio.tsx
src/pages/Dashboard.tsx
src/pages/Editor.tsx
src/pages/EditorHome.tsx
src/pages/ForgotPassword.tsx
src/pages/Library.tsx
src/pages/Login.tsx
src/pages/NotFound.tsx
src/pages/Notifications.tsx
src/pages/Reader.tsx
src/pages/Register.tsx
src/pages/ResetPassword.tsx
src/pages/Settings.tsx
src/pages/StoryDetail.tsx
src/pages/StoryStudio.tsx
src/pages/WorldBuilder.tsx
src/pages/admin/AI.tsx
src/pages/admin/Characters.tsx
src/pages/admin/Content.tsx
src/pages/admin/Dashboard.tsx
src/pages/admin/Stories.tsx
src/pages/admin/Users.tsx
supabase/001_viettruyen_schema.sql
supabase/002_storage.sql
supabase/003_ai.sql
supabase/004_library.sql
supabase/005_admin.sql
supabase/006_notifications_and_hardening.sql
supabase/functions/ai/index.ts
supabase/verify.sql
tailwind.config.js
tsconfig.json
vite.config.ts
```

## 4. SQL migration (chạy theo thứ tự trong Supabase SQL Editor)
1. `001_viettruyen_schema.sql` – 23 bảng, index, ràng buộc, RLS, trigger bảo mật.
2. `002_storage.sql` – bucket ảnh `user-images` (≤ 2MB, PNG/JPG/WEBP, chỉ ghi vào thư mục của chính mình).
3. `003_ai.sql` – cột tóm tắt chương, cấu hình AI mặc định.
4. `004_library.sql` – thống kê truyện, ghi nhận lượt đọc.
5. `005_admin.sql` – hàm quản trị, thông báo, xóa tài khoản.
6. `006_notifications_and_hardening.sql` – thông báo tự động, siết quyền hàm admin.
7. `verify.sql` – truy vấn tự kiểm tra (RLS, bảng bắt buộc, bảng bị cấm, quyền hàm).

## 5. Cấu hình Supabase
1. Tạo project, chạy SQL ở mục 4.
2. Authentication > Providers: chỉ bật **Email**; bật *Confirm email*; đặt độ dài mật khẩu tối thiểu 8; tắt các nhà cung cấp khác.
3. Authentication > URL Configuration: *Site URL* = domain Netlify; thêm vào *Redirect URLs*: domain Netlify và `http://localhost:5173`.
4. Production: cấu hình SMTP riêng (mail mặc định của Supabase bị giới hạn tốc độ).
5. Đăng ký tài khoản của bạn trong ứng dụng, rồi cấp admin bằng SQL trong README.
6. Lưu ý: bucket `user-images` là public (ai có đường dẫn ảnh đều xem được); tên tệp là UUID ngẫu nhiên.

## 6. Biến môi trường
| Biến | Nơi đặt | Ghi chú |
|---|---|---|
| VITE_SUPABASE_URL | Netlify / .env | URL project |
| VITE_SUPABASE_ANON_KEY | Netlify / .env | Khóa anon (công khai, an toàn nhờ RLS) |
| ANTHROPIC_API_KEY | Supabase secret (`supabase secrets set`) | **Không bao giờ** đặt vào biến VITE_* |
| SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY | Tự có sẵn trong Edge Function | Không cần đặt |

## 7. Tích hợp AI (Claude hoặc Gemini)
```bash
supabase login && supabase link --project-ref <REF>
supabase secrets set ANTHROPIC_API_KEY=sk-ant-...
supabase functions deploy ai
```
- Nhà cung cấp, mô hình, giới hạn lượt/ngày/người, bật/tắt từng chức năng: trang **Admin > Quản lý AI** (bảng `ai_settings`). Mặc định Claude (`claude-sonnet-5-5`, 50 lượt/ngày).
- **Dùng Gemini (có gói miễn phí):** lấy key tại aistudio.google.com/apikey, chạy `supabase secrets set GEMINI_API_KEY=...`, `supabase functions deploy ai`, rồi trong Admin > Quản lý AI chọn Google Gemini, dán đúng ID mô hình miễn phí từ AI Studio và đặt giới hạn lượt/ngày thấp (5–10). Lưu ý: gói miễn phí có hạn mức chung cho cả project, Google có thể dùng nội dung gửi qua gói miễn phí để cải thiện sản phẩm, và gói miễn phí không dành cho ứng dụng phục vụ người dùng ở EEA, Thụy Sĩ, Anh (xem điều khoản Google trước khi mở cho người dùng thật).
- **Tắt AI hoàn toàn:** đặt giới hạn lượt/ngày = 0. Viết truyện, thư viện, nhân vật, thế giới, admin vẫn hoạt động bình thường. Nếu tên mô hình không hợp lệ, nút "Kiểm tra kết nối" sẽ báo lỗi.
- Luồng: trình duyệt gọi Edge Function bằng phiên đăng nhập → function xác thực, kiểm tra tài khoản/bật-tắt/giới hạn → dựng ngữ cảnh (truyện, nhân vật, thế giới, tóm tắt chương trước, đoạn cuối chương trước) → gọi Claude → ghi `ai_usage_logs` và `ai_generation_history`.
- AI chỉ **đề xuất**; nội dung của tác giả chỉ đổi khi họ bấm áp dụng (có lưu phiên bản trước đó).
- "Tạo hình nhân vật bằng AI" **không được hỗ trợ**: Claude không tạo ảnh. Người dùng tải ảnh lên hoặc dùng AI viết mô tả ngoại hình.

## 8. Triển khai Netlify
1. Đẩy mã lên Git, tạo site từ repo. Build: `npm run build`, publish: `dist` (đã có `netlify.toml`, kèm SPA redirect và header bảo mật/CSP).
2. Đặt 2 biến VITE_* ở Site settings > Environment variables.
3. Cập nhật Redirect URLs trong Supabase bằng domain Netlify.
4. Nếu trang trắng hoặc ảnh/phông chữ không tải: kiểm tra Content-Security-Policy trong `netlify.toml` (mở console trình duyệt).

## 9. Lỗi và giới hạn còn tồn tại
- Chưa chạy build/test runtime và SQL thực tế (xem mục 1).
- `npm run build` chỉ chạy Vite; kiểm tra kiểu đầy đủ bằng `npm run typecheck` (có thể phát hiện lỗi kiểu nhỏ cần sửa).
- Trình soạn thảo dùng `document.execCommand` (đã lỗi thời nhưng mọi trình duyệt vẫn hỗ trợ); lịch sử hoàn tác (Ctrl+Z) bị xóa khi chuyển chương.
- Thông báo cập nhật theo chu kỳ 60 giây, chưa realtime.
- Tìm kiếm thư viện theo tên truyện, mô tả, tên tác giả; chưa tìm theo tag; chưa sắp xếp theo điểm đánh giá.
- Lượt đọc: tối đa 1 lần/người/truyện/12 giờ, không tính tác giả.
- Admin chưa có chỉ báo "trạng thái máy chủ" (trình duyệt không đo được); chỉ có cơ sở dữ liệu và AI.
- Bảng `system_settings` đã tạo nhưng chưa có giao diện (cấu hình AI nằm ở `ai_settings`).
- Lịch sử phiên bản chương chưa tự dọn; thông báo "Sáng tác" hiện có nguồn là khi hoàn thành truyện.
- Hàm `delete_my_account` cần quyền xóa trên `auth.users`; hãy kiểm thử thực tế trên project của bạn.
- Banner dùng ảnh cắt từ hình bạn gửi (đã loại nhân vật giống nhân vật có bản quyền). Các hình minh họa nhân vật gốc cần bạn cung cấp.
