# Tờ đơn đặt hàng → đơn triển khai tự động

Trạng thái: **chưa áp dụng lên trang thật**, chờ duyệt bản xem thử.

Hai đường vào, cùng đổ vào form "1. Tạo đơn triển khai":

1. **Nút 🚚** ở trang Tạo đơn (`tao-don.html`): chuyển dữ liệu thẳng qua `trien-khai.html#nhan=…`, không đọc ảnh nên không sai chữ.
2. **Nút 📷** ở trang Triển khai: đọc ảnh tờ đơn ngay trên máy người dùng, ảnh không gửi đi đâu.

Web chỉ điền sẵn. Chỗ chưa chắc thì viền vàng, sale xem lại rồi tự bấm gửi. Cầu nối (Apps Script) không phải sửa: đơn có thêm mục `don` = `{id, so, ma, ngay, tong, ung, con}`.

## Tệp

| Tệp | Việc |
| --- | --- |
| `va/va.py`, `va/them.js`, `va/them.css` | vá trang triển khai: `cd va && python3 va.py <trang vào> <trang ra>` |
| `va/va_don.py` | vá trang Tạo đơn: `python3 va_don.py <tao-don.html vào> <ra>` |
| `docanh.js` | đọc ảnh tờ đơn 3 mẫu (Thảo Stone, Maika, Thạch Phát), nhân cộng lại để soát số |
| `lay-bo-doc.sh` | lấy bộ đọc chữ tesseract.js vào `doc-anh/` (khoảng 10 MB, máy người dùng chỉ tải 3 MB lần đầu) |
| `kiem/` | bài kiểm; cần biến `TK_MA` như ở `dot-1/kiem` |
| `xem-thu/` | dựng bản xem thử (máy chủ giả, khách bịa, bỏ dấu, chữ ký, QR, số tài khoản) |

## Khi được duyệt

1. Vá `trien-khai-web/index.html` và `tao-don.html` trên nhánh main bằng 2 script trong `va/`, đổi `BAN` và `trien-khai-ver.txt`.
2. Nếu dùng cả nút 📷: chạy `lay-bo-doc.sh` rồi chép `doc-anh/` vào gốc kho mã (ngang hàng `trien-khai.html`). Nếu chưa dùng thì bỏ nút `#anhDonO`.
3. Chạy `kiem/` và toàn bộ bài kiểm cũ trên bản cuối trước khi đẩy lên.
