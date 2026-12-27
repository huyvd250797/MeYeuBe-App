## V17.22.83 — Milestone Premium Timeline UI (2026-12-27)
- Premium month-grouped memory cards, saved photo previews, icon fallback, direct detail navigation and compact filters.
- No database or Edge Function changes.

## V17.22.82 — Milestone Memory Navigation Fix (2026-12-27)
- Mặc định mở Kỷ niệm, giữ kỹ năng và hoạt động ở tab riêng.
- Đặt lại bộ lọc cũ khi mở trang; giữ nguyên nơi lưu ảnh.

## V17.22.81 — Smart Notification Engine & Push Reliability (2026-12-06)
- Shared feed schedule for dashboard, alert center and Edge; live configuration preview.
- Per-rule catch-up windows, post-claim freshness check, migration readiness guard, engine version and diagnostic rule labels.
- Migration 1781 required; deploy both send-push and smart-alert-cron.

## V17.22.80 — Milestone Dashboard Compact View (2026-12-03)
- Bỏ thống kê kỹ năng, dòng hồ sơ và nhắc xem lại khỏi card Dashboard. Giữ cột mốc gần nhất, liên kết chi tiết và Xem tất cả.
- Không thay đổi dữ liệu hay module Hành trình lớn khôn.

## V17.22.79 — Development Milestone Integration (2026-12-03)
- Thư viện chọn lọc 93 kỹ năng, 12 mốc, 5 nhóm; 8 hoạt động.
- Hành trình lớn khôn: tổng quan, kỹ năng, lịch sử quan sát và hoạt động; liên kết bản ghi milestones hiện có.
- Ghi nhận nhiều lần, ảnh, ngày/giờ, nhắc xem lại trong app; card Dashboard và đường dẫn Sổ sức khỏe.

## V17.22.78 — Weaning 30-Day Starter Menu (2026-12-02)

- Thêm bộ công thức theo ảnh và lịch 30 ngày linh hoạt, xác nhận trước khi lưu.

## V17.22.77 — Weaning Menu & Food Library (2026-12-02)

- Thư viện thực phẩm, công thức, lịch ăn ngày/tuần, nguyên liệu mua sắm, lịch sử phản ứng liên kết ghi nhận ăn dặm.

## V17.22.76 — Dashboard Layout Studio & Smooth Reorder (2026-12-01)
- HSD mặc định mẻ hút mới 72 giờ; giữ hạn dữ liệu đã lưu.
- Dashboard spacing, cấu hình kéo thả dạng nháp, xem trước chỉ số, FLIP reorder cho Chuẩn bị đồ.
- Không cần SQL migration.

## V17.22.75 — Smart Packing Recognition & Quantity Controls (2026-12-01)
- Smart item recognition, priority padding, quantity steppers. No SQL migration.

## V17.22.74 — Packing Export & Navigation Stability (2026-12-01)

- Quản lý: đóng khi chạm ngoài hoặc chạm lại.
- Xuất XLSX/CSV đúng 8 cột; giữ dữ liệu số và tiếng Việt.
- Thanh điều hướng bám cạnh dưới viewport, cập nhật sau modal và bàn phím.

## V17.22.73 — Packing Premium UI & Live Currency (2026-12-01)

- Compact planner, group filters, read-only detail, priority segments, full-screen icon picker and live VND formatting.

## V17.22.72 — Packing Fullscreen & Gesture UX (2026-12-01)
- Read-only item details, full-screen item editor and independent icon scrolling.
- Shared care-record swipe, add from catalog, optional catalog snapshot.

## V17.22.70 — Baby Essentials Planner (2026-12-01)

- Mở rộng module Chuẩn bị đồ, không thêm menu mới.
- 4 khu vực, 8 loại danh sách, 13 mẫu, danh mục đồ dùng và mẫu cá nhân.
- Quản lý số lượng, chi phí, tiến độ, danh sách cần mua; giữ dữ liệu cũ và OCC.
- Không migration mới; build PASS, full regression chưa đạt (xem báo cáo).

## V17.22.69 — Weaning Form Visual Parity (2026-12-01)

