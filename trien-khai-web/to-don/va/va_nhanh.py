# Trang Tạo đơn mở nhanh: logo / dấu của mẫu nào dùng mới tải, bộ xuất file tải ngầm sau. python3 va_nhanh.py <vào> <ra>
import sys,re
s=open(sys.argv[1],encoding='utf-8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:110]);s=s.replace(a,b)
r('''<script src="assets/anh.js"></script>
<script src="assets/anh-maika.js"></script>
<script src="assets/anh-thachphat.js"></script>
<script src="vendor/html2canvas.min.js"></script>
<script src="vendor/jspdf.umd.min.js"></script>
''','')
m=re.search(r'<link href="(https://fonts[^"]+)" rel="stylesheet">',s);assert m
s=s.replace(m[0],m[0][:-1]+''' media="print" onload="this.media='all'" onerror="this.dataset.hong=1" id="phong">''')
r("const IMG = () => mau === 'tp' ? ANH_TP : ho === 'mk' ? ANH_MK : ANH;","""/* Logo, mã QR, dấu nặng gần 1 MB: chỉ tải của mẫu đang dùng. Ảnh giữ dạng blob để gõ chữ không phải dựng lại cả trăm KB mỗi phím */
const TEP = {}, napJs = u => TEP[u] = TEP[u] || new Promise((ok, hong) => { const e = document.createElement('script'); e.src = u; e.onload = ok; e.onerror = () => { delete TEP[u]; e.remove(); hong(new Error('mạng yếu, chưa tải được đủ phần để làm file. Bấm lại giúp nhé')); }; document.head.append(e); });
const TRONG = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', CHUA = { logo: TRONG, qr: TRONG, dau: TRONG }, ANHS = {};
const boAnh = () => mau === 'tp' ? ['assets/anh-thachphat.js', () => ANH_TP] : ho === 'mk' ? ['assets/anh-maika.js', () => ANH_MK] : ['assets/anh.js', () => ANH];
function doiBlob(u) { const [d, b] = u.split(','), t = atob(b), a = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) a[i] = t.charCodeAt(i); return URL.createObjectURL(new Blob([a], { type: /data:([^;]+)/.exec(d)[1] })); }
const napAnh = () => { const [u, lay] = boAnh(); return napJs(u).then(() => { if (!ANHS[u]) { const A = lay(), M = {}; for (const k in A) M[k] = doiBlob(A[k]); ANHS[u] = M; } return ANHS[u]; }); };
let chup = false; // lúc chụp file dùng ảnh gốc y như trước nay
const IMG = () => { const [u, lay] = boAnh(); if (chup && ANHS[u]) return lay(); if (ANHS[u]) return ANHS[u]; napAnh().then(() => renderSheet(), () => {}); return CHUA; };""")
r("""async function capture() {
  await document.fonts.ready;
""","""const napXuat = () => Promise.all([napJs('vendor/html2canvas.min.js'), napJs('vendor/jspdf.umd.min.js')]);
// Phông chữ của tờ đơn tải sau khi trang đã hiện: trước khi chụp phải chờ có đủ (tối đa 6 giây, như khi mạng chặn phông thì dùng phông máy)
const napPhong = () => { const l = $('phong'); return Promise.race([new Promise(r => setTimeout(r, 6000)), new Promise(r => { if (l.media === 'all' || l.dataset.hong) r(); else { l.addEventListener('load', r); l.addEventListener('error', r); } })
  .then(() => Promise.all(['400', '700', 'italic 400', 'italic 700'].map(k => document.fonts.load(k + ' 16px Tinos', 'Đơn đặt hàng ưỡẾ').catch(() => {})))).then(() => document.fonts.ready)]); };
async function capture() {
  await Promise.all([napXuat(), napAnh(), napPhong()]);
  chup = true; renderSheet();
  try {
  await Promise.all([].map.call($('sheet').querySelectorAll('img'), i => i.decode().catch(() => {})));
""")
r("document.fonts.ready.then(fitPreview);","document.fonts.ready.then(fitPreview);\ndocument.fonts.addEventListener('loadingdone', fitPreview);\n// Trang đã dùng được rồi mới tải ngầm bộ xuất file, để lúc bấm tải không phải chờ\naddEventListener('load', () => setTimeout(() => napXuat().catch(() => {}), 1200));")
r("""doc.getElementById('pvin').style.transform = 'none'; }
  });
}""","""doc.getElementById('pvin').style.transform = 'none'; }
  });
  } finally { chup = false; renderSheet(); }
}""")
r("  return html2canvas($('sheet'), {","  return await html2canvas($('sheet'), {")
open(sys.argv[2],'w',encoding='utf-8').write(s)
