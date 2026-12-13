// CẦU NỐI: trang web Triển khai đơn hàng <-> Google Sheet (chỉ để lưu trữ)
// Mỗi tháng tự tạo 1 file Google Sheet mới (copy từ file MẪU), link các tháng ghi ở trang "Các tháng" của file MẪU.
var MAU_ID = 'DIEN_ID_GOOGLE_SHEET';
var ST = {duyet:'Chờ duyệt', soan:'Chờ soạn hàng', xe:'Chờ điều xe', xong:'Đã xong'};

function doGet(e) { return out_(run_(e.parameter)); }
function doPost(e) { return out_(run_(JSON.parse(e.postData.contents))); }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function run_(p) {
  var lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    if (p.a === 'save') ghi_(file_(thang_(p.don.id), true), p.don);
    if (p.a === 'patch' || p.a === 'del') {
      var ss = file_(thang_(p.id), false), sh = ss && ss.getSheetByName('Đơn hàng');
      var r = sh ? dong_(sh, p.id) : -1;
      if (r < 0) return {loi: 'Không tìm thấy đơn ' + p.id};
      if (p.a === 'del') sh.deleteRow(r);
      else {
        var o = JSON.parse(sh.getRange(r, 25).getValue());
        for (var k in p.sua) o[k] = p.sua[k];
        ghi_(ss, o);
      }
    }
    // Trang web hiện đơn của tháng này và tháng trước
    var now = homNay_(), ds = [];
    [truoc_(now), now].forEach(function (k) { var f = file_(k, false); if (f) ds = ds.concat(ds_(f.getSheetByName('Đơn hàng'))); });
    return {ds: ds};
  } finally { lock.releaseLock(); }
}

function homNay_() { return Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyy-MM'); }
function thang_(id) { var m = String(id).match(/^DH(\d\d)(\d\d)/); return m ? '20' + m[1] + '-' + m[2] : homNay_(); }
function truoc_(k) { var y = +k.slice(0, 4), m = +k.slice(5) - 1; if (m < 1) { m = 12; y--; } return y + '-' + (m < 10 ? '0' : '') + m; }

function file_(k, tao) {
  var props = PropertiesService.getScriptProperties(), id = props.getProperty('f_' + k);
  if (id) return SpreadsheetApp.openById(id);
  if (!tao) return null;
  var ten = 'Triển khai đơn hàng - Tháng ' + k.slice(5) + '/' + k.slice(0, 4);
  var mau = DriveApp.getFileById(MAU_ID), cha = mau.getParents();
  var f = cha.hasNext() ? mau.makeCopy(ten, cha.next()) : mau.makeCopy(ten);
  var ss = SpreadsheetApp.openById(f.getId());
  var t = ss.getSheetByName('Các tháng'); if (t) ss.deleteSheet(t);
  var sh = ss.getSheetByName('Đơn hàng');
  if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, 25).clearContent();
  props.setProperty('f_' + k, f.getId());
  var m = SpreadsheetApp.openById(MAU_ID), ds = m.getSheetByName('Các tháng') || m.insertSheet('Các tháng', 0);
  if (ds.getLastRow() === 0) ds.appendRow(['Tháng', 'Link file lưu trữ']);
  ds.appendRow([k.slice(5) + '/' + k.slice(0, 4), ss.getUrl()]);
  return ss;
}

function ds_(sh) {
  var n = sh.getLastRow() - 1; if (n < 1) return [];
  return sh.getRange(2, 25, n, 1).getValues().map(function (r) { try { return JSON.parse(r[0]); } catch (e) { return null; } })
    .filter(function (o) { return o; });
}
function dong_(sh, id) {
  var n = sh.getLastRow() - 1; if (n < 1) return -1;
  var ids = sh.getRange(2, 1, n, 1).getValues().map(function (r) { return String(r[0]); });
  var i = ids.indexOf(String(id)); return i < 0 ? -1 : i + 2;
}
function gio_(t) { return t ? Utilities.formatDate(new Date(t), 'Asia/Ho_Chi_Minh', 'HH:mm dd/MM') : ''; }
function ghi_(ss, o) {
  var sh = ss.getSheetByName('Đơn hàng');
  if (o._cot) { // trang web đã soạn sẵn nội dung các cột
    var cc = o._cot; delete o._cot;
    [2, 18].forEach(function (i) { var m = String(cc[i]).match(/^(\d{4})-(\d\d)-(\d\d)$/); if (m) cc[i] = new Date(+m[1], +m[2] - 1, +m[3]); });
    var rr = dong_(sh, o.id); if (rr < 0) rr = Math.max(sh.getLastRow(), 1) + 1;
    sh.getRange(rr, 1, 1, 25).setValues([cc.slice(0, 24).concat([JSON.stringify(o)])]);
    return;
  }
  var it = o.items || [], d = o.duyet || {}, s = o.soan || {}, x = o.xe || {};
  var col = function (f) { return it.map(f).join('\n'); };
  var han = d.han ? d.han.split('-') : null;
  var log = ['Sale ' + (o.sale || '') + ' tạo ' + gio_(o.createdAt)];
  if (d.at) log.push('Duyệt ' + gio_(d.at) + (d.by ? ' - ' + d.by : ''));
  if (s.at) log.push('Soạn xong ' + gio_(s.at) + (s.by ? ' - ' + s.by : ''));
  if (x.at) log.push('Điều xe ' + gio_(x.at) + (x.by ? ' - ' + x.by : ''));
  var row = [o.id, ST[o.status] || o.status, new Date(o.createdAt), o.sale || '', o.kh || '', String(o.sdt || ''),
    col(function (i) { return i.ten; }), col(function (i) { return i.qc; }),
    it.length === 1 ? it[0].m2 : col(function (i) { return i.m2; }),
    col(function (i) { return i.pm || ''; }),
    it.reduce(function (a, i) { return a + (+i.vien || 0); }, 0),
    o.dc || '', o.map || '', o.cuoc || '', o.tan || '', o.gc || '',
    d.noi ? (d.noi === 'kho' ? 'Kho' : 'Xưởng') : '', d.xuong || '', han ? new Date(+han[0], +han[1] - 1, +han[2]) : '',
    d.noi ? (d.noi === 'kho' ? 'Kho xác nhận' : 'Trưởng phòng xác nhận') : '', !!s.at, x.bs || '',
    [x.tx, x.sdt].filter(function (v) { return v; }).join(' - '), log.join('\n'), JSON.stringify(o)];
  var r = dong_(sh, o.id);
  if (r < 0) r = Math.max(sh.getLastRow(), 1) + 1;
  sh.getRange(r, 1, 1, row.length).setValues([row]);
}
