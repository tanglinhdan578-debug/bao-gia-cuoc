# Đợt 1 – đã lên link chính ngày 01/01/2027 (bản 2027-01-01b)

- Trang đang chạy nằm ở `main` (`trien-khai.html`). Nhánh này có thêm phần mã hàng, **chưa duyệt nên chưa đưa lên `main`**.
- `chay-thu/`: phần thêm để dựng trang chạy thử bằng đơn mẫu, không gọi máy chủ nào.
- `kiem/`: bài kiểm tự động. Cần biến `TK_MA` chứa mã truy cập, không lưu mã vào đây. `m_mahang.js` kiểm mã hàng chạy chung với đợt 1.

# Tăng tốc – đã lên link chính ngày 01/01/2027 (bản 2027-01-01c)

- Nút nào bấm cũng đổi màn hình ngay. Việc nhiều người cùng làm trên 1 đơn (nhiều nơi bốc, nhiều xe, đổi ngày, phụ phí, đổi món, tách đơn…) nằm trong bảng `LAM`: lúc bấm tính trên đơn đang có, lúc lưu đọc bản mới nhất rồi tính lại.
- Chỉ dùng cầu nối bản 12 đang chạy, không cần dán mã mới.
- Bài kiểm trong `kiem/`: `i1_cung.js` (2 máy bấm cùng lúc), `i2_tat.js` (tắt trang, mất mạng, hoàn tác, xoá, tách, ghép xe), `i3_ve.js` (chỉ vẽ lại đơn có thay đổi, chạm đúp, mở trang), `so_het.js` (so từng chữ với bản cũ), `do_nut.js` và `do_mo.js` (đo thời gian).
- Lớp chống chạm đúp bỏ cú bấm thứ hai trong 0,45 giây nếu nút vừa bấm đã biến mất và ngón tay ở cùng chỗ. Bài kiểm bấm nhanh hơn người thật thì phải chờ thêm.
