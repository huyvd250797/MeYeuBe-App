# MeYeuBe V17.22.71 — Packing Detail UX & Swipe Actions

Nâng cấp module Chuẩn bị đồ hiện tại: danh sách đa mục đích, danh mục đồ dùng, mẫu cá nhân, số lượng và chi phí. Không có migration mới. Xem `RELEASE_NOTES_V17.22.71.md` và `docs/TEST_RESULTS_V17.22.71.json` để biết phạm vi, triển khai và giới hạn kiểm thử.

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
