# MeYeuBe V17.22.82 — Milestone Memory Navigation Fix

Mở Hành trình lớn khôn vào Kỷ niệm đã lưu, đặt lại bộ lọc khi vào, giữ ảnh và chi tiết hiện có. Không thay đổi database hoặc Edge Functions so với V17.22.81.

# MeYeuBe V17.22.81 — Smart Notification Engine & Push Reliability

**Bắt buộc cập nhật cả SQL migration và hai Supabase Edge Functions trước khi deploy frontend.** Cữ bú quá giờ = giờ bắt đầu bú gần nhất + khoảng cách cữ bú + số phút quá giờ. Xem `RELEASE_NOTES_V17.22.81.md` và `docs/NOTIFICATION_DEPLOYMENT_V17.22.81.md`.

# MeYeuBe V17.22.80 — Milestone Dashboard Compact View

Dashboard Hành trình lớn khôn chỉ hiển thị cột mốc gần nhất; thống kê kỹ năng giữ trong Xem tất cả. Không cần SQL migration. Xem RELEASE_NOTES_V17.22.80.md.

# MeYeuBe V17.22.79 — Development Milestone Integration

Vào Thêm → Hành trình lớn khôn hoặc Sổ sức khỏe → Theo dõi phát triển. Thư viện 93 kỹ năng chọn lọc ở 12 mốc CDC và 8 hoạt động; lưu quan sát vào bảng milestones hiện có. Nhắc xem lại trong app, không có push mới. Xem RELEASE_NOTES_V17.22.79.md. Không cần migration mới.

# MeYeuBe V17.22.78 — Weaning 30-Day Starter Menu

Bộ 30 món tham khảo đã hiệu chỉnh và mẫu 30 ngày linh hoạt. Vào Thêm → Thực đơn ăn dặm → Món ăn hoặc Thực đơn. Không cần migration SQL mới. Xem RELEASE_NOTES_V17.22.78.md.

# MeYeuBe V17.22.77 — Weaning Menu & Food Library

Thực đơn ăn dặm, thư viện thực phẩm và món ăn, tích hợp ghi nhận và Chuẩn bị đồ. Không có migration SQL mới; yêu cầu migration ghi nhận ăn dặm V17.22.68 đã áp dụng. Xem `RELEASE_NOTES_V17.22.77.md`.

# MeYeuBe V17.22.76 — Dashboard Layout Studio & Smooth Reorder

Hạn mặc định mẻ hút mới ngăn mát 72 giờ; cân đối khoảng cách dashboard, cấu hình bố cục dạng nháp có xem trước, kéo thả với animation thế chỗ. Không cần SQL migration. Xem `RELEASE_NOTES_V17.22.76.md`.

# MeYeuBe V17.22.75 — Smart Packing Recognition & Quantity Controls

Nhận diện tên món đồ bằng quy tắc tiếng Việt offline, tự chọn icon/nhóm hoặc gợi ý tối đa hai icon gần đúng. Bổ sung nút tăng giảm số lượng, giữ nguyên định dạng tiền và xuất Excel/CSV. Không cần SQL migration mới. Xem `RELEASE_NOTES_V17.22.75.md`.

# MeYeuBe V17.22.74 — Packing Export & Navigation Stability

Sửa đóng/mở menu Quản lý, xuất danh sách XLSX/CSV và phục hồi vị trí thanh điều hướng sau modal. Không cần SQL migration mới. Xem `RELEASE_NOTES_V17.22.74.md`.

# MeYeuBe V17.22.73 — Packing Premium UI & Live Currency

Nâng cấp module Chuẩn bị đồ theo thiết kế đã duyệt: tiến độ dạng vòng, bộ lọc nhóm, danh sách gọn, chi tiết phân nhóm, form và bộ chọn icon fullscreen, định dạng tiền khi nhập. Không cần SQL migration mới. Xem `RELEASE_NOTES_V17.22.73.md`.

# MeYeuBe V17.22.72 — Packing Fullscreen & Gesture UX

Chi tiết chỉ đọc, modal toàn màn hình, sửa lỗi cuộn, tái sử dụng swipe Bé bú, thư viện icon và thêm từ danh mục. Không cần SQL migration mới. Xem `RELEASE_NOTES_V17.22.72.md` và `docs/PACKING_QA_V17.22.72.txt`.

# MeYeuBe V17.22.69 — Weaning Form Visual Parity

Giao diện Ăn dặm đồng bộ với Bé bú theo mẫu đã duyệt. Xem `RELEASE_NOTES_V17.22.69.md`. Không có migration mới. Nếu chưa chạy migration V17.22.68, dùng SQL tại `supabase/migrations/20261130_1768_weaning_care_write.sql` hoặc TXT kèm theo.

# V17.22.68 — Weaning Waste Controls & Care Validation Fix

**BẮT BUỘC:** Chạy `supabase/migrations/20261130_1768_weaning_care_write.sql` trên Supabase SQL Editor để cho phép ghi nhận loại `weaning`. File `MeYeuBe-V17.22.68-Weaning-Care-Write-Migration.txt` (gửi kèm ZIP) chứa cùng SQL để copy/paste. Không tự chạy migration lúc mở ứng dụng.

# MeYeuBe V17.22.36 — School Opening Green Motion Fidelity

Release notes: `RELEASE_NOTES_V17.22.36.md`.

Based on the user's V17.22.35 source. The existing green Khai giảng photographic illustration remains unchanged; two distinct, continuous animations are layered inside the Bé Bún hero card. Mode IDs `chalk` and `plane` have not changed, preserving cloud-synchronized configuration.

## Khai giảng motion

- **Hoa phượng rơi & nắng sân trường** (`chalk`): independently falling phoenix-red petals, warm daylight beams and intermittent highlights.
- **Máy bay giấy lượn & cờ khai giảng** (`plane`): animated paper airplane cutouts following smooth paths, small fabric bunting and lighter petal fall.
- Native Canvas and `requestAnimationFrame` with a target of up to 60 render frames/second; visual motion has no single repeated GIF timeline or whole-scene reset.
- Only the illustration within the Bé Bún hero card moves. The header, labels, portrait, controls, other dashboard cards and bottom navigation remain static.
- `still`, reduced-motion preferences and visibility pause are respected.

## Deployment

Deploy the complete `dist/` directory, including the `assets/` bundle, `src/features/seasonal/art/`, icons, `sw.js`, `manifest.webmanifest`, `index.html` and `build.json`. PWA assets are versioned and cached for offline use.

## Testing

Run `npm ci && npm test` in a compatible environment. Focused tests without external modules:

```sh
node tests/school-green-motion-v172236.cjs
node tests/midautumn-rich-motion-v172235.cjs
node tests/seasonal-standalone.cjs
node tests/build-worker.cjs
python3 release_check.py
```

No SQL migration is required.
