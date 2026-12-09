# Triển khai V17.22.81 — bắt buộc 3 bước

Dành cho hệ thống đang chạy V17.22.80, đã có migration 1660/1661, cron và VAPID. Sao lưu database theo quy trình hiện có. Không đưa secret vào source hoặc gửi secret vào chat. Không chạy lại 1660 sau 1781 (sẽ ghi đè giới hạn claim).

1. Supabase SQL Editor: chạy toàn bộ `supabase/migrations/20261206_1781_notification_reliability.sql`. Bản rời cùng nội dung có thể dùng trực tiếp. Không cần xóa bảng, reset dữ liệu hoặc tạo lại subscription. Nếu 1660/1661 chưa được thiết lập, cần hoàn thành cấu hình gốc trước; tài liệu `docs/NOTIFICATIONS_V16.6.0.md`.
2. Từ thư mục source mới đã giải nén, dùng Supabase CLI đã đăng nhập và link đúng project. Triển khai cả thư mục function (bao gồm _shared), không copy riêng index.ts vào Dashboard vì nó import file shared. Lệnh:

```sh
supabase link --project-ref <PROJECT_REF>
supabase functions deploy smart-alert-cron --no-verify-jwt
supabase functions deploy send-push --no-verify-jwt
```

Cron kiểm tra secret MYB_CRON_SECRET ngay trong handler, không công khai secret. Giữ các VAPID keys, MYB_CRON_SECRET, SUPABASE_SERVICE_ROLE_KEY đã thiết lập đúng. Không tạo job cron mới nếu job hiện tại chạy mỗi phút; không thay đổi secret chỉ vì nâng cấp. Function mới sẽ từ chối tự gửi nếu chưa có migration 1781.

3. Push full source V17.22.81 lên GitHub bằng Zipverra và deploy Vercel. Kiểm tra app nhận đúng phiên bản. Chỉ deploy Vercel không đủ: Edge vẫn có thể chạy quy tắc cũ.

## Nghiệm thu trên môi trường thật
- Cloud Sync → Thông báo thiết bị: kiểm tra subscription, quyền nhận loại feedOverdue và thử gửi. “Push accepted” không phải xác nhận iPhone đã hiển thị.
- Kiểm tra cron hiện tại và heartbeat: app phải báo Engine lượt kiểm tra 17.22.81, lượt kiểm tra gần đây. Nếu không, kiểm tra logs Edge Functions và Cron. Không tạo cron trùng.
- Dashboard → Cấu hình: khoảng cách giữa hai cữ 2 giờ; Trung tâm cảnh báo → Cữ bú quá giờ: 30 phút; lưu, xác nhận đồng bộ. Mở Trung tâm cảnh báo để xem giờ dự kiến. Với bản ghi thực tế lúc 10:00, dự kiến 12:30 nếu không có cữ mới. Không tạo dữ liệu chăm sóc giả trong hồ sơ thật chỉ để test; dùng gia đình thử nghiệm riêng nếu cần.
- Kiểm tra trường hợp đã ghi nhận và đồng bộ cữ bú mới trước giờ nhắc, app đóng, hai thiết bị. Cron kiểm tra mỗi phút; có thể trễ do server, mạng, hệ điều hành. Chỉ dữ liệu đã đồng bộ server được dùng.
- Lịch sử gửi server cho biết rule, HTTP status, state, attempts; 499 là cảnh báo không còn phù hợp trước khi gửi. Không gửi lại thủ công nếu dịch vụ đã accepted trừ khi chủ động test riêng.

## Giới hạn đã biết
SQL migration chưa chạy trên Supabase live; không có xác nhận iPhone thực tế. Thông báo hiện vẫn dựa theo dữ liệu chăm sóc chung gia đình, chưa tách từng bé. Một số cảnh báo cũ đã có bản ghi hết hạn không được mở lại. Nếu dữ liệu đổi sau lần kiểm tra cuối hoặc Push đã được xếp hàng, vẫn có khả năng nhận cảnh báo cũ.
