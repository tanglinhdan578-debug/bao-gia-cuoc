# Vá trang triển khai: nhận tờ đơn đặt hàng, điền sẵn form. python3 va.py <vào> <ra>
import sys,re
s=open(sys.argv[1],encoding='utf-8').read();J=open('them.js',encoding='utf-8').read();C=open('them.css',encoding='utf-8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
r('</style>\n</head>',C+'</style>\n</head>')
# khung báo và nút chọn ảnh ở đầu form
r('''    <form id="f" class="form" autocomplete="off">
''','''    <form id="f" class="form" autocomplete="off">
      <div id="toDon" class="toDon" aria-live="polite" hidden></div>
      <label class="up" id="anhDonO"><input type="file" accept="image/*" id="anhDon">📷 Điền từ ảnh chụp đơn đặt hàng <small>hoặc bấm Ctrl + V để dán ảnh</small></label>
''')
# thêm 2 đơn vị có trên tờ đơn mà bên này chưa có
r("cuon:'cuộn',lop:'lớp'};\nconst DVT_CHON","cuon:'cuộn',lop:'lớp',md:'m dài',bo:'bộ'};\nconst DVT_CHON")
r("cuon:'cuộn',lop:'lớp'};\n/* Danh mục","cuon:'cuộn',lop:'lớp',md:'mét dài',bo:'bộ'};\n/* Danh mục")
r("  // Ô số tấn còn trống (hoặc đang là số tự tính)","  if(tan.dataset.uoc==='1'){h.hidden=false;h.textContent='Web ước theo số kg của các đơn cũ cùng loại đá. Cân thật khác thì sửa lại.';return}\n  // Ô số tấn còn trống (hoặc đang là số tự tính)")
# 2 đơn vị này chỉ hiện trong ô chọn khi tờ đơn có ghi, nhập tay thì y như cũ
r("${Object.keys(DVT).map(v=>`<option value=\"${v}\"","${Object.keys(DVT).filter(v=>!/^(md|bo)$/.test(v)||it.dvt===v).map(v=>`<option value=\"${v}\"")
# bản nháp giữ luôn tờ đơn đang điền
r("layKho:layVal(),can:canVal()};FIELDS.forEach(f=>o[f]=$('#'+f).value);localStorage.setItem('tk-draft'","layKho:layVal(),can:canVal()};if(toDon)o.td=toDon;if(toDon)o.sale=saleVal();FIELDS.forEach(f=>o[f]=$('#'+f).value);localStorage.setItem('tk-draft'")
r("function fillForm(o){\n","function fillForm(o){\n  tdMo(o.td);\n")
r("$('#dc').dispatchEvent(new Event('input'));renderItems();\n}","$('#dc').dispatchEvent(new Event('input'));renderItems();tdVe();\n}")
r("function veCheDo(){const f=$('#f');f.classList.toggle('suaHang',!!cheDoHang);","function veCheDo(){const f=$('#f');f.classList.toggle('suaHang',!!cheDoHang);f.classList.toggle('dangSua',!!editing);")
# đơn lưu ra y như nhập tay; chỉ ghi nhớ trên máy này là tờ đơn nào đã lên đơn nào
r("  let id=editing;if(id){const c=find(id);if(!c||c.status!==editSt)return daDoi()}\n","  let id=editing;if(id){const c=find(id);if(!c||c.status!==editSt)return daDoi()}\n  const soTD=!id&&toDon?toDon.id:'';\n")
r("await api('save',Object.assign({},d,{id,createdAt:now,createdBy:me},them))}","await api('save',Object.assign({},d,{id,createdAt:now,createdBy:me},them));tdGhiNho(soTD,id)}")
# đăng nhập xong / tải xong dữ liệu thì điền tờ đơn đang chờ
r("$('#login').hidden=true;go(duocXem(view)?view:QUYEN[USER.q][0]);counts();return true}","$('#login').hidden=true;go(duocXem(view)?view:QUYEN[USER.q][0]);counts();if(ready||orders.length)setTimeout(tdTiep,0);return true}")
r("$('#st').hidden=true;if(dau&&view==='dieu-xe')renderList();","$('#st').hidden=true;if(dau)setTimeout(tdTiep,0);if(dau&&view==='dieu-xe')renderList();")
# phần mã mới nằm ngay trước phần "Kiểm tra lại đơn"
r("/* ---------- Kiểm tra lại đơn rồi gửi duyệt luôn, hoặc để ở 1b ---------- */",J+"/* ---------- Kiểm tra lại đơn rồi gửi duyệt luôn, hoặc để ở 1b ---------- */")
r("load();setInterval(()=>{if(!document.hidden)load()},30000);","tdHash();load();setInterval(()=>{if(!document.hidden)load()},30000);")
open(sys.argv[2],'w',encoding='utf-8').write(s)
open(sys.argv[2].replace('.html','.js'),'w',encoding='utf-8').write('\n;\n'.join(re.findall(r'<script>(.*?)</script>',s,re.S)))
print('đã vá',len(s))
