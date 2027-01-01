# Dựng trang chạy thử đợt 1 từ p1.html: dữ liệu mẫu, không gọi máy chủ nào
import re
s=open('p1.html',encoding='utf-8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
def rx(p,b):
    global s
    s,n=re.subn(p,lambda m:b,s,count=1,flags=re.S);assert n==1,p
rx(r"const API='[^']+'","const API='mau'")
rx(r'const NGUOI=\{.*?\};','const NGUOI={};NGUOI[bam("0001")]=["Hương","sale"];NGUOI[bam("0002")]=["Tú","all"];NGUOI[bam("0003")]=["Kho","kho"];')
rx(r"const WEB='[^']+'","const WEB=''")
rx(r'<title>.*?</title>\n<meta name="description"[^>]*>','''<title>Chạy thử triển khai đơn hàng</title>
<meta name="claude:search" content="Bản chạy thử trang triển khai đơn hàng đá với đơn mẫu. Người xem đổi vai Sale, Trưởng phòng hoặc Kho, bấm lần lượt 9 điểm mới như ngày khách cần hàng, gửi duyệt luôn, duyệt có gợi ý sẵn, đổi món, chép tin tài xế, chọn nhiều đơn. Giao diện nền trắng, đầu trang xanh lá, giống một bảng theo dõi đơn hàng theo từng bước.">''')
r('<body>\n','<body class="demo">\n'+open('thu/khung.html',encoding='utf-8').read())
r('</style>\n</head>',open('thu/khung.css',encoding='utf-8').read()+'</style>\n</head>')
mau=open('thu/mau.js',encoding='utf-8').read().split("if(typeof module")[0]
r('<script>\n(function(){\nconst $=','<script>\n'+mau+open('thu/gia.js',encoding='utf-8').read()+'</script>\n<script>\n(function(){\nconst $=')
r("load();setInterval(()=>{if(!document.hidden)load()},30000);",open('thu/dan.js',encoding='utf-8').read())
# bản thử không cần dò bản web mới
rx(r"kiemBan\(\);setInterval\(\(\)=>\{if\(!document\.hidden\)kiemBan\(\)\},5\*60e3\);document\.addEventListener\('visibilitychange',\(\)=>\{if\(!document\.hidden\)kiemBan\(\)\}\);","")
for x in ['script.google','api.telegram.org/bot\'+TG.token+\'/sendX','github.io','81e5d2bf','c9b605a7','5b80b3c6','2723c7ac','d7ddebfa','631a0b74','ed35b91e','24d17c29','AKfyc']:
    assert x not in s,x
open('thu/trang/index.html','w',encoding='utf-8').write(s);print('trang thử',len(s))