- Tách khung tự tính, thêm gợi ý lượng bỏ, đồng bộ đơn vị và kiểm tra giới hạn; không thay đổi schema.

# MeYeuBe V17.22.68 — Weaning Waste Controls & Care Validation Fix

- Căn chỉnh nút Bé bỏ như form Bé bú: nhỏ gọn, ít nổi bật hơn lượng ăn chính.
- Sửa lỗi Supabase từ chối ghi nhận loại `weaning` bằng SQL migration mới (cần chạy khi triển khai).
- Lưu và xác thực lượng chuẩn bị, lượng bé bỏ, lượng thực ăn; giữ nguyên luồng chăm sóc khác.

## V17.22.67 — Weaning Form Parity & Compact Controls (2026-11-30)
- Sửa nguyên nhân bố cục Ăn dặm bị vỡ khi form di chuyển từ #careAdd sang modal: CSS từ nay gắn với #careFormCard dùng chung.
- Đồng nhất điều khiển lượng chuẩn bị và lượng bỏ như form Bé bú: nút trừ, ô số, đơn vị, nút cộng luôn cùng một hàng.
- Gợi ý nhanh thành chip nhỏ cuộn ngang, hiển thị đúng đơn vị g/ml theo lựa chọn.
- Nút Bắt đầu ăn dùng viên vàng và kích thước của Bắt đầu bú; Dashboard vẫn giữ trạng thái Đang ăn màu cam.
- Giữ ngày/giờ bắt đầu-kết thúc, lượng thực ăn tự tính, Thêm thông tin thu gọn và bản ghi cũ.
- Đã cập nhật boot/cache/metadata lên V17.22.67, bổ sung CSS mới vào Service Worker.
- Không thay đổi cấu trúc database, không có SQL migration.

## V17.22.67 — Weaning Form Parity & Compact Controls (2026-11-30)
- Ghi nhận Ăn dặm theo Ngày bắt đầu/Kết thúc, Từ giờ/Đến giờ giống Bé bú.
- Form gọn: tên món, lượng chuẩn bị, lượng bỏ và lượng thực ăn tự tính; gợi ý nhanh, nút +/-; không nhập nguyên liệu.
- Trường bữa ăn, phương pháp, phản ứng, biểu hiện chuyển vào mục Thêm thông tin thu gọn.
- Timer Bắt đầu ăn/Kết thúc ăn; trạng thái Dashboard Đang ăn màu cam; không tự ghi nhật ký khi chưa bấm Lưu.
- Tương thích bản ghi ăn dặm cũ, giữ các chỉ số khác và 20 chủ đề; không thay đổi schema database.

## V17.22.65 — Weaning Journal & Dashboard Statistics (2026-11-30)
- Thêm loại chăm sóc 🥣 Ăn dặm trong form, Timeline, thống kê và cấu hình Dashboard; hỗ trợ chọn làm card nổi bật duy nhất.
- Lưu bữa, món, nguyên liệu, phương pháp, lượng chuẩn bị/đã ăn, lượng còn thừa, phản ứng, biểu hiện, ghi chú qua care_events/extra JSONB và API ghi nhận hiện có.
- Tổng hợp số bữa theo ngày, thống kê riêng lượng ăn g và ml; biểu đồ số bữa ngày/tuần/tháng; mục tiêu số bữa là tùy chọn, không tự đặt mục tiêu cho trẻ.
- Kiểm tra lượng đã ăn không vượt lượng chuẩn bị; hỗ trợ sửa/xóa và tính lại thống kê; giữ chế độ 3 card/hàng và toàn bộ ảnh chủ đề.
- Không thay đổi schema Supabase; không cần migration mới. Kiểm tra production build và hồi quy chuyên biệt.
- Sửa gói phát hành: loại dữ liệu sao lưu cũ, tránh trùng tên changelog theo chữ hoa/thường, lưu trữ các preflight SQL cũ dưới docs.

