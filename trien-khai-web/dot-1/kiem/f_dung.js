const MA=JSON.parse(process.env.TK_MA||'{}'); // mã truy cập KHÔNG để trong kho mã công khai: truyền qua biến TK_MA
// Hai người làm cùng lúc: Kho bấm xác nhận đúng lúc hàng vừa đổi (bản giữ 4 giây như thật)
(async()=>{const T=await require('./chung')({cong:8768});const {kt,don,tin,nhom,ngay,id,m2,bao}=T;const t0=Date.now()-3*3600e3;
 const its=[m2('Đá ong','30x60x2',30,'kho')],hai=[...its,m2('Đá bazan','30x60x3',20,'xuong','Soklu')],dy=T.duyet(its,{kho:ngay(0)},ngay(0)),S={kho:{by:'Kho',at:t0},at:t0,by:'Kho'};
 const A=id('0601AA'),B=id('0602BB'),C=id('0603CC'),D=id('0604DD');
 T.them({id:A,status:'soan',items:its,duyet:dy});T.them({id:B,status:'soan',items:hai,duyet:T.duyet(hai,{kho:ngay(0),'x:Soklu':ngay(1)},ngay(1))});
 T.them({id:C,status:'Chờ xuất hàng',items:its,duyet:dy,soan:S,xe:{bs:'51C-5',by:'Tú',at:t0,cuocXe:5e5,cuocTT:5e5},anhXe:['tg:a']});T.them({id:D,status:'soan',items:its,duyet:dy});
 const [K,p]=await Promise.all([T.mo(MA.kho),T.mo(MA.tu)]);await Promise.all([T.tab(K,'soan-hang'),T.tab(p,'soan-hang')]);tin();
 const doi=async(i,sua)=>{await T.mo1(p,i,'them');await p.click(`.card[data-id="${i}"] [data-doi-mon]`);await T.cho(p,150);await sua()};const luu=async()=>{await p.click('#sub');await T.hoi(p);await T.cho(p,500)};
 console.log('F1. Kho bấm xác nhận, trong 4 giây chờ thì Tú đổi hàng');
 await doi(A,()=>p.fill('.item[data-i="0"] [data-k=m2]','45'));await K.click(`.card[data-id="${A}"] [data-soan=kho]`);await luu();kt('Tú lưu được hàng mới',don(A).items[0].m2===45);
 await K.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await T.cho(K,4600);let o=don(A),tt=await T.toast(K);
 kt('xác nhận cũ của Kho không được tính cho hàng mới',o.status==='soan'&&!(o.soan||{}).kho,[o.status,o.soan]);kt('Kho được báo để xem lại hàng',/vừa được đổi hàng nên xác nhận của bạn chưa được lưu/.test(tt),tt);kt('đơn hiện lại cho Kho với số mới',/45 m²/.test(await K.textContent(`.card[data-id="${A}"]`))&&!!(await K.$(`.card[data-id="${A}"] [data-soan=kho]`)));
 kt('không có tin điều xe bị gửi nhầm',!tin().gui.some(x=>x.n==='XE'));
 console.log('F2. Tú mở form đổi món, Kho xác nhận xong trước');
 await doi(D,()=>p.fill('.item[data-i="0"] [data-k=m2]','20'));T.api.run_({ma:MA.kho,a:'patch',id:D,sua:{status:'xe',soan:S}});await luu();kt('không ghi đè, báo mở lại đơn',/vừa được người khác chuyển bước/.test(await T.toast(p))&&don(D).status==='xe'&&don(D).items[0].m2===30,await T.toast(p));
 console.log('F3. Kho bấm đã xuất, trong 4 giây chờ thì hàng đổi');
 await Promise.all([T.tab(K,'xuat-hang'),T.tab(p,'xuat-hang')]);tin();await doi(C,()=>p.fill('.item[data-i="0"] [data-k=m2]','33'));if(await K.$('.toast'))await K.click('.toast');kt('bấm vào thông báo thì nó tắt, không che nút',!(await K.$('.toast')));await K.click(`.card[data-id="${C}"] [data-xuat]`);await T.hoi(K);await luu();await K.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await T.cho(K,4600);o=don(C);
 kt('đơn không bị coi là đã xuất với hàng cũ',o.status==='Chờ xuất hàng'&&!o.xuat&&o.items[0].m2===33,[o.status,o.xuat]);kt('Sale không nhận tin "đang giao" nhầm',!tin().gui.some(x=>/HÀNG ĐANG GIAO/.test(x.t)));
 console.log('F4. Mất mạng khi đang đổi món');T.tab(p,'soan-hang');await T.cho(p,600);await doi(B,()=>p.fill('.item[data-i="0"] [data-k=m2]','31'));T.mat(true);await luu();await T.cho(p,800);kt('mất mạng: vẫn nhận, hiện số mới trên máy',/31 m²/.test(await p.textContent(`.card[data-id="${B}"]`))&&don(B).items[0].m2===30);T.mat(false);await p.evaluate(()=>window.dispatchEvent(new Event('online')));await T.cho(p,5500);o=don(B);kt('có mạng lại: tự lưu lên, đúng 1 lần đổi',o.items[0].m2===31&&o.hangSu.length===1,[o.items[0].m2,(o.hangSu||[]).length]);
 const t=tin();kt('tin đổi hàng gửi đúng 1 lần mỗi nhóm',t.gui.filter(x=>/ĐỔI HÀNG/.test(x.t)).map(x=>x.n).sort().join()==='KHO,SALE',nhom(t));
 await T.het()})().catch(e=>{console.log('✗ HỎNG',e.message.slice(0,600));process.exit(1)});
