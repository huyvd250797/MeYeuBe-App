# MeYeuBe V17.22.70 — Baby Essentials Planner

Baseline: V17.22.69. Nâng cấp module Chuẩn bị đồ tại menu hiện có, không thêm menu trùng.

## Phạm vi
- 4 khu vực: Danh sách, Đồ dùng, Mẫu, Cần mua; tìm kiếm theo tên; lọc trạng thái danh sách và vật dụng.
- 8 loại danh sách: chuyến đi, đồ sơ sinh, ăn dặm, mua sắm, khám/tiêm, nhà trẻ, theo độ tuổi, tùy chỉnh.
- 13 checklist mẫu (không tính mẫu trống) và mẫu cá nhân. Sao chép độc lập, tạo ID mới và đặt lại số lượng chuẩn bị, thực chi, trạng thái bỏ qua. Mẫu giữ đơn giá dự kiến.
- Danh mục đồ dùng gia đình: thêm/sửa/xóa, lưu từ checklist, chọn nhiều đồ dùng để tạo bản sao trong danh sách. Danh mục không phải kho tồn; sửa danh mục không thay đổi danh sách trước đó.
- Số lượng cần và đã chuẩn bị (nguyên 0–999, đã chuẩn bị không vượt số lượng cần). Checkbox đánh dấu đủ hoặc đặt về 0. Trạng thái Cần mua/Không cần chuẩn bị do người dùng chọn. Tỷ lệ theo số món đủ, loại trừ món bỏ qua. Danh sách trống hoặc toàn món bỏ qua hiển thị 0%.
- Đơn giá dự kiến × số lượng cần; thực chi là tổng số tiền đã nhập, kể cả món bị bỏ qua; dự kiến còn lại tính theo số lượng chưa chuẩn bị, không gồm món bỏ qua. Không tự phát sinh thực chi khi tick. Ngân sách tùy chọn.
- Giữ cơ chế kéo thả trong nhóm, hồ sơ bé, nhân bản và hoàn thành/mở lại. Chuyến đi cũ giữ nguyên điều kiện hoàn thành theo ngày; loại khác có thể hoàn thành không cần ngày. Mẫu không tự tạo theo tuổi.
- Giữ UI inline editor hiện có, dùng token theme; chưa có ảnh vật dụng, nhắc nhở, phân công thành viên hay modal mới (không thuộc 12 mục phạm vi chốt rút gọn).

## Dữ liệu và triển khai
- Tái sử dụng `packingLists`, bổ sung `kind`, `budget`, `prepared`, `price`, `actual`, `needBuy`, `skipped` theo kiểu tùy chọn. Nếu chưa có prepared, đọc done=true thành đủ qty, done=false thành 0. Không chuyển đổi hàng loạt hoặc sửa ID khi đọc.
- `packingCatalog`, `packingPersonalTemplates` cùng nhóm `other` trong Cloud Settings. Giữ repository, OCC và kiểm tra lần lưu chưa xác nhận. Không có SQL migration mới. Nếu chưa chạy migration sửa ghi nhận ăn dặm V17.22.68, xem migration cũ đã có trong source.
- Push toàn bộ source lên GitHub, Vercel `npm run build`, output `dist`, Node 24.x theo package.json. Không chứa dependency cục bộ. Cập nhật cùng phiên bản trên các thiết bị; không dùng bản cũ để chỉnh danh sách có số lượng mới vì editor cũ không hiểu trường mới.

## QA thực tế
- `npm run build`: PASS trên Node v22.16.0; chưa chạy Node 24 hoặc Vercel thật.
- `node tests/packing-v70.cjs`: PASS 9 nhóm nghiệp vụ, repository và DOM giả lập, không phải Cloud thật.
- `node tests/weaning-v69.cjs`: PASS; cập nhật kiểm tra query version theo build.json, không bỏ assertion CSS.
- `python3 release_check.py`: PASS. Full regression 9/70 suite PASS, 61 FAIL: 59 lỗi dependency chưa cài (jsdom/pglite/fake-indexeddb/lockfile), 2 lỗi baseline (`package-cleanup.py`, `feature-modules.cjs`). Không miễn trừ/bỏ test. npm ci offline bị ENOTCACHED. Kết quả chi tiết trong docs/TEST_RESULTS_V17.22.70.json.
- ZIP đóng gói từ cây source baseline, giữ tài liệu và migration cũ, thay dist mới. Allowlist đóng gói cũ không tương thích source tích lũy; chưa sửa guard đó. Kiểm tra ZIP riêng bằng CRC và so khớp SHA-256 từng file.
- Chưa nghiệm thu browser/iPhone, 20 theme thực tế, Supabase thật và đồng bộ nhiều thiết bị. Không coi release đã nghiệm thu production.