## V17.22.64 — Push Delivery Diagnostics & Recovery (2026-11-24)
- Chuẩn hóa lỗi Web Push phía Edge Function: VAPID, subscription hết hạn, rate-limit, timeout và mạng.
- Trả về số lượng gửi thành công, lỗi, hết hạn, bỏ qua trong cùng phút; không tuyên bố đã hiển thị trên iPhone.
- Nhật ký Push có thể xem, sao chép và xóa trực tiếp trên thiết bị (giới hạn 80 mục, ẩn dữ liệu nhạy cảm).
- Kiểm tra đăng ký Push, đăng ký lại thủ công và xem lịch sử gửi server từ bảng giao hàng hiện có.
- Không có migration mới; phải triển khai lại Edge Functions send-push và smart-alert-cron trên Supabase.

## V17.22.63 — Medication Reminder Cloud Sync Guard Fix
- Ngăn luồng nhắc thuốc chạy tác vụ đọc cấu hình trước khi Dashboard/Cloud hoàn tất khởi động; loại bỏ cảnh báo giả trên Splash Loading.
- Chặn các lần đọc lịch nhắc nền khi đồng bộ Realtime/ghi cài đặt đang bận và không bắn toast lỗi lưu cho tác vụ đọc.
- Cho phép lưu cài đặt đợi ngắn khi Realtime đang làm mới thay vì trả lỗi xung đột ngay.
- Chỉ chấp nhận phản hồi cấu hình sau khi xác minh đúng Cloud/family; đồng bộ lại baseline của form Cài đặt khi không có dữ liệu đang chỉnh sửa.
- Giữ nguyên lịch nhắc, chế độ Bỏ qua hôm nay, nhắc lại 10 phút, hàng đợi nhiều thuốc và taskbar cố định.
- Không thay đổi schema Supabase; không cần migration mới.

## V17.22.62 — Medication Reminder Reliability & Fixed Taskbar
- Thêm "Bỏ qua" ở modal: ngừng nhắc riêng lịch đó đến hết ngày, không tạo bản ghi chăm sóc.
- Giữ hàng đợi lịch độc lập và lựa chọn "Chưa uống" nhắc lại sau 10 phút.
- Kiểm tra lịch nhắc toàn app khi khởi động, quay lại foreground và đổi trang; tự tải lịch từ cấu hình Cloud thay vì chỉ khi vào Thiết lập.
- Modal nhắc và form cấu hình không dùng body position: fixed, tránh taskbar văng khỏi đáy trên iOS.
- Không thay đổi database; không cần migration.

## V17.22.62 — Medication & Vitamin Reminder
- Thêm bật/tắt toàn cục và cấu hình nhiều lịch uống thuốc/Vitamin (tên, liều, đơn vị, giờ bắt đầu, giờ kết thúc tùy chọn, kích hoạt).
- Modal xác nhận đã uống/chưa uống; mỗi lịch tạm hoãn độc lập 10 phút, hàng đợi lịch khác không bị chặn.
- Đã uống tạo bản ghi chăm sóc Uống thuốc đúng thời điểm xác nhận, chờ server ACK, kiểm tra thao tác chưa xác nhận, tránh trùng bằng event ID ổn định theo lịch và ngày.
- Trạng thái nhắc tạm lưu trên thiết bị; lịch nhắc đồng bộ qua Cài đặt Supabase hiện có. Không tự bật modal khi ứng dụng iPhone đã đóng.
- Không cần SQL migration mới.

## V17.22.60 — Catalog Conflict Resolution & Edit Sheet
- Lấy bản ghi danh mục mới nhất từ Supabase trước mỗi lần sửa/lưu; chặn ghi đè khi dữ liệu thực sự thay đổi trên thiết bị khác.
- Cập nhật SQL RPC so sánh các trường có ý nghĩa, không từ chối vì metadata khác nhau.
- Form sửa bình/túi dạng bottom sheet, giữ nguyên một bộ input, không tự cuộn trang lên đầu; giữ form khi lỗi.
- Xác nhận bản ghi trong database sau lưu rồi mới hiện thành công.

