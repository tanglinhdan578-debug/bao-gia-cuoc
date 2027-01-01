const MA=JSON.parse(process.env.TK_MA||'{}'); // mã truy cập KHÔNG để trong kho mã công khai: truyền qua biến TK_MA
// Ảnh tờ đơn → điền sẵn form, chạy hẳn trên giao diện. node thu/n_anh.js [cổng]
const moT=require('../../dot-1/kiem/chung.js'),fs=require('fs');
(async()=>{const T=await moT({cong:+process.argv[2]||8783});const {kt,api}=T;const S={};for(const m of ['ts','mk','tp'])S[m]=JSON.parse(fs.readFileSync(`tudon/mau/${m}.json`));
 const so=s=>+String(s||'').replace(/\D/g,'')||0,bd=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase().trim();
 const form=p=>p.evaluate(()=>{const v=i=>document.getElementById(i).value,r=n=>{const x=document.querySelector(`input[name=${n}]:checked`);return x?x.value:''};return{kh:v('kh'),sdt:v('sdt'),dc:v('dc'),cuoc:v('cuoc'),tan:v('tan'),gc:v('gc'),sale:r('sale'),hang:[].map.call(document.querySelectorAll('#items .item'),x=>({ten:x.querySelector('[data-k=ten]').value,m2:(x.querySelector('[data-k=m2]')||{}).value,sl:(x.querySelector('[data-k=sl]')||{}).value,dvt:(x.querySelector('[data-k=dvt]')||{}).value})),bao:document.getElementById('toDon').innerText,an:document.getElementById('toDon').hidden,anh:(document.querySelector('#toDon .tdAnh img')||{}).naturalWidth||0}});
 const chon=async(p,f)=>{await p.setInputFiles('#anhDon',f);await p.waitForFunction(()=>!document.getElementById('anhDonO').hidden&&!/Đang/.test((document.querySelector('#toDon b')||{}).textContent||'')||!document.getElementById('dlg').hidden,null,{timeout:30000});await p.waitForTimeout(150)};
 const p=await T.mo(MA.tu);let truoc='';
 console.log('— Ảnh 3 mẫu tờ đơn');
 for(const [m,i,c] of [['ts',1,'a'],['mk',3,'a'],['tp',5,'a'],['ts',2,'b'],['tp',4,'a']]){const s=S[m][i];await chon(p,`tudon/mau/${m}${i}${c}.jpg`);if(await p.isVisible('#dlg')){await p.click('#dlgYes');await p.waitForTimeout(300)}
  const f=await form(p),hang=s.items.filter(x=>!/^(cuoc|van chuyen)/.test(bd(x.ten)));
  kt(`${m}${i}: khách, số điện thoại, cước`,bd(f.kh)===bd(s.kh)&&so(f.sdt)===so(s.sdt)&&(!s.cuoc||so(f.cuoc)===s.cuoc),[f.kh,f.sdt,f.cuoc]);
  kt(`${m}${i}: ${hang.length} dòng hàng đủ tên và số lượng`,f.hang.length===hang.length&&hang.every((x,j)=>bd(f.hang[j].ten)===bd(x.ten)&&parseFloat(String(f.hang[j].dvt==='m2'?f.hang[j].m2:f.hang[j].sl).replace(',','.'))===parseFloat(String(x.sl).replace(',','.'))),[f.hang,hang]);
  kt(`${m}${i}: có ảnh để so lại`,f.anh>300,f.anh);if(m==='tp'&&i===4)kt('tp4: báo số nhà đọc 2 lần khác nhau',/Số nhà: web đọc 2 lần/.test(f.bao),f.bao)}
 await p.screenshot({path:'tudon/s4.png'});await p.click('[data-td-anh]');await p.waitForTimeout(100);await p.screenshot({path:'tudon/s5.png'});
 await p.reload();await p.waitForTimeout(900);let f=await form(p);kt('tải lại trang vẫn còn form và ảnh',f.anh>300&&!f.an,f.anh);
 await p.click('[data-td-bo]');await p.waitForTimeout(150);await p.click('#dlgYes');await p.waitForTimeout(200);kt('bỏ thì xoá ảnh khỏi máy',!(await p.evaluate(()=>localStorage.getItem('tk-anh-don'))));
 console.log('— Ảnh không phải tờ đơn, mạng hỏng');
 const la=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=900;c.height=700;const g=c.getContext('2d');g.fillStyle='#9a8';g.fillRect(0,0,900,700);for(let i=0;i<60;i++){g.fillStyle=`rgb(${i*4},${120},${90})`;g.fillRect(i*15,i*9,120,40)}return c.toDataURL('image/jpeg',.8).split(',')[1]});fs.writeFileSync('tudon/la.jpg',Buffer.from(la,'base64'));
 await chon(p,'tudon/la.jpg');f=await form(p);kt('ảnh lạ: báo, không điền gì',!f.kh&&f.an&&/không giống tờ/.test(await T.toast(p)),[f.kh,await T.toast(p)]);
 fs.writeFileSync('tudon/hong.jpg','không phải ảnh');await chon(p,'tudon/hong.jpg');kt('file hỏng: báo nhẹ nhàng',/Chưa đọc được ảnh/.test(await T.toast(p)),await T.toast(p));
 const q=await T.mo(MA.huong);await q.route('**/doc-anh/*',r=>r.abort());await chon(q,'tudon/mau/ts1a.jpg');kt('chưa tải được bộ đọc: báo, nút còn dùng lại được',/mạng yếu/.test(await T.toast(q))&&await q.isVisible('#anhDonO'),await T.toast(q));
 await q.unroute('**/doc-anh/*');await chon(q,'tudon/mau/ts1a.jpg');f=await form(q);kt('có mạng lại thì bấm lại là đọc được',f.anh>300&&!!f.kh,f.kh);
 // ảnh thật của người dùng: chỉ in đúng/sai, không in nội dung
 const that=process.env.ANH_THAT||'';if(that&&fs.existsSync(that)){await chon(q,that);if(await q.isVisible('#dlg')){await q.click('#dlgYes');await q.waitForTimeout(300)}f=await form(q);
  kt('tờ đơn thật: hàng 28 m², cước 700.000, đủ khách + số điện thoại',f.hang.length===1&&f.hang[0].m2==='28'&&f.cuoc==='700.000'&&f.kh.length>3&&so(f.sdt)>1e8,f.hang);console.log('   số chỗ cần xem:',(f.bao.match(/⚠️|✏️/g)||[]).length,'· có nhắc ngày:',/đã qua|ngày giao/i.test(f.bao))}
 await T.het()})().catch(e=>{console.log('HỎNG',e);process.exit(1)});
