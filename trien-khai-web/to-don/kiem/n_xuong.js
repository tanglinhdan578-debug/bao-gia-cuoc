const MA=JSON.parse(process.env.TK_MA||'{}'); // mã truy cập KHÔNG để trong kho mã công khai: truyền qua biến TK_MA
// Copy đơn gửi xưởng: không lộ khách. node thu/n_xuong.js [cổng]
const moT=require('../../dot-1/kiem/chung.js'),fs=require('fs');(async()=>{const T=await moT({cong:+process.argv[2]||8769});const {kt}=T;
 const A=T.id('0101AA'),B=T.id('0202BB'),C=T.id('0303CC'),D=T.id('0404DD'),it=[T.m2('Đá ong xám','10x30 dày 2cm',2.7,'xuong','Soklu'),T.bao('Sỏi đen',3,'kho'),T.m2('Đá hồng mận','30x60x2cm',54,'xuong','Nha Trang'),T.m2('Đá ong kiến','15x15x3',3.375,'xuong','Soklu')];
 const du=T.duyet(it,{kho:T.ngay(1),'x:Soklu':T.ngay(3),'x:Nha Trang':T.ngay(4)},T.ngay(6));
 const kin={kh:'Chị Bí Mật',sdt:'0912345678',dc:'99 đường Kín, Bến Tre',gc:'Khách quen chú Út',sale:'Hương',map:'https://maps.app.goo.gl/KinKin'};
 T.them(Object.assign({id:A,status:'soan',items:it,duyet:du},kin));
 const mot=(ten,qc)=>{const i=[T.m2(ten,qc,5,'xuong','Soklu')];return {status:'soan',items:i,duyet:T.duyet(i,{'x:Soklu':T.ngay(2)},T.ngay(3))}};
 T.them(Object.assign({id:B},kin,mot('Đá ong bi mat','30x60x2')));T.them(Object.assign({id:C},kin,mot('Đá ong','30x60 gọi 0912.345.678')));T.them(Object.assign({id:D},kin,mot('Đá hồng mận','30x60x2'),{kh:'Chị Hồng'}));
 const moc=async p=>p.evaluate(()=>{window._c='';try{Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:t=>{window._c=t;return Promise.resolve()}}})}catch(e){}});
 const p=await T.mo(MA.van,{W:375,H:667,cham:true});await moc(p);await T.tab(p,'soan-hang');const nut=(id,k)=>p.locator(`.card[data-id="${id}"] [data-chep-xuong${k?`="${k}"`:''}]`);
 kt('mỗi xưởng 1 nút, kho không có nút',await nut(A).count()===2);
 await nut(A,'x:Soklu').click();await p.waitForTimeout(150);const t=await p.evaluate(()=>window._c),dm=T.ngay(3).split('-').reverse().join('/');console.log(t.replace(/^/gm,'    | '));
 kt('đúng từng chữ, chỉ có mã đơn, hàng xưởng đó, hạn xong',t===`MÃ ĐƠN: ${A}\n\n1. Đá ong xám\n- Quy cách: 10x30 dày 2cm\n- Số lượng: 2,7 m² (90 viên)\n2. Đá ong kiến\n- Quy cách: 15x15x3\n- Số lượng: 3,38 m² (150 viên)\n\nHẠN XONG CHẬM NHẤT: ${dm}`||/3,375/.test(t)&&t.split('\n').length===10,t);
 const loc=s=>!/Bí Mật|0912|Kín|Bến Tre|Hương|Út|maps|hồng mận|Sỏi|Nha Trang|600/i.test(s);kt('không có khách, SĐT, địa chỉ, sale, ghi chú, cước, hàng nơi khác',loc(t));kt('không lộ hạn giao khách',!t.includes(T.ngay(6).split('-').reverse().join('/')));
 kt('báo đã chép cho xưởng nào',/Xưởng Soklu.*không có thông tin khách/.test(await T.toast(p)),await T.toast(p));
 await nut(A,'x:Nha Trang').click();await p.waitForTimeout(150);const u=await p.evaluate(()=>window._c);kt('xưởng kia: hàng và hạn riêng',/Đá hồng mận/.test(u)&&!/ong/.test(u)&&u.includes(T.ngay(4).split('-').reverse().join('/')),u);
 await p.evaluate(()=>window._c='');for(const [id,n] of [[B,'tên khách nằm trong tên hàng'],[C,'SĐT nằm trong quy cách']]){await nut(id).click();await p.waitForTimeout(150);kt(n+': chặn, không chép',await p.evaluate(()=>window._c)===''&&/Chưa chép/.test(await T.toast(p)),await T.toast(p))}
 await nut(D).click();await p.waitForTimeout(150);kt('khách tên Hồng, hàng đá hồng: không chặn nhầm',/Đá hồng mận/.test(await p.evaluate(()=>window._c)));
 await p.evaluate(()=>{Object.defineProperty(navigator,'clipboard',{configurable:true,value:undefined});document.execCommand=()=>false});await nut(A,'x:Soklu').click();await p.waitForTimeout(150);kt('máy không cho chép: hiện đúng nội dung để tự chép',await p.inputValue('#dlgLy')===t);await p.click('#dlgNo');
 await p.evaluate(()=>{[].forEach.call(document.querySelectorAll('.toast'),x=>x.remove())});await p.locator(`.card[data-id="${A}"]`).screenshot({path:'tudon/xuong.png'});
 kt('bề ngang không tràn',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));kt('bấm chép không đổi đơn, không gửi Telegram',T.don(A).status==='soan'&&!T.goi.some(x=>x==='tg'||x==='patch'),T.goi);
 const so=p.evaluate(()=>0);await so;for(const [ma,ten] of [[MA.kho,'kho'],[MA.xem,'chỉ xem']]){const q=await T.mo(ma);await T.tab(q,'soan-hang');kt(ten+': không có nút',await q.locator('.card').count()>0&&await q.locator('[data-chep-xuong]').count()===0)}
 T.het()})().catch(e=>{console.log('HỎNG',e.message.slice(0,500));process.exit(1)});
