// CẦU NỐI: trang web Triển khai đơn hàng <-> Google Sheet (lưu trữ) + Telegram (thông báo)
// Mỗi tháng tự tạo 1 file Google Sheet mới (copy từ file MẪU), link các tháng ghi ở trang "Các tháng" của file MẪU.
// Thông báo Telegram và ảnh do cầu nối này gửi: nhân viên chỉ cần link web + mã 4 số, không phải cài từng máy.
// Mỗi ngày khoảng NHAC_GIO giờ: tự nhắc nhóm Sale các đơn đã giao từ hôm trước mà chưa thu đủ tiền.
// CÀI LẦN ĐẦU: chọn hàm caiDat ở thanh trên → bấm Chạy → cho phép quyền. Sau đó Triển khai → Tác vụ triển khai mới.

var MAU_ID = 'DIEN_ID_GOOGLE_SHEET';
var TG_TOKEN = 'DIEN_TOKEN_BOT';
var TG_NHOM = { tp: '', kho: '', xe: '', sale: '' };
var NHAC_GIO = 8;
// Điểm bốc hàng thường xuyên (link Google Maps) – dùng để gợi ý ghép xe tiện đường
var DIEM_BOC = { kho: 'DIEN_LINK_KHO', soklu: 'DIEN_LINK_SOKLU' };

var WEB = 'https://tanglinhdan578-debug.github.io/bao-gia-cuoc/trien-khai.html';
var TZ = 'Asia/Ho_Chi_Minh';
// Mã truy cập (đã băm, giống trang web) – chỉ người có mã mới gửi được tin/ảnh qua cầu nối
var MA = ['24d17c29e37f3e1408717cd9', '81e5d2bf35fb9eeaad1a048c', 'c9b605a77a776d9fcaa3d958', '5b80b3c6c0923a780d2ada6f', '2723c7acc7993d34d5767971',
  'd7ddebfa0e57f14756b1456c', '631a0b749b8321d1dedb44b9', 'ed35b91e34c6a07739b620eb'];
var ST = { duyet: 'Chờ duyệt', soan: 'Chờ soạn hàng', xe: 'Chờ điều xe', xong: 'Đã xong' };

