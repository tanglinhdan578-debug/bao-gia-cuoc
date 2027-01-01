# Đợt 1: khung đơn gọn, ngày khách cần, gửi duyệt luôn, chọn sẵn Kho/Xưởng, việc của Kho lên đầu,
# sửa hàng tại chỗ, chép tin tài xế, nhãn thiếu ảnh, chọn nhiều đơn.
# Chạy: python3 dot1.py <file gốc> <file ra>
import sys
s = open(sys.argv[1], encoding='utf-8').read()

def r(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, (c, a[:110])
    s = s.replace(a, b)

def khoi(dau, cuoi, moi):
    """Thay đoạn từ `dau` tới ngay trước `cuoi`."""
    global s
    assert s.count(dau) == 1, (s.count(dau), dau[:90])
    i = s.index(dau)
    j = s.index(cuoi, i + len(dau))
    s = s[:i] + moi + s[j:]

# ====================================================================== CSS
r('''@media(max-width:600px){table{font-size:13px}.form{padding:16px}}
</style>''', '''@media(max-width:600px){table{font-size:13px}.form{padding:16px}}
/* ---------- Khung đơn gọn ---------- */
header{padding-top:12px}.dauTrang{display:flex;justify-content:space-between;align-items:center;padding-bottom:8px}.dauTrang h1{font-size:28px;line-height:1.2}
.me{margin:0;color:#fff;white-space:nowrap}.me button{margin-left:8px;min-height:44px!important}
#bang{margin:0 0 6px}.bg-canh{margin:0 0 4px}.bg-th>summary{color:#fff;font-size:14px;font-weight:500;padding:11px 0;list-style:none}.bg-th>summary::-webkit-details-marker{display:none}.bg-th>summary::after{content:" ▾"}.bg-th[open]>summary::after{content:" ▴"}.bg-th .bg-tt{padding-bottom:8px}
main.wrap{padding-top:16px}.bar{margin-bottom:12px}.bt{display:flex;align-items:center}.bt h2{margin-right:6px}.bar p{margin-bottom:4px}
.chan{font-size:12px;color:var(--mute);padding-bottom:24px}
.card .top{flex-wrap:wrap;padding:12px 14px 8px;border-bottom:0;gap:6px}.card .top .ten{flex:1 1 190px;display:flex;align-items:flex-start}
.tags{display:flex;flex-wrap:wrap;margin:-2px}.tags .tag{margin:2px}.tag.cam{background:#fff1e0;color:#b45309}
.card .body{padding:2px 14px 10px;gap:8px;flex:1 0 auto;align-content:start}
.dai{padding:9px 14px;background:var(--stbg);color:var(--warn);font-weight:600;font-size:15px;overflow-wrap:anywhere}.dai.ok{background:var(--mist);color:var(--gd)}.dai span{font-weight:400}
.hh{list-style:none;margin:0;padding:0;display:grid;gap:4px}.hh li{display:flex;justify-content:space-between;align-items:center;padding:7px 10px;border-radius:8px;background:#f3f5f4;border-left:4px solid #c9d1cd}.hh li.xg{background:#fff1e0;border-left-color:#f57c00}.hh li.kg{background:#e6f0ff;border-left-color:#1565c0}
.hh b{font-weight:600;overflow-wrap:anywhere}.hh small{display:block;color:var(--mute);font-size:13px;line-height:1.4}.hh .sl{flex:none;max-width:45%;text-align:right;font-weight:700;font-size:17px;line-height:1.3;padding-left:12px}.hh .sl small{font-weight:400}.hhT{font-size:13px;color:var(--mute);text-align:right}
.nhanh{display:grid;gap:3px;font-size:15px;overflow-wrap:anywhere}.nhanh a{display:inline-block;padding:4px 0}
.gcn{background:#fffbe6;border-radius:8px;padding:0 10px;font-size:15px}.gcn>summary,div.gcn{padding:8px 0;min-height:0;font-weight:500;color:var(--ink);white-space:pre-wrap;overflow-wrap:anywhere;list-style:none}div.gcn{padding:8px 10px}.gcn>summary::-webkit-details-marker{display:none}.gcn>summary i{font-style:normal;color:var(--gd);font-weight:600;white-space:nowrap}.gcn.trong{background:none;padding:0}.gcn.trong>summary{padding:4px 0}.gcn button{margin:6px 0 10px}
details.ct>summary,details.them>summary{min-height:44px;padding:10px 0;color:var(--mute);font-weight:500;font-size:15px;list-style:none}details.ct>summary::-webkit-details-marker,details.them>summary::-webkit-details-marker{display:none}details.ct>summary::after,details.them>summary::after{content:" ▾"}details.ct[open]>summary::after,details.them[open]>summary::after{content:" ▴"}details.ct{border-top:1px dashed var(--line)}details.ct[open]>summary,details.them[open]>summary{margin-bottom:0}details.ct .log{margin-top:10px}details.ct .act{background:none;padding:10px 0 0}
.act{padding:12px 14px;gap:10px}details.them{border-top:1px solid #d5e8de;margin-bottom:-8px}.themBox{display:grid;gap:10px;padding-bottom:12px}.themBox>button{width:100%}
button.chinh{width:100%;min-height:50px;font-size:17px;padding:6px 12px}.act>button:not(.pri),.xeBox>button:not(.pri){width:100%;color:var(--gd);font-weight:600}
.dongXong{color:var(--gd);font-weight:600;font-size:15px}
.pick{grid-template-columns:minmax(0,1fr) 148px;align-items:center}.pick [data-xw]{grid-column:1/-1}.pick .seg{flex-wrap:nowrap}.pick.doan{background:#fff8d6;border-color:#e0b400}.pn>b{display:block;overflow-wrap:anywhere}.pn span b{color:var(--ink);font-weight:600}.doanHd{background:#fff8d6;color:#6b4b00;border-radius:6px;padding:1px 6px;font-weight:600}
.ngayDs .r{grid-template-columns:minmax(0,1fr);gap:4px}.nn{display:flex}.nn button{flex:none;padding:0 12px;margin-right:6px;font-size:15px}.nn button.on{background:var(--g);border-color:var(--g);color:#fff}.nn input{flex:1;padding:10px 8px}
.hai{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}details.nho>summary{font-size:14px;font-weight:500;min-height:36px}
.nhomCho{grid-column:1/-1}.nhomCho>summary{padding:12px 14px;min-height:44px;border:1px dashed var(--line);border-radius:12px;color:var(--mute)}.nhomCho .list{margin-top:10px}
.ck{flex:none;margin:-8px 2px -8px -12px;padding:10px 12px;min-width:44px;min-height:44px;cursor:pointer}.ck input{width:24px;height:24px;min-height:0;margin:0;display:block;accent-color:var(--g)}.card.daChon{border-color:var(--g);box-shadow:0 0 0 2px var(--g)}
#day{position:fixed;left:0;right:0;bottom:0;z-index:8}#hangAnh{position:static;display:block;width:100%}#thanhChon{background:#0b0b10;color:#fff;padding:10px 16px 14px}#thanhChon[hidden]{display:none}#thanhChon .tc1{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-weight:600}#thanhChon .tc1 button{color:#fff;text-decoration:underline;min-height:36px}
body.coChon{padding-bottom:130px}body.coChon .toast{bottom:136px}
#xemLai{align-items:stretch;padding:12px}.xl{display:flex;flex-direction:column;max-width:560px;margin:auto;max-height:100%;padding:0;overflow:hidden}.xl .cuon{overflow-y:auto;-webkit-overflow-scrolling:touch;padding:18px 18px 12px;display:grid;gap:10px;align-content:start}.xl .xlNut{padding:12px 18px 16px;display:grid;gap:8px;border-top:1px solid var(--line);background:var(--mist)}.xlThieu{background:#fff8d6;color:#6b4b00;border-radius:8px;padding:8px 10px;font-size:15px}
#f.suaHang .chiTao,#f.suaHang .chiGiao.dcMap{display:none}#f:not(.suaHang) .chiSuaHang{display:none}.noiSua{grid-column:1/-1;display:grid;gap:6px}.noiSua .seg{max-width:260px}
@media(max-width:760px){.dauTrang h1{font-size:20px}.bar{display:block}.search{max-width:none;margin-top:6px}.bar h2{font-size:22px}}
</style>''')

# ====================================================================== Đầu trang
khoi('''    <h1>Triển khai đơn hàng</h1>
    <p class="sub" hidden>''', '''    <div id="bang" aria-label="Tổng hợp"></div>''', '''    <div class="dauTrang"><h1>Triển khai đơn hàng</h1>
      <div class="me"><span id="banLa">Bạn là: </span><b id="meTen"></b><input id="me" type="hidden"><button type="button" class="link" id="doiNguoi" style="color:#fff;text-decoration:underline">Đổi người</button></div></div>
''')
r('''    <div id="list" class="list"></div>
  </section>
</main>
''', '''    <div id="list" class="list"></div>
  </section>
</main>
<footer class="wrap chan"><span id="tgst"></span></footer>
<div id="day"><div id="thanhChon" hidden></div></div>
''')
r("v.style.cssText='font-size:11px;opacity:.7;color:#fff;margin-top:2px';v.textContent='Bản web: '+BAN", "v.textContent='Bản web: '+BAN")
r('''    <div class="bar"><div><h2 id="l-title"></h2><p id="l-desc"></p></div>
''', '''    <div class="bar"><div><div class="bt"><h2 id="l-title"></h2><button type="button" class="link" id="l-hd">Hướng dẫn</button></div><p id="l-desc" hidden></p></div>
''')

# ====================================================================== Form tạo đơn
r('<p>Điền thông tin đơn đã chốt, bấm chuyển để gửi Trưởng Phòng Văn duyệt.</p>', '<p id="f-desc">Điền xong, bấm kiểm tra lại rồi gửi Trưởng phòng duyệt.</p>')
r('''      <fieldset>
        <legend>Sale phụ trách</legend>''', '''      <fieldset class="chiTao">
        <legend>Sale phụ trách</legend>''')
r('''      <fieldset>
        <legend>Khách hàng</legend>''', '''      <fieldset class="chiTao">
        <legend>Khách hàng</legend>''')
r('''          <div style="grid-column:1/-1"><label>Cách nhận hàng *</label>''', '''          <div style="grid-column:1/-1" class="chiTao"><label>Cách nhận hàng *</label>''')
r('''          <div style="grid-column:1/-1" class="chiGiao"><label for="dc">''', '''          <div style="grid-column:1/-1" class="chiTao"><label>Ngày khách cần hàng</label>
            <div class="seg" id="canSeg"><label><input type="radio" name="can" value="0"><span>Hôm nay</span></label><label><input type="radio" name="can" value="1"><span>Mai</span></label><label><input type="radio" name="can" value="d"><span>Chọn ngày</span></label><label style="flex-basis:100%"><input type="radio" name="can" value="som"><span>Càng sớm càng tốt</span></label></div>
            <input type="date" id="can" hidden style="margin-top:6px" aria-label="Ngày khách cần hàng"></div>
          <div style="grid-column:1/-1" class="chiGiao dcMap"><label for="dc">''')
r('''          <div style="grid-column:1/-1" class="chiGiao"><label for="map">''', '''          <div style="grid-column:1/-1" class="chiGiao dcMap"><label for="map">''')
r('''          <div style="grid-column:1/-1"><label for="gc">Ghi chú</label><textarea id="gc" rows="2"></textarea></div>
''', '''          <div style="grid-column:1/-1"><label for="gc">Ghi chú</label><textarea id="gc" rows="2"></textarea></div>
          <div style="grid-column:1/-1" class="chiSuaHang"><label for="lyHang">Vì sao đổi hàng? (không bắt buộc)</label><input id="lyHang" placeholder="Vd: khách lấy thêm keo"></div>
''')
r('''<div id="dlg" class="ov" hidden>''', '''<div id="xemLai" class="ov" hidden><div class="dlg xl" role="dialog" aria-label="Kiểm tra lại đơn"><div class="cuon"><h2 style="font-size:22px">Kiểm tra lại đơn</h2><div id="xlNd" style="display:grid;gap:10px"></div></div>
  <div class="xlNut"><button type="button" class="pri chinh" id="xlGui">🚀 Gửi duyệt luôn</button><button type="button" id="xlLuu">Để ở 1b, gửi sau</button><button type="button" class="link" id="xlSua">← Quay lại sửa</button></div></div></div>
<div id="dlg" class="ov" hidden>''')

# ====================================================================== Hướng dẫn từng bước
r('Book xe: điền biển số, tài xế và cước thực tế. Đơn cần nhiều xe (mỗi điểm bốc 1 xe): bấm "+ Thêm xe" và chọn mỗi xe bốc ở đâu.', 'Bấm "Chép tin gửi tài xế" để dán vào Zalo. Có xe thì điền biển số và cước thực tế. Đơn cần nhiều xe (mỗi điểm bốc 1 xe): mở "Thao tác khác", bấm "+ Thêm xe" và chọn mỗi xe bốc ở đâu.')
r('Khi giao tới tay khách: thêm ảnh hàng đã giao rồi bấm xác nhận đã giao xong.', 'Khi giao tới tay khách: thêm ảnh hàng đã giao rồi bấm xác nhận đã giao xong. Nhiều đơn cùng lúc: đánh dấu ô vuông ở từng đơn rồi bấm xác nhận 1 lần.')
r('Quá 1 ngày chưa bấm, nhóm Sale sẽ nhận tin nhắc.', 'Quá 1 ngày chưa bấm, nhóm Sale sẽ nhận tin nhắc. Nhiều đơn cùng lúc: đánh dấu ô vuông ở từng đơn rồi bấm xác nhận 1 lần.')

# ====================================================================== Hàng đợi lưu: chọn nhiều đơn + đổi hàng giữa chừng
r("let gocDs=[],hop=[],hopTg=[],phien=0,hopChay=false,hopTgChay=false,hopHen=0,giuSan=false,giuNhom='';", "let gocDs=[],hop=[],hopTg=[],phien=0,hopChay=false,hopTgChay=false,hopHen=0,giuSan=false,giuNhom='',giuLe=false; // giuLe: bấm nhiều đơn 1 lần, mỗi đơn lưu độc lập")
r("e.g=giuNhom;if(fn==='patch'&&b.status)e.tu=find(a).status; // bước lúc bấm", "e.g=giuNhom;if(giuLe)e.le=1;if(fn==='patch'){const c=find(a);if(b.status)e.tu=c.status;if((b.soan||b.xuat||b.xuatDiem||b.xes)&&!b.hangSu)e.hs=(c.hangSu||[]).length} // bước lúc bấm, hàng lúc bấm")
r("if(e.loi&&e.tu)try{", "if(e.loi&&(e.tu||e.hs!=null))try{")
r("const s0=e.tu&&gocDs.find(x=>x.id===e.id||x.goc===e.id);", "const s0=(e.tu||e.hs!=null)&&gocDs.find(x=>x.id===e.id||x.goc===e.id);")
r("hop.push(e);catHop();veLai();if(giuSan)apiCham('list').catch(()=>{});", "hop.push(e);catHop();veLai();if(giuSan&&hop.filter(x=>x.g===giuNhom).length===1)apiCham('list').catch(()=>{});")
r('''    if(s0&&s0.status!==e.tu&&s0.status!==e.sua.status){boNhom[e.g]=1;hop=hop.filter(x=>x!==e&&x.g!==e.g);hopTg=hopTg.filter(x=>x.g!==e.g);catHop();veLai();
      toast(`⚠️ Đơn ${e.id} vừa được người khác chuyển sang "${TEN_BUOC[s0.status]||s0.status}" nên thao tác của bạn không được lưu. Xem lại đơn nhé.`,9000);continue}''',
'''    const cung=x=>x.g===e.g&&(!e.le||(x.id||(x.b||{}).id)===e.id),doiHg=s0&&e.hs!=null&&(s0.hangSu||[]).length!==e.hs; // cung: thao tác / tin đi chung với e. Chọn nhiều đơn thì chỉ bỏ đúng đơn bị vướng
    if(s0&&(doiHg||e.tu&&s0.status!==e.tu&&s0.status!==e.sua.status)){if(!e.le)boNhom[e.g]=1;hop=hop.filter(x=>x!==e&&!cung(x));hopTg=hopTg.filter(x=>!cung(x));catHop();veLai();
      toast(doiHg?`⚠️ Đơn ${e.id} vừa được đổi hàng nên xác nhận của bạn chưa được lưu. Xem lại danh sách hàng rồi xác nhận lại nhé.`:`⚠️ Đơn ${e.id} vừa được người khác chuyển sang "${TEN_BUOC[s0.status]||s0.status}" nên thao tác của bạn không được lưu. Xem lại đơn nhé.`,9000);continue}''')
r("boNhom[e.g]=1;hop.splice(hop.indexOf(e),1);hopTg=hopTg.filter(x=>x.g!==e.g||x.gui);", "if(!e.le)boNhom[e.g]=1;hop.splice(hop.indexOf(e),1);hopTg=hopTg.filter(x=>!cung(x)||x.gui);")

# ====================================================================== Telegram
r('''\\nGiao: ${h(o.dc)}${dongDinhVi(o)}\\nCước sale báo: ${h(cuocTxt(o))}`);
  if(loai==='duyet')''', '''${o.can?`\\n📅 Khách cần: <b>${h(o.can==='som'?'càng sớm càng tốt':ngay(o.can))}</b>`:''}\\nGiao: ${h(o.dc)}${dongDinhVi(o)}\\nCước sale báo: ${h(cuocTxt(o))}`);
  if(loai==='suahang'){const c=(o.hangSu||[])[o.hangSu.length-1]||{},doi=c.diem||[],ng=['sale'],nh=k=>k==='kho'?'kho':'tp';doi.forEach(k=>ng.push(nh(k)));
    const x2=c.tu===XUAT&&!layKho(o),veSoan=c.tu==='xe'&&c.den==='soan',k=[];if(x2||veSoan)ng.push('xe');if(veSoan)k.push('xe');
    // Tin mới có đủ danh sách hàng: chỉ xoá tin cũ khi mọi nhóm đang giữ tin hàng của đơn đều nhận tin mới
    if(doi.length&&diemDs(o).concat(doi).every(d=>ng.includes(nh(d))))k.push('duyet','suahang','xuat','doixe','layhang');if(k.length)xoa={k};
    const t=`✏️ <b>${doi.length?'ĐƠN VỪA ĐỔI HÀNG':'ĐƠN VỪA SỬA SỐ TẤN / CƯỚC'}</b> – ${h(c.by||'')} sửa (đang ở: ${h(TEN_BUOC[c.tu]||c.tu)})\\n${dau}\\n<b>Thay đổi:</b>\\n${(c.ds||[]).map(h).join('\\n')}${c.ly?`\\nLý do: ${h(c.ly)}`:''}\\n\\n<b>Hàng của đơn bây giờ:</b>\\n${dongHang(o,its)}\\nSố tấn: ${h(o.tan?fmt(o.tan)+' tấn':'—')}\\nHạn giao khách: <b>${h(ngay(D.han))}</b>${x2?'\\n'+dongXe(o):''}\\n👉 ${!doi.length?'Hàng giữ nguyên':c.tu===XUAT?'Kiểm lại hàng theo danh sách này rồi mới xác nhận xuất':veSoan?'Đơn quay lại bước Soạn hàng: soạn thêm phần mới rồi bấm xác nhận trên web. Điều xe chờ soạn xong':c.den==='soan'?'Soạn theo danh sách này rồi bấm xác nhận trên web':'Chỉ bớt hàng nên không cần xác nhận lại'}`;
    [...new Set(ng)].forEach(n=>tg(n,t))}
  if(loai==='duyet')''')

# ====================================================================== Nhật ký trong Sheet
r("const L=[`Sale ${o.sale||''} tạo ${dt(o.createdAt)}`],D=o.duyet,S=o.soan,X=o.xe;", "const L=[`Sale ${o.sale||''} tạo ${dt(o.createdAt)}`],D=o.duyet,S=o.soan,X=o.xe;if(o.can)L.push('Khách cần hàng: '+(o.can==='som'?'càng sớm càng tốt':ngay(o.can)));(o.hangSu||[]).forEach(c=>L.push(hangSuTxt(c)));")


# ====================================================================== PHẦN 2: mã trong trang
r("const slTxt=it=>laM2(it)?`${fmt(it.m2)} m² (${fmt(it.vien,0)} viên)`", "const slTxt=it=>laM2(it)?`${fmt(it.m2)} m²${+it.vien?` (${fmt(it.vien,0)} viên)`:''}`")
r(" 'duyet':{st:'duyet',t:'Duyệt triển khai — Trưởng Phòng Văn',", " 'duyet':{st:'duyet',t:'Duyệt triển khai',")
r("let pending=false,ready=false,orders=[],editing=null,view='tao-don',vuaTao='',editTu='';", "let pending=false,ready=false,orders=[],editing=null,view='tao-don',vuaTao='',vuaGui='',editTu='',editSt='',cheDoHang=null; // cheDoHang: đang đổi món của đơn đã duyệt")

# ---------------------------------------------------------------- CSS thêm
r('''@media(max-width:760px){.dauTrang h1{font-size:20px}''', '''.hh .kgt,.hh .xgt{margin-left:0}.card .top .ten{flex:1 1 200px}.card .top.cock .ten{flex-basis:260px}.xeList>.xeRow:only-child .xeHd{display:none}.viec{display:grid;gap:8px}.viec .xeHd{display:flex;justify-content:space-between;align-items:center;font-weight:600}.viec+.viec,.dongXong+.viec,.viec+.dongXong{border-top:1px solid #d5e8de;padding-top:10px}
.hh .vm{color:#b45309;font-weight:600}.tag.lay{background:#e6f0ff;color:#1565c0}.hanO{display:grid;grid-template-columns:minmax(0,1fr) 170px;gap:8px;align-items:center}.hanO label{margin:0}.hanBao{color:#c62828;font-weight:600;font-size:14px}.hanBao:empty{display:none}
.kgTren{margin:0}.nhomCho>summary b{color:var(--ink)}.xl .hh li{padding:6px 10px}
@media(max-width:760px){#banLa{display:none}.dauTrang h1{font-size:20px}''')
r('.nn{display:flex}.nn button{flex:none;padding:0 12px;margin-right:6px;font-size:15px}', '.nn{display:flex;flex-wrap:wrap;margin:0 -6px -6px 0}.nn button{flex:none;padding:0 11px;margin:0 6px 6px 0;font-size:15px}')
r('.nn input{flex:1;padding:10px 8px}', '')

# ---------------------------------------------------------------- Form: hàng của đơn đang đổi món
r('''Quy cách ghi dạng dài x rộng (x dày), ví dụ 30x60x2 (cm) hoặc 300x600 (mm).</span></div>
''', '''Quy cách ghi dạng dài x rộng (x dày), ví dụ 30x60x2 (cm) hoặc 300x600 (mm).</span></div>
        <div class="chiSuaHang" id="ngaySua" style="margin-top:10px"></div>
''')
r('<button class="pri" id="sub">Tạo đơn → kiểm tra lại</button>', '<button class="pri" id="sub">Kiểm tra lại &amp; gửi</button>')
r('''   <button type="button" class="x" data-del="${i}" aria-label="Xoá dòng"${items.length<2?' disabled':''}>×</button>''', '''   ${cheDoHang?`<div class="noiSua"><label>Bốc ở đâu? *</label><div class="seg"><label><input type="radio" name="noiS${i}" value="kho"${it.noi==='kho'?' checked':''}><span>Kho</span></label><label><input type="radio" name="noiS${i}" value="xuong"${it.noi==='xuong'?' checked':''}><span>Xưởng</span></label></div><input data-k="xuong" list="xuongs" value="${esc(it.xuong||'')}" placeholder="Xưởng nào?" aria-label="Tên xưởng"${it.noi==='xuong'?'':' hidden'}></div>`:''}
   <button type="button" class="x" data-del="${i}" aria-label="Xoá dòng"${items.length<2?' disabled':''}>×</button>''')
r('''  const i=+e.target.closest('.item').dataset.i;items[i][k]=e.target.value;
  if(k==='vien')''', '''  const i=+e.target.closest('.item').dataset.i;items[i][k]=e.target.value;
  if(k==='ten'&&!cheDoHang){delete items[i].noi;delete items[i].xuong} // đổi sang món khác thì nơi bốc cũ không còn đúng
  if(k==='vien')''')
r("$('#items').addEventListener('change',e=>{if(e.target.dataset.k==='dvt'){", "$('#items').addEventListener('change',e=>{if(/^noiS\\d+$/.test(e.target.name)){const w=e.target.closest('.item'),i=+w.dataset.i,x=w.querySelector('[data-k=xuong]');items[i].noi=e.target.value;x.hidden=e.target.value!=='xuong';if(!x.hidden&&!x.value)x.focus();saveDraft();return}\n  if(e.target.dataset.k==='dvt'){")
r("it.manual=false;if(x[1]&&laM2(it))it.unit='auto';renderItems();saveDraft();", "it.manual=false;if(x[1]&&laM2(it))it.unit='auto';if(!cheDoHang){delete it.noi;delete it.xuong}else if(!it.noi){const d=doanNoi(it);if(d){it.noi=d.noi;it.xuong=d.xuong}}renderItems();saveDraft();")

# ---------------------------------------------------------------- Ngày khách cần, nháp, điền form
r("function saveDraft(){if(editing)return;try{const o={items,haHang:haVal(),layKho:layVal()};", r'''/* ---------- Ngày khách cần hàng: Hôm nay / Mai / chọn ngày / càng sớm càng tốt (bấm lại để bỏ chọn) ---------- */
const cong=n=>{const d=new Date();d.setDate(d.getDate()+n);return ymd(d)};
const ngayTxt=s=>!s?'':s===today()?'Hôm nay '+dm(s):s===cong(1)?'Mai '+dm(s):['CN','Thứ 2','Thứ 3','Thứ 4','Thứ 5','Thứ 6','Thứ 7'][dLocal(s).getDay()]+' '+dm(s);
const canTxt=o=>!o.can?'':o.can==='som'?'càng sớm càng tốt':ngayTxt(o.can);
const canO=()=>{const c=document.querySelector('[name=can]:checked');return c?c.value:''};
const canVal=()=>{const v=canO();return v==='0'?today():v==='1'?cong(1):v==='d'?$('#can').value:v};
let canCu='';
function veCan(){canCu=canO();$('#can').hidden=canCu!=='d'}
function setCan(v){const k=!v?'':v==='som'?'som':v===today()?'0':v===cong(1)?'1':'d';document.querySelectorAll('[name=can]').forEach(x=>x.checked=x.value===k);$('#can').value=k==='d'?v:'';veCan()}
$('#canSeg').addEventListener('click',e=>{if(e.target.name!=='can')return;if(canCu===e.target.value)e.target.checked=false;veCan();saveDraft()});
$('#can').addEventListener('input',()=>saveDraft());
function saveDraft(){if(cheDoHang)return veNgaySua();if(editing)return;try{const o={items,haHang:haVal(),layKho:layVal(),can:canVal()};''')
r("setHa(o.haHang||'');setLay(o.layKho);delete $('#tan').dataset.tu;", "setHa(o.haHang||'');setLay(o.layKho);setCan(o.can);delete $('#tan').dataset.tu;")
r("function resetForm(){editing=null;fillForm({});$('#f-title').textContent='Sale tạo đơn triển khai';$('#sub').textContent='Tạo đơn → kiểm tra lại';$('#cancelEdit').hidden=true;try{localStorage.removeItem('tk-draft')}catch(e){}if(USER&&SALES.includes(USER.ten))setSale(USER.ten)}",
r'''// Sửa xong / huỷ sửa: trả lại đơn đang gõ dở (nếu có). Tạo xong / bấm Xoá form: làm trống
function resetForm(){let d=null;if(editing)try{d=JSON.parse(localStorage.getItem('tk-draft')||'null')}catch(e){}
  editing=null;editSt='';cheDoHang=null;fillForm(d||{});veCheDo();$('#f-title').textContent='Sale tạo đơn triển khai';$('#f-desc').textContent=F_DESC;$('#sub').textContent='Kiểm tra lại & gửi';$('#cancelEdit').hidden=true;$('#clr').hidden=false;
  if(!d){try{localStorage.removeItem('tk-draft')}catch(e){}if(USER&&SALES.includes(USER.ten))setSale(USER.ten)}}
const F_DESC=$('#f-desc').textContent;
function veCheDo(){const f=$('#f');f.classList.toggle('suaHang',!!cheDoHang);f.noValidate=!!cheDoHang;veNgaySua()}
function moSua(o,hang){editing=o.id;editTu=view;editSt=o.status;cheDoHang=hang?{id:o.id,st:o.status,cu:JSON.stringify(o.items||[])}:null;
  fillForm(Object.assign({},o,{cuoc:o.cuoc?Number(o.cuoc).toLocaleString('vi-VN'):'',tan:o.tan?String(o.tan).replace('.',','):''},hang?{items:(o.items||[]).map(it=>Object.assign({},it,{noi:itNoi(o,it)==='xuong'?'xuong':'kho',xuong:xw(itXuong(o,it))}))}:{}));
  if(hang&&Math.abs(estTan(items)-(+o.tan||0))<.006)$('#tan').dataset.tu='1'; // số tấn đang đúng bằng số tự tính thì cho tính lại theo hàng mới
  veCheDo();$('#lyHang').value='';$('#clr').hidden=true;$('#cancelEdit').hidden=false;
  $('#f-title').textContent=hang?'Khách đổi món':'Sửa đơn '+o.id;$('#sub').textContent=hang?'💾 Lưu hàng mới, báo Kho và sale':editSt===NHAP?'Kiểm tra lại & gửi':'Lưu thay đổi';
  $('#f-desc').textContent=hang?`${tenDon(o)} (${o.id}) đang ở bước ${TEN_BUOC[o.status]}. Sửa tại đây, không phải trả về duyệt lại.`:tenDon(o);
  go('tao-don');scrollTo(0,0)}''')
r("$('#cancelEdit').onclick=()=>{resetForm();go(editTu||'duyet')};", "$('#cancelEdit').onclick=()=>{const t=editTu;resetForm();go(t||'duyet')};")

# ---------------------------------------------------------------- Lưu đơn: xem lại -> gửi duyệt luôn; đổi món tại chỗ
khoi("$('#f').addEventListener('submit',async e=>{", "/* ---------- Danh sách theo bước ---------- */", r'''// Hàng đang gõ trong form -> hàng lưu vào đơn. Giữ nơi bốc của lần duyệt trước (nếu có)
const docHang=()=>items.filter(it=>it.ten.trim()||it.qc.trim()||num(it.m2)||num(it.sl)).map(it=>Object.assign(laM2(it)?({ten:it.ten.trim(),dvt:'m2',qc:it.qc.trim(),unit:it.unit,m2:num(it.m2),vien:Math.round(num(it.vien)),manual:!!it.manual,pm:(()=>{const p=calcItem(it).p;return p?fmt(p.perM2,2):''})()})
    :({ten:it.ten.trim(),dvt:it.dvt,qc:it.qc.trim(),sl:num(it.sl),m2:fmt(num(it.sl))+' '+DVT[it.dvt],vien:0}),it.noi?{noi:it.noi,xuong:it.noi==='xuong'?String(it.xuong||'').trim():''}:{}));
const kiemHang=its=>!its.length?'Thêm ít nhất 1 sản phẩm.':its.some(it=>!it.ten)?'Mỗi dòng hàng cần có tên sản phẩm.':its.some(it=>!laM2(it)&&!it.sl)?'Nhập số lượng cho hàng tính theo tấn/kg/lít/bao.':'';
const soTanOK=async t=>t<=40||await ask(`Số tấn đang là ${fmt(t)} TẤN – lớn bất thường. Ô này tính bằng TẤN (120 kg = 0,12 tấn). Vẫn lưu đúng ${fmt(t)} tấn?`);
const nhay=q=>{const x=$(q);x.scrollIntoView({block:'center'});if(x.focus)x.focus()};
const daDoi=()=>{const t=editTu;resetForm();go(t||'duyet');toast('⚠️ Đơn này vừa được người khác chuyển bước hoặc sửa hàng nên chưa lưu. Mở lại đơn xem rồi sửa nhé.',8000)};
let duLieu=null; // đơn đang chờ bấm trong bảng "Kiểm tra lại đơn"
$('#f').addEventListener('submit',async e=>{
  e.preventDefault();
  if(!ready&&!(orders.length&&!editing))return toast('Chưa tải xong dữ liệu, thử lại sau giây lát.');
  const its=docHang(),loi=kiemHang(its);if(loi)return toast(loi);
  if(cheDoHang)return luuSuaHang(its);
  if(!saleVal())return toast('Chọn sale phụ trách đơn.');
  const lay=layVal(),can=canVal();
  if(canO()==='d'&&!can){toast('Chọn ngày khách cần hàng.');return nhay('#can')}
  if(can&&can!=='som'&&can<today()){toast('Ngày khách cần hàng đã qua, chọn lại.');return nhay('#canSeg')}
  if(!lay&&!haVal()){toast('Chọn cước đã gồm phí hạ hàng hay chưa.');$('#haSeg').scrollIntoView({block:'center'});return}
  const data={sale:saleVal(),kh:$('#kh').value.trim(),sdt:$('#sdt').value.trim(),items:its,dc:$('#dc').value.trim(),map:$('#map').value.trim(),
    cuoc:Number($('#cuoc').value.replace(/\D/g,''))||0,tan:num($('#tan').value),gc:$('#gc').value.trim(),haHang:haVal(),layKho:lay,can};
  if(lay)Object.assign(data,{dc:'Khách tự lấy tại kho',map:'',cuoc:0,haHang:''});
  if(!lay&&!(data.cuoc>0)){toast('Nhập cước vận chuyển (không được để trống).');return nhay('#cuoc')}
  if(!(data.tan>0)){toast('Nhập số tấn của đơn (không được để trống).');return nhay('#tan')}
  if(!await soTanOK(data.tan)){$('#tan').focus();return}
  if(!editing||editSt===NHAP)return moXemLai(data);
  // Sửa ở bước Duyệt: lưu thẳng, đơn vẫn nằm chờ duyệt
  const id=editing,c=find(id);if(!c||c.status!==editSt)return daDoi();
  $('#sub').disabled=true;
  try{await api('patch',id,Object.assign({status:editSt},data));toast('Đã lưu đơn '+id);resetForm();go('duyet')}catch(err){toast('Lưu không được: '+(err&&err.message||err))}
  $('#sub').disabled=false;
});
/* ---------- Kiểm tra lại đơn rồi gửi duyệt luôn, hoặc để ở 1b ---------- */
function moXemLai(d){duLieu=d;const lay=d.layKho,thieu=[];
  if(!d.can)thieu.push('Chưa chọn <b>ngày khách cần hàng</b>.');
  if(!lay&&!safeUrl(d.map))thieu.push('Chưa có <b>link Google Map</b>, tài xế sẽ tìm theo địa chỉ chữ.');
  $('#xlNd').innerHTML=`<div><div class="code">${esc(d.kh)} · ${esc(d.sdt)}</div><div class="when">Sale ${esc(d.sale)}</div></div>${hangHtml({items:d.items.map(it=>Object.assign({},it,{noi:'',xuong:''}))})}
    <div class="nhanh">${d.can?`<div>📅 Khách cần: <b>${esc(canTxt(d))}</b></div>`:''}${lay?'<div>🏬 <b>Khách tự lấy tại kho</b></div>':`<div>📍 ${esc(d.dc)}${safeUrl(d.map)?` <a href="${esc(safeUrl(d.map))}" target="_blank" rel="noopener">Mở bản đồ</a>`:''}</div>`}${tanCuoc(d)}</div>
    ${d.gc?`<div class="gcn">📝 ${esc(d.gc)}</div>`:''}${thieu.length?`<div class="xlThieu">⚠️ ${thieu.join('<br>⚠️ ')}</div>`:''}`;
  $('#xemLai').hidden=false;$('#xemLai .cuon').scrollTop=0}
async function guiDon(luon){const d=duLieu;if(!d)return;duLieu=null;$('#xemLai').hidden=true;
  let id=editing;if(id){const c=find(id);if(!c||c.status!==editSt)return daDoi()}
  const now=Date.now(),me=myName()||d.sale,them=luon?{status:'duyet',gui:{by:me,at:now}}:{status:NHAP};
  try{
    if(id)await api('patch',id,Object.assign({},d,them));
    else{id=newId();await api('save',Object.assign({},d,{id,createdAt:now,createdBy:me},them))}
    if(luon)bao('moi',id);vuaTao=luon?'':id;vuaGui=luon?id:'';
    resetForm();go(luon?'cua-toi':'cho-gui');scrollTo(0,0);toast(luon?'🚀 Đã gửi đơn '+id+' cho Trưởng phòng duyệt':'✅ Đã lưu đơn '+id+' ở 1b, chưa gửi duyệt');
  }catch(err){toast('Lưu không được: '+(err&&err.message||err))}}
$('#xlGui').onclick=()=>guiDon(true);$('#xlLuu').onclick=()=>guiDon(false);
$('#xlSua').onclick=()=>{duLieu=null;$('#xemLai').hidden=true};

/* ---------- Khách đổi món khi đơn đã duyệt: sửa tại bước đang đứng, không trả về duyệt lại ---------- */
const DOI_DUOC=['soan','xe',XUAT];
const khoaHang=(o,it)=>[diemKey(o,it),chu(it.ten),boDau(it.qc).replace(/\s/g,''),it.dvt||'m2'].join('|');
// So hàng cũ với hàng mới. ds: từng thay đổi · doi: điểm bốc có thay đổi · tang: điểm bốc có hàng thêm · moi: dấu hiện cạnh từng món
function soHang(o,its){const r={ds:[],doi:[],tang:[],moi:{}},ghi=(L,k)=>{if(!L.includes(k))L.push(k)},ten=it=>it.ten+(it.qc?' '+it.qc:''),sl=it=>laM2(it)?[+it.m2||0,+it.vien||0]:[+it.sl||0,0],
    gom=L=>{const M={};L.forEach(it=>{const k=khoaHang(o,it),c=M[k];if(!c)M[k]=Object.assign({},it);else if(laM2(it)){c.m2=(+c.m2||0)+(+it.m2||0);c.vien=(+c.vien||0)+(+it.vien||0)}else c.sl=(+c.sl||0)+(+it.sl||0)});return M},A=gom(o.items||[]),B=gom(its);
  Object.keys(B).forEach(k=>{const b=B[k],a=A[k],d=k.split('|')[0];
    if(!a){r.ds.push(`➕ Thêm: ${ten(b)} — ${slTxt(b)} (${diemTen(d)})`);r.moi[k]='vừa thêm';ghi(r.doi,d);ghi(r.tang,d);return}
    const x=sl(a),y=sl(b);if(x[0]===y[0]&&x[1]===y[1])return;
    r.ds.push(`✏️ ${ten(b)}: ${slTxt(a)} → ${slTxt(b)} (${diemTen(d)})`);r.moi[k]='trước là '+slTxt(a);ghi(r.doi,d);if(y[0]>x[0]||y[0]===x[0]&&y[1]>x[1])ghi(r.tang,d)});
  Object.keys(A).forEach(k=>{if(B[k])return;const d=k.split('|')[0];r.ds.push(`➖ Bỏ: ${ten(A[k])} — ${slTxt(A[k])} (${diemTen(d)})`);ghi(r.doi,d)});
  return r}
// Phần có hàng thêm thì hỏi ngày xong (Kho chọn sẵn). Đơn đã book xe thì chở luôn, không hỏi
function veNgaySua(){const el=$('#ngaySua'),o=cheDoHang&&find(cheDoHang.id);if(!o||o.status===XUAT){el.innerHTML='';return}
  const cu={};[].forEach.call(el.querySelectorAll('[data-ngay]'),i=>{if(i.value)cu[i.dataset.ngay]=i.value});
  const ks=soHang(o,docHang().filter(it=>it.noi&&it.ten&&(it.noi==='kho'||xw(it.xuong)))).tang,goc=(o.duyet||{}).ngay||{};
  el.innerHTML=ks.length?`<label>Phần vừa thêm xong ngày nào?</label><div class="ngayDs">${ks.map(k=>oNgay(k,cu[k]||(goc[k]>=today()?goc[k]:'')||(k==='kho'?khoMacDinh(o):''))).join('')}</div>`:''}
async function luuSuaHang(its){const C=cheDoHang,nut=$('#sub'),tan=num($('#tan').value),gc=$('#gc').value.trim(),ly=$('#lyHang').value.trim(),chonNgay={};
  const k1=its.find(it=>!it.noi),k2=its.find(it=>it.noi==='xuong'&&!xw(it.xuong));
  if(k1)return toast(`Chọn Kho hay Xưởng cho "${k1.ten}".`);if(k2)return toast(`Ghi tên xưởng cho "${k2.ten}".`);
  let sai='';[].forEach.call(document.querySelectorAll('#ngaySua [data-ngay]'),i=>{if(!i.value||i.value<today())sai=sai||`Chọn ngày xong cho ${diemTen(i.dataset.ngay)}.`;else chonNgay[i.dataset.ngay]=i.value});
  if(sai){toast(sai);return nhay('#ngaySua')}
  const o0=find(C.id)||{},lay=layKho(o0),cuoc=lay?0:soTien($('#cuoc').value),ha=lay?'':haVal();
  if(!lay&&!ha){toast('Chọn cước đã gồm phí hạ hàng hay chưa.');return nhay('#haSeg')}
  if(!lay&&!(cuoc>0)&&+o0.cuoc>0){toast('Nhập cước vận chuyển (không được để trống).');return nhay('#cuoc')}
  if(!(tan>0)){toast('Nhập số tấn của đơn (không được để trống).');return nhay('#tan')}
  if(!await soTanOK(tan))return nhay('#tan');
  nut.disabled=true;
  try{
    try{await api('list')}catch(e){} // lấy bản mới nhất, lỡ Kho vừa xác nhận
    const o=find(C.id);if(!o||o.status!==C.st||JSON.stringify(o.items||[])!==C.cu)return daDoi();
    const s=soHang(o,its),ds=s.ds.slice(),me=myName(),gcCu=String(o.gc||'').trim();
    if(s.doi.length&&tan===(+o.tan||0)&&Math.abs(estTan(its)-estTan(o.items||[]))>.05&&!await ask(`Hàng đã đổi nhưng số tấn vẫn để ${fmt(tan)} tấn. Giữ nguyên số tấn này?`))return nhay('#tan');
    if(tan!==(+o.tan||0))ds.push(`⚖️ Số tấn: ${o.tan?fmt(o.tan)+' tấn':'chưa có'} → ${fmt(tan)} tấn`);
    if(!lay&&(cuoc!==(+o.cuoc||0)||ha!==(o.haHang||'')))ds.push(`💵 Cước sale báo: ${cuocTxt(o)} → ${cuocTxt({cuoc,haHang:ha})}`);
    if(!ds.length&&gc===gcCu)return toast('Chưa thay đổi gì.');
    const now=Date.now(),doiGc=gc===gcCu?{}:{gc,gcSu:(o.gcSu||[]).concat({tu:o.gc||'',den:gc,by:me,at:now})};
    if(!ds.length){await api('patch',o.id,doiGc);bao('ghichu',o.id);toast('Đã lưu ghi chú mới và báo các nhóm');const t=editTu;resetForm();return go(t)}
    const ks=diemDs(Object.assign({},o,{items:its})),S={},D=Object.assign({},o.duyet||{}),ngayMoi={};
    ks.forEach(k=>{const x=xongDiem(o,k);if(x&&!s.tang.includes(k))S[k]=x;ngayMoi[k]=chonNgay[k]||(D.ngay||{})[k]||D.han||today()});
    const ns=[...new Set(its.map(i=>i.noi))],xs=[...new Set(its.filter(i=>i.noi==='xuong').map(i=>xw(i.xuong)))],P=Object.assign({items:its,tan,cuoc,haHang:ha,duyet:Object.assign(D,{noi:ns.length>1?'ca-hai':ns[0],xuong:xs.join(', '),ngay:ngayMoi})},doiGc);
    let den=o.status;
    if(den===XUAT){ // xe đã book: giữ nguyên xe, chỉ xoá xác nhận "đã xuất" của điểm bốc vừa đổi hàng
      const giu=d=>{const r={};Object.keys(d||{}).forEach(k=>{if(ks.includes(k)&&!s.doi.includes(k))r[k]=d[k]});return r};
      if(nhieuXe(o)){let vuong='';
        s.doi.forEach(k=>{const T=o.xes.filter(x=>x.diem.includes(k));if(!T.length)vuong=vuong||`Chưa có xe nào bốc ở ${diemTen(k)}. Trả đơn về bước Điều xe để chọn xe trước.`;else if(T.every(x=>x.xuat))vuong=vuong||`Xe bốc ở ${diemTen(k)} đã xuất hàng rồi, không đổi món được nữa.`});
        const rong=o.xes.find(x=>!x.xuat&&!x.diem.some(k=>ks.includes(k)));if(rong)vuong=vuong||`Sửa vậy thì xe ${rong.bs} không còn hàng để chở. Trả đơn về bước Điều xe để bỏ xe đó trước.`;
        if(vuong)return toast('⚠️ '+vuong,8000);
        P.xes=o.xes.map(x=>{if(x.xuat)return x;const diem=x.diem.filter(k=>ks.includes(k)),d=giu(x.xuatDiem);return Object.assign({},x,{diem,xuatDiem:diem.every(k=>d[k])?null:d})})}
      else{const d=giu(o.xuatDiem);P.xuatDiem=ks.every(k=>d[k])?null:d}}
    else{const du=ks.every(k=>S[k]);den=du?(lay?XUAT:'xe'):'soan';P.soan=S;
      if(du){const S0=o.soan||{};S.at=o.status==='xe'&&S0.at||now;S.by=ks.map(k=>S[k].by).filter((v,i,a)=>v&&a.indexOf(v)===i).join(', ');S.role=[ks.includes('kho')&&'Kho',ks.some(k=>k!=='kho')&&'Trưởng phòng'].filter(Boolean).join(' + ')}
      if(den===XUAT)Object.assign(P,{xes:null,xuatDiem:null,xe:{bs:'KHÁCH TỰ LẤY',tuLay:1,cuocTT:0,cuocXe:0,by:me,at:now}})}
    P.status=den;P.hangSu=(o.hangSu||[]).concat({by:me,at:now,tu:o.status,den,ds,ly,diem:s.doi,moi:s.moi});
    await api('patch',o.id,P);bao('suahang',o.id);if(den==='xe')bao('xe',o.id);else if(den===XUAT&&o.status!==XUAT)bao('layhang',o.id);
    toast(den==='soan'&&o.status==='xe'?'✅ Đã đổi hàng. Đơn về Soạn hàng để soạn thêm, xong tự qua Điều xe':den==='xe'&&o.status==='soan'?'✅ Đã đổi hàng. Phần còn lại đã soạn đủ → Điều xe':'✅ Đã đổi hàng, đã báo Kho và sale',5000);
    resetForm();go(viewCua({status:den}));const c=document.querySelector(`.card[data-id="${o.id}"]`);if(c)c.scrollIntoView({block:'start'});
  }catch(err){toast('Lưu không được: '+(err&&err.message||err))}
  finally{nut.disabled=false}}

''')
# ---------------------------------------------------------------- Ô ngày xong: bấm Hôm nay / Mai / Mốt
khoi("// Ô ngày xong từng điểm trong form duyệt: vẽ lại khi đổi Kho/Xưởng hoặc tên xưởng, giữ ngày đã nhập", "function needs(o){", r'''// Ô ngày xong từng điểm bốc: bấm Hôm nay / Mai / Mốt, hoặc chọn ngày khác
function oNgay(k,v){const N=[[cong(0),'Hôm nay'],[cong(1),'Mai'],[cong(2),'Mốt']],co=N.some(x=>x[0]===v);
  return `<div class="r"><span>${esc(diemTen(k))} xong ngày *</span><div class="nn">${N.map(x=>`<button type="button" data-nn="${x[0]}"${x[0]===v?' class="on"':''}>${x[1]}</button>`).join('')}<button type="button" data-nn=""${v&&!co?' class="on"':''}>Ngày khác</button></div><input type="date" data-ngay="${esc(k)}" min="${today()}" value="${esc(v||'')}"${v&&!co?'':' hidden'} aria-label="Ngày xong ${esc(diemTen(k))}"></div>`}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-nn]');if(!b)return;const w=b.closest('.r'),i=w.querySelector('[data-ngay]'),v=b.dataset.nn;
  if(v)i.value=v;i.hidden=!!v;[].forEach.call(w.querySelectorAll('[data-nn]'),x=>x.classList.toggle('on',x===b));
  if(!v){i.focus();try{if(i.showPicker)i.showPicker()}catch(x){}}i.dispatchEvent(new Event('change',{bubbles:true}))});
// Kho: khách đã hẹn ngày thì lấy ngày đó; chưa hẹn thì duyệt trước 15 giờ là hôm nay, sau 15 giờ là mai (đúng nếp các đơn cũ)
const khoMacDinh=o=>o.can&&o.can!=='som'&&o.can>=today()?o.can:cong(new Date().getHours()<15?0:1);
/* ---------- Đoán Kho / Xưởng theo các lần duyệt trước: cùng tên + quy cách, rồi cùng tên, rồi cùng nhóm hàng ---------- */
let nhoGoc=null,nhoDs=[];
const chu=v=>boDau(v).trim().replace(/\s+/g,' '),qcGon=v=>boDau(v).replace(/\s/g,'');
function nhoNoi(){if(nhoGoc===gocDs)return nhoDs;nhoGoc=gocDs;nhoDs=[];
  gocDs.filter(o=>o.duyet&&o.duyet.at).sort((a,b)=>b.duyet.at-a.duyet.at).forEach(o=>(o.items||[]).forEach(it=>{const n=itNoi(o,it),t=chu(it.ten);if(t&&(n==='kho'||n==='xuong'))nhoDs.push({t,q:t+'|'+qcGon(it.qc),h:t.split(/\s+/)[0],noi:n,xuong:n==='xuong'?xw(itXuong(o,it)):''})}));
  return nhoDs}
function doanNoi(it){const t=chu(it.ten);if(!t)return null;const L=nhoNoi(),q=t+'|'+qcGon(it.qc),x=L.find(y=>y.q===q)||L.find(y=>y.t===t);if(x)return x;
  const h=t.split(/\s+/)[0],F=L.filter(y=>y.h===h).slice(0,8);return F.length>=3&&F.every(y=>y.noi===F[0].noi&&y.xuong===F[0].xuong)?F[0]:null}
// Ô ngày xong trong form duyệt: vẽ lại khi đổi Kho/Xưởng hoặc tên xưởng, giữ ngày đã chọn
function veNgay(f){const o=find(f.closest('.card').dataset.id)||{},cu={};
  [].forEach.call(f.querySelectorAll('[data-ngay]'),i=>{if(i.value)cu[i.dataset.ngay]=i.value});
  const ks=[];[].forEach.call(f.querySelectorAll('.pick'),row=>{const r=row.querySelector('input[type=radio]:checked');if(!r)return;
    const k=r.value==='kho'?'kho':'x:'+xw(row.querySelector('[data-xw] input').value);if(k!=='x:'&&ks.indexOf(k)<0)ks.push(k)});
  const goc=((o.duyet||{}).ngay)||{};
  f.querySelector('.ngayDs').innerHTML=ks.length?ks.map(k=>oNgay(k,cu[k]||(goc[k]>=today()?goc[k]:'')||(k==='kho'?khoMacDinh(o):''))).join(''):'<div class="hint" style="margin:0">Chọn Kho / Xưởng cho từng hàng ở trên để nhập ngày xong.</div>';
  tuHan(f)}
// Hạn giao tự lấy ngày khách cần; chưa có hoặc hàng xong trễ hơn thì lấy ngày xong muộn nhất
function tuHan(f){const o=find(f.closest('.card').dataset.id)||{},h=f.han,can=o.can&&o.can!=='som'&&o.can>=today()?o.can:'',ds=[].map.call(f.querySelectorAll('[data-ngay]'),i=>i.value).filter(Boolean).sort(),muon=ds[ds.length-1]||'';
  if(!h.dataset.tay&&(can||muon))h.value=can>muon?can:muon;
  f.querySelector('.hanBao').textContent=o.can&&o.can!=='som'&&h.value>o.can?`⚠️ Trễ hơn ngày khách cần (${ngayTxt(o.can)}). Nhớ báo sale.`:muon&&h.value&&h.value<muon?`⚠️ Có hàng tới ${dm(muon)} mới xong, sau hạn giao.`:''}
''')

# ---------------------------------------------------------------- Danh sách hàng, dòng chính, ghi chú, thiếu ảnh, tin tài xế
khoi("function itemsTable(o){", "function noiText(o){", r'''/* ---------- Khung đơn gọn: việc cần làm ở ngoài, còn lại bấm mới mở ---------- */
// Nhớ khung nào đang mở để lúc web tải lại dữ liệu không bị cụp mất
const khung={},khoaKhung=(o,k)=>[view,o?o.id+'|'+o.status:'',k].join('|');
const moKhung=(o,k,san)=>{const v=khung[khoaKhung(o,k)];return ` data-kg="${esc(k)}"${(v==null?san:v)?' open':''}`};
$('#list').addEventListener('toggle',e=>{const d=e.target;if(!d.dataset||!d.dataset.kg)return;const c=d.closest('.card');khung[khoaKhung(c&&find(c.dataset.id),d.dataset.kg)]=d.open},true);
// Lần đổi món gần nhất, khi đơn còn đang soạn / chờ xe / chờ xuất
const hangMoi=o=>{const L=o.hangSu||[],c=L[L.length-1];return c&&(c.diem||[]).length&&DOI_DUOC.includes(o.status)&&c.at>((o.duyet||{}).at||0)?c:null};
function hangHtml(o){const sh=!!o.duyet&&o.status!=='duyet',L=o.items||[],c=hangMoi(o),da=L.filter(laM2);
  return `<ul class="hh">${L.map(it=>{const xg=itNoi(o,it)==='xuong',kg=sh&&!xg,x=c&&o.status!==XUAT&&xongDiem(o,diemKey(o,it)),m=c&&!(x&&x.at>c.at)&&c.moi&&c.moi[khoaHang(o,it)];
    return `<li${xg?' class="xg"':kg?' class="kg"':''}><div><b>${esc(it.ten)}</b>${xg||kg||it.qc?`<small>${xg?`<span class="xgt">🏭 ${esc((noiItem(o,it)||'Xưởng').toUpperCase())}</span> `:kg?'<span class="kgt">🏬 KHO</span> ':''}${esc(it.qc)}</small>`:''}${m?`<small class="vm">✏️ ${esc(m)}</small>`:''}</div><div class="sl">${laM2(it)?`${fmt(it.m2)} m²${+it.vien?`<small>${fmt(it.vien,0)} viên</small>`:''}`:esc(slTxt(it))}</div></li>`}).join('')}</ul>${da.length>1?`<div class="hhT">Tổng đá: ${fmt(da.reduce((s,it)=>s+(+it.m2||0),0))} m² · ${fmt(da.reduce((s,it)=>s+(+it.vien||0),0),0)} viên</div>`:''}`}
const tanCuoc=o=>`<div>⚖️ ${o.tan?esc(fmt(o.tan))+' tấn':'chưa có số tấn'}${layKho(o)?'':` · 💵 ${esc(money(o.cuoc))}${o.haHang==='co'?' (đã gồm hạ hàng)':o.haHang==='chua'?' <b style="color:#c62828">(chưa gồm hạ hàng)</b>':''}`}</div>`;
const suaGc=o=>`<textarea data-gc-moi rows="3" placeholder="Ghi chú mới (khách đổi ý, dặn thêm…)">${esc(o.gc||'')}</textarea><button type="button" class="pri" data-luu-gc>💾 Lưu ghi chú &amp; báo các nhóm</button>`;
// Có ghi chú thì để ngoài cho mọi người thấy, bấm vào để sửa. Chưa có thì chỗ thêm nằm trong "Xem chi tiết"
const gcHtml=o=>{const g=String(o.gc||'').trim();return !g?'':duocSuaGc(o)?`<details class="gcn"${moKhung(o,'gc')}><summary>📝 ${esc(g)} <i>✏️ Sửa</i></summary>${suaGc(o)}</details>`:`<div class="gcn">📝 ${esc(g)}</div>`};
/* ---------- Thiếu ảnh: báo để bổ sung sau ---------- */
function thieuAnh(o){const st=o.status,r=[];
  if([GIAO,THU,'xong'].includes(st)&&(nhieuXe(o)?o.xes.some((x,i)=>!soAnh(o,'anhXe'+i))&&!soAnh(o,'anhXe'):!soAnh(o,'anhXe')))r.push('xe');
  if([THU,'xong'].includes(st)&&!layKho(o)&&!soAnh(o,'anh'))r.push('giao');return r}
const thieuAnhTxt=o=>{const t=thieuAnh(o);return !t.length?'':'📷 Thiếu ảnh '+t.map(x=>x==='giao'?'giao hàng':layKho(o)?'hàng khách nhận':'trên xe').join(' + ')};
/* ---------- Tin gửi tài xế: chép 1 chạm rồi dán vào Zalo. Không có cước và ghi chú nội bộ ---------- */
function tinTaiXe(o,x,so){const its=x?hangXe(o,x):(o.items||[]),t=tanChiTiet(its),tan=x&&nhieuXe(o)?(t.t&&!t.thieu.length?`Khoảng ${fmt(t.t)} tấn`:''):o.tan?`Tổng ${fmt(o.tan)} tấn`:'',u=dinhVi(o),han=(o.duyet||{}).han;
  return [`${so?'ĐIỂM '+so+'. ':''}Khách: ${o.kh||''} – ${o.sdt||''}`,`Địa chỉ: ${o.dc||''}`,u?`Định vị: ${u}`:'',`Bốc hàng ở: ${(x?x.diem:diemDs(o)).map(diemTen).join(' + ')}`,'Hàng:',...its.map(i=>`- ${i.ten}${i.qc?' '+i.qc:''}: ${slTxt(i)}`),tan,han?`Hạn giao: ${ngayTxt(han)}`:''].filter(Boolean).join('\n')}
const tinChuyen=(os,link)=>`CHUYẾN ${os.length} ĐIỂM GIAO (giao theo thứ tự)\n\n`+os.map((o,i)=>tinTaiXe(o,null,i+1)).join('\n\n')+(link?`\n\nLộ trình: ${link}`:'');
const chepNut=(o,i)=>`<button type="button" data-chep="${i==null?'':i}">📋 Chép tin gửi tài xế${o.xe&&o.xe.ghep?` (cả chuyến ${o.xe.ghep.tong} điểm)`:''}</button>`;
async function chepTin(t,dan){let ok=false;
  if(navigator.clipboard&&navigator.clipboard.writeText)try{await navigator.clipboard.writeText(t);ok=true}catch(e){}
  if(!ok){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;top:0;left:0;width:2px;height:2px;min-height:0;padding:0;border:0;opacity:0';document.body.append(a);a.focus();a.setSelectionRange(0,t.length);try{ok=document.execCommand('copy')}catch(e){}a.remove()}
  if(ok)return toast('📋 Đã chép. Mở Zalo của tài xế, nhấn giữ ô nhắn tin rồi chọn Dán.'+(dan?' '+dan:''),6000);
  const d=$('#dlg'),ly=$('#dlgLy'),het=()=>{d.hidden=true;ly.hidden=true;ly.rows=2;ly.value='';$('#dlgYes').onclick=$('#dlgNo').onclick=null}; // máy không cho chép tự động: hiện tin để tự chép
  $('#dlgMsg').textContent='Máy này không cho chép tự động. Nhấn giữ vào ô dưới, chọn tất cả rồi chép:';ly.value=t;ly.rows=9;ly.hidden=false;d.hidden=false;$('#dlgYes').onclick=$('#dlgNo').onclick=het}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-chep],[data-chep-ghep]');if(!b)return;
  const nhac=os=>os.some(o=>String(o.gc||'').trim())?'Đơn có ghi chú, xem có cần nhắn thêm cho tài xế không.':'';
  if(b.dataset.chepGhep!=null){const os=b.dataset.chepGhep.split(',').map(find).filter(Boolean),g=((ghep.kq&&ghep.kq.nhom)||[]).find(x=>x.ids.join(',')===b.dataset.chepGhep);return chepTin(tinChuyen(os,g&&g.link),nhac(os))}
  const o=find(b.closest('.card').dataset.id);if(!o)return;const g=o.xe&&o.xe.ghep,os=g?(g.ds||[]).map(find).filter(Boolean):[];
  if(os.length>1)return chepTin(tinChuyen(os,g.link),nhac(os));
  chepTin(tinTaiXe(o,b.dataset.chep===''?null:dsXe(o)[+b.dataset.chep]),nhac([o]))});
/* ---------- Việc của Kho: đơn còn hàng KHO chờ soạn / chờ xuất ---------- */
const viecKho=o=>o.status==='soan'?diemDs(o).includes('kho')&&!xongDiem(o,'kho'):o.status===XUAT?dsXe(o).some((x,i)=>coKho(x)&&!x.xuat&&!xdOf(o,i).kho):false;
''')
r("const suTxt=x=>", "const hangSuTxt=c=>`✏️ ${(c.diem||[]).length?'Đổi hàng':'Sửa số tấn / cước'} (đang ở ${TEN_BUOC[c.tu]||c.tu}): ${(c.ds||[]).join('; ')}${c.ly?' ('+c.ly+')':''} ${dt(c.at)}${who(c.by)}`;\nconst suTxt=x=>")
# ---------------------------------------------------------------- Khung đơn
r("  (o.su||[]).forEach(x=>log.push(suTxt(x)));\n  const kv=[\n", "  (o.hangSu||[]).forEach(c=>log.push(hangSuTxt(c)));\n  (o.su||[]).forEach(x=>log.push(suTxt(x)));\n  const st=o.status,kv=[\n")
r("    chiXem?['Đang ở bước',(b=>`<span class=\"nd ${b[1]}\" style=\"white-space:normal\">${esc(b[0])}</span>`)(buocTxt(o))]:null,\n", "")
r("    han?['Hạn giao khách',esc(dLocal(han).toLocaleDateString('vi-VN'))]:null,\n", "    o.can?['Khách cần',esc(canTxt(o))]:null,\n    han?['Hạn giao khách',esc(dLocal(han).toLocaleDateString('vi-VN'))]:null,\n")
khoi("    o.gc||duocSuaGc(o)?['Ghi chú',", "function actionBox(o){", r'''    !String(o.gc||'').trim()&&duocSuaGc(o)?['Ghi chú',`<span style="color:#8a958f">(chưa có)</span><details class="gcBox"${moKhung(o,'gc')}><summary>✏️ Thêm ghi chú</summary>${suaGc(o)}</details>`]:null
  ].filter(Boolean).map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('');
  const cu=st===NHAP&&Date.now()-o.createdAt>2*3600e3,tra=st===NHAP&&traSale(o),moi=hangMoi(o),canNgay=o.can&&o.can!=='som'?o.can:'';
  const vc=viewCua(o),dauTim=timTatCa?`<div class="dai" style="background:#e6f0ff;color:#0d47a1;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap">📍 Đang ở: ${esc(TEN_BUOC[st]||st)}${vc&&vc!==view&&duocXem(vc)?`<button type="button" class="link" data-mo-tab="${vc}" style="min-height:0;color:#0d47a1;text-decoration:underline">Mở tab này →</button>`:''}</div>`:'';
  const dai=(t,ok)=>`<div class="dai${ok?' ok':''}">${t}</div>`;
  const dau=(st===NHAP&&o.id===vuaTao&&!chiXem?dai('✅ Đã lưu đơn. Khi sẵn sàng thì bấm "Gửi Trưởng phòng duyệt" bên dưới.',1):'')+(st==='duyet'&&o.id===vuaGui?dai('✅ Đã gửi Trưởng phòng duyệt.',1):'')
    +(tra?dai(`↩ ${esc(tra.by||'')} trả về để sửa: ${esc(tra.ly)}<br><span>Sửa xong thì gửi duyệt lại.</span>`):'')+(st===HUY?dai(`✖ Đã huỷ${o.huy?' '+esc(dt(o.huy.at)+who(o.huy.by))+': '+esc(o.huy.ly):''}`):'');
  const nDoi=(o.su||[]).filter(x=>x.loai==='doixe').length,thieu=thieuAnhTxt(o);
  const tags=[late?['Trễ hạn '+dm(han),'late']:han&&![THU,'xong',HUY].includes(st)?['Hạn '+dm(han)]:null,layKho(o)?['🏬 Khách lấy tại kho','lay']:null,cu?[`Chưa gửi duyệt ${Math.floor((Date.now()-o.createdAt)/3600e3)} giờ`,'cam']:null,
    moi?['✏️ Đổi hàng '+dt(moi.at),'cam']:null,nDoi&&[XUAT,GIAO].includes(st)?[`Đã đổi xe ${nDoi} lần`]:null,st===THU&&ngayChoThu(o)>=1?[`Chưa thu tiền ${ngayChoThu(o)} ngày`,'late']:null,st===THU&&(o.thuMotPhan||[]).length?['Đã thu 1 phần']:null,thieu?[thieu,'cam']:null]
    .filter(Boolean).map(x=>`<span class="tag${x[1]?' '+x[1]:''}">${esc(x[0])}</span>`).join('');
  // Dòng chính theo từng bước: chỉ thông tin cần để làm bước đó
  const diaChi=layKho(o)?'':`<div>📍 ${esc(o.dc)}${map?` <a href="${esc(map)}" target="_blank" rel="noopener">Mở bản đồ</a>`:''}</div>`,X=o.xe||{},
    xeDong=layKho(o)||!o.xe?'':`<div>🚚 <b>${esc(X.bs||'')}</b>${!nhieuXe(o)&&(X.tx||X.sdt)?' · '+esc([X.tx,X.sdt].filter(Boolean).join(' · ')):''}${X.ghep?` · 🔗 xe ghép, điểm giao ${X.ghep.thu}/${X.ghep.tong}`:''}</div>`,
    canDong=canNgay&&han&&han>canNgay?`<div style="color:#c62828">📅 Khách cần <b>${esc(canTxt(o))}</b>, hạn giao đang trễ hơn</div>`:o.can?`<div>📅 Khách cần: <b>${esc(canTxt(o))}</b></div>`:'';
  const nhanh=[chiXem?(b=>`<div><span class="nd ${b[1]}" style="white-space:normal">${esc(b[0])}</span></div>`)(buocTxt(o)):'',
    ['duyet','xe'].includes(st)?diaChi+tanCuoc(o):st===XUAT?xeDong:st===GIAO?diaChi+xeDong:st===THU&&X.giaoAt&&!chiXem?`<div>🚚 Đã giao ${esc(dt(X.giaoAt))}${esc(who(X.giaoBy))}</div>`:'',
    [NHAP,'duyet','soan','xe'].includes(st)?canDong:''].join('');
  const nk=log.length>1?`<details class="logBox"><summary>📋 Nhật ký ${log.length} bước · mới nhất: ${esc(log[log.length-1])}</summary><div class="log">${log.map(l=>`<span>${esc(l)}</span>`).join('')}</div></details>`:`<div class="log">${log.map(l=>`<span>${esc(l)}</span>`).join('')}</div>`;
  const chonO=chonDuoc(o);
  return `<article class="card${chon[o.id]&&chonO?' daChon':''}" data-id="${esc(o.id)}">${dauTim}${dau}
    <div class="top${chonO?' cock':''}"><div class="ten">${chonO?`<label class="ck"><input type="checkbox" data-chon${chon[o.id]?' checked':''} aria-label="Chọn đơn ${esc(tenDon(o))}"></label>`:''}<div><div class="code">${esc(tenDon(o))}</div><div class="when">${o.sale?'Sale '+esc(o.sale)+' · ':''}${esc(o.id)}</div></div></div>${tags?`<div class="tags">${tags}</div>`:''}</div>
    <div class="body">${st==='duyet'&&!chiXem?'':hangHtml(o)}${nhanh?`<div class="nhanh">${nhanh}</div>`:''}${gcHtml(o)}<details class="ct"${moKhung(o,'ct',st===NHAP&&!chiXem||gonDuoc(o))}><summary>Xem chi tiết</summary><dl class="kv">${kv}</dl>${nk}</details></div>
    ${chiXem?anhChiXem(o):actionBox(o)}</article>`;
}
''')

# ---------------------------------------------------------------- Ô thao tác từng bước
khoi("function actionBox(o){", "function xeRow(o,i,tatCa){", r'''const themNut=(o,ds)=>{ds=ds.filter(Boolean);return ds.length?`<details class="them"${moKhung(o,'them')}><summary>⋯ Thao tác khác</summary><div class="themBox">${ds.join('')}</div></details>`:''};
// Trả về / trả sale / huỷ: chỉ người toàn quyền
const traNut=o=>!toanQuyen()?'':`<button type="button" data-back>${o.status==='duyet'?'↩ Trả sale sửa':'↩ Trả về bước trước'}</button>`+(o.status!=='duyet'&&o.status!=='xong'?`<button type="button" data-tra-sale>↩ Trả sale sửa đơn</button>`:'')+(o.status!=='xong'?`<button type="button" class="del" data-huy>✖ Huỷ đơn</button>`:'');
const doiMonNut=o=>toanQuyen()&&DOI_DUOC.includes(o.status)?`<button type="button" data-doi-mon>✏️ Khách đổi món / đổi số lượng</button>`:'';
function actionBox(o){const st=o.status,tq=toanQuyen();
  if(st===NHAP)return `<div class="act"><button type="button" class="pri chinh" data-gui>🚀 Gửi Trưởng phòng duyệt</button><div class="hai"><button type="button" data-edit>✏️ Sửa đơn</button><button type="button" class="del" data-rm>🗑 Xoá đơn</button></div></div>`;
  if(st===HUY)return tq?`<div class="act"><button type="button" class="pri chinh" data-khoi-phuc>↩ Khôi phục đơn (về ${esc(TEN_BUOC[(o.huy||{}).tu]||'bước cũ')})</button></div>`:'';
  if(st==='duyet'){
    const d=o.duyet||{},its=o.items||[];let nDoan=0;
    const rows=its.map((it,i)=>{let n=it.noi||'',x=n==='xuong'?it.xuong||'':'',g=null;if(!n&&(g=doanNoi(it))){n=g.noi;x=g.xuong;nDoan++}
      return `<div class="pick${n==='xuong'?' xg':''}${g?' doan':''}" data-i="${i}">
        <div class="pn"><b>${esc(it.ten)}</b><span>${esc(it.qc?it.qc+' · ':'')}<b>${esc(slTxt(it))}</b></span></div>
        <div class="seg"><label><input type="radio" name="noi${i}" value="kho"${n==='kho'?' checked':''}><span>Kho</span></label>
        <label><input type="radio" name="noi${i}" value="xuong"${n==='xuong'?' checked':''}><span>Xưởng</span></label></div>
        <div data-xw${n==='xuong'?'':' hidden'}><input name="xuong${i}" list="xuongs" value="${esc(x)}" placeholder="Xưởng nào?" aria-label="Tên xưởng"></div></div>`}).join('');
    const hanCu=d.han&&d.han>=today()?d.han:'';
    return `<form class="act" data-act="duyet" novalidate>
      <div><label>Từng hàng bốc ở đâu?${nDoan?' <b class="doanHd">Dòng vàng là web đoán, xem lại giúp</b>':''}${its.length>1&&nDoan+its.filter(it=>it.noi).length<its.length?` <button type="button" class="link" data-all="kho" style="min-height:32px">Tất cả Kho</button><button type="button" class="link" data-all="xuong" style="min-height:32px">Tất cả Xưởng</button>`:''}</label><div class="picks">${rows}</div></div>
      <div class="ngayDs"></div>
      <div class="hanO"><label>Hạn giao khách *</label><input type="date" name="han" value="${esc(hanCu)}" min="${today()}" aria-label="Hạn giao khách"${hanCu?' data-tay="1"':''}></div><div class="hanBao"></div>
      <button class="pri chinh">Duyệt → chuyển soạn hàng</button>
      ${themNut(o,[`<button type="button" data-edit>✏️ Sửa đơn</button>`,traNut(o)])}</form>`;
  }
  if(st==='soan'){
    const L=diemDs(o),D=o.duyet||{},done=L.filter(k=>xongDiem(o,k)),con=L.filter(k=>!xongDiem(o,k));
    const rows=L.map(k=>{const x=xongDiem(o,k);return x?`<div class="dongXong">✓ ${esc(diemTen(k))} đã xong ${esc(dt(x.at))}${esc(who(x.by))}</div>`
      :`<div class="viec"><div class="xeHd"><span>${esc(diemTen(k))}</span>${nhanNgay(o,k)}</div>${duocSoan(k)?`<button type="button" class="pri chinh" data-soan="${esc(k)}">✅ ${k==='kho'?'Kho xác nhận đã soạn xong':'Xác nhận '+esc(diemTen(k))+' đã xong'}</button>`:`<span class="cho">⏳ Chờ ${k==='kho'?'Kho':'Trưởng phòng'} xác nhận</span>`}</div>`}).join('');
    const doiNgay=tq?con.map(k=>`<details${moKhung(o,'ngay-'+k)}><summary>📅 Đổi ngày xong ${esc(diemTen(k))} (đang là ${esc(dm(ngayDiem(o,k))||'—')})</summary><div class="grid"><input type="date" data-nd value="${esc(ngayDiem(o,k))}" aria-label="Ngày xong mới"><input data-ly placeholder="Lý do: thiếu đá, máy hỏng, xong sớm…" aria-label="Lý do"></div><button type="button" class="pri" data-doi-ngay="${esc(k)}" style="margin-top:6px">Lưu ngày mới &amp; báo Sale</button></details>`).join(''):'';
    const han=tq?`<details${moKhung(o,'ngay-han')}><summary>📅 Đổi hạn giao khách (đang là ${esc(D.han?dLocal(D.han).toLocaleDateString('vi-VN'):'—')})</summary><div class="grid"><input type="date" data-nd value="${esc(D.han||'')}" aria-label="Hạn giao khách mới"><input data-ly placeholder="Lý do" aria-label="Lý do"></div><button type="button" class="pri" data-doi-ngay="han" style="margin-top:6px">Lưu hạn mới &amp; báo Sale</button></details>`:'';
    const tach=tq&&done.length&&con.length?`<details class="xeBox"${moKhung(o,'tach')}><summary>✂️ Tách giao trước phần đã xong (${esc(done.map(diemTen).join(' + '))})</summary>
        <div class="hint" style="margin:0">Phần đã xong thành đơn mới đi Điều phối xe ngay. Phần còn lại (${esc(con.map(diemTen).join(' + '))}) ở lại chờ xưởng.</div>
        <div><label>Cước sale báo cho đợt giao trước (đ)</label><input data-cuoc-d1 data-tien inputmode="numeric" placeholder="Cước cả đơn: ${esc(money(o.cuoc))}"></div>
        <button type="button" class="pri" data-tach>✂️ Tách đơn &amp; chuyển đợt này sang Điều xe</button></details>`:'';
    return `<div class="act">${rows}${themNut(o,[doiMonNut(o),doiNgay,han,tach,traNut(o)])}</div>`;
  }
  if(st==='xe'){const nhieuDiem=diemDs(o).length>1,themXe=`<button type="button" data-them-xe>+ Thêm xe (đơn cần nhiều xe)</button>`;
    return `<form class="act" data-act="xe">${chepNut(o)}<div class="xeList">${xeRow(o,0,true)}</div>${nhieuDiem?themXe:''}
      <button class="pri chinh">Xác nhận đã book xe → Xuất hàng</button>${themNut(o,[doiMonNut(o),nhieuDiem?'':themXe,traNut(o)])}</form>`;
  }
  if(st===XUAT){
    if(!nhieuXe(o)){const x=dsXe(o)[0]||{diem:diemDs(o)},dx=duocXuat(x);
      return `<div class="act">${layKho(o)?'<div class="hint" style="margin:0;color:#1565c0;font-weight:600">🏬 Khách tự đến kho lấy hàng, không cần xe. Khách nhận xong thì bấm xác nhận.</div>':''}${khoiAnh(o,'anhXe','Ảnh hàng hoá trên xe',dx?(layKho(o)?'📷 Chụp ảnh hàng giao khách':'📷 Chụp ảnh hàng trên xe'):'')}
      ${(x.diem||[]).length>1?xuatDiemHtml(o,0,x):dx?`<button type="button" class="pri chinh" data-xuat>✅ ${layKho(o)?'Khách đã nhận hàng → Thu tiền':aiXuat(x)+' xác nhận đã xuất hàng'}</button>`:`<span class="cho">⏳ Chờ ${aiXuat(x)} xác nhận xuất hàng</span>`}
      ${themNut(o,[tq&&!layKho(o)?chepNut(o):'',doiMonNut(o),layKho(o)?'':doiXeBox(o,0,x),traNut(o)])}</div>`}
    return `<div class="act"><div class="xeList">${o.xes.map((x,i)=>`<div class="xeBox${x.xuat?' ok':''}"><div class="xeHd"><span>Xe ${i+1}/${o.xes.length}: ${esc(x.bs)}</span><span style="font-weight:400">bốc ${esc(x.diem.map(diemTen).join(' + '))}</span></div>
        <div class="hint" style="margin:0">${esc(hangXe(o,x).map(it=>it.ten+' '+slTxt(it)).join(' · '))}</div>
        ${khoiAnh(o,'anhXe'+i,'Ảnh hàng trên xe '+x.bs,duocXuat(x)?'📷 Chụp ảnh hàng trên xe này':'')}
        ${x.xuat?`<span class="done">✓ Đã xuất hàng ${esc(dt(x.xuat.at))}${esc(who(x.xuat.by))}</span>`:x.diem.length>1?xuatDiemHtml(o,i,x):duocXuat(x)?`<button type="button" class="pri" data-xuat-xe="${i}">✅ ${aiXuat(x)} xác nhận xe này đã xuất hàng</button>`:`<span class="cho">⏳ Chờ ${aiXuat(x)} xác nhận xuất hàng</span>`}${tq&&!x.xuat?chepNut(o,i):''}${doiXeBox(o,i,x)}</div>`).join('')}</div>
      ${themNut(o,[doiMonNut(o),traNut(o)])}</div>`}
  // Đang giao · Thu tiền · Hoàn tất
  const ta=thieuAnh(o),dk=duocThu(o),sua=tq||dk,gon=st===GIAO||ta.includes('giao');
  const cuocO=!tq||nhieuXe(o)?'':coTT(o)?`<details${moKhung(o,'cuoc')}><summary>✏️ Sửa cước xe (đang là ${esc(money(cuocXe(o)))})</summary><div class="grid"><input name="cuocTT" inputmode="numeric" data-tien value="${cuocXe(o)!=null?esc(Number(cuocXe(o)).toLocaleString('vi-VN')):''}" placeholder="Tiền xe"><button class="pri">Lưu cước xe</button></div></details>`
    :`<div><label>Chưa có cước thực tế (đ)</label><div class="grid"><input name="cuocTT" inputmode="numeric" data-tien placeholder="Sale báo: ${esc(money(o.cuoc))}"><button class="pri">Lưu cước thực tế</button></div></div>`;
  const viec=st===THU?(dk?`<button type="button" class="pri chinh" data-thu>💰 Đã thu đủ tiền của khách</button>`:`<span class="cho">⏳ Chờ sale ${esc(o.sale||'')} xác nhận thu tiền</span>`)
    :st!==GIAO?'':nhieuXe(o)?`<div class="xeList">${o.xes.map((x,i)=>x.giao?`<span class="done">✓ Xe ${esc(x.bs)} đã giao ${esc(dt(x.giao.at))}${esc(who(x.giao.by))}</span>`:dk?`<button type="button" class="pri" data-giao-xe="${i}">✅ Xe ${esc(x.bs)} đã giao tới khách</button>`:`<span class="cho">⏳ Xe ${esc(x.bs)}: chờ sale ${esc(o.sale||'')} xác nhận đã giao</span>`).join('')}</div>`
    :dk?'<button type="button" class="pri chinh" data-giao-xong>✅ Đã giao tới khách</button>':`<span class="cho">⏳ Chờ sale ${esc(o.sale||'')} xác nhận đã giao</span>`;
  // Ảnh còn thiếu thì để nút thêm ở ngoài; ảnh đã có gom vào "Ảnh của đơn"
  const anhXeDs=(nhieuXe(o)?o.xes.map((x,i)=>['anhXe'+i,'Ảnh hàng trên xe '+x.bs]):[]).concat([['anhXe',layKho(o)?'Ảnh hàng khách nhận':'Ảnh hàng trên xe (lúc xuất)']]).filter(a=>soAnh(o,a[0])||sua&&ta.includes('xe')&&(a[0]!=='anhXe'||!nhieuXe(o)));
  const trong=anhXeDs.map(a=>khoiAnh(o,a[0],a[1],soAnh(o,a[0])?'':'📷 Bổ sung '+a[1].toLowerCase())).join('')+(gon?'':khoiAnh(o,'anh','Ảnh hàng đã giao','📷 Thêm ảnh hàng đã giao'));
  const nAnh=anhXeDs.reduce((a,x)=>a+soAnh(o,x[0]),0)+(gon?0:soAnh(o,'anh'));
  return `<form class="act" data-act="tt">${gon?khoiAnh(o,'anh','Ảnh hàng đã giao',st===GIAO?'📷 Thêm ảnh hàng đã giao':'📷 Bổ sung ảnh hàng đã giao'):''}${viec}${coTT(o)?'':cuocO}
      ${trong?`<details${moKhung(o,'anh',st==='xong')}><summary>🖼 ${!nAnh&&ta.includes('xe')?'Bổ sung ảnh trên xe':`Ảnh của đơn (${nAnh})`}</summary><div class="themBox">${trong}</div></details>`:''}
      ${themNut(o,[st===THU&&dk?'<button type="button" data-mot-phan>💵 Đã thu được 1 phần</button>':'',tq&&st===GIAO&&!layKho(o)?chepNut(o):'',coTT(o)?cuocO:'',tq?phuPhiBox(o):'',traNut(o)])}</form>`;
}
''')
# Điều xe: tài xế + SĐT gập lại
r('''      <div class="grid"><div><label>Tài xế</label><input data-x="tx"></div><div><label>SĐT tài xế</label><input data-x="sdt" inputmode="tel"></div></div>
      <div><label>Cước thực tế xe này (đ)</label><input data-x="tien" inputmode="numeric" data-tien placeholder="Sale báo cả đơn: ${esc(money(o.cuoc))}"></div>''', '''      <div><label>Cước thực tế xe này (đ)</label><input data-x="tien" inputmode="numeric" data-tien placeholder="Sale báo cả đơn: ${esc(money(o.cuoc))}"></div>
      <details class="nho"><summary>+ Ghi tài xế, SĐT (không bắt buộc)</summary><div class="grid"><div><label>Tài xế</label><input data-x="tx"></div><div><label>SĐT tài xế</label><input data-x="sdt" inputmode="tel"></div></div></details>''')
r('''<details class="xeBox" data-pp-box${L.length?' open':''}>''', '''<details class="xeBox" data-pp-box${moKhung(o,'pp',!!L.length)}>''')
r('''<details class="xeBox" data-dx-box><summary>''', '''<details class="xeBox" data-dx-box${moKhung(o,'dx-'+i)}><summary>''')
r('''    <div class="grid"><div><label>Tài xế</label><input data-dx="tx" value="${esc(x.tx||'')}"></div><div><label>SĐT tài xế</label><input data-dx="sdt" inputmode="tel" value="${esc(x.sdt||'')}"></div></div>
''', '''    <details class="nho"${x.tx||x.sdt?' open':''}><summary>+ Tài xế, SĐT (không bắt buộc)</summary><div class="grid"><div><label>Tài xế</label><input data-dx="tx" value="${esc(x.tx||'')}"></div><div><label>SĐT tài xế</label><input data-dx="sdt" inputmode="tel" value="${esc(x.sdt||'')}"></div></div></details>
''')
# Ảnh: chỉ hiện nhãn khi có ảnh; bản chỉ xem thì gom lại
r('''  return `<div class="act">${ks.map(k=>khoiAnh(''', '''  return `<div class="act"><details${moKhung(o,'anh',gonDuoc(o))}><summary>🖼 Ảnh của đơn (${ks.reduce((a,k)=>a+soAnh(o,k),0)})</summary><div class="themBox">${ks.map(k=>khoiAnh(''')
r("?' '+o.xes[+k.slice(5)].bs:''),'')).join('')}</div>`}", "?' '+o.xes[+k.slice(5)].bs:''),'')).join('')}</div></details></div>`}")
r('''  return `<div><label>${esc(nhan)}${ds.length||cho.length?` (${soAnh(o,tr)})`:''}</label>${anh?''', '''  if(!anh&&!nut)return '';
  return `<div>${anh?`<label>${esc(nhan)} (${soAnh(o,tr)})</label>`:''}${anh?''')
r('''multiple data-up-anh="${tr}">${nut}</label>''', '''multiple data-up-anh="${tr}">${nut}</label>''')
# ---------------------------------------------------------------- Bảng tổng hợp đầu trang: chỉ để dòng cảnh báo, còn lại bấm mới mở
r("  (o.su||[]).forEach(x=>{if(x&&x.den===st)c.push(x.at)});", "  (o.su||[]).concat((o.hangSu||[]).filter(x=>x.tu!==x.den)).forEach(x=>{if(x&&x.den===st)c.push(x.at)});")
r("const DANG_LAM=['soan','xe',XUAT,GIAO];", r'''const DANG_LAM=['soan','xe',XUAT,GIAO];
const bgMo={};try{bgMo.th=localStorage.getItem('tk-bang')}catch(e){}
if(bgMo.th==null)bgMo.th=window.innerWidth>760?'1':''; // máy tính: mở sẵn; điện thoại: gập
$('#bang').addEventListener('toggle',e=>{const k=e.target.dataset&&e.target.dataset.bg;if(!k)return;bgMo[k]=e.target.open?'1':'';if(k==='th')try{localStorage.setItem('tk-bang',bgMo.th)}catch(x){}},true);''')
r("  const gio=t=>{const h=", "  const khuyet=q==='kho'?[]:L.filter(o=>[THU,'xong'].includes(o.status)&&o.xe&&now-(o.xe.giaoAt||0)<7*864e5&&thieuAnh(o).length);\n  const gio=t=>{const h=")
r("  const tom=[tre.length&&", "  if(khuyet.length)nhom.push(`<b>📷 ${khuyet.length} đơn giao trong 7 ngày qua còn thiếu ảnh</b><ul>${khuyet.map(o=>dong(o,thieuAnhTxt(o).replace('📷 ',''))).join('')}</ul>`);\n  const tom=[tre.length&&")
r("lau.length&&lau.length+' nằm lâu'].filter(Boolean).join(' · ');", "lau.length&&lau.length+' nằm lâu',khuyet.length&&khuyet.length+' thiếu ảnh'].filter(Boolean).join(' · ');")
r('''`<details class="bg-canh"><summary>⚠️ ${tom}''', '''`<details class="bg-canh" data-bg="canh"${bgMo.canh?' open':''}><summary>⚠️ ${tom}''')
r("o_('Cần xuất',dem(st(XUAT)),'xuat-hang')", "o_('Cần xuất',dem(x=>x.status===XUAT&&viecKho(x)),'xuat-hang')")
r('''<details class="bg-canh" id="bgHn" style="margin-top:8px;''', '''<details class="bg-canh" id="bgHn" data-bg="hn"${bgMo.hn?' open':''} style="margin-top:8px;''')
r('''  el.innerHTML=canh+`<div class="bg-o">${o}</div>`+hnDs+tt}''', '''  el.innerHTML=canh+`<details class="bg-th" data-bg="th"${bgMo.th?' open':''}><summary>📊 Tổng hợp${giaoHN.length&&q!=='kho'?' · hôm nay giao '+giaoHN.length+' đơn':''}</summary><div class="bg-o">${o}</div>${hnDs}${tt}</details>`}''')
# Số trên tab của Kho: chỉ đếm đơn Kho còn việc
r("&&c[o.status]++);\n  $('#c-thu-tien')", "&&c[o.status]++);\n  if(USER&&USER.q==='kho'){c.soan=orders.filter(o=>o.status==='soan'&&viecKho(o)).length;c[XUAT]=orders.filter(o=>o.status===XUAT&&viecKho(o)).length}\n  $('#c-thu-tien')")

# ---------------------------------------------------------------- Ghép xe: gập tài xế, chép tin cả chuyến
r('''<input data-g="tx" placeholder="Tài xế" value="${esc(v.tx||'')}"><input data-g="sdt" placeholder="SĐT tài xế" inputmode="tel" value="${esc(v.sdt||'')}"><input data-g="tong"''', '''<input data-g="tong"''')
r('''placeholder="Cước cả chuyến (đ) *" value="${esc(v.tong||'')}"></div>''', '''placeholder="Cước cả chuyến (đ) *" value="${esc(v.tong||'')}"></div>
        <details class="nho"${v.tx||v.sdt?' open':''}><summary>+ Ghi tài xế, SĐT (không bắt buộc)</summary><div class="grid"><input data-g="tx" placeholder="Tài xế" value="${esc(v.tx||'')}"><input data-g="sdt" placeholder="SĐT tài xế" inputmode="tel" value="${esc(v.sdt||'')}"></div></details>''')
r('''target="_blank" rel="noopener">🗺 Xem lộ trình trên Google Maps</a>''', '''target="_blank" rel="noopener">🗺 Xem lộ trình trên Google Maps</a>
      <button type="button" data-chep-ghep="${esc(k)}" style="display:block;width:100%;margin-top:8px;color:var(--gd)">📋 Chép tin cả chuyến gửi tài xế</button>''')

# ---------------------------------------------------------------- Đơn đã xong thu gọn: nhãn thiếu ảnh
r('''esc(dt(t))}`:''}</small></span><i>›</i>''', '''esc(dt(t))}`:''}</small>${thieuAnh(o).length?`<small style="color:#b45309;font-weight:600">${esc(thieuAnhTxt(o))}</small>`:''}</span><i>›</i>''')

# ---------------------------------------------------------------- Chọn nhiều đơn
r("const viewCua=o=>Object.keys(VIEWS)", r'''/* ---------- Chọn nhiều đơn rồi xác nhận 1 lần (Đang giao, Thu tiền) ---------- */
let chon={};
const chonDuoc=o=>!timTatCa&&!chiXemQ()&&(view==='dang-giao'&&o.status===GIAO&&!nhieuXe(o)||view==='thu-tien'&&o.status===THU)&&duocThu(o);
function veChon(){const L=Object.keys(chon).map(find).filter(o=>o&&chonDuoc(o)),n=L.length,b=$('#thanhChon');chon={};L.forEach(o=>{chon[o.id]=1});
  document.body.classList.toggle('coChon',!!n);b.hidden=!n;
  b.innerHTML=!n?'':`<div class="tc1"><span>Đã chọn ${n} đơn</span><button type="button" class="link" data-bo-chon>Bỏ chọn hết</button></div><button type="button" class="pri chinh" data-chot-chon>${view==='thu-tien'?`💰 Đã thu đủ tiền ${n} đơn`:`✅ Đã giao tới khách ${n} đơn`}</button>`;return L}
$('#list').addEventListener('change',e=>{if(!('chon' in e.target.dataset))return;const c=e.target.closest('.card');if(e.target.checked)chon[c.dataset.id]=1;else delete chon[c.dataset.id];c.classList.toggle('daChon',e.target.checked);e.target.blur();veChon()});
$('#thanhChon').addEventListener('click',async e=>{
  if(e.target.closest('[data-bo-chon]')){chon={};return renderList()}
  if(!e.target.closest('[data-chot-chon]'))return;
  const thu=view==='thu-tien',ko=thu?0:veChon().filter(o=>!soAnh(o,'anh')).length;
  if(ko&&!await ask(`${ko} đơn trong số đã chọn chưa có ảnh hàng đã giao. Vẫn xác nhận đã giao xong? (Đơn sẽ có nhãn "Thiếu ảnh" để bổ sung sau)`))return;
  const L=veChon(),me=myName(),now=Date.now();if(!L.length)return toast('Các đơn vừa chọn đã được chuyển bước rồi.');
  giuSan=true;giuNhom='';giuLe=true; // cả nhóm hoàn tác chung, nhưng lưu độc lập: 1 đơn vướng thì các đơn khác vẫn lưu
  try{for(const o of L){await api('patch',o.id,thu?{status:'xong',thu:{by:me,at:now}}:{status:THU,xe:Object.assign({},o.xe||{},{giaoAt:now,giaoBy:me})});bao(thu?'thu':'xong',o.id)}
    chon={};veChon();toast(thu?`💰 ${L.length} đơn đã thu đủ tiền → Hoàn tất`:`✅ ${L.length} đơn đã giao xong → Thu tiền`)}
  catch(err){toast('Lưu không được: '+(err&&err.message||err))}
  finally{giuSan=false;giuNhom='';giuLe=false}});
const viewCua=o=>Object.keys(VIEWS)''')

# ---------------------------------------------------------------- Vẽ danh sách
r("$('#l-title').textContent=q?`🔎 Kết quả tìm ở tất cả các bước: ${list.length} đơn`:v.t;$('#l-desc').textContent=q?'Mỗi đơn ghi rõ đang ở bước nào. Xoá chữ trong ô tìm để quay lại tab '+(v.t||'')+'.':v.d;",
  "$('#l-title').textContent=q?`🔎 Tìm ở mọi bước: ${list.length} đơn`:v.t;$('#l-desc').textContent=q?'Mỗi đơn ghi rõ đang ở bước nào. Xoá chữ trong ô tìm để quay lại tab '+(v.t||'')+'.':v.d;$('#l-desc').hidden=!q&&!moHD;$('#l-hd').hidden=!!q;$('#l-hd').textContent=moHD?'Ẩn hướng dẫn':'Hướng dẫn';")
r("  const full=list,tong=list.length;", "  // Mã Kho: đơn còn hàng KHO chờ làm nằm trên, đơn đang chờ xưởng gom xuống dưới\n  const rieng=!q&&USER&&USER.q==='kho'&&(v.st==='soan'||v.st===XUAT),doi=rieng?list.filter(o=>!viecKho(o)):[];if(rieng)list=list.filter(viecKho);\n  const full=list,tong=list.length;")
r('''  el.innerHTML=tHtml+(list.length?sum+''', '''  // Đơn đang gõ / chọn dở mà dữ liệu đơn không đổi thì giữ nguyên khung cũ, khỏi mất chữ
  const giuLai=[].filter.call(el.querySelectorAll('.card[data-nhap]'),c=>{const o=find(c.dataset.id);return o&&veCu[o.id]===chuKy(o)});
  veCu={};list.concat(doi).forEach(o=>{if(!gonDuoc(o))veCu[o.id]=chuKy(o)});
  el.innerHTML=tHtml+(list.length?sum+''')
r("'. Bấm tháng khác ở trên để xem.':'Chưa có đơn nào ở bước này.'}</div>`);", "'. Bấm tháng khác ở trên để xem.':doi.length?'👍 Kho không còn việc nào ở bước này.':'Chưa có đơn nào ở bước này.'}</div>`)\n    +(doi.length?`<details class=\"nhomCho\"${moKhung(null,'cho')}><summary>⏳ <b>${doi.length} đơn</b> đang chờ xưởng, Kho không cần làm gì</summary><div class=\"list\">${doi.map(card).join('')}</div></details>`:'');\n  giuLai.forEach(c=>{const m=el.querySelector(`.card[data-id=\"${c.dataset.id}\"]`);if(m)m.parentNode.replaceChild(c,m)});\n  veChon();")
r("const find=id=>orders.find(o=>o.id===id);\n", r'''const find=id=>orders.find(o=>o.id===id);
let veCu={};
const chuKy=o=>JSON.stringify(o,(k,v)=>k==='tin'||k==='tgCho'||k==='nhacThu'?undefined:v)+hang.filter(j=>j.id===o.id||j.id===o.goc).map(j=>j.k+j.n+j.tt).join()+view+timTatCa;
const danhDau=e=>{const c=e.target.closest('.card');if(c&&!e.target.matches('[type=file],[data-chon]'))c.dataset.nhap='1'};
$('#list').addEventListener('input',danhDau);$('#list').addEventListener('change',danhDau);
let moHD=false;$('#l-hd').onclick=()=>{moHD=!moHD;$('#l-desc').hidden=!moHD;$('#l-hd').textContent=moHD?'Ẩn hướng dẫn':'Hướng dẫn'};
''')
# Form duyệt: bấm vào dòng vàng là bỏ dấu "web đoán"
r("x.hidden=v!=='xuong';inp.required=v==='xuong'}", "x.hidden=v!=='xuong'}\n$('#list').addEventListener('click',e=>{const d=e.target.closest('.pick.doan');if(d&&e.target.matches('input'))d.classList.remove('doan')});")
r("if(e.target.name==='han'&&e.target.form&&e.target.form.dataset.act==='duyet')e.target.dataset.tay='1';", "if(e.target.name==='han'&&e.target.form&&e.target.form.dataset.act==='duyet'){e.target.dataset.tay='1';tuHan(e.target.form)}")
r("document.body.append(b)}\n  b.className=loi", "$('#day').append(b)}\n  b.className=loi")

# ---------------------------------------------------------------- Bấm Duyệt: báo rõ còn thiếu gì
r("btn=f.querySelector('button.pri');btn.disabled=true;", "btn=f.querySelector('button.pri:not([type=button])');if(f.dataset.act==='duyet'){const loi=kiemDuyet(f,find(id)||{});if(loi)return toast(loi)}btn.disabled=true;")
r("$('#list').addEventListener('submit',async e=>{", r'''function kiemDuyet(f,o){const its=o.items||[];
  for(let i=0;i<its.length;i++){const n=f['noi'+i]&&f['noi'+i].value;if(!n)return `Chọn Kho hay Xưởng cho "${its[i].ten}".`;if(n==='xuong'&&!xw(f['xuong'+i].value))return `Ghi tên xưởng cho "${its[i].ten}".`}
  const d=[].find.call(f.querySelectorAll('[data-ngay]'),i=>!i.value||i.value<today());if(d)return `Chọn ngày xong cho ${diemTen(d.dataset.ngay)}.`;
  return !f.han.value?'Chọn hạn giao khách.':f.han.value<today()?'Hạn giao khách đã qua, chọn lại.':''}
$('#list').addEventListener('submit',async e=>{''')

# ---------------------------------------------------------------- Các nút bấm
r("ra.checked=true;setNoi(row,b.dataset.all)});veNgay(f)}", "ra.checked=true;row.classList.remove('doan');setNoi(row,b.dataset.all)});veNgay(f);b.closest('.card').dataset.nhap='1'}")
r("L.lastElementChild.querySelector('input').focus()}", "b.closest('.card').dataset.nhap='1';L.lastElementChild.querySelector('input').focus()}")
r("    else if('edit' in b.dataset){editing=id;editTu=view;fillForm({...o,cuoc:o.cuoc?Number(o.cuoc).toLocaleString('vi-VN'):'',tan:o.tan?String(o.tan).replace('.',','):''});$('#f-title').textContent='Sửa đơn '+id;$('#sub').textContent='Lưu thay đổi';$('#cancelEdit').hidden=false;go('tao-don')}", "    else if('edit' in b.dataset)moSua(o);\n    else if('doiMon' in b.dataset){if(toanQuyen()&&DOI_DUOC.includes(o.status))moSua(o,true)}")
r("if(vuaTao===id)vuaTao='';toast('🚀 Đã gửi đơn '", "if(vuaTao===id)vuaTao='';vuaGui=id;toast('🚀 Đã gửi đơn '")

# ---------------------------------------------------------------- Chuyển tab, tự cập nhật bản mới
r("  soXong=30;thangXem='';\n", "  soXong=30;thangXem='';chon={};moHD=false;\n")
r("$('#list').innerHTML='';renderList()}\n}", "$('#list').innerHTML='';renderList()}else veChon();\n}")
r("if(hang.length||hop.length||hopTg.length||!$('#dlg').hidden||", "if(hang.length||hop.length||hopTg.length||!$('#dlg').hidden||!$('#xemLai').hidden||editing||$('#list .card[data-nhap]')||")

r("function card(o){const chiXem=view==='cua-toi'||chiXemQ();", "function card(o){const chiXem=view==='cua-toi'||chiXemQ()||!duocXem(viewCua(o)||'cua-toi'); // tìm ra đơn ở bước không phải của mình thì chỉ xem")

# ---------------------------------------------------------------- Đang nhấn nút thì chưa vẽ lại danh sách
r("{pending=true;return} // không làm mất ô đang gõ", "{pending=true;return} // không làm mất ô đang gõ\n  if(nhanTu&&Date.now()-nhanTu<3000){pending=true;setTimeout(()=>{if(pending)renderList()},3100);return} // tay đang nhấn: vẽ lại lúc này là bấm trượt nút")
r("let veCu={};\n", """let veCu={};
// Dữ liệu mới về đúng lúc đang nhấn nút thì chờ nhả tay mới vẽ lại
let nhanTu=0;const nhaTay=()=>{const t=nhanTu;setTimeout(()=>{if(nhanTu===t)nhanTu=0;if(pending&&!nhanTu)renderList()},350)};
['touchstart','mousedown'].forEach(n=>document.addEventListener(n,()=>{nhanTu=Date.now()},{capture:true,passive:true}));
['touchend','touchcancel','mouseup'].forEach(n=>document.addEventListener(n,nhaTay,{capture:true,passive:true}));
document.addEventListener('click',()=>{nhanTu=0},true);
""")
r("function renderListForce(){const el=$('#list');const keep=document.activeElement;", "function renderListForce(){const el=$('#list');const keep=document.activeElement;nhanTu=0;")
r("$('#list').innerHTML='';renderList()}else veChon();\n}", "nhanTu=0;$('#list').innerHTML='';renderList()}else veChon();\n}")
# Khung được giữ lại: ô chọn nhiều đơn phải khớp với danh sách đang chọn
r("if(m)m.parentNode.replaceChild(c,m)});", "if(!m)return;m.parentNode.replaceChild(c,m);const k=c.querySelector('[data-chon]');if(k){k.checked=!!chon[c.dataset.id];c.classList.toggle('daChon',k.checked)}});")
r(".dauTrang h1{font-size:20px}", ".dauTrang h1{font-size:19px}.me{margin-left:10px;flex:none}")
r(".hh .kgt,.hh .xgt{margin-left:0}", ".seg span{text-align:center;line-height:1.3;padding:2px 4px}.hh .kgt,.hh .xgt{margin-left:0}")

# ---------------------------------------------------------------- 1 đơn dữ liệu lạ không được làm trống cả danh sách
r("list.map(the).join('')", "list.map(veThe(the)).join('')")
r("doi.map(card).join('')", "doi.map(veThe(card)).join('')")
r("let veCu={};\n", """// 1 đơn có dữ liệu lạ thì chỉ đơn đó báo lỗi, các đơn khác vẫn hiện
const veThe=f=>o=>{try{return f(o)}catch(e){return `<article class="card" data-id="${esc(o&&o.id)}"><div class="dai">⚠️ Đơn ${esc(o&&o.id)} đang có dữ liệu lạ nên chưa hiện được. Chụp màn hình gửi người làm web: ${esc(e&&e.message)}</div></article>`}};
let veCu={};
""")

# ---------------------------------------------------------------- Thông báo đen che nút thì bấm vào là tắt
r("t.className='toast';t.textContent=m;", "t.className='toast';t.textContent=m;t.onclick=()=>t.remove();")

# ---------------------------------------------------------------- Rớt mạng rất ngắn: đơn lưu lại được thì tin cũng phải gửi lại
r("try{await cauNoi(t.b,true)}catch(e){await new Promise(r=>setTimeout(r,1500));if(navigator.onLine===false||hop.some(x=>x.loi)){t.gui=0;catHop();break}} // việc lưu cũng hỏng = mất mạng thật, tin chưa đi: để gửi lại sau",
  """try{await cauNoi(t.b,true)}catch(e){const mat=()=>navigator.onLine===false||hop.some(x=>x.loi);let dut=false;for(let i=0;i<6;i++){dut=dut||mat();await new Promise(r=>setTimeout(r,250))}
      if(dut||mat()){t.gui=0;catHop();if(mat())break;continue}} // việc lưu cũng hỏng = mất mạng thật, tin chưa đi: để gửi lại sau, mạng có lại rồi thì gửi luôn""")

# ---------------------------------------------------------------- Thông báo đen: trải ngang thay vì cột hẹp cao che nút; cảnh báo đầu trang đúng màu cam
r(".toast{position:fixed;left:50%;bottom:20px;transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:12px 18px;border-radius:10px;z-index:9;max-width:calc(100% - 32px)}",
  ".toast{position:fixed;left:16px;right:16px;bottom:20px;margin:0 auto;max-width:520px;text-align:center;background:var(--ink);color:var(--bg);padding:12px 18px;border-radius:10px;z-index:9;overflow-wrap:anywhere}")
r(".bg-canh summary{padding:10px 12px;", ".bg-canh summary{color:#8a3b00;padding:10px 12px;")
open(sys.argv[2], 'w', encoding='utf-8').write(s)
print('xong', len(s))