## V17.22.59 — Milk Container Save and Capacity Warning Fix
- Đồng bộ `capacity` và `capacityMl` trong SQL; xác minh dữ liệu đọc lại trước khi báo lưu danh mục thành công.
- Cảnh báo chính xác tên bình, dung tích, lượng hút và số ml vượt khi ghi nhận Hút sữa; không chỉ hiện “Lưu thất bại”.
- Giữ form khi lỗi; không thay đổi số dư kho sữa hoặc các chủ đề.

## V17.22.58 — Timeline Card Layout Stabilization
- Card nổi bật đổi màu theo 20 chủ đề; giữ nguyên dữ liệu, ảnh và bố cục đã duyệt.

## V17.22.55 — Featured Discard Icon White Tuning
- Đổi icon sữa ở badge “Đã bỏ” sang màu trắng để hợp tone hơn với card nổi bật.
- Không thay đổi bố cục, dữ liệu hay logic dashboard.

## V17.22.55 — Compact Featured Care Dashboard
- Thu gọn card nổi bật theo thiết kế duyệt; bỏ nhãn “Nổi bật” trên card, vẫn cho chọn một loại ở cấu hình.
- Icon “Đã bỏ” dùng giọt sữa đánh dấu bỏ; giá trị lấy dữ liệu sữa thừa đúng ngày.
- Thanh tiến trình/phần trăm được bố trí theo hàng, không dùng vị trí tuyệt đối.
- Giữ nguyên lưới 3 card/hàng và không kéo giãn hàng cuối.

## V17.22.53 — Selectable Featured Care Dashboard
- Exclusive featured metric setting, promoted daily metric card, compact fixed 3-column remainder, feed waste sum.

## V17.22.52 — PWA Update Reliability & Tet Hero Scale
- Update button reloads into verified newer release with Safari PWA activation fallback and dimmed modal.
- Tet hero scene uses trimmed transparent artwork, larger while preserving artwork detail and 2 animation modes.

## V17.22.51 — Tet Hero Clean Artwork
- Replaced Tết hero card scene imagery for both modes with clean, UI-free artwork from the approved reference.
- Eliminated the two baked-in circular holes at the notification/calendar area.
- Preserved all 19 other themes and existing Tết animation modes; updated PWA cache.

## V17.22.50 — Teachers Day Card Artwork Fix
- Sử dụng hình minh họa 20/11 được duyệt, không dùng crop screenshot có chữ/UI.
- Phục hồi card Bé Bún với ảnh hoa/quà/phong thư rõ nét, nền trái trong suốt và URL ảnh versioned chống cache cũ.
- Giữ nguyên layout, tên chủ đề Nhà giáo Việt Nam và các chủ đề khác.

## V17.22.40 — Halloween GIF Scene Fidelity Refinement
- Bigger and better-moving bat silhouettes, stronger aligned pumpkin eye/mouth glow and blinking, realistic lantern flicker.
- Ghosts now use the original photo-derived artwork with smooth translucent trails and mist instead of generic drawn ghosts.
- Maintained 60fps-oriented native Canvas animation and card-only scope; no migration.

## V17.22.36 — School Opening Green Motion Fidelity
- Preserved existing green school photo and themed UI; created two distinct card-scoped motion modes.
- Phoenix blossom rain with sunlight vs paper airplane, bunting and sparse petals.
- Continuous rAF frame rendering with visibility pause and still/reduced-motion support.
- No migration.

## V17.22.35 — Mid-Autumn Rich Continuous Motion
- More vivid and frequent card-only Mid-Autumn effects with smooth forever-style canvas motion.
- 3 star lanterns / 6 sky lanterns, 32 fireflies, brighter clouds, mooncake highlights, refined moon.
- Removed obsolete V17.22.33 animated WebP overlay assets; no database migration.

## V17.22.33 — Mid-Autumn Card Motion Fidelity (2026-11-18)

