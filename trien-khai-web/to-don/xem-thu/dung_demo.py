# Dựng bản xem thử: trang Triển khai (máy chủ giả) + trang Tạo đơn (bỏ dấu, chữ ký, QR, số tài khoản). Chạy trong thư mục tudon/demo
import re,json
T='../../dot-1/chay-thu/'
def sua(s):
    def r(a,b,n=1):
        assert s[0].count(a)==n,(s[0].count(a),a[:100]);s[0]=s[0].replace(a,b)
    def rx(p,b,fl=re.S):
        s[0],n=re.subn(p,lambda m:b,s[0],count=1,flags=fl);assert n==1,p
    return r,rx
# ---- trang Triển khai
s=[open('../p3.html',encoding='utf-8').read()];r,rx=sua(s)
rx(r"const API='[^']+'","const API='mau'")
rx(r'<link rel="preconnect" href="https://script\.google\.com[^>]*>\n','');rx(r'<link rel="preconnect" href="https://script\.googleusercontent[^>]*>\n','')
rx(r'const NGUOI=\{.*?\};','const NGUOI={};NGUOI[bam("0001")]=["Tú","sale"];NGUOI[bam("0002")]=["Văn","all"];')
rx(r"const WEB='[^']+'","const WEB=''")
rx(r'<title>.*?</title>\n<meta name="description"[^>]*>','''<title>Tờ đơn sang triển khai</title>
<meta name="claude:search" content="Bản xem thử cách chuyển tờ đơn đặt hàng đá sang đơn triển khai mà không phải gõ lại. Có 3 bước: tờ đơn với nút Triển khai màu xanh, form đơn triển khai đã điền sẵn và viền vàng chỗ cần xem lại, rồi danh sách đơn chờ duyệt. Có thể chọn ảnh tờ đơn để trang đọc chữ ngay trên máy. Dữ liệu khách đều là mẫu.">''')
r('<body>\n','<body class="demo" data-b="1">\n'+open('khung.html',encoding='utf-8').read())
r('</style>\n</head>',open('khung.css',encoding='utf-8').read()+'</style>\n</head>')
mau=open(T+'mau.js',encoding='utf-8').read().split("if(typeof module")[0]
gia=open(T+'gia.js',encoding='utf-8').read()
def g(a,b):
    global gia
    assert gia.count(a)==1,(gia.count(a),a[:80]);gia=gia.replace(a,b)
# tệp của chính trang (bộ đọc chữ, ảnh mẫu) thì tải thật, còn lại đi vào máy chủ giả
g("window.fetch=function(u,o){var q={};","var that=window.fetch;window.fetch=function(u,o){if(/^(doc-anh\\/|mau-don\\.jpg$)/.test(String(u)))return that.call(window,u,o);var q={};")
g("if(q.a==='save'){x=Object.assign({},q.don);delete x._cot;M.ds=L=L.filter(function(y){return y.id!==x.id}).concat(x)}","if(q.a==='save'){x=Object.assign({},q.don);delete x._cot;M.ds=L=L.filter(function(y){return y.id!==x.id}).concat(x);if(M.luu)M.luu(x)}")
# đơn mẫu: 1 đơn chờ duyệt là đủ, đá rối ghi đúng tên, 1 đơn ở bước Thu tiền có số tiền từ tờ đơn
g("var M={ds:donMau(),","function dsMau(){var n=0,t=0;return donMau().filter(function(o){return o.status!=='duyet'||!n++}).map(function(o){var r=0,k=0;o.items.forEach(function(i){if(i.ten==='Đá rối vàng'){i.ten='Đá rối vàng băm';i.qc='';i.vien=0;r+=i.m2}else if(i.dvt==='m2')k+=i.m2*(+i.qc.split('x')[2]||2)*.027;else if(i.dvt==='bao')k+=i.sl*(/15kg/.test(i.qc)?.015:.025)});if(r)o.tan=Math.round((k+r*.055)*100)/100;if(o.status==='Chờ thu tiền'&&!t++)o.don={id:'mau',so:'1',ma:'',ngay:'',tong:15400000,ung:4620000,con:10780000};return o})}\n  var M={ds:dsMau(),")
g("M.lai=function(){M.ds=donMau();","M.lai=function(){M.ds=dsMau();")
r('<script>\n(function(){\nconst $=','<script>\n'+mau+gia+'</script>\n<script>\n(function(){\nconst $=')
r("tdHash();load();setInterval(()=>{if(!document.hidden)load()},30000);",open('dan.js',encoding='utf-8').read())
rx(r"kiemBan\(\);setInterval\(\(\)=>\{if\(!document\.hidden\)kiemBan\(\)\},5\*60e3\);document\.addEventListener\('visibilitychange',\(\)=>\{if\(!document\.hidden\)kiemBan\(\)\}\);","")
CAM=['script.google','api.telegram.org/bot\'+TG.token+\'/sendX','github.io','81e5d2bf','c9b605a7','5b80b3c6','2723c7ac','d7ddebfa','631a0b74','ed35b91e','24d17c29','AKfyc']
for x in CAM: assert x not in s[0],x
open('trang/index.html','w',encoding='utf-8').write(s[0])
open('trang.js','w',encoding='utf-8').write('\n;\n'.join(re.findall(r'<script>(.*?)</script>',s[0],re.S)))
# ---- trang Tạo đơn
d=[open('../tao-don.html',encoding='utf-8').read()];r,rx=sua(d)
def o(chu,w,h): # ô trống có chữ thay cho logo, mã QR, dấu
    import urllib.parse
    return 'data:image/svg+xml,'+urllib.parse.quote(f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}"><rect x="2" y="2" width="{w-4}" height="{h-4}" fill="#f4f4f4" stroke="#aaa" stroke-width="2" stroke-dasharray="8 6"/><text x="50%" y="53%" text-anchor="middle" font-family="sans-serif" font-size="{max(18,w//11)}" fill="#777">{chu}</text></svg>')
