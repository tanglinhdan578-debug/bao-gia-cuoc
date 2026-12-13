/**
 * Quản lý triển khai đơn hàng — máy chủ Google Apps Script.
 * Dữ liệu lưu trong trang tính "DonHang" của chính Google Sheet này.
 * Mỗi dòng là 1 đơn; cột cuối (JSON) là dữ liệu đầy đủ, các cột khác để xem nhanh.
 */
var SHEET = 'DonHang';
var HEAD = ['Mã đơn', 'Trạng thái', 'Sale', 'Khách hàng', 'SĐT', 'Hàng hoá', 'Địa chỉ', 'Link Google Map',
  'Cước (đ)', 'Số tấn', 'Nơi bốc', 'Hạn hoàn thành', 'Soạn xong lúc', 'Biển số xe', 'Tài xế', 'SĐT tài xế',
  'Ghi chú', 'Tạo lúc', 'Cập nhật lúc', 'JSON'];
var STATUS = { duyet: '2. Chờ duyệt triển khai', soan: '3. Chờ soạn hàng', xe: '4. Chờ điều xe', xong: 'Đã xong' };

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Quản lý triển khai đơn hàng')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET);
  if (!sh) {
    sh = ss.insertSheet(SHEET);
    sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold').setBackground('#00a862').setFontColor('#ffffff');
    sh.setFrozenRows(1);
  }
  return sh;
}

function rows_(sh) {
  var n = sh.getLastRow() - 1;
  if (n < 1) return [];
  return sh.getRange(2, 1, n, HEAD.length).getValues();
}

function list() {
  var out = [];
  rows_(sheet_()).forEach(function (r) {
    try { if (r[HEAD.length - 1]) out.push(JSON.parse(r[HEAD.length - 1])); } catch (e) {}
  });
  return out;
}

function fmtTime_(t) {
  return t ? Utilities.formatDate(new Date(t), 'Asia/Ho_Chi_Minh', 'HH:mm dd/MM/yyyy') : '';
}

function toRow_(o) {
  var items = (o.items || []).map(function (i) {
    return i.ten + ' ' + (i.qc || '') + ' — ' + i.m2 + ' m², ' + i.vien + ' viên';
  }).join('\n');
  var d = o.duyet || {}, x = o.xe || {}, s = o.soan || {};
  var noi = d.noi ? (d.noi === 'kho' ? 'Kho' : 'Xưởng ' + (d.xuong || '')) : '';
  return [o.id, STATUS[o.status] || o.status, o.sale || '', o.kh || '', "'" + (o.sdt || ''), items, o.dc || '', o.map || '',
    o.cuoc || '', o.tan || '', noi, d.han || '', fmtTime_(s.at), x.bs || '', x.tx || '', x.sdt ? "'" + x.sdt : '',
    o.gc || '', fmtTime_(o.createdAt), fmtTime_(Date.now()), JSON.stringify(o)];
}

function withLock_(fn) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try { return fn(); } finally { lock.releaseLock(); }
}

function findRow_(sh, id) {
  var ids = rows_(sh).map(function (r) { return String(r[0]); });
  var i = ids.indexOf(String(id));
  return i < 0 ? -1 : i + 2;
}

/** Tạo mới hoặc ghi đè 1 đơn. */
function save(o) {
  return withLock_(function () {
    var sh = sheet_(), row = findRow_(sh, o.id);
    if (row < 0) sh.appendRow(toRow_(o));
    else sh.getRange(row, 1, 1, HEAD.length).setValues([toRow_(o)]);
    return list();
  });
}

/** Cập nhật một phần đơn (gộp vào dữ liệu đang có). */
function patch(id, p) {
  return withLock_(function () {
    var sh = sheet_(), row = findRow_(sh, id);
    if (row < 0) throw new Error('Không tìm thấy đơn ' + id + ' (có thể đã bị xoá).');
    var o = JSON.parse(sh.getRange(row, HEAD.length).getValue());
    for (var k in p) o[k] = p[k];
    sh.getRange(row, 1, 1, HEAD.length).setValues([toRow_(o)]);
    return list();
  });
}

function del(id) {
  return withLock_(function () {
    var sh = sheet_(), row = findRow_(sh, id);
    if (row > 0) sh.deleteRow(row);
    return list();
  });
}
