# Cài link web "Quản lý triển khai đơn hàng" (Google Sheets + Apps Script)

Link chạy trên mọi điện thoại và máy tính (iPhone đời cũ cũng được). Người dùng **không cần đăng nhập**. Đơn hàng được lưu vào Google Sheet của anh/chị.

Làm **một lần trên máy tính**, mất khoảng 5 phút.

## 1. Tạo Google Sheet
1. Vào https://sheets.new (đăng nhập Gmail của công ty).
2. Đặt tên file, ví dụ: `Triển khai đơn hàng`.

## 2. Dán code
1. Trong Sheet, bấm menu **Tiện ích mở rộng → Apps Script** (Extensions → Apps Script).
2. Trang Apps Script mở ra có sẵn file `Code.gs`. Xoá hết nội dung trong đó, rồi dán toàn bộ nội dung file **Code.gs**.
3. Bấm dấu **+** cạnh chữ "Tệp" (Files) → **HTML**. Đặt tên đúng là `Index` (không cần gõ .html). Xoá nội dung có sẵn, rồi dán toàn bộ nội dung file **Index.html**.
4. Bấm biểu tượng 💾 **Lưu** (Ctrl + S).

## 3. Xuất bản thành link web
1. Bấm nút xanh **Triển khai → Tác vụ triển khai mới** (Deploy → New deployment).
2. Bấm bánh răng ⚙ cạnh "Chọn loại", chọn **Ứng dụng web** (Web app).
3. Điền như sau:
   - **Thực thi với tư cách:** *Tôi* (Me)
   - **Người có quyền truy cập:** *Bất kỳ ai* (Anyone)
4. Bấm **Triển khai**. Google hỏi cấp quyền: chọn tài khoản → **Nâng cao** (Advanced) → **Đi tới … (không an toàn)** → **Cho phép**. Màn hình này hiện ra vì script do chính anh/chị tạo, chưa qua kiểm duyệt của Google. Script chỉ đọc và ghi vào Sheet này.
5. Copy **URL ứng dụng web** (dạng `https://script.google.com/macros/s/…/exec`). **Đây là link gửi cho các bạn.**

## Dùng
- Mỗi người mở link và gõ tên mình vào ô **"Bạn là"** một lần. Trang nhớ tên trên máy đó. Mỗi bước xác nhận sẽ ghi lại tên người bấm.
- Trang tự cập nhật đơn mới khoảng 15 giây một lần.
- Mọi đơn đều nằm trong trang tính **DonHang** của Google Sheet, xem hoặc lọc được ngay. **Không sửa cột JSON** (cột cuối): đó là dữ liệu gốc mà trang đọc.

## Khi có bản cập nhật code
1. Dán code mới đè lên `Code.gs` / `Index`, rồi lưu.
2. Vào **Triển khai → Quản lý các lần triển khai** → bấm ✏️ → ở mục **Phiên bản** chọn **Phiên bản mới** → **Triển khai**.
3. Link giữ nguyên, các bạn không cần đổi link.

## Lưu ý
- Ai có link đều mở và thao tác được, nên chỉ gửi link trong nội bộ.
- Thêm hoặc bớt sale: sửa dòng `const SALES=['Maika','Tú','Phúc','Hương','Thảo'];` trong file `Index`, rồi cập nhật phiên bản như mục trên.
