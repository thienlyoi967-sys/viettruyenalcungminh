# Bảng kiểm thử VietTruyen AI

Điền cột Kết quả (Đạt / Lỗi + ghi chú) sau khi chạy thực tế. Chuẩn bị: 2 tài khoản thường (A, B), 1 tài khoản admin.

## A. Kiểm tra trước khi chạy
| # | Việc | Cách làm | Kết quả |
|---|---|---|---|
| 0.1 | Cài và biên dịch | \`npm install && npm run typecheck && npm run build\` | |
| 0.2 | SQL | Chạy 001→006 không lỗi, rồi \`verify.sql\`: truy vấn 1,2,3,5,6 trả 0 dòng | |
| 0.3 | Edge Function | \`supabase functions deploy ai\`; Admin > Quản lý AI > "Kiểm tra kết nối" thành công | |

## B. 20 hạng mục chức năng
| # | Hạng mục | Cách kiểm tra | Kết quả mong đợi | Kết quả |
|---|---|---|---|---|
| 1 | Đăng ký | Đăng ký A | Hiện "kiểm tra email"; sau khi xác thực đăng nhập được; có thông báo chào mừng | |
| 2 | Đăng nhập/đăng xuất | Đăng nhập sai mật khẩu; đúng; bỏ "ghi nhớ" rồi đóng/mở trình duyệt; đăng xuất | Báo lỗi tiếng Việt; phiên đúng như chọn; về /dang-nhap | |
| 3 | Phân quyền Admin | A truy cập /admin; gọi thử \`admin_overview\` bằng tài khoản A | A thấy "Không đủ quyền" và RPC báo forbidden; admin vào được | |
| 4 | Tạo truyện | AI Story Studio tạo truyện | Có truyện, chương 1, nhân vật đã nhập | |
| 5 | Tạo chương | Thêm/đổi tên/xóa chương | Cập nhật đúng, xóa có xác nhận | |
| 6 | Lưu nội dung | Gõ, chờ 2 giây, tải lại trang | Nội dung còn nguyên, hiện "Đã lưu" | |
| 7 | Chỉnh sửa | In đậm, danh sách, dán văn bản có HTML lạ, lưu bản nháp, khôi phục phiên bản | Chỉ giữ định dạng cơ bản; khôi phục đúng | |
| 8 | Gọi AI | Viết tiếp, viết lại (bôi đen), tóm tắt chương, kiểm tra nhất quán | Có kết quả, chỉ đổi văn bản khi bấm áp dụng; có bản trong lịch sử | |
| 9 | Tạo nhân vật | Tạo, sửa, quan hệ, AI điền ô trống, xóa | Lưu đúng; AI không ghi đè ô đã nhập | |
| 10 | Tạo thế giới | Tạo thế giới, tải bản đồ, địa điểm, đặt vị trí trên bản đồ, lịch sử, liên kết truyện | Lưu đúng, mỗi thế giới có dữ liệu riêng | |
| 11 | Tìm kiếm thư viện | Tìm theo tên truyện/tác giả, lọc thể loại, sắp xếp, phân trang | Kết quả đúng; không thấy truyện chưa duyệt | |
| 12 | Đọc truyện | Mở truyện đã duyệt, đọc chương, chuyển chương, đổi cỡ chữ | Chỉ thấy chương đã hoàn tất; tăng lượt đọc 1 lần | |
| 13 | Yêu thích | Thêm/bỏ yêu thích, tab Yêu thích và Lịch sử đọc | Đồng bộ khi đăng nhập thiết bị khác | |
| 14 | Thông báo | Duyệt truyện bằng admin; đánh dấu đã đọc, tất cả, xóa, lọc | Tác giả nhận thông báo, số chuông đúng | |
| 15 | Quản trị người dùng | Khóa A, đăng nhập A; mở khóa; cấp/thu hồi quyền tác giả | A bị chặn khi khóa; không tự khóa/gỡ admin của mình | |
| 16 | Kiểm duyệt truyện | Gửi công khai (A) → duyệt/từ chối kèm lý do/ẩn (admin) | Hiển thị đúng ở thư viện theo trạng thái | |
| 17 | Cấu hình AI | Đổi mô hình, giới hạn = 1, tắt một chức năng | Lượt thứ 2 bị chặn kèm thông báo; chức năng tắt báo lỗi | |
| 18 | Kiểm duyệt nội dung | Báo cáo truyện (B), xử lý, ẩn đánh giá, thể loại/tag | Có nhật ký kiểm duyệt | |
| 19 | Responsive | Xem ở 360px, 768px, 1280px; sáng/tối | Không vỡ bố cục, menu điện thoại hoạt động | |
| 20 | Bảo mật dữ liệu | B đọc/sửa dữ liệu của A bằng API; A sửa \`moderation_status\`/\`view_count\`/\`status\`; tự thêm vai trò admin | Tất cả bị từ chối hoặc bị bỏ qua | |

## C. Trường hợp biên
| Tình huống | Cách làm | Mong đợi | Kết quả |
|---|---|---|---|
| Mất mạng khi viết | Tắt mạng, gõ, bật lại | "Lỗi lưu – sẽ thử lại", tự lưu khi có mạng, không mất chữ | |
| API AI lỗi | Đặt tên mô hình sai | Thông báo "Dịch vụ AI đang gặp lỗi", có dòng nhật ký lỗi | |
| Thiếu API key | Xóa secret | Báo "chưa cấu hình ANTHROPIC_API_KEY", không giả lập thành công | |
| Dữ liệu trống | Tài khoản mới | Mọi trang hiện trạng thái trống, không lỗi | |
| Không đủ quyền | A mở /admin/ai; gọi \`ai\` với feature=ping | Bị từ chối | |
| Thiếu biến môi trường | Bỏ VITE_SUPABASE_URL | Trang đăng nhập hiện thông báo thiếu cấu hình | |
| Tài khoản bị khóa đang đăng nhập | Admin khóa khi A đang online | Lần tải hồ sơ tiếp theo bị đăng xuất; AI bị chặn | |
| Xóa tài khoản | Cài đặt > Xóa tài khoản | Dữ liệu và ảnh bị xóa; admin duy nhất không xóa được | |

## D. Kết quả đã có (kiểm tra tĩnh, không cần chạy ứng dụng)
- Cú pháp TypeScript (\`tsc\`): không lỗi — toàn bộ \`src/\` và Edge Function.
- Import/export: 0 lỗi. Đường dẫn nội bộ không có route: 0.
- Từ khóa cấm (cộng đồng, VIP, premium, nâng cấp, thanh toán, điểm thưởng…) trong \`src/\`: 0.
- Khóa bí mật trong \`src/\`: 0.
- Các mục A, B, C ở trên: **chưa chạy**.