function doGet(e) { return out_(run_(e.parameter)); }
function doPost(e) {
  var p = JSON.parse(e.postData.contents);
  try { return out_(run_(p)); }
  catch (x) { // cầu nối tự hỏng: ghi lại rồi vẫn báo về trang như trước
    try { ghiLoi_([[Date.now(), 'cầu nối', (p.a || '') + ' ' + (p.id || (p.don || {}).id || '') + ': ' + (x && x.message || x), 1]], '', '13', ''); } catch (y) {}
    throw x;
  }
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function run_(p) {
  if (p.a === 'tuyen') { if (!dungMa_(p.ma)) return { loi: 'Sai mã truy cập' }; return tuyen_(p); }
  if (p.a === 'tg' || p.a === 'anh' || p.a === 'album' || p.a === 'xemAnh') {
    if (!dungMa_(p.ma)) return { loi: 'Sai mã truy cập – đăng nhập lại trên web' };
    if (p.a === 'tg') {
      var kq = (p.ms || []).map(function (m) { return tgGui_(m.n, m.t + '\n👉 ' + WEB); });
      if (p.id) try { tin_(p, kq); } catch (e) {}
      return { ok: kq.map(function (x) { return !!x; }) };
    }
    if (p.a === 'anh') return nhanAnh_(p, [p.data], function () { return [anh_(p)]; }, true);
    if (p.a === 'album') return nhanAnh_(p, (p.ds || []).map(function (x) { return x.data; }), function () { return album_(p); }, false);
    return xemAnh_(p.f);
  }
  // Đọc / ghi / xoá đơn cũng phải có mã đăng nhập đúng (link cầu nối nằm công khai trong trang web)
  if (!dungMa_(p.ma)) return { loi: 'Sai mã truy cập – tải lại trang web rồi đăng nhập lại' };
  if (p.a === 'loi') { ghiLoi_(p.ds || [], p.ai, p.ban, p.may); return { ok: 1 }; }
  // Chỉ lúc GHI mới cần khoá (để 2 người ghi cùng lúc không đè nhau). Đọc danh sách không khoá -> không phải xếp hàng chờ.
  if (p.a === 'save' || p.a === 'patch' || p.a === 'del') {
    var lock = LockService.getScriptLock();
    if (!lock.tryLock(20000)) return { loi: 'Máy chủ Google đang bận, bấm lại sau vài giây' };
    try {
    if (p.a === 'save') ghi_(file_(thang_(p.don.id), true), p.don);
    if (p.a === 'patch' || p.a === 'del') {
      var ss = file_(thang_(p.id), false), sh = ss && ss.getSheetByName('Đơn hàng');
      var r = sh ? dong_(sh, p.id) : -1;
      if (r < 0) return { loi: 'Không tìm thấy đơn ' + p.id };
      if (p.a === 'del') sh.deleteRow(r);
      else {
        var o = JSON.parse(sh.getRange(r, 25).getValue());
        for (var k in p.sua) o[k] = p.sua[k];
        ghi_(ss, o);
      }
    }
    SpreadsheetApp.flush();
    } finally { lock.releaseLock(); }
  }
  // Trang web hiện đơn của tháng này và tháng trước
  var now = homNay_(), ds = [];
  [truoc_(now), now].forEach(function (k) { var f = file_(k, false); if (f) ds = ds.concat(ds_(f.getSheetByName('Đơn hàng'))); });
  return { ds: ds, v: 3, tg: coTG_() ? 1 : 0, luuAnh: 1, loiWeb: 1 };
}

// Trang "Lỗi web" trong file MẪU: lỗi các máy gặp, để người làm web xem và sửa. Giữ khoảng 400 dòng gần nhất
function ghiLoi_(ds, ai, ban, may) {
  var ss = SpreadsheetApp.openById(MAU_ID), sh = ss.getSheetByName('Lỗi web');
  if (!sh) { sh = ss.insertSheet('Lỗi web', ss.getSheets().length); sh.appendRow(['Lúc', 'Trang', 'Lỗi', 'Số lần', 'Ai', 'Bản web', 'Máy']); }
  var chu = function (x) { x = String(x || '').slice(0, 300); while (x && '=+-@'.indexOf(x.charAt(0)) >= 0) x = x.slice(1); return x; };
  ds.slice(0, 25).forEach(function (x) { sh.appendRow([new Date(+x[0] || Date.now()), chu(x[1]), chu(x[2]), +x[3] || 1, chu(ai), chu(ban), chu(may)]); });
  if (sh.getLastRow() > 600) sh.deleteRows(2, 200);
}

function homNay_() { return Utilities.formatDate(new Date(), TZ, 'yyyy-MM'); }
function so_(s) { return String(s).split('').filter(function (c) { return c >= '0' && c <= '9'; }).join(''); }
function thang_(id) { var s = String(id); return s.slice(0, 2) === 'DH' && so_(s.slice(2, 6)).length === 4 ? '20' + s.slice(2, 4) + '-' + s.slice(4, 6) : homNay_(); }
function truoc_(k) { var y = +k.slice(0, 4), m = +k.slice(5) - 1; if (m < 1) { m = 12; y--; } return y + '-' + (m < 10 ? '0' : '') + m; }

function file_(k, tao) {
  var props = PropertiesService.getScriptProperties(), id = props.getProperty('f_' + k) || timThang_(k);
  if (id) { props.setProperty('f_' + k, id); return SpreadsheetApp.openById(id); }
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

// Dự án Apps Script mới chưa nhớ file các tháng: tìm trong trang "Các tháng" của file MẪU
function timThang_(k) {
  var c = PropertiesService.getScriptProperties(), hoi = c.getProperty('hoi_' + k);
  if (hoi && Date.now() - +hoi < 600000) return null;
  c.setProperty('hoi_' + k, String(Date.now()));
  var sh = SpreadsheetApp.openById(MAU_ID).getSheetByName('Các tháng'); if (!sh || sh.getLastRow() < 2) return null;
  var v = sh.getRange(2, 1, sh.getLastRow() - 1, 2).getValues(), can = k.slice(5) + '/' + k.slice(0, 4);
  for (var i = 0; i < v.length; i++) {
    var t = v[i][0] instanceof Date ? Utilities.formatDate(v[i][0], TZ, 'MM/yyyy') : String(v[i][0]).trim();
    if (t.length === 6) t = '0' + t;
    var u = String(v[i][1]).split('/d/');
    if (t === can && u.length > 1) return u[1].split('/')[0];
  }
  return null;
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
function gio_(t) { return t ? Utilities.formatDate(new Date(t), TZ, 'HH:mm dd/MM') : ''; }
function ngay_(v) { var s = String(v || ''); return s.length === 10 && s.charAt(4) === '-' && s.charAt(7) === '-' && so_(s).length === 8 ? new Date(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) : v; }

// 24 cột A–X để đọc + cột Y là dữ liệu JSON của web (các cột sau Y là công thức, không ghi đè)
function ghi_(ss, o) {
  var sh = ss.getSheetByName('Đơn hàng'), cc = o._cot, row;
  delete o._cot;
  // trang web soạn sẵn nội dung các cột
  if (cc && cc.length >= 27) {
    row = cc.slice(0, 23).concat([cc[26]]);
    row[2] = ngay_(row[2]); row[18] = ngay_(row[18]);
  } else {
    var it = o.items || [], d = o.duyet || {}, s = o.soan || {}, x = o.xe || {};
    var col = function (f) { return it.map(f).join('\n'); };
    var log = ['Sale ' + (o.sale || '') + ' tạo ' + gio_(o.createdAt)];
    if (d.at) log.push('Duyệt ' + gio_(d.at) + (d.by ? ' - ' + d.by : ''));
    if (s.at) log.push('Soạn xong ' + gio_(s.at) + (s.by ? ' - ' + s.by : ''));
    if (x.at) log.push('Điều xe ' + gio_(x.at) + (x.by ? ' - ' + x.by : ''));
    row = [o.id, ST[o.status] || o.status, new Date(o.createdAt), o.sale || '', o.kh || '', String(o.sdt || ''),
      col(function (i) { return i.ten; }), col(function (i) { return i.qc; }),
      it.length === 1 ? it[0].m2 : col(function (i) { return i.m2; }),
      col(function (i) { return i.pm || ''; }),
      it.reduce(function (a, i) { return a + (+i.vien || 0); }, 0),
      o.dc || '', o.map || '', o.cuoc || '', o.tan || '', o.gc || '',
      d.noi ? (d.noi === 'kho' ? 'Kho' : 'Xưởng') : '', d.xuong || '', ngay_(d.han),
      d.noi ? (d.noi === 'kho' ? 'Kho xác nhận' : 'Trưởng phòng xác nhận') : '', !!s.at, x.bs || '',
      [x.tx, x.sdt].filter(function (v) { return v; }).join(' - '), log.join('\n')];
  }
  row.push(JSON.stringify(o));
  var r = dong_(sh, o.id);
  // Đơn mới: ghi ngay sau đơn cuối cùng ở cột A (bỏ qua dòng trống thừa phía dưới, không bị nhảy xuống xa)
  if (r < 0) {
    var n = sh.getLastRow(), k = 0;
    if (n > 1) { var a = sh.getRange(2, 1, n - 1, 1).getValues(); k = a.length; while (k > 0 && String(a[k - 1][0]) === '') k--; }
    r = k + 2;
  }
  sh.getRange(r, 1, 1, 25).setValues([row]);
}

/* ---------- Telegram ---------- */
function coTG_() { var a = TG_TOKEN.split(':'); return a.length === 2 && a[0].length > 5 && so_(a[0]) === a[0]; }
function dungMa_(ma) {
  var b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, 'tk-thachphat:' + so_(ma || ''), Utilities.Charset.UTF_8);
  var hex = b.map(function (x) { return ('0' + (x & 255).toString(16)).slice(-2); }).join('');
  return MA.indexOf(hex.slice(0, 24)) >= 0;
}
function tgApi_(m, payload) {
  var r = UrlFetchApp.fetch('https://api.telegram.org/bot' + TG_TOKEN + '/' + m, { method: 'post', payload: payload, muteHttpExceptions: true });
  return JSON.parse(r.getContentText());
}
function tgGui_(nhom, txt) {
  var c = TG_NHOM[nhom]; if (!c || !coTG_()) return false;
  var r = tgApi_('sendMessage', { chat_id: c, text: txt, parse_mode: 'HTML', disable_web_page_preview: 'true' });
  return r.ok ? r.result.message_id : 0;
}
// Nhớ tin đã gửi của từng đơn (để xoá tin cũ khi sửa đơn / đổi xe cho nhóm đỡ loãng). Telegram chỉ cho xoá tin dưới 48 giờ.
function tin_(p, kq) {
  var lock = LockService.getScriptLock(), xoa = [];
  if (!lock.tryLock(20000)) return;
  try {
    var ss = file_(thang_(p.id), false), sh = ss && ss.getSheetByName('Đơn hàng'), r = sh ? dong_(sh, p.id) : -1;
    if (r < 0) return;
    var o = JSON.parse(sh.getRange(r, 25).getValue()), now = Date.now(), x = p.xoa;
    var L = (o.tin || []).filter(function (e) { return now - e.at < 47 * 3600000; });
    if (x) L = L.filter(function (e) {
      var bo = x.tatCa || ((x.k || []).indexOf(e.k) >= 0 && (x.x == null || e.x == null || e.x === x.x));
      if (bo && TG_NHOM[e.n]) xoa.push(e);
      return !bo;
    });
    (p.ms || []).forEach(function (m, i) { if (kq[i]) L.push({ k: m.k || p.k || '', x: m.x == null ? null : m.x, n: m.n, m: kq[i], at: now }); });
    o.tin = L;
    sh.getRange(r, 25).setValue(JSON.stringify(o));
    SpreadsheetApp.flush();
  } finally { lock.releaseLock(); }
  // Xoá tin cũ trên Telegram SAU khi mở khoá (xoá nhiều tin mất vài giây, không bắt người khác chờ)
  xoa.forEach(function (e) { try { tgApi_('deleteMessage', { chat_id: TG_NHOM[e.n], message_id: String(e.m) }); } catch (er) {} });
}
// Nhận ảnh từ web: gửi nhóm rồi TỰ LƯU vào đơn luôn (điện thoại rớt mạng giữa chừng vẫn có ảnh).
// Cùng bộ ảnh gửi lại trong 6 giờ thì trả kết quả cũ, không gửi nhóm lần 2.
function nhanAnh_(p, dl, gui, motAnh) {
  var tra = function (ids, luu) { return { anh: motAnh ? ids[0] : ids, luu: luu }; };
  if (!p.tr) return tra(gui(), 0);
  var c = CacheService.getScriptCache(), k = 'up:' + bam_(p.id + '|' + p.tr + '|' + dl.map(bam_).join('|')), ids = null;
  for (var l = 0; l < 45 && !ids; l++) {
    var lock = LockService.getScriptLock(), v = 'dang';
    if (lock.tryLock(20000)) {
      try { v = c.get(k); if (!v) c.put(k, 'dang', 180); } finally { lock.releaseLock(); }
    }
    if (!v) {
      try { ids = gui(); } catch (e) { c.remove(k); throw e; }
      c.put(k, JSON.stringify(ids), 21600);
    } else if (v !== 'dang') ids = JSON.parse(v);
    else Utilities.sleep(2000);
  }
  if (!ids) throw new Error('Ảnh trước đang gửi, chờ 1 phút rồi thử lại');
  return tra(ids, luuAnh_(p.id, p.tr, ids) ? 1 : 0);
}
function luuAnh_(id, tr, ids) {
  if (tr !== 'anh' && String(tr).indexOf('anhXe') !== 0) return false;
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) return false;
  try {
    var ss = file_(thang_(id), false), sh = ss && ss.getSheetByName('Đơn hàng'), r = sh ? dong_(sh, id) : -1;
    if (r < 0) return false;
    var o = JSON.parse(sh.getRange(r, 25).getValue()), L = o[tr] || [];
    o[tr] = L.concat(ids.filter(function (x) { return L.indexOf(x) < 0; }));
    sh.getRange(r, 25).setValue(JSON.stringify(o));
    SpreadsheetApp.flush();
    return true;
  } catch (e) { return false; } finally { lock.releaseLock(); }
}
// Ảnh: gửi vào nhóm Telegram (trả về 'tg:<file_id>'), nếu chưa cài Telegram thì lưu Google Drive
// Nhiều ảnh 1 lượt: gửi thành 1 album (1 thông báo) – Telegram cho tối đa 10 ảnh/album
function album_(p) {
  var ds = p.ds || [], c = TG_NHOM[p.nhom] || TG_NHOM.sale || TG_NHOM.xe || TG_NHOM.tp || TG_NHOM.kho;
  if (ds.length < 2 || !coTG_() || !c) return ds.map(function (x, i) { return anh_({ id: p.id, data: x.data, mime: x.mime, ten: x.ten, nhom: p.nhom, caption: i ? '' : p.caption }); });
  var payload = { chat_id: c }, media = [];
  ds.forEach(function (x, i) {
    payload['f' + i] = Utilities.newBlob(Utilities.base64Decode(x.data), x.mime || 'image/jpeg', x.ten || (p.id + '-' + i + '.jpg'));
    var m = { type: 'photo', media: 'attach://f' + i }; if (i === 0) m.caption = p.caption || ''; media.push(m);
  });
  payload.media = JSON.stringify(media);
  var j = tgApi_('sendMediaGroup', payload);
  if (!j.ok) throw new Error('Telegram: ' + (j.description || 'không gửi được ảnh'));
  return j.result.map(function (m) { var ph = m.photo; return 'tg:' + ph[ph.length - 1].file_id; });
}
function anh_(p) {
  var blob = Utilities.newBlob(Utilities.base64Decode(p.data), p.mime || 'image/jpeg', p.ten || (p.id + '.jpg'));
  var c = TG_NHOM[p.nhom] || TG_NHOM.sale || TG_NHOM.xe || TG_NHOM.tp || TG_NHOM.kho;
  if (coTG_() && c) {
    var j = tgApi_('sendPhoto', { chat_id: c, caption: p.caption || '', photo: blob });
    if (!j.ok) throw new Error('Telegram: ' + (j.description || 'không gửi được ảnh'));
    var ph = j.result.photo; return 'tg:' + ph[ph.length - 1].file_id;
  }
  var props = PropertiesService.getScriptProperties(), fid = props.getProperty('thu_muc_anh'), folder;
  if (fid) folder = DriveApp.getFolderById(fid);
  else {
    var cha = DriveApp.getFileById(MAU_ID).getParents();
    folder = (cha.hasNext() ? cha.next() : DriveApp.getRootFolder()).createFolder('Ảnh giao hàng');
    props.setProperty('thu_muc_anh', folder.getId());
  }
  var f = folder.createFile(blob);
  f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  return f.getId();
}
// Xem ảnh đã gửi trong nhóm (web không giữ token nên nhờ cầu nối lấy ảnh)
function xemAnh_(f) {
  var j = tgApi_('getFile', { file_id: f });
  if (!j.ok) return { loi: j.description || 'Không lấy được ảnh' };
  var r = UrlFetchApp.fetch('https://api.telegram.org/file/bot' + TG_TOKEN + '/' + j.result.file_path);
  return { data: Utilities.base64Encode(r.getContent()), mime: 'image/jpeg' };
}

/* ---------- Nhắc thu tiền mỗi ngày ---------- */
function caiDat() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'nhacThuTien') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('nhacThuTien').timeBased().everyDays(1).atHour(NHAC_GIO).nearMinute(0).inTimezone(TZ).create();
  // để Google hỏi luôn quyền Drive
  DriveApp.getFileById(MAU_ID);
  var kq = Object.keys(TG_NHOM).map(function (k) {
    return k + ': ' + (tgGui_(k, '✅ Cầu nối Google đã sẵn sàng gửi thông báo cho nhóm này.' + (k === 'sale' ? '\n⏰ Nhắc thu tiền tự động khoảng ' + NHAC_GIO + ' giờ mỗi ngày.' : '')) ? 'OK' : 'LỖI');
  });
  Logger.log('Gửi thử: ' + kq.join(', '));
}