- Áp dụng hai hiệu ứng Trung thu đã duyệt vào **riêng lớp ảnh động bên trong card Bé Bún**, không chạy trên header và các card bên ngoài.
- Đèn ông sao: đung đưa, sáng tối nổi bật, đom đóm chuyển động, ánh sáng bánh Trung thu.
- Trăng rằm: trăng không biến dạng, mây thật trôi qua, đèn trời bay lên, hiệu ứng ánh sáng chuyển động.
- Giữ UI, avatar, nội dung/chỉ số động; cấu hình đồng bộ Cloud Sync, giảm chuyển động và kiểm soát lifecycle khi ẩn.
- Nâng PWA cache/build V17.22.33, không có migration SQL.

## V17.22.31 — National Day Motion Fidelity (2026-11-17)

- Hoàn thiện chủ đề Quốc khánh 2/9 với hai hiệu ứng đã duyệt: **Cờ Tổ quốc tung bay** và **Pháo hoa trên bầu trời**.
- Loại bỏ lớp cờ phẳng xoay nhẹ và pháo hoa vẽ nét mờ: chuyển sang atlas vải cờ 96 khung hình nguyên tấm và bộ ảnh pháo hoa trong suốt nhiều màu, chuyển động A/B độc lập.
- Dựng lại phần cảnh Lăng Chủ tịch Hồ Chí Minh không có pháo hoa/cờ tĩnh chồng lẫn, không thêm chữ ngày lễ trên banner, chỉ phát hiệu ứng bên trong card bé.
- Giữ nguyên 19 chủ đề khác, các chức năng chăm sóc bé, đồng bộ cấu hình và bản build offline/PWA.
- Đồng bộ metadata build V17.22.31, tài nguyên phiên bản v31 tránh cache cũ.

## V17.22.30 — Beach GIF Scene Fidelity Repair (2026-11-17)

- Replaced V17.22.29 foam stickers/rigid palm with mode-specific real surf sequence and flexible photo-frond atlases; scene photo enhanced, PWA rebuilt and offline assets refreshed.

## V17.22.29 — Beach Natural Waves And Palm Motion (2026-11-17)

- Nâng cấp từ source **V17.22.28**, chỉ tinh chỉnh chủ đề **Nghỉ mát** trên giao diện Mẹ Yêu Bé hiện có.
- **A — Sóng biển vỗ bờ (`wave`):** hai lớp bọt sóng lấy từ ảnh biển gốc, tiến vào bờ rồi rút nhẹ theo chu kỳ; không vẽ dải sóng phẳng hoặc để sóng bay qua card.
- **B — Lá dừa đung đưa (`clouds`):** lá dừa tách nền ảnh thật, giữ cuống cố định phía trên banner, đung đưa biên độ nhỏ theo gió. Không vẽ mây/những hạt giả.
- **Tĩnh:** không tải và không phát hoạt cảnh. Hai chế độ không lẫn ảnh/tài nguyên của nhau.
- Giữ nguyên ảnh nền bãi biển, ô che nắng, ghế biển, trái dừa, thông tin bé, các card và bottom navigation; không đổi chiều cao form.
- Giữ nguyên IDs `wave`/`clouds` cho Cloud Sync; đổi nhãn hiển thị cho đúng hiệu ứng.
- 3 WebP motion mới được precache bởi PWA ở source và production; metadata đồng bộ V17.22.29.
- Không thay đổi cơ sở dữ liệu; không cần SQL migration.

## V17.22.28 — Vu Lan Approved Motion Repair (2026-11-17)

- Sửa gốc: V17.22.27 vẫn dùng `photoPaint()` với hiệu ứng chung, không tải sprite thực cho Vu Lan.
- Tích hợp `drawVulan()` dùng ảnh thật, tọa độ canvas đồng nhất với `vulan-photo-hero-v3.webp` 548x215 và hiệu ứng nằm trong hero card.
- **A — Hoa đăng trôi (`floatingLotus`):** ba ảnh hoa đăng tách nền từ mẫu Vu Lan, trôi và nhấp nhô chậm độc lập, kèm phản chiếu cục bộ trên mặt hồ.
- **B — Ánh nến lung linh (`candlelight`):** đèn lồng ảnh thật đung đưa, ánh nến hoa đăng ấm lên rồi dịu xuống, cánh hoa ảnh thật rơi chậm.
- **Tĩnh:** không tải hay vẽ hiệu ứng; không thay đổi các card, ngôi chùa, ảnh bé hoặc tên bé.
- Giữ nguyên `floatingLotus`/`candlelight` để không làm mất cài đặt Cloud Sync. Đưa 6 WebP mới vào precache của Service Worker.
- Cập nhật toàn bộ build metadata thành V17.22.28; không thay đổi cơ sở dữ liệu.

