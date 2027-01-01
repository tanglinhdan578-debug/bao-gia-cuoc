// Sinh tờ đơn mẫu bằng CHÍNH trang Tạo đơn (khách bịa), xuất ảnh như thật rồi nén như Zalo. node sinh.js <ts|mk|tp> <số tờ>
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const mau=process.argv[2],N=+process.argv[3]||12,ra=path.join(__dirname,'mau');fs.mkdirSync(ra,{recursive:true});
const SP=JSON.parse(/const SP=(\[\[.*?\]\]);/s.exec(fs.readFileSync('../p2c.html','utf8'))[1]);
let h=({ts:7,mk:1234,tp:99})[mau];const rd=()=>(h=(h*1103515245+12345)&0x7fffffff)/0x7fffffff,ch=a=>a[Math.floor(rd()*a.length)],so=(a,b)=>a+Math.floor(rd()*(b-a+1));
const HO=['Nguyễn','Trần','Lê','Phạm','Võ','Đặng','Bùi','Huỳnh','Đỗ','Ngô'],DEM=['Văn','Thị','Quốc','Ngọc','Hữu','Thanh','Kim','Đức'],TEN=['Hường','Phượng','Khải','Duẩn','Mỹ','Vỹ','Thảo','Lợi','Ước','Nghĩa','Bảo','Tiến','Quỳnh','Đạt'],SAU=['','','',' KTS',' FGM-WB',' resort',' (cửa hàng)',' TT'];
const XA=['Tân Phước','Mỹ Hạnh','Phước Lộc','An Thạnh','Bình Lục','Đức Hoà Đông','Long Thượng','Hiệp Phước'],TINH=['Long An','Tiền Giang','Bến Tre','Đồng Nai','Bình Thuận','Khánh Hoà','Lâm Đồng','Bà Rịa - Vũng Tàu','Tây Ninh','Đắk Lắk'],DUONG=['','','Số 12 đường Lê Lợi, ','Lô B5 KCN ','Ấp 3, ','QL1A, ','125/7 Nguyễn Ảnh Thủ, '];
const THEM=['Đá ghép xanh đen','Đá bó vỉa chẻ tay','Đá lát bậc thang mài mép','Keo dán đá chuyên dụng','Đá rối vàng thạch anh'];
const tien=n=>n.toLocaleString('vi-VN'),p2=n=>String(n).padStart(2,'0');
const D=[];for(let i=0;i<N;i++){const n=so(1,5),its=[];for(let j=0;j<n;j++){const x=rd()<.85?ch(SP):[ch(THEM),ch(['','30x60x2','10x20x3','Dày 2cm']),'m2'];const U={m2:'M2',tan:'Tấn',vien:'Viên',bao:'Bao',kg:'Kg',lit:'Lít',kien:'Kiện',thung:'Thùng',cai:'Cái',cuon:'Cuộn',lop:'Lớp'};
   its.push({ten:x[0],qc:x[1],vien:rd()<.3?String(so(10,900)):'',dvt:U[x[2]]||'M2',sl:rd()<.25?String(so(1,90))+','+so(1,9):String(so(1,400)),gia:tien(so(40,900)*1000)})}
 const a=new Date(2027,0,so(2,28));D.push({ho:mau==='mk'?'mk':'ts',mau:mau==='tp'?'tp':'ho',loai:mau==='tp'?ch(['dh','bg']):undefined,vat:mau==='tp'?ch([0,8,10]):0,sale:mau==='mk'?ch(['Phúc','Hương','Maika']):ch(['Tú','Thảo']),
   kh:ch(['Anh ','Chị ','','','Cty '])+ch(HO)+' '+ch(DEM)+' '+ch(TEN)+ch(SAU),sdt:rd()<.9?'09'+so(10000000,99999999):'',diadiem:ch(DUONG)+ch(XA)+ch([', ',' - '])+ch(TINH),tg:ch([p2(a.getDate())+'/'+p2(a.getMonth()+1)+'/2027',a.getDate()+'/1','3-5 ngày','Sáng '+a.getDate()+'/01/2027']),ngay:'2027-01-01',so:String(so(1,60)),ma:String(so(1,9)),
   items:its,cuoc:rd()<.75?so(3,60)*100000:0,pct:ch([0,20,30,50]),tamung:0,vc:rd()<.8,ha:rd()<.3})}
(async()=>{const b=await chromium.launch(),c=await b.newContext({viewport:{width:1100,height:1400}}),p=await c.newPage();const F=path.join(__dirname,'../ocr/node_modules/@fontsource/tinos/files/');
 const css=[['400','normal'],['700','normal'],['400','italic'],['700','italic']].map(([w,s])=>['latin','latin-ext','vietnamese'].map(k=>{const f=F+`tinos-${k}-${w}-${s}.woff2`;if(!fs.existsSync(f))return'';const R={latin:'U+0000-00FF,U+2000-206F','latin-ext':'U+0100-02AF',vietnamese:'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB'}[k];return`@font-face{font-family:Tinos;font-weight:${w};font-style:${s};src:url(data:font/woff2;base64,${fs.readFileSync(f).toString('base64')}) format('woff2');unicode-range:${R}}`}).join('')).join('');
 await c.route('https://fonts.googleapis.com/**',r=>r.fulfill({status:200,contentType:'text/css',body:css}));await c.route(/^https?:\/\/(?!localhost|fonts\.googleapis)/,r=>r.abort());
 await p.goto('http://localhost:8781/tao-don.html');await p.waitForTimeout(500);const su=[];
 for(let i=0;i<D.length;i++){const r=await p.evaluate(async o=>{load(o);if(o.pct)setPct(o.pct);renderSheet();const d=readForm();d.tong=total();const cv=await capture();
    const ra=(w,q)=>{const k=document.createElement('canvas');k.width=w;k.height=Math.round(cv.height*w/cv.width);const g=k.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,k.width,k.height);g.imageSmoothingQuality='high';g.drawImage(cv,0,0,k.width,k.height);return k.toDataURL('image/jpeg',q).split(',')[1]};
    return{d,a:ra(1280,.7),b:ra(960,.6),c:ra(2000,.85)}},D[i]);
   for(const k of ['a','b','c'])fs.writeFileSync(`${ra}/${mau}${i}${k}.jpg`,Buffer.from(r[k],'base64'));delete r.d.terms;su.push(r.d)}
 fs.writeFileSync(`${ra}/${mau}.json`,JSON.stringify(su));console.log(mau,su.length,'tờ');await b.close()})().catch(e=>{console.log('HỎNG',e.message.slice(0,400));process.exit(1)});
