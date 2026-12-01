# MeYeuBe V17.22.71 — Packing Detail UX & Swipe Actions

## Phạm vi
Nâng cấp tiếp module **Chuẩn bị đồ cho bé** từ V17.22.70 theo hướng tối ưu thao tác mobile:

- Vuốt ngang sang trái trên block món đồ để hiện **Sửa / Xóa**.
- Chạm vào món đồ mở **bottom sheet full screen** để xem chi tiết.
- Khi sửa món đồ, dùng **modal** riêng; không còn hiển thị khung chỉnh bên dưới nội dung.
- Bổ sung trường **Ưu tiên**: Cao / Trung bình / Thấp.
- Hiển thị **chi phí thực tế** ngay trên block món đồ.
- Bỏ nút **+ / -** khỏi block danh sách; tăng/giảm số lượng đã chuẩn bị chuyển vào màn hình chi tiết.
- Bổ sung trường **Link món đồ**; nếu có link thì block hiển thị icon **🔗** để mở sản phẩm.
- Nâng cấp **chọn icon**: có thể mở bộ chọn icon, nhập từ khóa như “ghế”, “bình”, “áo”… để lọc icon liên quan.

## Tương thích dữ liệu
- Không cần SQL migration.
- Giữ nguyên `packingLists`, `packingCatalog`, `packingPersonalTemplates`.
- Danh sách cũ vẫn mở được bình thường; các trường mới sẽ tự dùng mặc định hợp lệ nếu chưa có dữ liệu.

## Kiểm thử đã chạy
- `npm run build`: PASS trên Node v22.16.0.
- `python3 release_check.py`: PASS.
- `node tests/packing-v70.cjs`: PASS 9/9.
- `node tests/packing-v71.cjs`: PASS 2/2.

## Ghi chú
- Chức năng swipe và detail sheet được tối ưu cho mobile; kéo sắp xếp vẫn giữ bằng tay nắm `⠿` để tránh xung đột thao tác.
- Chưa có xác minh live Supabase hoặc Visual QA thực thiết bị trong môi trường bàn giao hiện tại.