A=json.dumps({'logo':o('LOGO',300,240),'qr':o('Mã QR',240,300),'dau':o('Dấu, chữ ký',380,200)},ensure_ascii=False)
rx(r'<script src="assets/anh\.js"></script>.*?<script src="vendor/jspdf\.umd\.min\.js"></script>','<script>\n// Bản xem thử: không có dấu, chữ ký, mã QR thật; đơn chỉ nhớ trong lúc đang mở trang\nwindow.ANH=window.ANH_MK=window.ANH_TP='+A+''';
{ const K = {}; Object.defineProperty(window, 'localStorage', { value: { getItem: k => k in K ? K[k] : null, setItem: (k, v) => { K[k] = String(v); }, removeItem: k => { delete K[k]; } } }); }
</script>''')
# số điện thoại, mã số thuế, số tài khoản, tên người ký: thay bằng chữ mẫu
d[0]=re.sub(r"mst: '[^']*'","mst: '(có trên tờ thật)'",d[0]);d[0]=re.sub(r"stk: '[^']*'","stk: 'Số tài khoản: (có trên tờ thật)'",d[0]);d[0]=re.sub(r"hotline: '[^']*'","hotline: '0900.000.000'",d[0]);d[0]=re.sub(r"diachi: '[^']*'","diachi: 'ĐỊA CHỈ: (có trên tờ thật)'",d[0])
rx(r"nguoiKy: '[^']*'","nguoiKy: '(người ký)'");rx(r"const SALE_PHONE = \{[^}]*\};","const SALE_PHONE = { 'Tú': '0900.000.000', 'Thảo': '0900.000.000', 'Hương': '0900.000.000', 'Maika': '0900.000.000', 'Phúc': '0900.000.000' };")
rx(r"\$\('xuat'\)\.onclick = async \(\) => \{.*?\n\};\n","""$('xuat').onclick = () => {
  const o = readForm(), err = validate(o); if (err) { say(err); return; }
  say(`Đã lưu "${saveOrder(o)}". Bản xem thử không tải file. ${nhacNgay() ? 'Xem lại ngày giao trước khi gửi khách.' : 'Khách chốt thì bấm 🚚 Triển khai.'}`);
};
""")
r("moTK(s) {\n  const url = new URL('trien-khai.html#nhan=' + s, location.href).href;\n  if (matchMedia('(pointer:coarse)').matches || !window.open(url, '_blank')) top.location.href = url;\n}","moTK(s) { parent.postMessage({ nhan: s }, '*'); } // bản xem thử: chuyển thẳng sang bước 2")
rx(r"async function capture\(\) \{.*?\n\}\n","");rx(r"function toBlob\(canvas, fmt\) \{.*?\n\}\n","")
# điện thoại: phần Xuất file, xem trước, đơn đã lưu lên trước, form sửa xuống dưới
r('</style>\n</head>','''@media(max-width:900px){.grid>.side{order:-1}}
[aria-label="Định dạng xuất"],.don,#dsales,#dung{display:none!important}
body>.wrap>h1,.sub{display:none!important}#trienkhai,#hist [data-tk]:not(.roi){outline:3px solid #ffb300;outline-offset:2px}
.pvin{position:relative}.pvin:after{content:"MẪU XEM THỬ";position:absolute;left:0;right:0;top:42%;text-align:center;font:700 90px sans-serif;color:rgba(0,0,0,.07);transform:rotate(-18deg);pointer-events:none}
</style>
</head>''')
m=open('../../tudon/demo/don-mau.js',encoding='utf-8').read()
r("newOrder(); renderHist();\n",m+"newOrder(); moMau(); renderHist();\n")
rx(r'<title>.*?</title>','<title>Tạo đơn đặt hàng (bản xem thử)</title>')
for x in ['075197006503','075195013522','3604094327','1401 9999','49191777','611 93 96','0944.617','0974.721','0984.420','0948.245','0985.241','0946 252','VÒNG','assets/','vendor/','Đào Thị']: assert x not in d[0],x
open('trang/tao-don.html','w',encoding='utf-8').write(d[0])
open('tao-don.js','w',encoding='utf-8').write(re.findall(r'<script>(.*?)</script>',d[0],re.S)[-1])
print('bản xem thử:',len(s[0]),'+',len(d[0]))
