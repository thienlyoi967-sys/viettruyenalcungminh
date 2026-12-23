# VietTruyen AI – website

Giao diện dùng đúng 15 ảnh thiết kế (thư mục `images/`); các nút và ô nhập là lớp chức năng thật đặt lên trên, nối Supabase + AI.

## Đã có chức năng thật
- Đăng nhập, đăng ký (xác thực email), quên/đặt lại mật khẩu, ghi nhớ đăng nhập, đăng xuất.
- AI Story Studio: tạo truyện (thể loại, số chương, phong cách, nhân vật chính), mẫu gợi ý, gợi ý từ AI, AI đặt tên truyện nếu để trống.
- Trình soạn thảo: thêm/đổi tên/xóa chương, tự lưu, bản nháp + lịch sử/khôi phục, định dạng, xem trước, xuất .txt, cài đặt truyện (kể cả gửi xuất bản), trợ lý AI (viết tiếp, mở rộng, sửa câu, hội thoại, mô tả cảnh, tóm tắt, kiểm tra nhất quán…).
- **Thư viện & đọc truyện:** thể loại (lọc), tìm theo tên truyện/tác giả/mô tả (ô tìm kiếm trên cùng ở mọi trang), sắp xếp, phân trang, tab Yêu thích và Lịch sử đọc; trang chi tiết (tác giả, tag, điểm đánh giá, danh sách chương, "Tiếp tục đọc", yêu thích, đánh giá 1–5 sao, báo cáo vi phạm); trang đọc (chuyển chương, cỡ chữ, tính lượt đọc 1 lần/người/12 giờ, không tính tác giả). Người đọc chỉ thấy truyện đã được admin duyệt và chương đã đánh dấu hoàn tất.
- **Tổng quan:** số truyện, chương (kèm số mới trong tuần), đang sáng tác/đã hoàn thành, truyện đang viết gần nhất (tiếp tục viết, ảnh bìa, tiến độ), hoạt động sáng tác gần đây, truyện đang đọc, thống kê chương cập nhật theo ngày.
- **Cài đặt cá nhân:** hồ sơ (tên hiển thị, tên đăng nhập, ảnh đại diện, giới thiệu), giao diện sáng/tối (lưu lựa chọn), bật/tắt thông báo, tùy chọn từng loại thông báo, quyền riêng tư, đổi mật khẩu, đăng xuất thiết bị khác, xóa tài khoản (gõ XÓA + mật khẩu).
- **Thông báo:** lọc theo loại và trạng thái, đánh dấu đã đọc từng cái hoặc tất cả, xóa, bấm để mở truyện liên quan; số chưa đọc hiện ở chuông và sidebar.
- **Character Studio:** tạo/sửa/xóa hồ sơ, đổi ảnh, giới tính, AI điền các ô còn trống, mẫu nhân vật, danh sách, quan hệ giữa nhân vật.
- **World Builder:** nhiều thế giới, bản đồ (tải lên, phóng to, đặt địa điểm lên bản đồ), vương quốc/thành phố/địa danh, lịch sử & sự kiện, phép thuật & quy luật (có AI), liên kết thế giới với truyện.
- **Khu quản trị (6 màn hình, chỉ tài khoản admin; quyền được kiểm tra ở cơ sở dữ liệu):** Tổng quan (số liệu, biểu đồ 7/30/90/365 ngày, hoạt động gần đây, cảnh báo, gửi thông báo hệ thống), Quản lý truyện (lọc, tìm, duyệt/từ chối/ẩn/sửa/xóa, xem nội dung), Quản lý người dùng (tìm, lọc, chi tiết, khóa/mở khóa, phân quyền), Quản lý nhân vật (lọc, tìm, xem, sửa, xóa), Quản lý AI (thống kê, nhà cung cấp, mô hình, giới hạn, bật/tắt chức năng, kiểm tra kết nối, nhật ký), Quản lý nội dung (đánh giá, báo cáo vi phạm, thể loại, tag, lịch sử kiểm duyệt). Cần đã chạy `supabase/005_admin.sql` và `006_…sql`.
- Tài khoản admin thấy mục "🛡 Quản trị" ở sidebar; cấp quyền admin đầu tiên bằng SQL trong `docs/HANDOVER.md`.
- Các nút còn lại đã có vùng bấm; bấm sẽ báo "chức năng sẽ được cài ở bước tiếp theo".

## Chạy / triển khai
1. Supabase: chạy lần lượt `supabase/001…006*.sql` (xem `docs/HANDOVER.md`), triển khai Edge Function `ai`, đặt `ANTHROPIC_API_KEY` hoặc `GEMINI_API_KEY`.
2. Authentication › URL Configuration: thêm địa chỉ website (và `http://localhost:8080` nếu chạy thử) vào *Site URL* và *Redirect URLs*.
3. Mở `config.js`, điền `url` và `anon` (khóa anon, **không** dùng service_role). Hoặc để trống và nhập khi trang yêu cầu. Đổi cấu hình: thêm `#ket-noi` vào địa chỉ trang.
4. Netlify: kéo-thả cả thư mục này (hoặc nối Git). Không cần bước build.
5. Chạy thử trên máy: `python3 -m http.server 8080` rồi mở http://localhost:8080 (đừng mở bằng file:// vì email xác thực sẽ không quay lại đúng).

## Hạn chế của kiểu "ảnh + lớp chức năng"
Chữ/số in sẵn trong ảnh (tên "Conan", số liệu, danh sách mẫu) không đổi theo dữ liệu; phần nào cần dữ liệu thật sẽ được vẽ đè lên đúng ô. Giao diện cố định theo tỉ lệ ảnh (không co giãn cho điện thoại, không có chế độ tối).
