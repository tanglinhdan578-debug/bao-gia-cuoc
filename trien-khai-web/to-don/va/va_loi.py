# Tự ghi lỗi: trang nhớ lỗi trong máy, rồi nhờ cầu nối (bản 13) ghi vào trang "Lỗi web" của file MẪU.
# python3 va_loi.py trang <vào> <ra>   (trien-khai) | le <vào> <ra> (index, tao-don) | cau <Code.gs vào> <ra>
import sys,re
k,vao,ra=sys.argv[1:];s=open(vao,encoding='utf-8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:120]);s=s.replace(a,b)
# Chỉ giữ lời báo lỗi, dòng mã, tên trang. Dãy từ 9 số trở lên (số điện thoại, mã) bị che
GHI="""<script>/* Nhớ lỗi trong máy để trang Triển khai gửi về cho người làm web. Không ghi dữ liệu khách */
window.ghiLoi=function(m,d){try{m=String(m||'').replace(/\\d(?:[ .]?\\d){8,}/g,'…').slice(0,300);if(!m||/ResizeObserver|^Script error/.test(m))return;
var K='tk-loi',n=new Date().toDateString(),t=(location.pathname.split('/').pop()||'index.html')+(d?' @'+d:''),L=JSON.parse(localStorage.getItem(K)||'[]').filter(function(x){return x&&(x.n===n||!x.g)}).slice(-25),c=L.filter(function(x){return x.m===m&&x.t===t&&x.n===n})[0];
if(c)c.s++;else L.push({m:m,t:t,n:n,s:1,at:Date.now()});localStorage.setItem(K,JSON.stringify(L))}catch(x){}};
addEventListener('error',function(e){if(e.message)ghiLoi(e.message,(e.lineno||0)+':'+(e.colno||0))});
addEventListener('unhandledrejection',function(e){var x=e.reason;if(x&&x.name==='AbortError')return;ghiLoi('Ngầm: '+(x&&x.message||x))});</script>
"""
if k in('trang','le'):
    i=s.index('<meta charset="utf-8">')+len('<meta charset="utf-8">\n') if '<meta charset="utf-8">\n' in s else None
    assert i;s=s[:i]+GHI+s[i:]
if k=='le' and 'napXuat' in s:
    r("catch (e) { console.error(e); say('Lỗi khi tạo file: ' + e.message); }","catch (e) { console.error(e); ghiLoi('Xuất file: ' + e.message); say('Lỗi khi tạo file: ' + e.message); }")
if k=='trang':
    r("googleLuuAnh=!!j.luuAnh;\n","googleLuuAnh=!!j.luuAnh;if(doc&&j.loiWeb)setTimeout(guiLoi,3000);if(doc&&Date.now()-bd>12000)ghiLoi('Google trả danh sách chậm trên 12 giây');\n")
    r("// Gọi thẳng, chờ Google trả lời","""// Gửi các lỗi máy này đã nhớ về trang "Lỗi web" (chạy ngầm, hỏng thì để lần sau, không báo gì cho người dùng)
let dangLoi=false;
function guiLoi(){if(dangLoi||!MA||document.hidden||hop.length||hang.length)return;let L;try{L=JSON.parse(localStorage.getItem('tk-loi')||'[]')}catch(e){return}
  const M=L.filter(x=>x&&!x.g);if(!M.length)return;dangLoi=true;
  cauNoi({a:'loi',ds:M.map(x=>[x.at,x.t,x.m,x.s]),ai:USER.ten,ban:BAN,may:(navigator.userAgent.match(/\\(([^)]*)\\)/)||[])[1]||''}).then(()=>{const X=JSON.parse(localStorage.getItem('tk-loi')||'[]');X.forEach(x=>{if(M.some(y=>y.m===x.m&&y.t===x.t&&y.n===x.n))x.g=1});localStorage.setItem('tk-loi',JSON.stringify(X))}).catch(()=>{}).then(()=>{setTimeout(()=>{dangLoi=false},60e3)})}
// Gọi thẳng, chờ Google trả lời""")
    r("if(loiTam(m)){hoan();break}","if(loiTam(m)){if(e.loi===4)ghiLoi('Lưu đơn thử 5 lần chưa được: '+m);hoan();break}")
    r("baoVuong('⚠️ CHƯA LƯU được thao tác đơn '","ghiLoi('CHƯA LƯU đơn '+(e.id||e.don.id)+': '+m);baoVuong('⚠️ CHƯA LƯU được thao tác đơn '")
    r("else{j.tt='loi';veHang()}}","else{ghiLoi('Gửi ảnh hỏng: '+(err&&err.message||err));j.tt='loi';veHang()}}")
    r("catch(err){tdVe();toast('Chưa đọc được ảnh: '","catch(err){tdVe();ghiLoi('Đọc ảnh đơn: '+(err&&err.message||err));toast('Chưa đọc được ảnh: '")
    r("const BAN='2027-01-01e'","const BAN='2027-01-01f'")
if k=='cau':
    r("function doPost(e) { return out_(run_(JSON.parse(e.postData.contents))); }","""function doPost(e) {
  var p = JSON.parse(e.postData.contents);
  try { return out_(run_(p)); }
  catch (x) { // cầu nối tự hỏng: ghi lại rồi vẫn báo về trang như trước
    try { ghiLoi_([[Date.now(), 'cầu nối', (p.a || '') + ' ' + (p.id || (p.don || {}).id || '') + ': ' + (x && x.message || x), 1]], '', '13', ''); } catch (y) {}
    throw x;
  }
}""")
    r("  // Chỉ lúc GHI mới cần khoá","  if (p.a === 'loi') { ghiLoi_(p.ds || [], p.ai, p.ban, p.may); return { ok: 1 }; }\n  // Chỉ lúc GHI mới cần khoá")
    r("luuAnh: 1 };","luuAnh: 1, loiWeb: 1 };")
    r("function homNay_() {","""// Trang "Lỗi web" trong file MẪU: lỗi các máy gặp, để người làm web xem và sửa. Giữ khoảng 400 dòng gần nhất
function ghiLoi_(ds, ai, ban, may) {
  var ss = SpreadsheetApp.openById(MAU_ID), sh = ss.getSheetByName('Lỗi web');
  if (!sh) { sh = ss.insertSheet('Lỗi web', ss.getSheets().length); sh.appendRow(['Lúc', 'Trang', 'Lỗi', 'Số lần', 'Ai', 'Bản web', 'Máy']); }
  var chu = function (x) { x = String(x || '').slice(0, 300); while (x && '=+-@'.indexOf(x.charAt(0)) >= 0) x = x.slice(1); return x; };
  ds.slice(0, 25).forEach(function (x) { sh.appendRow([new Date(+x[0] || Date.now()), chu(x[1]), chu(x[2]), +x[3] || 1, chu(ai), chu(ban), chu(may)]); });
  if (sh.getLastRow() > 600) sh.deleteRows(2, 200);
}

function homNay_() {""")
open(ra,'w',encoding='utf-8').write(s)