## V17.22.27 — Vu Lan Motion Fidelity (2026-11-17)

- Sửa lỗi V17.22.25 chưa nối engine hoạt cảnh riêng cho `family`: phần trước chỉ hiện bokeh rất mờ và không hiển thị trái tim thực tế như GIF.
- **A (`floatingHearts`)**: năm trái tim viền sáng lấy tông màu từ ảnh, di chuyển chậm theo quỹ đạo riêng quanh khung ảnh gia đình.
- **B (`homeGlow`)**: lớp ánh sáng ảnh mềm riêng cho ngôi nhà và khung chân dung, nhịp sáng/tối lệch pha; tuyệt đối không biến dạng hoặc làm mờ ảnh gốc.
- **Tĩnh**: không tải/vẽ ảnh động. Giữ nguyên ID chế độ để đồng bộ Cloud Sync.
- Thêm 2 sprite WebP trong suốt, căn tọa độ đúng 548×215 của ảnh, clip trong hero card; precache offline trong Service Worker.
- Đồng bộ version source/PWA/production thành V17.22.27; kiểm thử độc lập cho hai chế độ và đảm bảo ảnh nền không thay đổi.

## V17.22.25 — Family Day Motion Fidelity (2026-11-17)

- Áp dụng hoàn chỉnh chủ đề Ngày Gia đình Việt Nam với 2 hiệu ứng động đã duyệt.
- Hiệu ứng A: Floating Hearts — các trái tim ánh sáng bay nhẹ quanh khung ảnh gia đình.
- Hiệu ứng B: Home Glow — ánh đèn ngôi nhà và vùng khung ảnh ấm dần rồi dịu xuống.
- Làm mới metadata phiên bản/PWA để phát hành thành build V17.22.25.

## V17.22.24 — Childrens Day Natural Motion Fidelity (2026-11-17)

- **A / B / Tĩnh**: giữ ảnh hero gấu–thỏ–hộp quà–ngôi sao đã duyệt, không làm mờ hoặc biến dạng ảnh nền.
- A (`balloons`): ba bóng latex nhiều lớp sáng bóng, lớn hơn và đung đưa lệch pha nhẹ như treo trong gió; giấy màu có mặt trước/mặt sau, rơi chậm, không dùng nét sao giả.
- B (`stars`, legacy key): bong bóng màng mỏng có phản quang cầu vồng, nổi chậm; hai chong chóng mới dùng hình lá nhựa/foil tô sáng theo chiều gấp, quay quanh trục cố định, cán không nhảy.
- Phần ảnh động chỉ trong hero card; không đẩy layout và không đè lên tên/avatar/chuông của bé. Tải asset theo lựa chọn hiện tại, Tĩnh không tải sprite động.
- Bổ sung 5 sprite ảnh trong suốt WebP chất lượng cao; offline/PWA và metadata được làm mới theo build 17.22.24.

## V17.22.22 — Children Day Motion Fidelity (2026-11-17)

- Giữ nguyên ảnh gốc Quốc tế Thiếu nhi (gấu bông, thỏ, quà, ngôi sao), không làm mờ hoặc dời bố cục.
- A `balloons`: bóng bay ảnh tách nền, đung đưa từng quả theo nhịp riêng; giấy màu nhỏ rơi trong banner.
- B `stars` (ID lưu cũ): bong bóng xà phòng phản quang bay lên; chong chóng nhiều màu quay độc lập.
- Mỗi chế độ chỉ tải asset tương ứng; Tĩnh không vẽ chuyển động. Dùng tọa độ gốc của ảnh 548×215 và clip trong card.
- Loại bỏ đốm sáng CSS chung; cập nhật `build.json`, manifest, source, dist và precache Offline cho V17.22.22.

