/* ---------- Đọc ảnh "Đơn đặt hàng" ngay trên máy: ảnh không gửi đi đâu ----------
   1. Tìm khung bảng theo đường kẻ  2. Cắt từng ô xếp thành hàng dọc rồi mới đọc chữ
   3. Nhân cộng lại để soát số       4. Trả về dữ liệu y như trang Tạo đơn chuyển sang */
var DOC_ANH=(function(){
  var GOC='doc-anh/',may=null,dangNap=null,nho=false;
  function boDau(v){return String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase()}
  function tai(url,ham){return fetch(url).then(function(r){if(!r.ok)throw new Error('không tải được bộ đọc chữ');
    if(!r.body||!r.body.getReader)return r.text();
    var d=r.body.getReader(),p=[],n=0,g=new TextDecoder();
    return (function tiep(){return d.read().then(function(x){if(x.done)return p.join('')+g.decode();n+=x.value.length;p.push(g.decode(x.value,{stream:true}));ham(n);return tiep()})})()})}
  function themJs(u){return new Promise(function(ok,hong){var s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=function(){hong(new Error('không tải được bộ đọc chữ'))};document.head.appendChild(s)})}
  // Nạp bộ đọc chữ: chỉ lần đầu, khoảng 3 MB
  function nap(bao){if(may)return Promise.resolve(may);if(dangNap)return dangNap;
    dangNap=(window.Tesseract?Promise.resolve():themJs(GOC+'tesseract.min.js')).then(function(){return tai(GOC+'vie.txt',function(n){bao('Đang tải bộ đọc chữ (chỉ lần đầu)',Math.min(.35,n/5e6*.35))})}).then(function(t){
      var b=atob(t.replace(/\s/g,'')),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);
      var goc=new URL(GOC,location.href).href;
      return Tesseract.createWorker([{code:'vie',data:a}],1,{workerPath:goc+'worker.min.js',corePath:goc.replace(/\/$/,''),workerBlobURL:false,cacheMethod:'none',gzip:false,logger:function(m){if(nap.nghe)nap.nghe(m)}})
    }).then(function(w){may=w;return w}).catch(function(e){dangNap=null;throw e});
    return dangNap}
  function moAnh(f){return new Promise(function(ok,hong){var u=URL.createObjectURL(f),i=new Image();i.onload=function(){URL.revokeObjectURL(u);ok(i)};i.onerror=function(){URL.revokeObjectURL(u);hong(new Error('không mở được ảnh này'))};i.src=u})}
  // Ảnh tạm: dùng xong thì bỏ ngay, iPhone cho ít bộ nhớ ảnh
  var BO=[];
  function donBo(){BO.forEach(function(c){c.width=c.height=0});BO=[]}
  function khung(w,h){var c=document.createElement('canvas');BO.push(c);c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c}
  // Gộp 2 điểm liền nhau: ảnh thu nhỏ làm 1 đường kẻ nhoè ra 2 hàng, mỗi hàng nhạt đi
  function gop(L,W,H,b){var R=new Uint8Array(L.length),n=L.length;for(var i=0;i<n;i++){var j=i+b,v=255-L[i]+(j<n?255-L[j]:0);R[i]=v>255?255:v}return R}
  function doSang(cv){var W=cv.width,H=cv.height,d=cv.getContext('2d').getImageData(0,0,W,H).data,L=new Uint8Array(W*H);for(var i=0,j=0;i<L.length;i++,j+=4)L[i]=(d[j]*77+d[j+1]*150+d[j+2]*29)>>8;return L}
  // Đường kẻ ngang dài: [{y0,y1,x0,x1}]. D = độ đậm đã gộp theo chiều dọc
  function keNgang(D,W,H,ng,tl){tl=tl||.42;var R=[],y,x,i;
    for(y=0;y<H;y++){var b=-1,tot=0,bx=0,ex=0,ho=0;
      for(x=0,i=y*W;x<W;x++,i++){if(D[i]>ng){if(b<0)b=x;ho=0;if(x-b+1>tot){tot=x-b+1;bx=b;ex=x}}else if(b>=0&&++ho>3){b=-1;ho=0}}
      if(tot>=W*tl){var c=R[R.length-1];if(c&&y-c.y1<=2&&Math.abs(c.x0-bx)<W*.03&&Math.abs(c.x1-ex)<W*.03){c.y1=y;c.x0=Math.min(c.x0,bx);c.x1=Math.max(c.x1,ex)}else R.push({y0:y,y1:y,x0:bx,x1:ex})}}
    return R.filter(function(k){return k.y1-k.y0<=H*.006+5})}
  // Đường kẻ dọc trong 1 hàng của bảng. D = độ đậm đã gộp theo chiều ngang
  function keDoc(D,W,a,b,x0,x1,ng){var y0=a+3,y1=b-3,n=y1-y0+1,R=[],x,y;if(n<8)return R;
    for(x=Math.max(0,x0-3);x<=Math.min(W-1,x1+3);x++){var t=0;for(y=y0;y<=y1;y++)if(D[y*W+x]>ng)t++;if(t>=n*.9){var c=R[R.length-1];if(c&&x-c.b<=2)c.b=x;else R.push({a:x,b:x})}}
    return R.filter(function(k){return k.b-k.a<=9})}
  // Thử vài độ đậm, lấy lần ra nhiều ô nhất
  function timBang(L,W,H,mo){var Dn=gop(L,W,H,W),Dd=gop(L,W,H,1),tot=null,nhieu=0;
    (mo?[150,125,100,75,58,44]:[150,125,100,75]).forEach(function(ng){var N=keNgang(Dn,W,H,ng),hang=[];
      for(var i=0;i+1<N.length;i++){var p=N[i],q=N[i+1];if(Math.abs(p.x0-q.x0)>W*.02||Math.abs(p.x1-q.x1)>W*.02)continue;
        var K=keDoc(Dd,W,p.y1,q.y0,p.x0,p.x1,ng);if(K.length>=2&&Math.abs(K[0].a-p.x0)<W*.015&&Math.abs(K[K.length-1].b-p.x1)<W*.015)hang.push({y0:p.y1+1,y1:q.y0-1,D:K,x0:p.x0,x1:p.x1})}
      var H2=[];hang.forEach(function(h){var c=H2[H2.length-1];if(!c||h.y0-c.y1<14)H2.push(h);else if(H2.length<3)H2=[h]}); // chỉ giữ các hàng liền khối
      var o=H2.reduce(function(a,h){return a+h.D.length-1},0);if(H2.length>=4&&H2.some(function(h){return h.D.length>=8})&&o>nhieu){nhieu=o;tot=H2}});
    return tot}
  // Ảnh chụp cả màn hình máy tính: tờ đơn chỉ nằm 1 góc. Nhóm đường kẻ thẳng hàng, dài bằng nhau là bảng hàng, cắt riêng vùng đó ra
  // (mã QR, con dấu, các ô nhập cũng có đường kẻ đều nhau nên trả về vài vùng, vùng nào đúng là bảng thì mới lấy)
  function timVung(L,W,H){var D=gop(L,W,H,W),V=[];
    [125,90,65,48].forEach(function(ng){var G=[];keNgang(D,W,H,ng,.16).forEach(function(k){var g=G.filter(function(g){return Math.abs(g.x0-k.x0)<=4&&Math.abs(g.x1-k.x1)<=4})[0];if(g){g.n++;g.y1=k.y1}else G.push({x0:k.x0,x1:k.x1,y0:k.y0,y1:k.y1,n:1})});
      G.forEach(function(g){if(g.n<5)return;var c=V.filter(function(v){return Math.abs(g.x0-v.x0)<=6&&Math.abs(g.x1-v.x1)<=6})[0];if(!c)V.push(g);else if(g.n>c.n){c.n=g.n;c.y0=Math.min(c.y0,g.y0);c.y1=Math.max(c.y1,g.y1)}})});
    return V.sort(function(a,b){return b.n*(b.x1-b.x0)-a.n*(a.x1-a.x0)}).slice(0,6).map(function(v){var r=v.x1-v.x0;
      return{x0:Math.max(0,Math.round(v.x0-r*.05)),x1:Math.min(W,Math.round(v.x1+r*.05)),y0:Math.max(0,Math.round(v.y0-r*.34)),y1:Math.min(H,Math.round(v.y1+r*.42))}})}
  function oCua(h){var R=[];for(var i=0;i+1<h.D.length;i++)R.push({x0:h.D[i].b+2,x1:h.D[i+1].a-2,y0:h.y0+1,y1:h.y1-1});return R}
  // Ghép các mảnh ảnh thành 1 cột dọc, nền trắng, chữ đậm lên
  function ghep(cv,M,k){var le=24,y=le,w=0;
    // iPhone chỉ cho ảnh tới 16,7 triệu điểm: đơn quá dài thì thu nhỏ vừa đủ
    var r0=0,h0=0;M.forEach(function(m){r0=Math.max(r0,m.x1-m.x0);h0+=m.y1-m.y0});var S=(r0*k+le*2)*(h0*k+M.length*16+le*2);if(S>14e6)k*=Math.sqrt(14e6/S);
    M.forEach(function(m){m.w=(m.x1-m.x0)*k;m.h=(m.y1-m.y0)*k;w=Math.max(w,m.w);m.ty=y;y+=m.h+16});
    var c=khung(w+le*2,y+le),g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
    M.forEach(function(m){if(m.w>2&&m.h>2)g.drawImage(cv,m.x0,m.y0,m.x1-m.x0,m.y1-m.y0,le,m.ty,m.w,m.h)});
    var de=nho?130:90,tr=nho?235:200,I=g.getImageData(0,0,c.width,c.height),d=I.data;for(var i=0;i<d.length;i+=4){var v=(d[i]*77+d[i+1]*150+d[i+2]*29)>>8;v=v>tr?255:v<de?0:Math.round((v-de)*255/(tr-de));d[i]=d[i+1]=d[i+2]=v}g.putImageData(I,0,0);return c}
  // Chữ đọc được chia về từng mảnh theo chiều dọc
  function chia(M,kq){M.forEach(function(m){m.dong=[]});
    (kq.data.lines||[]).forEach(function(l){(l.words||[]).forEach(function(w){var y=(w.bbox.y0+w.bbox.y1)/2,m=null;for(var i=0;i<M.length;i++)if(y>=M[i].ty-7&&y<=M[i].ty+M[i].h+7){m=M[i];break}
      if(!m)return;var c=m.dong[m.dong.length-1];if(c&&c.l===l)c.t+=' '+w.text;else m.dong.push({l:l,t:w.text,y:y})})});
    M.forEach(function(m){m.dong.sort(function(a,b){return a.y-b.y});m.t=m.dong.map(function(d){return d.t.trim()}).filter(Boolean).join('\n')})}
  var so=function(s){var x=String(s||'').replace(/[^\d]/g,'');return x?parseInt(x,10):0};
  // "1.234,5" · "28" · "28.5" · "1.250" (chấm hàng nghìn)
  function le(s){var x=String(s||'').replace(/[^\d.,]/g,'');if(!x)return 0;if(/^[1-9]\d{0,2}(\.\d{3})+(,\d*)?$/.test(x))x=x.replace(/\./g,'');var v=parseFloat(x.replace(',','.'));return isFinite(v)?v:0}
  // CHỮ IN HOA trên tờ đơn -> viết thường đúng kiểu tên riêng; giữ nguyên chữ viết tắt không có nguyên âm (KTS, TP, HCM, FGM)
  function tenRieng(s){return String(s||'').split(/(\s+|[-–,./()])/).map(function(w){if(!/[A-ZÀ-Ỹ]/.test(w)||/\d/.test(w)||w!==w.toUpperCase())return w;var k=boDau(w);if(!/[aeiou]/.test(k)&&!(/y/.test(k)&&w.length<=3&&k!=='cty'&&k!=='ty'))return w;if(/^(QL|TL|DT|CTY|KCN|KDC|UBND|TNHH)$/.test(w))return w;return w.charAt(0)+w.slice(1).toLowerCase()}).join('')}
  function cauThuong(s){s=String(s||'').trim();return s&&s===s.toUpperCase()?s.charAt(0)+s.slice(1).toLowerCase():s}
  // Số ký tự phải sửa để a thành b (chỉ cần biết 0, 1, 2 hay nhiều hơn)
  function lech(a,b){if(a===b)return 0;if(Math.abs(a.length-b.length)>2)return 9;var p=[],i,j;for(j=0;j<=b.length;j++)p[j]=j;for(i=1;i<=a.length;i++){var c=[i];for(j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]}
  var DM=null,gon=function(v){return boDau(v).replace(/[^a-z0-9]/g,'')};
  function danhMuc(L){DM=(L||[]).map(function(x){return{ten:x[0],qc:x[1],k:gon(x[0]),q:gon(x[1])}})}
  function khopHang(x){x.qc=x.qc.replace(/^d[^\s\d]{0,3}y\s*(?=[\d.,])/i,'Dày ').replace(/(\d)\s*cm$/i,'$1cm');if(!DM||!x.ten)return;var k=gon(x.ten),q=gon(x.qc),tot=null,d=9;
    DM.forEach(function(m){var l=lech(m.k,k);if(l<d||tot&&l===d&&m.q===q&&tot.q!==q){d=l;tot=m}});
    if(tot&&d<=(k.length>=14?2:k.length>=8?1:0)){x.ten=tot.ten;x.danhMuc=true;var c=DM.filter(function(m){return m.k===tot.k&&m.q===q&&q})[0];if(c&&/^[\dxX.,\s]+$/.test(c.qc))x.qc=c.qc}}
  /* Bộ đọc hay nhả đôi 1 nguyên âm ("Phạam", "Tâàu"). Tiếng Việt không có chữ như vậy nên bỏ bớt 1. Giữ chữ nào thì dò theo tên tỉnh, họ, các đơn cũ */
  var TD={},DIA='Hà Nội|Hồ Chí Minh|Hải Phòng|Đà Nẵng|Cần Thơ|An Giang|Bà Rịa|Vũng Tàu|Bạc Liêu|Bắc Giang|Bắc Ninh|Bến Tre|Bình Dương|Bình Định|Bình Phước|Bình Thuận|Cà Mau|Cao Bằng|Đắk Lắk|Đắk Nông|Điện Biên|Đồng Nai|Đồng Tháp|Gia Lai|Hà Giang|Hà Tĩnh|Hải Dương|Hậu Giang|Hưng Yên|Khánh Hoà|Kiên Giang|Kon Tum|Lai Châu|Lạng Sơn|Lào Cai|Lâm Đồng|Long An|Nam Định|Nghệ An|Ninh Bình|Ninh Thuận|Phú Thọ|Phú Yên|Quảng Bình|Quảng Nam|Quảng Ngãi|Quảng Ninh|Quảng Trị|Sóc Trăng|Tây Ninh|Thái Bình|Thái Nguyên|Thanh Hoá|Tiền Giang|Trà Vinh|Tuyên Quang|Vĩnh Long|Vĩnh Phúc|Yên Bái|Sài Gòn|Thủ Đức|Đà Lạt|Nha Trang|Phú Quốc|Phan Thiết|Biên Hoà|Củ Chi|Hóc Môn|Bình Chánh|Nhà Bè|Cần Giờ|Cần Giuộc|Cần Đước|Bến Lức|Đức Hoà|Long Thành|Nhơn Trạch|Trảng Bom|Long Khánh|Xuân Lộc|Bảo Lộc'.split('|');
  function tuDien(L){(L||[]).forEach(function(t){String(t||'').normalize('NFC').toLowerCase().split(/[^a-zà-ỹđ]+/).forEach(function(w){if(w.length>1)TD[w]=(TD[w]||0)+1})})}
  tuDien(DIA.concat(['Nguyễn Trần Lê Phạm Hoàng Huỳnh Phan Vũ Võ Đặng Bùi Đỗ Hồ Ngô Dương Lý Đào Đinh Trương Mai Lâm Phùng Tạ Tô Châu Tăng Thái Cao Hà Lưu Quách Trịnh Đoàn Kiều Triệu Văn Thị Ngọc Hữu Đức Minh Quốc Thanh Anh Hùng Dũng Tuấn Bảo Khải Phượng Hường Thảo Quỳnh Nghĩa Đạt Tiến Vỹ Lợi Ước Mỹ','số đường ấp thôn xã phường quận huyện tỉnh thành phố khu công trình cửa hàng khách sạn nhà chùa trường biệt thự vỉa hè hẻm ngõ lô cầu chợ ngã tư bậc thang đá chẻ tay']));
  function boDoi(t){return String(t||'').normalize('NFC').replace(/([a-zà-ỹ])q\1/g,'$1').replace(/[A-Za-zÀ-ỹ]{3,}/g,function(w){for(var i=0;i+1<w.length;i++){var a=w[i],b=w[i+1],x=boDau(a);
        if(x!==boDau(b)||!/[aeiouy]/.test(x)||boDau(a)===a.toLowerCase()&&boDau(b)===b.toLowerCase()||/[ưừứửữự]/i.test(a)&&/u/i.test(b)||/[oòóỏõọ]/i.test(a)&&/[oòóỏõọ]/i.test(b))continue;
        var w1=w.slice(0,i+1)+w.slice(i+2),w2=w.slice(0,i)+(i?b:b.toUpperCase())+w.slice(i+2);w=(TD[w2.toLowerCase()]||0)>(TD[w1.toLowerCase()]||0)?w2:w1;i--}return w})}
  // Chỉ sửa dấu khi CẢ đoạn cuối của địa chỉ là tên tỉnh. Thạnh Hoá (Long An), Long Thạnh là nơi khác nên không đụng tới
  function suaDia(t){t=t.normalize('NFC');var m=/^([\s\S]*(?:\s-\s|,\s*))([^,]+)$/.exec(t);if(!m)return t;var k=boDau(m[2]).trim();for(var i=0;i<DIA.length;i++)if(boDau(DIA[i])===k&&!/^(thanh hoa|long thanh)$/.test(k))return m[1]+DIA[i];return t}
  // "NGUYỄN" hay bị đọc thành "NGUYÊN": đứng trước chữ khác thì là họ Nguyễn
  function suaHo(t){return t.replace(/Nguyên(?=\s+[A-ZÀ-Ỹ])/g,'Nguyễn').replace(/NGUYÊN(?=\s+[A-ZÀ-Ỹ])/g,'NGUYỄN')}
  // Nhãn đầu dòng, cho sai tối đa n chữ
  function laNhan(k,L,n){k=k.replace(/^[^a-z]+/,'');return k.indexOf(L)>=0||lech(k.slice(0,L.length),L)<=n}
  // Các dòng chữ ngoài bảng
  function dongNgoai(t,o){var D=t.split('\n').map(function(x){return x.replace(/\s+/g,' ').trim()}).filter(Boolean),cu='';
    D.forEach(function(d){var k=boDau(d),m;
      if(m=/k[ií]nh\s*g[uử]i\s*:?\s*(.*)$/i.exec(d.normalize('NFC'))||/^(?:kinh|klnh)\s*(?:gui|gul)\s*:?\s*(.*)$/i.exec(k)){if(!/.uy khach|nhu sau|bao gi/.test(k)){var r=d.slice(d.length-m[1].length).replace(/^KH\s*[-–:.]?\s*/i,'').trim(),p=/([-–\s]*)((?:\+?84|0|O)[\d.\s]{7,14}\d)\s*$/.exec(r);if(p){o.sdt=p[2].replace(/^O/,'0').replace(/[.\s]/g,'');r=r.slice(0,p.index)}o.kh=suaHo(tenRieng(boDoi(r.replace(/[-–.,;:\s]+$/,''))))}cu='kh'}
      else if(laNhan(k,'dia diem giao',2)){o.diadiem=d.replace(/^.*?t[aạ][iị]\s*[:;.]?\s*/i,'').trim();if(o.diadiem===d)o.diadiem=d.split(':').slice(1).join(':').trim();cu='dc'}
      else if(laNhan(k,'thoi gian giao',2)){o.tg=d.split(/[:;]/).slice(1).join(':').replace(/\u2044/g,'/').trim();cu='tg'}
      else if(laNhan(k,'gia tren',1)||/bao gom .{0,8}phi van/.test(k)){o.g1=d;cu='g1'}
      else if(/phuong thuc|sai so|hieu luc|^-?\s*stk|so tai khoan/.test(k)||laNhan(k,'hang duoc kiem',2)||laNhan(k,'phuong thuc thanh',3))cu='';
      else if(cu==='g1')o.g1+=' '+d;else if(cu==='dc')o.diadiem+=' '+d.replace(/^[-–\s]+/,'');
      var s=/sale\s*:?\s*([^\s|]+(?:\s*ka)?)/i.exec(d);if(s&&!o.sale)o.sale=s[1]});
    if(o.diadiem){var g=/\(\s*(đã|chưa|da|chua)[^)]*xu[oố]ng\s*h[aà]ng[^)]*\)?\.?\s*$/i.exec(o.diadiem);if(g){o.ha=/^(đã|da)$/i.test(g[1]);o.diadiem=o.diadiem.slice(0,g.index).trim()}o.diadiem=suaDia(suaHo(tenRieng(boDoi(o.diadiem.replace(/[-–.\s]+$/,'').replace(/\bQL\.?\s?[1LIl|](?=A?\b)/g,'QL1').replace(/(\d)\.\s+(?=[A-ZÀ-Ỹ])/g,'$1, ')))))}
    if(o.g1){var h=boDau(o.g1),a=/(da|chua)\s*(?:bao\s*)?gom\s*(?:chi\s*)?phi\s*van/.exec(h),b=/(da|chua)\s*(?:bao\s*)?gom\s*(?:phi\s*)?(?:ha|xuong)\s*hang/.exec(h);if(a)o.vc=a[1]==='da';if(b)o.ha=b[1]==='da'}}
  /* Soát số: số lượng × đơn giá = thành tiền, cộng hết = tổng. Dòng nào lệch thì thử sửa (rơi dấu phẩy, sai 1 chữ số),
     chỉ tin khi cộng lại khớp ĐÚNG tổng trên tờ đơn. Hai cách sửa ra 2 số lượng khác nhau mà hợp lý ngang nhau thì không đoán, báo để xem lại */
  function soatSo(o){var cs=function(v){return String(v||'').replace(/\D/g,'')},kem=(o.cuoc||0)+(o.vatTien||0),T=[o.tong,o.tamung!=null&&o.con?o.tamung+o.con:0].filter(Boolean),L=o.items,C=[{k:[],p:0}],nhieu=false;
    L.forEach(function(x){var l=x.l,g=x.gia,t=x.tien,K=[],d,l2,g2;if(x.dung)K.push([l,g,t,0]);else{
        if(l&&g&&(d=lech(cs(Math.round(l*g)),cs(t)))<=1)K.push([l,g,Math.round(l*g),1]);
        if(g&&t){l2=Math.round(t/g*100)/100;if(l2>0&&Math.abs(l2*g-t)<=1.5&&(d=l?lech(cs(l2),cs(l)):1)<=1)K.push([l2,g,t,d||.3])}
        if(l&&t){g2=Math.round(t/l);if(g2>=1000&&g2%100===0&&Math.abs(l*g2-t)<=1.5&&(!g||lech(cs(g2),cs(g))<=1))K.push([l,g2,t,1])}
        if(!K.length&&l&&g&&t){var ch=String(l);for(var i=0;i<ch.length;i++)if(ch[i]!=='.')for(var j=0;j<10;j++){l2=parseFloat(ch.slice(0,i)+j+ch.slice(i+1));if(!l2||l2===l)continue;g2=Math.round(t/l2);if(g2>=1000&&g2%500===0&&Math.abs(l2*g2-t)<=1.5&&lech(cs(g2),cs(g))<=1)K.push([l2,g2,t,2])}}
        if(!K.length)nhieu=true}
      if(C.length*K.length>800)nhieu=true;if(nhieu)return;
      var C2=[];C.forEach(function(c){K.forEach(function(k){C2.push({k:c.k.concat([k]),p:c.p+k[3]})})});C=C2});
    var kq=null;if(!nhieu&&T.length){var D=C.filter(function(c){var s=kem;c.k.forEach(function(k){s+=k[2]});return T.some(function(t){return Math.abs(t-s)<=2})}).sort(function(a,b){return a.p-b.p}),khoa=function(c){return c.k.map(function(k){return k[0]}).join('|')};
      if(!D.length&&o.cuoc&&!o.vatTien&&T.length===2&&Math.abs(T[0]-T[1])<=2){D=C.map(function(c){var s=0;c.k.forEach(function(k){s+=k[2]});return{k:c.k,p:c.p,v:Math.round(T[0]-s)}}).filter(function(c){return c.v>0&&c.v%1000===0&&lech(cs(c.v),cs(o.cuoc))===1}).sort(function(a,b){return a.p-b.p});
        khoa=function(c){return c.v+'|'+c.k.map(function(k){return k[0]}).join('|')};if(D[0]&&!D.some(function(c){return c.p-D[0].p<.5&&khoa(c)!==khoa(D[0])}))o.cuoc=D[0].v;else D=[]}
      if(D[0]&&!D.some(function(c){return c.p-D[0].p<.5&&khoa(c)!==khoa(D[0])}))kq=D[0].k}
    L.forEach(function(x,i){if(kq){x.l=kq[i][0];x.gia=kq[i][1];x.tien=kq[i][2];x.dung=true}else if(!x.l&&x.gia&&x.tien){var v=Math.round(x.tien/x.gia*100)/100;if(Math.abs(v*x.gia-x.tien)<=1.5)x.l=v}x.sl=x.l?String(x.l).replace('.',','):'';delete x.l})}
  function tuBang(B,cv,s,k){var R=[],nut=null;B.forEach(function(h,i){var O=oCua(h);if(nut===null&&O.length>=6){nut=i;return}R.push({h:h,O:O,hang:O.length>=6})});return R}
  function dongBang(R,T,S,o){o.items=[];o.canh=o.canh||[];var tong={};
    R.forEach(function(r){if(r.hang){var n=r.O.length,C=r.O.map(function(x){return{t:(x.t||'').replace(/\n/g,' ').trim(),s:(x.s||'').replace(/\n/g,' ').trim()}}),it;
        if(n===7)it={ten:C[1],qc:C[2],dvt:C[3],sl:C[4],gia:C[5],tien:C[6]};
        else if(n>=10)it={ten:C[1],qc:{t:[C[2],C[3],C[4]].map(function(c){return c.s||c.t}).join('x')},vien:C[5],dvt:C[6],sl:C[7],gia:C[8],tien:C[9]};
        else it={ten:C[1],qc:C[2],vien:C[3],dvt:C[4],sl:C[5],gia:C[6],tien:C[7]};
        var q=it.qc,qs=(q.s||'').replace(/\s/g,''),x={ten:cauThuong(boDoi(it.ten.t)),qc:/^\d+([.,]\d+)?([xX]\d+([.,]\d+)?){1,2}$/.test(qs)?qs.replace(/X/g,'x'):q.t.replace(/\s*[xX×]\s*(?=\d)/g,'x').trim(),vien:it.vien?String(so(it.vien.s)||''):'',dvt:it.dvt.t,sl:it.sl.s,gia:so(it.gia.s)},tien=so(it.tien.s),l=le(x.sl);
        if(!x.ten&&!l&&!x.gia)return;
        x.dung=!!l&&!!x.gia&&Math.abs(l*x.gia-tien)<=1.5;x.l=l;
        khopHang(x);
        x.tien=tien;o.items.push(x);return}
      var O=r.O,cuoi=O[O.length-1],nhan=boDau(O.map(function(x){return x.t||''}).slice(0,-1).join(' ')),v=so(cuoi.s);
      var ma=/cuoc|van chuyen/.test(nhan)?'cuoc':/thue|vat/.test(nhan)?'vatTien':/tam ung/.test(nhan)?'tamung':/con lai/.test(nhan)?'con':/tong|thanh tien/.test(nhan)?'tong':'';
      if(ma==='tong')o.tongHang=o.tongHang||v;if(ma)tong[ma]=v;
      if(ma==='tamung'){var p=/(\d+)\s*%/.exec(O.map(function(x){return x.t||''}).join(' '));if(p)o.pct=+p[1]}});
    ['cuoc','vatTien','tamung','con','tong'].forEach(function(m){if(tong[m]!=null)o[m]=tong[m]});
    soatSo(o);
    var cong=o.items.reduce(function(a,x){return a+(x.tien||0)},0)+(o.cuoc||0)+(o.vatTien||0);
    o.dungTong=!!o.tong&&Math.abs(cong-o.tong)<=2&&o.items.every(function(x){return x.dung});
    if(o.tong&&o.con!=null&&o.tamung!=null&&Math.abs(o.tong-o.tamung-o.con)>2)o.canh.push('tien')}
  // Cụm toàn số ở các dòng khách, nơi giao, ngày giao: đọc lại riêng. Lần 2 khác lần 1 thì không đoán, chỉ báo để so với ảnh
  function cumSo(kq,c){var R=[],cu=false;(kq.data.lines||[]).forEach(function(l){var k=boDau(l.text);
      if(/kinh|dia diem|thoi gian/.test(k))cu=true;else if(/gia tren|kiem|phuong thuc|sai so|hieu luc|stk|tai khoan|hotline|mst|ngay .* thang|don dat hang/.test(k))cu=false;if(!cu)return;
      (l.words||[]).forEach(function(w){var t=w.text.replace(/\u2044/g,'/').replace(/^[^\d]+|[^\d]+$/g,'');if(/^\d[\d\/.,\-]*$/.test(t)&&/^[\d\/.,;:\-\u2044()]+$/.test(w.text))R.push({t1:t,x0:Math.max(0,w.bbox.x0-7),x1:Math.min(c.width,w.bbox.x1+7),y0:Math.max(0,l.bbox.y0-5),y1:Math.min(c.height,l.bbox.y1+5)})})});
    return R.slice(0,14)}
  function soSanh(R){return R.filter(function(x){x.t2=(x.t||'').replace(/^[^\d]+|[^\d]+$/g,'');var k=x.t2.replace(/\D/g,'')!==x.t1.replace(/\D/g,'');return x.t2&&(k||x.t2.indexOf('/')>0&&x.t1.indexOf('/')<0)}).map(function(x){return[x.t1,x.t2]})}
  // Lỗi hay gặp nhất là 1 chữ số bị đọc đôi (125/7 thành 125/77): lấy theo lần đọc riêng, vẫn báo để xem lại
  function suaDoi(o){(o.soLech||[]).forEach(function(x){var a=x[0],b=x[1],doi=false;for(var i=1;i<a.length;i++)if(a[i]===a[i-1]&&a.slice(0,i)+a.slice(i+1)===b)doi=true;if(b.indexOf('/')>0&&a.indexOf('/')<0&&b.replace('/','')===a)doi=true;
      if(doi)['diadiem','tg'].forEach(function(k){if(o[k]&&o[k].indexOf(a)>=0)o[k]=o[k].replace(a,b)})})}
  // Ảnh để so lại: tên khách, hàng, số lượng, nơi giao. Cột đơn giá, thành tiền và các dòng tiền thì bỏ
  function anhSo(cv,B,R,tr,du,s){var H=R.filter(function(r){return r.hang});if(!H.length)return'';var n=H[0].O.length,sl=H[0].O[n===7?4:n>=10?7:5],c=H[H.length-1].h.y1+2,cuoi=0,m=du;
    (m.dong||[]).forEach(function(d){if(laNhan(boDau(d.t),'thoi gian giao',2)||laNhan(boDau(d.t),'dia diem giao',2))cuoi=Math.max(cuoi,m.y0+(d.y-m.ty)/m.h*(m.y1-m.y0)+16*s)});
    var dau=tr.y0;(tr.dong||[]).forEach(function(d){if(/^[^a-z]*[ik]i?nh g[uo]i/.test(boDau(d.t))&&dau===tr.y0)dau=Math.max(tr.y0,tr.y0+(d.y-tr.ty)/tr.h*(tr.y1-tr.y0)-17*s)});
    var D=[[tr.x0,dau,tr.x1,tr.y1],[B[0].x0-2,B[0].y0-2,sl.x1+3,c]];R.forEach(function(r){if(!r.hang&&/cuoc|van chuyen/.test(boDau(r.O.map(function(x){return x.t||''}).slice(0,-1).join(' '))))D.push([r.h.x0-2,r.h.y0-2,r.h.x1+3,r.h.y1+2])});if(cuoi)D.push([tr.x0,du.y0,tr.x1,Math.min(du.y1,cuoi)]);
    var w=Math.min(1100,tr.x1-tr.x0),h=0;D.forEach(function(d){d.k=w/(d[2]-d[0]);h+=(d[3]-d[1])*d.k});var a=khung(w,h),g=a.getContext('2d'),y=0;g.fillStyle='#fff';g.fillRect(0,0,a.width,a.height);g.imageSmoothingQuality='high';
    D.forEach(function(d){var q=(d[3]-d[1])*d.k;g.drawImage(cv,d[0],d[1],d[2]-d[0],d[3]-d[1],0,y,w,q);y+=q});return a.toDataURL('image/jpeg',.8)}
  // file ảnh -> {don, anh (phần cần đối chiếu), ms, bang}
  function doc(f,bao){bao=bao||function(){};var t0=Date.now(),cv,B,s,R,M,S,o={items:[],canh:[]},anh='';
    bao('Đang mở ảnh',.02);var choMay=nap(bao);choMay.catch(function(){});
    return moAnh(f).then(function(i){var w=i.naturalWidth,h=i.naturalHeight,k=w>h*1.15?Math.min(1,4000/w,Math.sqrt(11e6/(w*h))):Math.min(1,2000/w,3200/h);cv=khung(w*k,h*k);cv.getContext('2d').drawImage(i,0,0,cv.width,cv.height);
      var L=doSang(cv);B=timBang(L,cv.width,cv.height)||timBang(L,cv.width,cv.height,1);
      if(!B)timVung(L,cv.width,cv.height).some(function(V){var c0=khung(V.x1-V.x0,V.y1-V.y0);c0.getContext('2d').drawImage(cv,-V.x0,-V.y0);if(B=timBang(doSang(c0),c0.width,c0.height,1))cv=c0;return!!B});
      if(B){var b0=B[0],b1=B[B.length-1];s=(b0.x1-b0.x0)/964;
        var tr={x0:Math.max(0,b0.x0-4*s),x1:Math.min(cv.width,b0.x1+4*s),y0:Math.max(0,b0.y0-205*s),y1:b0.y0-3*s,ten:'tren'},du={x0:tr.x0,x1:tr.x1,y0:b1.y1+3*s,y1:Math.min(cv.height,b1.y1+215*s),ten:'duoi'};
        R=tuBang(B);M=[tr];S=[];R.forEach(function(r){r.O.forEach(function(x,j){if(r.hang){if(j===0)return;if(j<=r.O.length-4||r.O.length===7&&j<=3)M.push(x);if(j>=2)S.push(Object.assign({},x,{goc:x}))}else if(j<r.O.length-1){if(x.x1-x.x0>120*s)M.push(x)}else S.push(Object.assign({},x,{goc:x}))})});M.push(du);}
      else{s=cv.width/1040;M=[{x0:0,y0:0,x1:cv.width,y1:cv.height}];S=[]}
      return choMay}).then(function(w){nho=s<.53;var k=Math.min(nho?3.2:2.6,1.7/s),c=ghep(cv,M,k);nap.nghe=function(m){if(m.status==='recognizing text')bao('Đang đọc chữ',.4+m.progress*(S.length?.4:.55))};bao('Đang đọc chữ',.4);
      return w.setParameters({tessedit_pageseg_mode:B?'6':'4',tessedit_char_whitelist:'',preserve_interword_spaces:'0'}).then(function(){return w.recognize(c)}).then(function(r){chia(M,r);var C=cumSo(r,c);if(!C.length)return;var c3=ghep(c,C,1);return w.setParameters({tessedit_pageseg_mode:'6',tessedit_char_whitelist:'0123456789/.,-'}).then(function(){return w.recognize(c3)}).then(function(r3){chia(C,r3);o.soLech=soSanh(C);o.soCum=C.length})}).then(function(){if(!S.length)return;
        var c2=ghep(cv,S,k);nap.nghe=function(m){if(m.status==='recognizing text')bao('Đang soát số',.8+m.progress*.18)};
        return w.setParameters({tessedit_pageseg_mode:'6',tessedit_char_whitelist:'0123456789.,xX-'}).then(function(){return w.recognize(c2)}).then(function(r2){chia(S,r2);S.forEach(function(x){x.goc.s=x.t})})})
    }).then(function(){nap.nghe=null;
      if(B){dongNgoai(M[0].t,o);dongNgoai(M[M.length-1].t,o);dongBang(R,M,S,o);anh=anhSo(cv,B,R,M[0],M[M.length-1],s);o.nho=nho;o.khongTong=!o.tong}else dongNgoai(M[0].t,o);suaDoi(o);
      donBo();bao('Xong',1);return{don:o,anh:anh,ms:Date.now()-t0,bang:!!B,tho:M.map(function(m){return m.t}),thoSo:S.map(function(m){return m.t})}}).catch(function(e){nap.nghe=null;donBo();throw e})}
  return{doc:doc,nap:nap,danhMuc:danhMuc,tuDien:tuDien,boDoi:boDoi,suaDia:suaDia,timBang:timBang,doSang:doSang,tenRieng:tenRieng,cauThuong:cauThuong,dat:function(g){GOC=g}}
})();
