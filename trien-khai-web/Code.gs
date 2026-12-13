// CẦU NỐI: trang web Triển khai đơn hàng <-> Google Sheet (chỉ để lưu trữ)
// Mỗi tháng tự tạo 1 file Google Sheet mới (copy từ file MẪU), link các tháng ghi ở trang "Các tháng" của file MẪU.
// Ảnh hàng đã giao lưu trong thư mục "Ảnh giao hàng" (cùng thư mục với file MẪU).
var MAU_ID = 'DIEN_ID_GOOGLE_SHEET';
var JSON_COT = 'Dữ liệu web (đừng sửa)';
var COT_MOI = ['Cước thực tế (đ)', 'Chênh lệch cước (đ)', 'Ảnh hàng đã giao'];

function doGet(e) { return out_(run_(e.parameter)); }
function doPost(e) { return out_(run_(JSON.parse(e.postData.contents))); }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function run_(p) {
  if (p.a === 'anh') return {anh: luuAnh_(p)};
  var lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    if (p.a === 'save') ghi_(file_(thang_(p.don.id), true), p.don);
    if (p.a === 'patch' || p.a === 'del') {
      var ss = file_(thang_(p.id), false), sh = ss && bang_(ss);
      var r = sh ? dong_(sh, p.id) : -1;
      if (r < 0) return {loi: 'Không tìm thấy đơn ' + p.id};
      if (p.a === 'del') sh.deleteRow(r);
      else {
        var o = JSON.parse(sh.getRange(r, cotJson_(sh)).getValue());
        for (var k in p.sua) o[k] = p.sua[k];
        ghi_(ss, o);
      }
    }
    // Trang web hiện đơn của tháng này và tháng trước
    var now = homNay_(), ds = [];
    [truoc_(now), now].forEach(function (k) { var f = file_(k, false); if (f) ds = ds.concat(ds_(bang_(f))); });
    return {ds: ds, v: 3};
  } finally { lock.releaseLock(); }
}

function homNay_() { return Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyy-MM'); }
function thang_(id) { var m = String(id).match(/^DH(\d\d)(\d\d)/); return m ? '20' + m[1] + '-' + m[2] : homNay_(); }
function truoc_(k) { var y = +k.slice(0, 4), m = +k.slice(5) - 1; if (m < 1) { m = 12; y--; } return y + '-' + (m < 10 ? '0' : '') + m; }

// Trang "Đơn hàng"; tự thêm 3 cột mới (cước thực tế, chênh lệch, ảnh) nếu file còn mẫu cũ
function bang_(ss) {
  var sh = ss.getSheetByName('Đơn hàng');
  var head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
  if (head.indexOf(COT_MOI[0]) < 0) {
    var nk = head.indexOf(JSON_COT); // cột Nhật ký đứng ngay trước cột JSON
    sh.insertColumnsBefore(nk, 3);
    sh.getRange(1, nk, 1, 3).setValues([COT_MOI]);
  }
  return sh;
}
function cotJson_(sh) { return sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].indexOf(JSON_COT) + 1; }

function file_(k, tao) {
  var props = PropertiesService.getScriptProperties(), id = props.getProperty('f_' + k);
  if (id) return SpreadsheetApp.openById(id);
  if (!tao) return null;
  var ten = 'Triển khai đơn hàng - Tháng ' + k.slice(5) + '/' + k.slice(0, 4);
  var mau = DriveApp.getFileById(MAU_ID), cha = mau.getParents();
  var f = cha.hasNext() ? mau.makeCopy(ten, cha.next()) : mau.makeCopy(ten);
  var ss = SpreadsheetApp.openById(f.getId());
  var t = ss.getSheetByName('Các tháng'); if (t) ss.deleteSheet(t);
  var sh = bang_(ss);
  if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, sh.getLastColumn()).clearContent();
  props.setProperty('f_' + k, f.getId());
  var m = SpreadsheetApp.openById(MAU_ID), ds = m.getSheetByName('Các tháng') || m.insertSheet('Các tháng', 0);
  if (ds.getLastRow() === 0) ds.appendRow(['Tháng', 'Link file lưu trữ']);
  ds.appendRow([k.slice(5) + '/' + k.slice(0, 4), ss.getUrl()]);
  return ss;
}

function ds_(sh) {
  var n = sh.getLastRow() - 1; if (n < 1) return [];
  return sh.getRange(2, cotJson_(sh), n, 1).getValues().map(function (r) { try { return JSON.parse(r[0]); } catch (e) { return null; } })
    .filter(function (o) { return o; });
}
function dong_(sh, id) {
  var n = sh.getLastRow() - 1; if (n < 1) return -1;
  var ids = sh.getRange(2, 1, n, 1).getValues().map(function (r) { return String(r[0]); });
  var i = ids.indexOf(String(id)); return i < 0 ? -1 : i + 2;
}

// Trang web soạn sẵn nội dung các cột trong o._cot; cột cuối là dữ liệu JSON
function ghi_(ss, o) {
  var sh = bang_(ss), jc = cotJson_(sh), r = dong_(sh, o.id);
  var cc = (o._cot || []).slice(); delete o._cot;
  if (cc.length === 24) cc.splice(23, 0, '', '', ''); // trang web bản cũ
  [2, 18].forEach(function (i) { var m = String(cc[i]).match(/^(\d{4})-(\d\d)-(\d\d)$/); if (m) cc[i] = new Date(+m[1], +m[2] - 1, +m[3]); });
  if (r < 0) r = Math.max(sh.getLastRow(), 1) + 1;
  if (cc.length) {
    while (cc.length < jc - 1) cc.push('');
    sh.getRange(r, 1, 1, jc).setValues([cc.slice(0, jc - 1).concat([JSON.stringify(o)])]);
  } else {
    sh.getRange(r, 1).setValue(o.id);
    sh.getRange(r, jc).setValue(JSON.stringify(o));
  }
}

// Lưu 1 ảnh (base64) vào thư mục "Ảnh giao hàng", ai có link đều xem được
function luuAnh_(p) {
  var props = PropertiesService.getScriptProperties(), fid = props.getProperty('thu_muc_anh'), folder;
  if (fid) folder = DriveApp.getFolderById(fid);
  else {
    var cha = DriveApp.getFileById(MAU_ID).getParents();
    folder = (cha.hasNext() ? cha.next() : DriveApp.getRootFolder()).createFolder('Ảnh giao hàng');
    props.setProperty('thu_muc_anh', folder.getId());
  }
  var f = folder.createFile(Utilities.newBlob(Utilities.base64Decode(p.data), p.mime || 'image/jpeg', p.ten || (p.id + '.jpg')));
  f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  return f.getId();
}
