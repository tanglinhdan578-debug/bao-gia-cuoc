// Dán vào Google Sheet "giá sản phẩm": Tiện ích mở rộng > Apps Script > xoá hết > dán > bấm Lưu.
// Mỗi khi có người sửa một dòng ở trang "Giá đá", cột K "Cập nhật lúc" tự ghi giờ sửa.
// Trang báo giá đọc cột này để hiện "Cập nhật giá lần cuối" và nhãn "Giá mới sửa".
function onEdit(e) {
  var sh = e.range.getSheet();
  if (sh.getName() !== 'Giá đá') return;
  if (e.range.getColumn() === 11 && e.range.getNumColumns() === 1) return; // đang sửa chính cột giờ
  var r1 = Math.max(2, e.range.getRow()), r2 = e.range.getLastRow();
  if (r2 < r1) return;
  var t = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm');
  var vals = [];
  for (var r = r1; r <= r2; r++) vals.push([t]);
  sh.getRange(r1, 11, vals.length, 1).setNumberFormat('@').setValues(vals);
}
