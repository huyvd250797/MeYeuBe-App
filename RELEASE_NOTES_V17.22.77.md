# MeYeuBe V17.22.77 — Weaning Menu & Food Library
Ngày 02/12/2026 · Baseline V17.22.76

## Phạm vi
- Menu Thêm → Thực đơn ăn dặm: bốn khu vực Thực phẩm, Món ăn, Thực đơn, Theo dõi.
- 32 thực phẩm và 8 công thức mẫu (định lượng tham khảo), icon emoji, nhóm, tìm kiếm tiếng Việt, tự nhận diện icon/nhóm thực phẩm, quản lý thêm/sửa/xóa.
- Công thức: danh sách nguyên liệu, số lượng/đơn vị, cách chế biến, kết cấu, độ tuổi tham khảo. Chọn lọc tuổi theo hồ sơ hiện tại, không xác nhận trẻ đã sẵn sàng ăn dặm.
- Lịch ngày/tuần: tạo/sửa/xóa bữa, số phần, lưu snapshot công thức; chọn Ghi nhận để mở form ăn dặm hiện có, không tự lưu hay suy ra lượng thực ăn. Chọn món cũng có thể thực hiện ngay từ form Ăn dặm. Nguyên liệu thực tế được phép sửa trước khi lưu.
- Theo dõi từ lịch sử care event: bữa đã ghi nhận, nguyên liệu, nhóm, sở thích và biểu hiện sau ăn; không quy kết dị ứng cho từng nguyên liệu. Bữa không có nguyên liệu không được suy diễn, lịch sử chưa đầy đủ có nút tải thêm.
- Mua sắm: tổng hợp theo tên và đơn vị, nhân số phần; tạo checklist thực trong module Chuẩn bị đồ sau xác nhận. Không trừ tồn kho. Checklist chỉ hỗ trợ số nguyên từ 1–999 nên làm tròn lên số lẻ, giữ lượng gốc ở ghi chú, chặn khi vượt giới hạn.
- Thông tin thực phẩm mẫu và công thức chỉ nhằm tổ chức kế hoạch, không phải khẩu phần bắt buộc hoặc chỉ định dinh dưỡng. Hướng dẫn chung theo WHO https://www.who.int/health-topics/complementary-feeding và CDC https://www.cdc.gov/infant-toddler-nutrition/foods-and-drinks/when-what-and-how-to-introduce-solid-foods.html .

## Dữ liệu và triển khai
Không cần SQL mới. Dùng app_settings.extra.weaningLibrary (foods, recipes, plans) qua mybSettingsRepository V15.7.0 có OCC; dùng care_event.extra.ingredients, recipeId, menuPlanId. Dùng packingLists hiện có để lưu checklist. Mẫu mặc định không ghi Cloud cho đến thao tác lưu. Lưu giữ nguyên các key khác; khi xung đột không tự ghi đè. Không backfill lịch sử hoặc tự đổi dữ liệu V17.22.76. Nếu migration V17.22.68 chưa áp dụng, chạy file MeYeuBe-V17.22.68-Weaning-Care-Write-Migration.txt trước khi ghi nhận. Push source lên GitHub, Vercel chạy npm run build, output dist. Không nhúng secret.

## Kiểm thử và giới hạn
- Node 22.16.0 production build PASS; release_check PASS; 5 nhóm test mới PASS; Chromium fixture 2 nhóm PASS; kiểm thử form ăn dặm (mở lại trường nguyên liệu có chủ đích) PASS; layout V76 PASS; packing V70–75 PASS; SW 4/4 PASS.
- npm test: 16/77 suite PASS, 61 FAIL (59 thiếu dependency/môi trường, 2 kiểm tra package-cleanup.py và feature-modules.cjs có lỗi trước đó). Không tắt test. V17.22.69 test thay assertion cũ cấm trường nguyên liệu bằng kiểm tra trường nằm trong vùng tùy chọn và lưu snapshot, theo yêu cầu mới.
- Thử smoke production qua localhost bị Chromium ERR_BLOCKED_BY_ADMINISTRATOR; kiểm thử trình duyệt thực hiện trên fixture module và repository giả lập, không phải app end-to-end hoặc Supabase live. Chưa xác minh Node 24, iPhone, đủ 20 theme, Vercel thật. Không phát hành dưới trạng thái nghiệm thu hoàn tất.
- Icon emoji, chưa tích hợp thư viện ảnh thực phẩm thực hoặc mô hình AI; thống kê đa dạng nhóm/nguyên liệu, không tính calories, vi chất, không chẩn đoán dị ứng. Màn thư viện cần kết nối Cloud để quản lý; picker trong form có thể dùng mẫu mặc định nếu tải Cloud lỗi. Dữ liệu theo hồ sơ bé chính đang dùng của app, không thêm bộ quản lý đa hồ sơ mới.
