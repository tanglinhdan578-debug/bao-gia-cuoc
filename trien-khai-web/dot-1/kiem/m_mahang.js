const MA=JSON.parse(process.env.TK_MA||'{}'); // mã truy cập KHÔNG để trong kho mã công khai: truyền qua biến TK_MA
// Mã hàng (nhánh nháp) chạy chung với đợt 1
(async()=>{const T=await require('./chung')();const {kt,don,tin,nhom,ngay,id,m2,bao}=T;
 const B=id('0202BB'),C=id('0303CC');const its=()=>[Object.assign(m2('Đá ong','30x60x2',50,'kho'),{ma:'TN-306020'}),bao('Keo dán đá',10,'kho'),m2('Đá bazan','30x60x3',20,'xuong','Soklu')];
 T.them({id:B,status:'xe',items:its(),duyet:T.duyet(its(),{kho:ngay(0),'x:Soklu':ngay(0)},ngay(0)),soan:{kho:{by:'Kho',at:Date.now()-3600e3},'x:Soklu':{by:'Tú',at:Date.now()-3600e3}}});
 T.them({id:C,status:'Chờ thu tiền',items:its(),duyet:T.duyet(its(),{kho:ngay(0),'x:Soklu':ngay(0)},ngay(0)),soan:{kho:{by:'Kho',at:1},'x:Soklu':{by:'Tú',at:1}},xe:{bs:'51C-000.01',at:Date.now()-7200e3,giaoAt:Date.now()-3600e3,giaoBy:'Tú'}});
 console.log('M1. Sale tạo đơn bằng gợi ý, sửa tên hàng');
 const H=await T.mo(MA.huong);await T.tab(H,'tao-don');await H.fill('#kh','Khách Mã');await H.fill('#sdt','0900 000 999');await H.fill('#items [data-k=ten]','đá ong 30');await T.cho(H,200);await H.click('#items [data-sp]');
 const the=()=>H.textContent('#items .maTag');const ma0=(await the()).match(/[A-Z]{2,}-?[0-9]+/);kt('chọn gợi ý thì hiện mã',!!ma0,await the());
 await H.fill('#items [data-k=ten]','Đá ong loại 1');await H.fill('#items [data-k=m2]','42');kt('sửa tên vẫn giữ mã',(await the()).includes(ma0[0]),await the());
 await H.fill('#dc','1 đường Thử');await H.fill('#cuoc','500000');await H.fill('#tan','2').catch(()=>{});await H.click('#haSeg label:first-child');await H.click('#canSeg label:nth-child(2)');tin();await H.click('#sub');await T.cho(H,200);await H.click('#xlGui');await T.cho(H,900);
 const ds=()=>{const L=[];for(const k of Object.keys(T.book))for(const r of T.book[k].rows.slice(1))if(r[24])L.push(JSON.parse(r[24]));return L};let o=ds().find(x=>x.kh==='Khách Mã');
 kt('gửi duyệt luôn, đơn có mã và tên đã sửa',o&&o.status==='duyet'&&o.items[0].ma===ma0[0]&&o.items[0].ten==='Đá ong loại 1',o&&[o.status,o.items[0]]);
 kt('sale không thấy tab Mã hàng',!(await H.isVisible('nav a[data-v=ma-hang]')));
 console.log('M2. Duyệt đơn có mã');const p=await T.mo(MA.tu);await T.tab(p,'duyet');const q=(i,s)=>`.card[data-id="${i}"] ${s}`;
 const noi=await p.$(q(o.id,'input[value=kho]'));if(noi)await p.evaluate(s=>{const i=document.querySelector(s);if(!i.checked)i.click()},q(o.id,'input[value=kho]'));await T.cho(p,150);
 for(const i of await p.$$(q(o.id,'form[data-act=duyet] input[type=date]')))if(await i.isVisible()&&!(await i.inputValue()))await i.fill(ngay(1));await p.click(q(o.id,'form[data-act=duyet] button.pri.chinh'));await T.hoi(p);await T.cho(p,900);o=don(o.id);
 kt('duyệt xong vẫn còn mã',o.status==='soan'&&o.items[0].ma===ma0[0]&&o.items[0].noi==='kho',[o.status,o.items[0]]);
 console.log('M3. Kế toán xác nhận');await T.tab(p,'ma-hang');kt('hiện 3 đơn cần kiểm',await p.textContent('#c-ma-hang')==='3',await p.textContent('#c-ma-hang'));kt('chỉ hàng Kho, không có hàng xưởng',!/bazan/i.test(await p.textContent('#list')));
 await p.click(q(B,'.ktI.thieu [data-kt-khong]')).catch(()=>{});await T.cho(p,500); /* người thật không bấm 2 nút khác nhau cùng chỗ trong 0,45 giây: web coi đó là chạm đúp */ await p.click(q(B,'[data-kt-luu]'));await T.cho(p,500);o=don(B);kt('đã lưu mã và số trừ tồn',o.kt&&o.kt.ds.length===2&&o.kt.ds[0].m==='TN-306020'&&+o.kt.ds[0].q===50,o.kt);kt('đơn không bị đổi bước',o.status==='xe',o.status);
 console.log('M4. Đổi món sau khi kế toán đã xác nhận');await T.tab(p,'dieu-xe');await T.mo1(p,B,'them');await p.click(q(B,'[data-doi-mon]'));await T.cho(p,200);kt('form đổi món hiện mã cũ',/TN-306020/.test(await p.textContent('.item[data-i="0"] .maTag')));
 await p.fill('.item[data-i="0"] [data-k=m2]','30');await p.fill('#lyHang','khách bớt');await p.click('#sub');await T.hoi(p);await T.cho(p,800);o=don(B);kt('bớt hàng: mã còn nguyên',o.items[0].m2===30&&o.items[0].ma==='TN-306020',o.items[0]);kt('hàng khác vẫn đủ',o.items.length===3&&!o.items[1].ma);
 await T.tab(p,'ma-hang');kt('đơn quay lại "Cần kiểm" vì số lượng đổi',await p.$$eval(q(B,'[data-kt-luu]'),x=>x.length)===1);kt('số trừ tồn theo số mới',await p.$eval(q(B,'[data-kt-i="0"] [data-kt-q]'),x=>x.value)==='30');
 await T.tab(p,'dieu-xe');await T.mo1(p,B,'them');await p.click(q(B,'[data-doi-mon]'));await T.cho(p,200);await p.fill('.item[data-i="0"] [data-k=qc]','40x40x3');await T.cho(p,150);kt('đổi quy cách khác mã thì cảnh báo',/Quy cách khác/.test(await p.textContent('.item[data-i="0"] .maTag')));
 await p.fill('#lyHang','khách đổi cỡ');await p.click('#sub');await T.hoi(p);await T.cho(p,300);await T.hoi(p);await T.cho(p,800);o=don(B);kt('lưu thì bỏ mã sai, không giữ nhầm',o.items[0].qc==='40x40x3'&&!o.items[0].ma,o.items[0]);
 console.log('M5. Chuyển qua lại các tab');await T.tab(p,'thu-tien');await p.click(q(C,'[data-chon]'));await T.cho(p,200);kt('thanh chọn hiện ở Thu tiền',await p.isVisible('#thanhChon'));await p.click('nav a[data-v=ma-hang]');await T.cho(p,250);
 kt('sang Mã hàng thì thanh chọn tắt',!(await p.isVisible('#thanhChon')));kt('Mã hàng có dòng hướng dẫn, không có nút thừa',await p.isVisible('#l-desc')&&!(await p.isVisible('#l-hd')));
 await p.click('nav a[data-v=thu-tien]');await T.cho(p,250);kt('quay lại Thu tiền: thẻ đơn thường, chưa tích',await p.$$eval(q(C,'[data-chon]'),x=>x.length===1&&!x[0].checked)&&await p.isVisible('#l-hd'));
 await T.het()})().catch(e=>{console.log('✗ HỎNG',e.message.slice(0,500));process.exit(1)});
