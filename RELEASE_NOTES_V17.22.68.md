# MeYeuBe V17.22.68 — Weaning Waste Controls & Care Validation Fix

## Sửa giao diện
- Phần **Bé bỏ bao nhiêu?** sử dụng hàng nhập nhỏ 44px, nút +/- 42px, kiểu trung tính, giống vùng **Số ml bỏ** ở form Bé bú.
- Ô lượng ăn chính giữ kích thước nổi bật và chip gợi ý nhanh theo g/ml.
- Bố cục áp dụng cả khi form được chuyển vào modal; vẫn giữ dữ liệu khi lỗi lưu.

## Sửa lưu ăn dặm trên Supabase
- **Nguyên nhân đã xác định:** `myb_care_write_v1540` thiếu `weaning` trong danh sách loại chăm sóc cho phép.
- Migration **20261130_1768_weaning_care_write.sql** bổ sung loại `weaning` vào hàm đang tồn tại, không thay thế bảng, không xóa dữ liệu hay thay đổi giao dịch kho sữa.
- Server kiểm tra tên món, đơn vị g/ml, lượng chuẩn bị, lượng đã ăn và lượng bỏ (chấp nhận bản ghi cũ không có trường lượng bỏ).
- Nếu máy chủ chưa chạy migration, thông báo lỗi trong app nêu rõ phải chạy SQL, không báo chung “Loại chăm sóc không hợp lệ”.

## Triển khai
1. Backup Supabase theo quy trình vận hành đang sử dụng.
2. Mở Supabase SQL Editor và chạy **file TXT migration** gửi kèm.
3. Kiểm tra SQL chạy COMMIT thành công. Sau đó cập nhật Vercel từ ZIP mới qua Zipverra.
4. Nghiệm thu trên iPhone: tạo bữa 60g, bỏ 10g → thực ăn 50g; thử sửa và xóa, kiểm tra Timeline và Dashboard.

## Giới hạn
- Không có quyền chạy SQL trên Supabase production trong môi trường build.
- Kiểm tra mã nguồn và bài thử mô phỏng không thay thế nghiệm thu trực tiếp trên iPhone/Supabase.