## V17.22.21 — Doan Ngo Motion and PWA Update Reliability (2026-11-17)

- Căn đúng tỉ lệ ảnh Tết Đoan Ngọ 548×215, 2 chế độ ảnh sprite không chồng lấn.
- Sửa vòng lặp popup cập nhật: so sánh version mới hơn, chờ SW hoặc xác thực index mới, chặn nhắc lại trong phiên.
- Đồng bộ version trong build, manifest, lockfile và gói production.

## V17.22.20 — Doan Ngo Motion Repair (2026-11-17)

- Sửa motion Tết Đoan Ngọ để khớp GIF đã chốt: **Chuồn chuồn bay** dùng sprite ảnh thật và **Lá xanh lay động và rơi** dùng lá ảnh thật rơi tự nhiên trên hero scene.
- Thêm asset motion riêng cho Đoan Ngọ và nối chúng vào lớp overlay ảnh của dashboard.
- Đồng bộ lại `build.json` / `boot.js` / `package.json` lên build **17.22.20** để máy nhận đúng bản mới.
- Sửa popup cập nhật: sau khi bấm cập nhật hoặc để sau sẽ không hiện lặp vô hạn trong cùng phiên.

## V17.22.19 — Doan Ngo Festival Motion Fidelity (2026-11-17)

- Chốt chủ đề Tết Đoan Ngọ với 2 hiệu ứng đã duyệt: A chuồn chuồn bay, B lá xanh lay động và rơi.
- Giữ form app như các chủ đề gần đây: scene nằm trong hero card, không thêm khung chữ ở giữa banner và không đẩy layout.
- Đồng bộ nhãn cấu hình hiển thị theo wording đã chốt để người dùng chọn đúng hiệu ứng trong app.
- Tăng build/PWA version lên 17.22.19 để thiết bị nhận bản mới.

## V17.22.18 — Reunification Day Daylight Motion Fix (2026-11-17)

- 30/04 bright daytime sky; roof flag visible even in still/fireworks mode.
- Smooth full-texture flag animation without vertical canvas-strip seams.
- Daylight firework image layers have true alpha transparency, no dark rectangular backdrops.
- No new banner/holiday title, no changed card sizing, no other theme changes.

## V17.22.16 — Hung Kings Commemoration: Photo-Matched Motion

- 2 độc lập: A cánh hoa đào rơi nhẹ trên cảnh đền, B cờ hội lay động nhỏ tại cột cờ thật; Tĩnh giữ cờ đứng yên.
- Dùng cảnh núi và cổng Đền Hùng từ ảnh mẫu đã duyệt, loại khung chữ/biểu tượng chụp sẵn, không bóp méo cổng hoặc đẩy giao diện xuống.
- Cờ, cánh hoa là ảnh thật tách nền; không còn nét vẽ tam giác hay mây vẽ giả của bản cũ.
- Ảnh mới và sprite precache qua service worker. Giữ nguyên các chủ đề và Cloud Sync đã chốt.

## V17.22.15 — Quốc tế Phụ nữ 08/03: Bướm bay & Cánh hồng rơi

- Tách 2 lớp hoạt cảnh riêng biệt A / B từ sprite ảnh thật (không dùng đốm CSS hay chung object).
- Thay cảnh hero thành bó hoa rõ nét, **không có khung vàng trang trí đầu banner**, không có chữ sự kiện baked-in.
- Giới hạn chuyển động trong card bé, bảo vệ tên bé / avatar / nút chuông / cữ bú, không đẩy các card xuống.
- Khởi tạo/tải ảnh riêng theo chế độ đã chọn, giữ tương thích mã cấu hình cũ `butterflies` / `petals` / `still`.
- Precache 3 ảnh WEBP mới, tăng build version để PWA nhận cập nhật.

## V17.22.14 — Nguyên Tiêu Photo Motion Fidelity (16/11/2026)

