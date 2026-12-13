# Triển khai đơn hàng: trang web + Google Sheet lưu trữ

- `index.html`: trang web cho nhân viên dùng (đặt trên GitHub Pages).
- `Code.gs`: cầu nối Google Apps Script, ghi đơn vào trang tính "Đơn hàng" của Google Sheet.
  Bản trong repo để trống `SHEET_ID` và `MA` (mã truy cập), vì repo công khai. Bản thật chỉ gửi riêng cho chủ tài khoản.

Cài cầu nối (một lần): script.google.com → Dự án mới → dán Code.gs → Lưu → Triển khai → Tác vụ triển khai mới →
Ứng dụng web, thực thi với tư cách *Tôi*, quyền truy cập *Bất kỳ ai* → Cho phép → copy URL `/exec` và dán vào hằng `API` trong `index.html`.