function nhacThuTien() {
  var now = new Date(), homNay = Utilities.formatDate(now, TZ, 'yyyy-MM-dd'), L = [];
  var lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    var k = homNay_();
    [truoc_(k), k].forEach(function (t) {
      var ss = file_(t, false), sh = ss && ss.getSheetByName('Đơn hàng'), n = sh ? sh.getLastRow() - 1 : 0;
      if (n < 1) return;
      var rg = sh.getRange(2, 25, n, 1), v = rg.getValues(), doi = false;
      v.forEach(function (r) {
        var o; try { o = JSON.parse(r[0]); } catch (e) { return; }
        if (!o || o.status !== 'Chờ thu tiền' || !o.xe || !o.xe.giaoAt) return;
        // giao hôm nay: mai mới nhắc; vừa nhắc trong 20 giờ: bỏ qua
        if (Utilities.formatDate(new Date(o.xe.giaoAt), TZ, 'yyyy-MM-dd') >= homNay) return;
        if (o.nhacThu && now.getTime() - o.nhacThu < 20 * 3600000) return;
        o.nhacThu = now.getTime(); r[0] = JSON.stringify(o); doi = true; L.push(o);
      });
      if (doi) rg.setValues(v);
    });
  } finally { lock.releaseLock(); }
  if (!L.length) return;
  var e = function (s) { return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;'); };
  var g = {}, ten = [];
  L.forEach(function (o) { var s = o.sale || '?'; if (!g[s]) { g[s] = []; ten.push(s); } g[s].push(o); });
  tgGui_('sale', '⏰ <b>NHẮC THU TIỀN</b> – ' + L.length + ' đơn đã giao quá 1 ngày, chưa xác nhận thu đủ tiền\n' +
    ten.map(function (s) {
      return '👤 <b>' + e(s) + '</b>:\n' + g[s].map(function (o) {
        return '• ' + e(o.id) + ' – ' + e(o.kh) + ' ' + e(o.sdt) + ' · giao ' + gio_(o.xe.giaoAt) +
          ' (' + Math.floor((now.getTime() - o.xe.giaoAt) / 864e5) + ' ngày)';
      }).join('\n');
    }).join('\n') +
    '\nThu xong thì vào web, tab "7. Thu tiền", bấm "💰 Đã thu đủ tiền của khách".\n👉 ' + WEB);
}
// HET MA - day la dong cuoi cung

