# Vá trang Tạo đơn (tao-don.html): nút 🚚 chuyển đơn sang trang Triển khai. python3 va_don.py <vào> <ra>
import sys,re
s=open(sys.argv[1],encoding='utf-8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
# kiểu chữ, nút
r(".hist{list-style:none;margin:0;padding:0;max-height:260px;overflow:auto}",".hist{list-style:none;margin:0;padding:0;max-height:420px;overflow:auto}")
r(".hist li{display:flex;justify-content:space-between;gap:8px;",".hist li{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;")
r(".hist .bt{display:flex;gap:6px;flex:none}",""".hist .bt{display:flex;gap:6px;flex:1 1 100%}
.hist .bt [data-tk]{flex:1}
.btn.tk{background:#00804a;border-color:#00804a;color:#fff}
.btn.tk.roi{background:transparent;color:#00693c}
.nhac{font-size:14px;background:#fff3cd;color:#5c4400;border-radius:8px;padding:6px 10px;margin:-4px 0 12px}""")
# nút 🚚 luôn hiện sẵn, bấm là tự lưu đơn rồi mới chuyển (sale quên lưu cũng không mất)
r("""          <button type="button" class="btn ghost" id="share" hidden>Gửi qua Zalo / Telegram…</button>
""","""          <button type="button" class="btn tk" id="trienkhai">🚚 Triển khai đơn này</button>
          <button type="button" class="btn ghost" id="share" hidden>Gửi qua Zalo / Telegram…</button>
""")
# nhắc ngày giao sớm hơn ngày lập đơn
r("""          <div class="f"><label for="ngay">Ngày lập đơn</label><input id="ngay" type="date"></div>
        </div>
""","""          <div class="f"><label for="ngay">Ngày lập đơn</label><input id="ngay" type="date"></div>
        </div>
        <div class="nhac" id="tgNhac" role="status" hidden></div>
""")
m=re.search(r"function renderSheet\(\) \{\n",s);assert m
s=s[:m.end()]+"  nhacNgay();\n"+s[m.end():]
r("    say(`Đã lưu \"${ten}\" và tải ${name}.`);","    say(`Đã lưu \"${ten}\" và tải ${name}. ${nhacNgay() ? 'Xem lại ngày giao trước khi gửi khách.' : 'Khách chốt thì bấm 🚚 Triển khai đơn này.'}`);")
r("  daXoa = []; $('xbox').hidden = true;\n  renderHist();\n  return list[0].ten;","  daXoa = []; $('xbox').hidden = true;\n  donVua = id; donVuaLa = JSON.stringify(readForm());\n  renderHist();\n  return list[0].ten;")
r("  const list = orders();\n  const ds = {};","  const list = orders(), tk = daTK(); tkCu = localStorage.getItem('tk-tu-don') || '';\n  const ds = {};")
r("""    <span class="bt"><button type="button" class="btn ghost sm" data-open=""","""    <span class="bt"><button type="button" class="btn tk sm${tk[o.id] ? ' roi' : ''}" data-tk="${esc(o.id)}">${tk[o.id] ? '✅ Đã triển khai' : '🚚 Triển khai'}</button><button type="button" class="btn ghost sm" data-open=""")
r("  if (e.target.dataset.del) { xoaDon([e.target.dataset.del]); return; }","  if (e.target.dataset.del) { xoaDon([e.target.dataset.del]); return; }\n  if (e.target.dataset.tk) { trienKhai(e.target.dataset.tk); return; }")
r("if (o) { load(o); scrollTo({ top: 0, behavior: 'smooth' }); }","if (o) { load(o); donVua = o.id; donVuaLa = JSON.stringify(readForm()); scrollTo({ top: 0, behavior: 'smooth' }); }")
r("/* ---- Xóa đơn đã lưu ---- */","""/* ---- Chuyển đơn đã lưu sang trang Triển khai đơn hàng ---- */
let donVua = '', donVuaLa = ''; // đơn vừa lưu (hoặc vừa mở lại) và nội dung form lúc đó: chưa sửa gì thì khỏi lưu thêm bản nữa
// { id tờ đơn: { id: mã đơn bên Triển khai, at } }, trang Triển khai ghi khi đơn đã lên thật
function daTK() { try { return JSON.parse(localStorage.getItem('tk-tu-don') || '{}') || {}; } catch (e) { return {}; } }
// Chỉ chuyển phần cần để giao hàng, KHÔNG chuyển đơn giá, tổng tiền, tạm ứng (chỉ có cước xe). Điều khoản thì chỉ lấy câu sale đã sửa khác mẫu, bỏ câu nói về tiền
function goiTK(o) {
  const h = seri(o), goc = CT(h).terms, dk = [];
  for (const k of ['g1', 'gd', 'g2', 'g4', 'g5']) {
    const v = ((k === 'g1' ? fixG1((o.terms || {}).g1 || '', h) : (o.terms || {})[k]) || '').trim();
    if (!v || v === goc[k]) continue;
    const cat = t => t.split(/\\s+-\\s+|,\\s*|\\.\\s+/).map(x => x.replace(/[().]/g, '').trim()).filter(Boolean), cu = cat(goc[k]);
    const moi = cat(v).filter(x => !cu.includes(x) && !/\\{VC\\}|\\{HA\\}|thanh toán|tạm ứng|đặt cọc|công nợ|hiệu lực|\\bVAT\\b|thuế|\\d\\s*(đ|vnđ|vnd|k|ngàn|nghìn|triệu|tr)(?![a-zà-ỹ])|\\d{1,3}\\.\\d{3}/i.test(x));
    if (moi.length) dk.push(moi.join(', '));
  }
  return { id: /^cu\\d+$/.test(o.id) ? '' : o.id, so: o.so, ma: o.ma, ngay: o.ngay, sale: o.sale, kh: o.kh, sdt: o.sdt, diadiem: o.diadiem, tg: o.tg,
    items: o.items.filter(x => x.ten || x.sl).map(x => ({ ten: x.ten, qc: x.qc, vien: x.vien, dvt: x.dvt, sl: x.sl, ...(/cước|vận chuyển|tiền xe/i.test(x.ten) || /chuyến/i.test(x.dvt) ? { gia: num(x.gia) } : {}) })),
    cuoc: o.cuoc || 0, ha: !!o.ha, vc: o.vc !== false, dk };
}
function trienKhai(id) {
  const o = orders().find(x => x.id === id); if (!o) return;
  moTK(btoa(unescape(encodeURIComponent(JSON.stringify(goiTK(o))))).replace(/\\+/g, '-').replace(/\\//g, '_').replace(/=+$/, ''));
}
// Điện thoại: mở ngay tại chỗ, xong thì bấm quay lại. Máy tính: mở tab mới để giữ nguyên trang này
function moTK(s) {
  const url = new URL('trien-khai.html#nhan=' + s, location.href).href;
  if (matchMedia('(pointer:coarse)').matches || !window.open(url, '_blank')) top.location.href = url;
}
$('trienkhai').onclick = () => {
  const o = readForm(), err = validate(o);
  if (err) { say(err); return; }
  if (!donVua || donVuaLa !== JSON.stringify(o) || !orders().some(x => x.id === donVua)) {
    try { say(`Đã lưu "${saveOrder(o)}" và chuyển sang trang Triển khai.`); }
    catch (e) { say('Lỗi khi lưu đơn: ' + e.message); return; }
  }
  trienKhai(donVua);
};
// Quay lại từ trang Triển khai: cập nhật dấu ✅. Chỉ vẽ lại khi có thay đổi, để không mất lần bấm đang dở
let tkCu = '';
for (const s of ['pageshow', 'storage', 'visibilitychange']) (s === 'visibilitychange' ? document : window).addEventListener(s, () => { if ((localStorage.getItem('tk-tu-don') || '') !== tkCu) renderHist(); });
/* Ngày giao sớm hơn ngày lập đơn thường là gõ nhầm năm: chỉ nhắc, không chặn */
function nhacNgay() {
  const m = /^\\s*(\\d{1,2})\\s*[\\/.-]\\s*(\\d{1,2})\\s*[\\/.-]\\s*(\\d{4}|\\d{2})(?!\\d)/.exec($('tg').value), p = x => x.padStart(2, '0');
  const g = m ? `${m[3].length === 2 ? '20' + m[3] : m[3]}-${p(m[2])}-${p(m[1])}` : '', sai = !!g && !!$('ngay').value && g < $('ngay').value;
  $('tgNhac').hidden = !sai;
  if (sai) $('tgNhac').textContent = `Ngày giao ${m[0].trim()} sớm hơn ngày lập đơn ${$('ngay').value.split('-').reverse().join('/')}. Coi chừng gõ nhầm năm.`;
  return sai;
}

/* ---- Xóa đơn đã lưu ---- */""")
open(sys.argv[2],'w',encoding='utf-8').write(s)
open(sys.argv[2].replace('.html','.js'),'w',encoding='utf-8').write(re.findall(r'<script>(.*?)</script>',s,re.S)[-1])
print('đã vá trang Tạo đơn',len(s))
