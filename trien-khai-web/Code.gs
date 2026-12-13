// CẦU NỐI: trang web Triển khai đơn hàng <-> Google Sheet (chỉ để lưu trữ)
var SHEET_ID = 'DIEN_ID_GOOGLE_SHEET';
var MA = 'DIEN_MA_TRUY_CAP';
var ST = {duyet:'Chờ duyệt', soan:'Chờ soạn hàng', xe:'Chờ điều xe', xong:'Đã xong'};

function doGet(e) { return out_(run_(e.parameter)); }
function doPost(e) { return out_(run_(JSON.parse(e.postData.contents))); }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function run_(p) {
  if (String(p.ma) !== MA) return {loi: 'Sai mã truy cập'};
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var sh = SpreadsheetApp.openById(SHEET_ID).getSheetByName('Đơn hàng');
    if (p.a === 'save') ghi_(sh, p.don);
    if (p.a === 'patch') {
      var r = dong_(sh, p.id); if (r < 0) return {loi: 'Không tìm thấy đơn ' + p.id};
      var o = JSON.parse(sh.getRange(r, 25).getValue());
      for (var k in p.sua) o[k] = p.sua[k];
      ghi_(sh, o);
    }
    if (p.a === 'del') { var d = dong_(sh, p.id); if (d > 0) sh.deleteRow(d); }
    return {ds: ds_(sh)};
  } finally { lock.releaseLock(); }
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
function ghi_(sh, o) {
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
