# MeYeuBe V17.22.65 — Weaning Journal & Dashboard Statistics

## Nội dung
- Thêm 🥣 Ăn dặm vào Ghi nhận, Nhật ký chăm sóc, Dashboard và Cấu hình Dashboard.
- Bữa ăn, tên món, nguyên liệu, phương pháp, lượng chuẩn bị/đã ăn/còn thừa và đơn vị chung g/ml, phản ứng, biểu hiện, ghi chú.
- Chỉnh sửa, sao chép, xóa qua luồng careEvents và dữ liệu gia đình hiện có.
- Có thể đính kèm ảnh vào bản ghi từ thao tác của Timeline.
- Thống kê theo ngày, biểu đồ số bữa theo ngày/tuần/tháng; không cộng g với ml.
- Nổi bật tùy chọn một block duy nhất, mục tiêu số bữa tùy chọn; không tự áp mục tiêu ăn g/ml cho trẻ.

## Phạm vi tiếp theo
- V17.22.66: Baby Essentials Planner — chức năng độc lập; không thêm vào Dashboard.
- V17.22.67: Thực đơn và thư viện thực phẩm.

## Database
Dùng cơ chế ghi care_events / extra JSONB hiện có, không thay đổi schema, không có migration mới.
Chưa kiểm thử kết nối trực tiếp Safari iPhone hoặc Supabase production.
