# MeYeuBe V17.22.68 — QA & release validation

## Đã kiểm tra
- Production build `npm run build`: PASS (Node runtime bundled Acorn, mã production tạo thành công).
- `python3 release_check.py`: PASS (structure/syntax/path collision).
- `node tests/weaning-v68.cjs`: PASS (frontend validation, allow-list migration anchor, CSS and cache).
- Chromium static layout với CSS production: PASS trên 320, 375, 390, 430 px; ô lượng bé bỏ thấp hơn ô lượng chuẩn bị, hàng điều khiển không rơi dòng.
- `node tests/build-worker.cjs`: 13/13 PASS.
- `node tests/service-worker.cjs`: 4/4 PASS.
- `node tests/notifications-rules.cjs`: 33/33 PASS.

## Chưa kiểm chứng
- Database Supabase production chưa được kết nối: không thể xác nhận chạy migration thật hoặc lưu bản ghi từ iPhone.
- Bộ `python3 tests/run.py` không đạt do nhiều suite thiếu `jsdom`, `@electric-sql/pglite` trong môi trường. Không được coi các suite đó là PASS.
- Giao diện Chromium được đo theo phần form và CSS production, chưa phải end-to-end trên Safari iOS.

## Dependency triển khai
- Bắt buộc chạy `MeYeuBe-V17.22.68-Weaning-Care-Write-Migration.txt` trong Supabase SQL Editor trước khi nghiệm thu lưu Ăn dặm.
- SQL có kiểm tra anchor và idempotency; nếu cấu trúc hàm đã khác mong đợi thì migration dừng an toàn, không tự ghi đè.