/* ---------- Gợi ý ghép xe tiện đường ----------
   1) Lấy toạ độ từng đơn: mở link định vị sale gửi (link rút gọn maps.app.goo.gl), không có thì tra theo địa chỉ.
   2) Tính quãng đường bộ thật (Google Maps) từ điểm bốc tới từng khách.
   3) Lấy đơn xa nhất làm đích, ghép thêm các đơn mà ghé qua chỉ làm chuyến dài thêm ít (tiện đường). Lặp lại cho các đơn còn lại. */
function tuyen_(p) {
  var ds = (p.ds || []).slice(0, 30), cache = CacheService.getScriptCache();
  var khoa = 'tuyen:' + bam_(JSON.stringify(ds));
  var cu = cache.get(khoa); if (cu) return JSON.parse(cu);
  var bd = Date.now(), td = {}, loi = [], goc = {};
  ds.forEach(function (d) { if (Date.now() - bd < 200000) { var t = toaDo_(d.map, d.dc); if (t) td[d.id] = t; else loi.push(d.id); } else loi.push(d.id); });
  var nhom = [];
  Object.keys(DIEM_BOC).forEach(function (g) {
    var L = ds.filter(function (d) { return d.goc === g && td[d.id]; }); if (L.length < 2) return;
    var O = toaDo_(DIEM_BOC[g], ''); if (!O) return; goc[g] = O;
    var km = {}; L.forEach(function (d) { km[d.id] = duong_(O, td[d.id], []).km; });
    L = L.filter(function (d) { return km[d.id] > 0; }).sort(function (a, b) { return km[b.id] - km[a.id]; });
    var da = {};
    L.forEach(function (A) {
      if (da[A.id] || Date.now() - bd > 300000) return;
      var tv = [], dA = km[A.id], R = { km: dA, thu: [] };
      var hv = function (B) { return hav_(O, td[B.id]) + hav_(td[B.id], td[A.id]) - hav_(O, td[A.id]); };
      var ung = L.filter(function (B) { return B.id !== A.id && !da[B.id] && hv(B) <= Math.max(25, 0.15 * hav_(O, td[A.id])); })
        .sort(function (a, b) { return hv(a) - hv(b); });
      for (var i = 0; i < ung.length && tv.length < 4; i++) {
        var thu = tv.concat([ung[i]]), r = duong_(O, td[A.id], thu.map(function (x) { return td[x.id]; }));
        // Mỗi điểm ghé thêm chỉ được làm chuyến dài thêm ít (≥15 km, ~8% quãng đường, tối đa 30 km); cả chuyến dài thêm tối đa 50 km
        var moiDiem = Math.min(30, Math.max(15, 0.08 * dA)), tong = Math.min(50, moiDiem * 2);
        if (r.km > 0 && r.km - R.km <= moiDiem && r.km - dA <= tong) { tv = thu; R = r; }
      }
      if (!tv.length) return;
      da[A.id] = 1; tv.forEach(function (x) { da[x.id] = 1; });
      var thuTu = (R.thu.length === tv.length ? R.thu.map(function (k) { return tv[k]; }) : tv.slice().sort(function (a, b) { return km[a.id] - km[b.id]; })).concat([A]);
      nhom.push({ goc: g, ids: thuTu.map(function (x) { return x.id; }), km: Math.round(R.km), kmThem: Math.round(R.km - dA),
        kmRieng: Math.round(thuTu.reduce(function (s, x) { return s + km[x.id]; }, 0)),
        link: 'https://www.google.com/maps/dir/' + [O].concat(thuTu.map(function (x) { return td[x.id]; })).map(function (t) { return t[0] + ',' + t[1]; }).join('/') });
    });
  });
  var kq = { nhom: nhom, td: td, hong: loi, goc: goc };
  try { cache.put(khoa, JSON.stringify(kq), 1200); } catch (e) {}
  return kq;
}
function bam_(s) { return Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, s, Utilities.Charset.UTF_8)).slice(0, 22); }
function hav_(a, b) { var r = Math.PI / 180, x = Math.sin((b[0] - a[0]) * r / 2), y = Math.sin((b[1] - a[1]) * r / 2);
  return 12742 * Math.asin(Math.sqrt(x * x + Math.cos(a[0] * r) * Math.cos(b[0] * r) * y * y)); }
