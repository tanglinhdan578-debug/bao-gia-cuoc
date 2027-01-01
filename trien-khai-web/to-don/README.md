# Tờ đơn đặt hàng → đơn triển khai tự động

Trạng thái: **đã áp dụng lên trang thật** từ bản 2027-01-01d.

Hai đường vào, cùng đổ vào form "1. Tạo đơn triển khai":

1. **Nút 🚚** ở trang Tạo đơn (`tao-don.html`), đường chính: bấm là tự lưu đơn rồi chuyển dữ liệu thẳng qua `trien-khai.html#nhan=…`, không đọc ảnh nên không sai chữ.
2. **Nút 📷** ở trang Triển khai (máy tính có thể dán bằng Ctrl + V), dùng khi sale quên lưu, chỉ còn ảnh chụp màn hình: đọc ảnh ngay trên máy người dùng, ảnh không gửi đi đâu.

Web chỉ điền sẵn. Chỗ chưa chắc thì viền vàng, sale xem lại rồi tự bấm gửi. Cầu nối (Apps Script) không phải sửa.

## Điều chủ đơn vị đã chốt

- **Không hiện tiền** ở trang Triển khai: đơn giá, tổng tiền, tạm ứng, còn lại không được chuyển sang, kể cả trong ảnh để so lại. Chỉ có cước xe, vì ô Cước xe vốn có sẵn.
- **Không thêm dữ liệu** vào đơn: đơn đi bằng nút 🚚 phải giống hệt đơn nhập tay (có bài kiểm so từng mục trong `kiem/n_tudon.js`).
- Dấu "✅ Đã triển khai" chỉ nhớ trên máy đang dùng (`localStorage`, khoá `tk-tu-don`).

## Tệp

| Tệp | Việc |
| --- | --- |
| `va/va.py`, `va/them.js`, `va/them.css` | bản vá trang triển khai: `cd va && python3 va.py <trang vào> <trang ra>` |
| `va/va_don.py` | bản vá trang Tạo đơn: `python3 va_don.py <tao-don.html vào> <ra>` |
| `docanh.js` | đọc ảnh tờ đơn 3 mẫu (Thảo Stone, Maika, Thạch Phát), nhân cộng lại để soát số |
| `lay-bo-doc.sh` | lấy bộ đọc chữ tesseract.js vào `doc-anh/` (khoảng 10 MB, máy người dùng chỉ tải 3 MB lần đầu) |
| `kiem/` | bài kiểm; cần biến `TK_MA` như ở `dot-1/kiem` |
| `xem-thu/` | dựng bản xem thử (máy chủ giả, khách bịa, bỏ dấu, chữ ký, QR, số tài khoản) |

`va/va_map.py`: định vị Google Map bắt buộc (bản 2027-01-01e, bài kiểm `kiem/n_map.js`).

Các bản vá ghi theo trang 2027-01-01c; trang đang dùng đã có sẵn, chỉ giữ lại để tra cứu.

## Khi sửa `docanh.js`

1. Chép bản mới vào `doc-anh/docanh.js` ở gốc kho mã.
2. `kiem/sinh.js` tạo ảnh tờ đơn mẫu, `kiem/chup.js` chụp màn hình thật của trang Tạo đơn ở 9 cỡ máy (ảnh có dấu và mã QR nên **không** cất vào kho mã).
3. `kiem/cham.js`, `kiem/chamchup.js` chấm điểm. Cột "SAI KHÔNG BÁO" phải bằng 0: số nào đọc sai thì trang phải nhắc.

`va/va_nhanh.py`, `va/va_loi.py`: trang Tạo đơn mở nhanh, tự ghi lỗi (bản 2027-01-01f, cầu nối 13). Bài kiểm: `kiem/n_loi.js`, `kiem/so_to_don.js`, `kiem/do_toc_do.js`.

`va/va_xuong.py`: copy đơn gửi xưởng, không kèm thông tin khách (bản 2027-01-01g, bài kiểm `kiem/n_xuong.js`).
