const MA=JSON.parse(process.env.TK_MA||'{}'); // mã truy cập KHÔNG để trong kho mã công khai: truyền qua biến TK_MA
// Chọn nhiều đơn, hoàn tác, đơn vướng; bản giữ 4 giây như thật
(async()=>{const T=await require('./chung')({cong:8768});const {kt,don,tin,nhom,ngay,id,m2}=T;const t0=Date.now()-5*3600e3;
 const its=[m2('Đá ong','30x60x2',30,'kho')],dy=T.duyet(its,{kho:ngay(0)},ngay(0)),S={kho:{by:'Kho',at:t0},at:t0,by:'Kho'},xe=n=>({bs:'51C-'+n,by:'Tú',at:t0,cuocXe:4e5,cuocTT:4e5});
 const I=[1,2,3,4,5].map(n=>id('030'+n+'AA'));
 I.forEach((i,n)=>T.them({id:i,status:'Đang giao',items:its,duyet:dy,soan:S,xe:xe(n),xuat:{by:'Kho',at:t0},anhXe:['tg:a'],anh:n===0?['tg:b']:[],sale:n===4?'Phúc':'Hương'}));
 const H=await T.mo(MA.huong),p=await T.mo(MA.tu);await T.tab(H,'dang-giao');tin();
 console.log('C1. Sale chọn nhiều đơn của mình');
 kt('đơn của sale khác không có ô chọn',await H.$eval(`.card[data-id="${I[4]}"]`,c=>!c.querySelector('[data-chon]')).catch(()=>'không thấy đơn'));
 for(const i of I.slice(0,3))await H.click(`.card[data-id="${i}"] .ck`);
 kt('thanh dưới báo đúng 3 đơn',/Đã chọn 3 đơn/.test(await H.textContent('#thanhChon'))&&/Đã giao tới khách 3 đơn/.test(await H.textContent('#thanhChon')));
 await H.click(`.card[data-id="${I[2]}"] .ck`);await H.click(`.card[data-id="${I[3]}"] .ck`);kt('bỏ 1, thêm 1 vẫn 3',/Đã chọn 3 đơn/.test(await H.textContent('#thanhChon')));
 await H.click('[data-chot-chon]');const h=await T.hoi(H);kt('báo có 2 đơn chưa có ảnh',/^2 đơn/.test(h),h);await T.cho(H,200);
 kt('cả 3 rời danh sách ngay',await H.$$eval('#list .card',c=>c.length)===2,await H.$$eval('#list .card',c=>c.length));kt('chưa báo ai trong lúc chờ hoàn tác',tin().gui.length===0&&don(I[0]).status==='Đang giao');
 await H.click('.toast button');await T.cho(H,300);kt('Hoàn tác: cả 3 đơn về lại',await H.$$eval('#list .card',c=>c.length)===5);await T.cho(H,4500);kt('không đơn nào bị lưu, không có tin',I.every(i=>don(i).status==='Đang giao')&&tin().gui.length===0);
 console.log('C2. Xác nhận thật, 1 đơn bị người khác chuyển bước giữa chừng');
 for(const i of I.slice(0,3))await H.click(`.card[data-id="${i}"] .ck`);await H.click('[data-chot-chon]');await T.hoi(H);
 T.api.run_({ma:MA.tu,a:'patch',id:I[1],sua:{status:'Đã huỷ',huy:{tu:'Đang giao',ly:'thử',by:'Tú',at:Date.now()}}}); // ngay trong 4 giây chờ
 await H.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await T.cho(H,1500);let t;
 await T.cho(H,5200);t=tin();kt('2 đơn kia vẫn lưu',don(I[0]).status==='Chờ thu tiền'&&don(I[2]).status==='Chờ thu tiền',[don(I[0]).status,don(I[2]).status]);kt('đơn đã huỷ không bị ghi đè',don(I[1]).status==='Đã huỷ');
 kt('đúng 2 tin báo giao xong, không có tin cho đơn bị vướng',t.gui.filter(x=>/ĐÃ GIAO XONG/.test(x.t)).length===2&&!t.gui.some(x=>x.t.includes(I[1])),nhom(t));kt('có ghi giờ giao và người giao',don(I[0]).xe.giaoAt>t0&&don(I[0]).xe.giaoBy==='Hương'&&don(I[0]).xe.bs==='51C-0');
 console.log('C3. Thu tiền nhiều đơn');
 await H.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await H.click('nav a[data-v=thu-tien]');await T.cho(H,400);kt('sang tab khác thì thanh chọn đã ẩn',!(await H.isVisible('#thanhChon')));
 for(const i of [I[0],I[2]])await H.click(`.card[data-id="${i}"] .ck`);await H.click('[data-chot-chon]');kt('thu tiền không hỏi ảnh',!(await H.isVisible('#dlg')));await T.cho(H,6000);t=tin();
 kt('cả 2 Hoàn tất, có người thu',[I[0],I[2]].every(i=>don(i).status==='xong'&&don(i).thu.by==='Hương'));kt('2 tin thu đủ tiền',t.gui.filter(x=>/ĐÃ THU ĐỦ TIỀN/.test(x.t)).length===2,nhom(t));
 console.log('C4. Người toàn quyền và ô chọn khi web tự tải lại');
 await T.tab(p,'dang-giao');await p.click(`.card[data-id="${I[3]}"] .ck`);await p.click(`.card[data-id="${I[4]}"] .ck`);kt('toàn quyền chọn được đơn của mọi sale',/Đã chọn 2 đơn/.test(await p.textContent('#thanhChon')));
 T.api.run_({ma:MA.huong,a:'patch',id:I[3],sua:{gc:'ghi chú mới'}});await p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await T.cho(p,600);kt('dữ liệu mới về: vẫn giữ 2 đơn đã chọn',/Đã chọn 2 đơn/.test(await p.textContent('#thanhChon'))&&await p.$$eval('[data-chon]:checked',x=>x.length)===2);
 T.api.run_({ma:MA.huong,a:'patch',id:I[3],sua:{status:'Chờ thu tiền'}});await p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await T.cho(p,600);kt('đơn vừa chuyển bước tự rời khỏi nhóm chọn',/Đã chọn 1 đơn/.test(await p.textContent('#thanhChon')));
 await p.click('[data-bo-chon]');await T.cho(p,100);kt('Bỏ chọn hết',!(await p.isVisible('#thanhChon'))&&await p.$$eval('[data-chon]:checked',x=>x.length)===0);
 await T.het()})().catch(e=>{console.log('✗ HỎNG',e.message.slice(0,600));process.exit(1)});