// Đọc toạ độ trong 1 đoạn chữ (link Google Maps hoặc trang web)
function toaDoTu_(s) {
  s = String(s || ''); try { s = decodeURIComponent(s); } catch (e) {}
  var P = [/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/, /[?&](?:q|ll|query|destination|center|daddr)=(-?\d+\.\d+)\s*,\s*\+?(-?\d+\.\d+)/, /\/(?:search|place|dir)\/(-?\d+\.\d+)\s*,\s*\+?(-?\d+\.\d+)/, /@(-?\d+\.\d+),(-?\d+\.\d+)/];
  for (var i = 0; i < P.length; i++) { var m = s.match(P[i]); if (m) { var la = +m[1], lo = +m[2]; if (la > 7 && la < 24 && lo > 101 && lo < 111) return [la, lo]; } }
  return null;
}
function toaDo_(link, dc) {
  link = String(link || '').trim(); dc = String(dc || '').trim(); if (!link && !dc) return null;
  var props = PropertiesService.getScriptProperties(), k = 'td:' + bam_(link + '|' + dc), c = props.getProperty(k);
  if (c) { if (c.charAt(0) === 'x') { if (Date.now() - +c.slice(1) < 86400000) return null; } else return c.split(',').map(Number); }
  var t = null, chu = '';
  if (/^https?:\/\//.test(link)) try {
    var u = link;
    for (var i = 0; i < 5 && !t; i++) {
      var r = UrlFetchApp.fetch(u, { followRedirects: false, muteHttpExceptions: true }), h = r.getHeaders(), loc = h.Location || h.location || '';
      t = toaDoTu_(u) || toaDoTu_(loc);
      var m = (u + ' ' + loc).match(/\/place\/([^\/@?]+)/) || (u + ' ' + loc).match(/[?&](?:q|query)=([^&]+)/); if (m) { chu = m[1].replace(/\+/g, ' '); try { chu = decodeURIComponent(chu); } catch (e) {} }
      if (t) break;
      if (loc) { u = /^https?:/.test(loc) ? loc : 'https://www.google.com' + loc; continue; }
      var body = r.getContentText().slice(0, 300000); t = toaDoTu_(body); break;
    }
  } catch (e) {}
  if (!t && chu) t = maHoa_(chu);
  if (!t && dc && !/tự lấy/i.test(dc)) t = maHoa_(dc + ', Việt Nam');
  props.setProperty(k, t ? t.join(',') : 'x' + Date.now());
  return t;
}
function maHoa_(chu) {
  try { var g = Maps.newGeocoder().setRegion('vn').setLanguage('vi').geocode(String(chu)); if (g.status === 'OK' && g.results.length) { var l = g.results[0].geometry.location; return [l.lat, l.lng]; } } catch (e) {}
  return null;
}
// Quãng đường bộ O → (các điểm ghé, tự xếp thứ tự tốt nhất) → D. Trả km và thứ tự ghé
function duong_(O, D, W) {
  var f = function (t) { return t[0].toFixed(4) + ',' + t[1].toFixed(4); };
  var c = CacheService.getScriptCache(), props = PropertiesService.getScriptProperties();
  var k = 'kd:' + bam_([f(O), f(D)].concat(W.map(f).sort()).join('|')), v = c.get(k) || (W.length ? null : props.getProperty(k));
  if (v) { var o = JSON.parse(v); if (!W.length || o.thu.length === W.length) return o; }
  var kq = { km: 0, thu: [] };
  try {
    var df = Maps.newDirectionFinder().setOrigin(O[0], O[1]).setDestination(D[0], D[1]).setMode(Maps.DirectionFinder.Mode.DRIVING);
    W.forEach(function (w) { df.addWaypoint(w[0], w[1]); }); if (W.length > 1) df.setOptimizeWaypoints(true);
    var r = df.getDirections();
    if (r.status === 'OK' && r.routes.length) {
      kq.km = r.routes[0].legs.reduce(function (s, l) { return s + l.distance.value; }, 0) / 1000;
      kq.thu = r.routes[0].waypoint_order || W.map(function (x, i) { return i; });
    }
  } catch (e) {}
  if (!kq.km) kq.km = (hav_(O, W[0] || D) + W.reduce(function (s, w, i) { return s + hav_(w, W[i + 1] || D); }, 0)) * 1.3, kq.thu = W.map(function (x, i) { return i; }), kq.uoc = 1;
  var j = JSON.stringify(kq); try { c.put(k, j, 21600); if (!W.length && !kq.uoc) props.setProperty(k, j); } catch (e) {}
  return kq;
}