- Tạo cảnh hồ Nguyên Tiêu từ ảnh gốc sắc nét, không chép lại chữ/nút của giao diện mẫu.
- A: đèn trời ảnh thật bay lên; B: hoa đăng ảnh thật trôi trên nước; Tĩnh: không có animation.
- Đảm bảo lớp chuyển động cắt trong banner và không che thông tin bé; hỗ trợ giảm chuyển động, dừng khi ứng dụng chuyển nền như logic hiện có.
- Đưa 5 ảnh mới vào service-worker precache; bổ sung kiểm thử riêng A/B/Tĩnh.
- Sửa tham chiếu ảnh New Year v7 trong test/offline cache so với source V17.22.13.

## V17.22.13 — New Year card hero enlargement

- Crop lại newyear-city-scene cho card bé.
- Tăng kích thước hiển thị và giảm khoảng trống bên dưới.
- Giữ hình cân đối với card.
## V17.22.34 — Mid-Autumn Seamless 60fps Motion
- Replaced looped Mid-Autumn animated-image overlays with card-only canvas motion for continuous, smoother playback.
- Refined the Mid-Autumn moon to appear softer and more festive.
- Preserved static UI outside the baby card and retained still/visibility handling.


## V17.22.37 — Vietnamese Women's Day Motion Fidelity
- Added distinct 20/10 rose-petal and pink-silk canvas animation modes inside the Bé Bún card only.
- Completed the 20/10 date display; retained the original pink rose art and cross-device theme settings.
- Continuous 60fps-targeted rAF motion, no new GIF or SQL migration.
## V17.22.38 — Vietnamese Womens Day Elegant Card & Silk Refinement
- Replaced the rough 20/10 sign with a prettier greeting card inside the Vietnamese Women's Day illustration.
- Extended and brightened the silk ribbon light effect for a more premium look.
- Preserved the existing pink Women's Day theme and card-only motion scope.


## V17.22.39 — Halloween Continuous Card Motion Fidelity
- Preserved original purple Halloween theme and added two continuous card-only animation rigs.
- Pumpkin: blinking light, wing-flapping bats, leaf fall and fire embers.
- Ghosts: floating ghosts, flickering lantern, windblown leaves, limited bats.
- 60fps-targeted Canvas animation; still/reduced-motion and existing mode IDs preserved. No GIFs or migrations.
## V17.22.41 — Christmas Blue White Motion Fidelity
- Increased Christmas snowfall density with layered blue-white flakes for the `snow` mode.
- Refined the `flakes` mode into tree-centered blue-white twinkling lights and removed the stray bright artifact near the tree's upper-right area.
- Preserved card-only motion and continuous canvas animation.
## V17.22.45 — Birthday Motion Rebuild (rebased on V17.22.41)
- Two approved Birthday animations implemented as card-scoped Canvas effects.
- Preserved every V17.22.41 art asset and all theme styles exactly.
- Excluded all defective V17.22.42–44 image edits and cropping changes.


## V17.22.46 — Seasonal Splash Loading Wave 1
- Integrated ten approved festive splash-loading backgrounds with dynamic app logo/version/status.
- Added safe early theme cache and live Cloud-shared theme syncing; regular splash remains fallback.
- Preserved all seasonal hero art and main UI. No database migration.

## V17.22.47 — Complete 20-Theme Seasonal Splash Loading
- Completed full 20-theme splash background coverage, preserving wave 1 artwork.
- Added 10 wave 2 theme backgrounds and enabled first-paint per-day cache for all 20 IDs.
- Preserved Cloud-shared seasonal activation, normal default splash and all existing card/hero images.

## V17.22.49 — Teachers Theme Clarity & Rename
- Cập nhật lại hình ảnh dashboard của chủ đề Teachers theo mẫu đã duyệt, làm rõ hộp quà/bó hoa và vùng hero.
- Đổi tên hiển thị chủ đề từ “20/11” thành “Nhà giáo Việt Nam”.

## V17.22.48 — Seasonal Splash Colors & Live Theme Preview
- Recolored approved Teachers and Culture splash backgrounds.
- Added reversible local dashboard preview and 20-theme splash preview.
