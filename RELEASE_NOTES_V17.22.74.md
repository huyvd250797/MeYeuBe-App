# MeYeuBe V17.22.74 — Packing Export & Navigation Stability

Baseline: V17.22.73 do người dùng cung cấp.

- Nút Quản lý dạng popover có thể đóng khi chạm lại, chạm ngoài, chọn chức năng hoặc Escape. Menu xuất và quản lý loại trừ nhau.
- Icon download cạnh Quản lý mở hai lựa chọn XLSX và CSV. Xuất toàn bộ danh sách đang mở (kể cả món bỏ qua hoặc bị ẩn bởi bộ lọc), không ghi Cloud. Đúng 8 cột: Tên món đồ, Nhóm, Số lượng cần, Số lượng đã chuẩn bị, Đơn giá dự kiến, Tổng dự kiến, Chi phí thực tế, Liên kết sản phẩm. Tổng dự kiến từng dòng = đơn giá × số lượng cần. Chi phí chưa nhập để trống; 0 giữ dạng số 0. CSV UTF-8 BOM, escaping và bảo vệ khỏi công thức do văn bản đầu vào; XLSX OOXML thực, cột số, header cố định và auto filter, không cần CDN.
- Taskbar: dùng geometry visualViewport, cập nhật theo resize/scroll/focusout và thay đổi modal; ẩn khi fullscreen/keyboard, phục hồi khi đóng modal. Bỏ transform và transition dịch vị trí của thanh. Giữ safe-area padding hiện có; tránh mở thêm một cơ chế khóa body cạnh tranh với cơ chế hiện có.
- Không có SQL migration mới. Không đổi cấu trúc dữ liệu checklist.

Kiểm tra: Node 22.16.0 production build PASS, release_check PASS, packing V70–V73 20/20, V74 4/4, service-worker 4/4. XLSX đọc độc lập bằng openpyxl, CSV đọc bằng Python csv. Chromium mobile viewport fixture chạy module thật, mock Cloud: thao tác menu, tải XLSX/CSV, kiểm tra cạnh dưới sau đóng và lưu modal với resize mô phỏng. Không phải kiểm thử Safari/iPhone thực, Node 24 hoặc Supabase live. Xem docs/PACKING_QA_V17.22.74.txt.

Full regression: 13/74 PASS, 61 FAIL. 59 bộ liên quan dependency/môi trường; hai bộ package-cleanup.py và feature-modules.cjs chưa đạt. Không bỏ qua test lỗi.
