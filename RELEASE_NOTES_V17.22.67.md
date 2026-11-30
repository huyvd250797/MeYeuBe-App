# MeYeuBe V17.22.67 — Weaning Form Parity & Compact Controls

## Phạm vi
- Đồng nhất giao diện ghi nhận Ăn dặm với form Bé bú: **Bắt đầu ăn** dạng pill vàng, nhập lượng theo hàng ngang với nút −/+, đơn vị g/ml và chip gợi ý cuộn ngang.
- **Bé bỏ bao nhiêu** có cùng điều khiển gọn; **Bé ăn thực tế** vẫn tự tính bằng lượng chuẩn bị trừ lượng bỏ.
- Phần **Thêm thông tin** mặc định thu gọn. Giữ ngày/giờ bắt đầu-kết thúc và trạng thái Dashboard **Bé đang ăn** màu cam.
- Sửa lỗi CSS chỉ áp dụng khi card trong #careAdd, trong khi modal di chuyển card sang #careFormModalBody.
- Tương thích màn hình nhỏ 320px–430px; không thay đổi 20 chủ đề hay dữ liệu chăm sóc.

## Kiểm chứng
- `npm run build`: production build hoàn tất.
- `python3 release_check.py`: thực hiện trước đóng gói; xem trạng thái trong kết quả bàn giao.
- Chromium layout test bằng mô hình DOM của form và CSS thực tế ở viewport 320, 375, 390, 430px: grid bốn cột, chip ngang, timer dạng pill đạt.
- Không kiểm thử tương tác trên Safari iPhone hoặc Supabase production.
- Kiểm thử tổng thể trong môi trường hiện tại có một số suite không chạy được do thiếu devDependencies như jsdom.

## Triển khai
- ZIP source hoàn chỉnh chứa bản build.
- Không cần SQL migration mới.
