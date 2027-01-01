const MA=JSON.parse(process.env.TK_MA||'{}'); // mã truy cập KHÔNG để trong kho mã công khai: truyền qua biến TK_MA
// Tờ đơn đặt hàng → điền sẵn form triển khai (đường nút bấm). node thu/n_tudon.js [cổng]
const moT=require('../../dot-1/kiem/chung.js');
(async()=>{const T=await moT({cong:+process.argv[2]||8783});const {kt,api}=T;
 const ma=o=>Buffer.from(JSON.stringify(o),'utf8').toString('base64').replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
 const nam=new Date().getFullYear(),dmy=n=>{const s=T.ngay(n);return s.slice(8,10)+'/'+s.slice(5,7)+'/'+s.slice(0,4)},saiNam=n=>{const s=T.ngay(n);return s.slice(8,10)+'/'+s.slice(5,7)+'/'+(+s.slice(0,4)-1)};
 const MAU={id:'t1',so:'1',ma:'',ngay:T.ngay(0),sale:'Hương',kh:'Anh Thử Nghiệm',sdt:'0900 000 321',diadiem:'12 đường Mẫu 1, Cần Giuộc - Long An',tg:dmy(1),items:[{ten:'Đá rối vàng băm',qc:'',vien:'',dvt:'M2',sl:'28',gia:370000}],cuoc:700000,ha:false,vc:true,tamung:3318000,tong:11060000,dk:[]};
 // đơn cũ để ước số tấn đá rối
 T.them({id:T.id('0001A1'),status:'xong',items:[{ten:'Đá rối vàng băm',dvt:'m2',qc:'',unit:'auto',m2:120,vien:0}],tan:6.6});
 T.them({id:T.id('0002A2'),status:'xong',items:[{ten:'Đá rối vàng băm',dvt:'m2',qc:'',unit:'auto',m2:40,vien:0}],tan:2});
 T.them({id:T.id('0003A3'),status:'xong',items:[{ten:'Đá rối vàng băm',dvt:'m2',qc:'',unit:'auto',m2:2,vien:0}],tan:120});
 const nhan=(p,o)=>p.evaluate(h=>{location.hash='nhan='+h},ma(o)).then(()=>p.waitForTimeout(350));
 const form=p=>p.evaluate(()=>{const v=i=>document.getElementById(i).value,r=(n)=>{const x=document.querySelector(`input[name=${n}]:checked`);return x?x.value:''};return{kh:v('kh'),sdt:v('sdt'),dc:v('dc'),cuoc:v('cuoc'),tan:v('tan'),gc:v('gc'),hang:[].map.call(document.querySelectorAll('#items .item'),x=>({ten:x.querySelector('[data-k=ten]').value,m2:(x.querySelector('[data-k=m2]')||{}).value,sl:(x.querySelector('[data-k=sl]')||{}).value,dvt:(x.querySelector('[data-k=dvt]')||{}).value,qc:(x.querySelector('[data-k=qc]')||{}).value,vien:(x.querySelector('[data-k=vien]')||{}).value})),bao:document.getElementById('toDon').innerText,an:document.getElementById('toDon').hidden,vang:[].map.call(document.querySelectorAll('.tdX'),x=>x.id||(x.querySelector('input')||{}).id||x.className)}});
 console.log('— Bấm từ trang Tạo đơn khi chưa đăng nhập');
 {const ctx=await T.b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});await ctx.route('https://script.google.com/**',async r=>{const q=JSON.parse(r.request().postData());let j;try{j=api.run_(q)}catch(e){j={loi:e.message}}r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(j)}).catch(()=>{})});await ctx.route('https://fonts.g*/**',r=>r.abort());
  const p=await ctx.newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>T.loi.push('mới: '+e.message));
  await p.goto(`http://localhost:${+process.argv[2]||8783}/index.html#nhan=${ma(MAU)}`);await p.waitForTimeout(300);
  kt('hiện ô nhập mã trước',await p.isVisible('#login'));kt('dữ liệu khách đã xoá khỏi thanh địa chỉ',!/nhan/.test(p.url()),p.url());
  await p.fill('#ma',MA.huong);await p.waitForTimeout(900);
  const f=await form(p);kt('nhập mã xong là form đã điền',f.kh==='Anh Thử Nghiệm'&&f.sdt==='0900 000 321',f);kt('địa chỉ, cước',f.dc===MAU.diadiem&&f.cuoc==='700.000',[f.dc,f.cuoc]);
  kt('món hàng, số m²',f.hang.length===1&&f.hang[0].ten==='Đá rối vàng băm'&&f.hang[0].m2==='28',f.hang);kt('số tấn ước theo đơn cũ 1,5',f.tan==='1,5',f.tan);kt('có nhắc số tấn là ước',/web ước theo đơn cũ/.test(f.bao),f.bao);
  const toan=await p.evaluate(()=>document.body.innerText);kt('trang Triển khai không hiện giá bán, tổng tiền, tạm ứng',!/11\.060|7\.742|3\.318|370\.000|còn thu|tạm ứng/i.test(toan),toan.slice(0,400));
  const dv=await p.evaluate(()=>[].map.call(document.querySelectorAll('#items [data-k=dvt] option'),x=>x.value));kt('ô chọn đơn vị y như cũ',dv.length===11&&!dv.includes('md')&&!dv.includes('bo'),dv);
  const can=await p.evaluate(()=>{const x=document.querySelector('#canSeg input:checked');return[x&&x.value,(document.querySelector('#canSeg input[type=date],#canNgay')||{}).value]});console.log('   ngày cần:',JSON.stringify(can));
  await p.screenshot({path:'tudon/s1.png',fullPage:true});
  await p.fill('#map','https://maps.app.goo.gl/ThuNghiem1');await p.click('[data-td-gui]');await p.waitForTimeout(400);await p.screenshot({path:'tudon/s2.png'});kt('mở bảng kiểm tra lại',await p.isVisible('#xemLai'));const x=(await p.textContent('#xlNd')).replace(/\s+/g,' ');kt('bảng kiểm tra lại không có tiền hàng',!/11\.060|7\.742|3\.318|370\.000|còn thu|tạm ứng/i.test(x)&&/700\.000/.test(x),x);
  T.tin();await p.click('#xlGui');await p.waitForTimeout(900);const ds=api.run_({ma:MA.tu,a:'list'}).ds.filter(o=>o.kh==='Anh Thử Nghiệm');kt('đơn đã lên bước Duyệt',ds.length===1&&ds[0].status==='duyet',ds.map(o=>o.status));const quaNut=ds[0];
  const tin=T.tin();kt('báo Telegram nhóm Trưởng phòng',tin.gui.some(t=>t.n==='TP'),T.nhom(tin));kt('tin Telegram không lộ tiền hàng',!tin.gui.some(t=>/11\.060|7\.742|3\.318/.test(t.t)));
  const f2=await form(p);kt('gửi xong form trống, khung báo ẩn',!f2.kh&&f2.an,f2);
  kt('nhớ tờ đơn đã triển khai',/"t1"/.test(await p.evaluate(()=>localStorage.getItem('tk-tu-don')||'')));
  console.log('— Gửi lại đúng tờ đó');await nhan(p,MAU);kt('hỏi vì đã triển khai rồi',await p.isVisible('#dlg')&&/đã triển khai rồi/.test(await p.textContent('#dlgMsg')),await p.textContent('#dlgMsg'));await p.click('#dlgNo');await p.waitForTimeout(400);
  kt('chọn Thôi thì mở đơn cũ',(await p.evaluate(()=>document.querySelectorAll('#list .card').length))===1&&/Anh Thử Nghiệm/.test(await p.textContent('#list')));
  // Nhập tay đúng các số đó rồi so 2 đơn đã lưu: phải giống hệt từng mục
  {const h=await T.mo(MA.huong);await h.fill('#kh',MAU.kh);await h.fill('#sdt',MAU.sdt);await h.fill('#dc',MAU.diadiem);await h.fill('#cuoc','700000');await h.evaluate(()=>{const c=n=>{const x=document.querySelector(n);x.checked=true;x.dispatchEvent(new Event('change',{bubbles:true}))};c('#haSeg input[value=chua]')});
   await h.fill('#items [data-k=ten]','Đá rối vàng băm');await h.evaluate(()=>{const s=document.querySelector('#items .goi,#items .sg');if(s)s.hidden=true});await h.fill('#items [data-k=m2]','28');await h.fill('#tan','1,5');
   await h.click('#canSeg label:nth-child(2)');
   await h.click('#sub');await h.waitForTimeout(400);const mo=await h.isVisible('#xemLai');if(mo){await h.click('#xlGui');await h.waitForTimeout(900)}
   const tay=api.run_({ma:MA.tu,a:'list'}).ds.filter(o=>o.kh===MAU.kh&&o.id!==quaNut.id)[0],boRa=o=>{const x=JSON.parse(JSON.stringify(o));['id','tin','createdAt','sentAt','guiAt','duyetAt','at','log','lich','ver','rev','stt','row'].forEach(k=>delete x[k]);return x},so=o=>JSON.stringify(Object.keys(boRa(o)).sort().map(k=>[k,boRa(o)[k]])).replace(/1[78]\d{11}/g,'T');
   kt('nhập tay cũng gửi được để so',!!tay,await h.evaluate(()=>[].map.call(document.querySelectorAll('.err,.toast'),x=>x.textContent).join('|')));if(tay){kt('đơn từ nút 🚚 có đúng các mục như đơn nhập tay',JSON.stringify(Object.keys(tay).sort())===JSON.stringify(Object.keys(quaNut).sort()),[Object.keys(tay).filter(k=>!(k in quaNut)),Object.keys(quaNut).filter(k=>!(k in tay))]);kt('và giá trị từng mục cũng giống hệt',so(tay)===so(quaNut),[so(tay),so(quaNut)])}await h.close()}
  await ctx.close()}
 console.log('— Các kiểu tờ đơn khác');
 const p=await T.mo(MA.tu);
 await nhan(p,Object.assign({},MAU,{id:'t2',kh:'Chị Hai',sdt:'0900 000 322',tg:saiNam(1),sale:'Tú'}));let f=await form(p);kt('ngày sai năm: tự hiểu và nhắc',/đã qua/.test(f.bao)&&f.bao.includes(dmy(1)),f.bao);kt('ô ngày viền vàng',f.vang.length>=2,f.vang);
 await p.fill('#gc','thử');await nhan(p,Object.assign({},MAU,{id:'t3',kh:'Anh Ba',sdt:'0900 000 323',items:[{ten:'Đá bazan khò mặt',qc:'30X60X3',vien:'100',dvt:'M2',sl:'18',gia:420000},{ten:'Len đá',qc:'10X60',dvt:'M Dài',sl:'12,5',gia:90000},{ten:'Keo dán đá',qc:'bao 25kg',dvt:'Bao',sl:'6',gia:150000},{ten:'Cước vận chuyển',qc:'32 km',dvt:'Chuyến',sl:'1',gia:850000},{ten:'Công hạ hàng',qc:'',dvt:'Lần',sl:'1',gia:300000}],cuoc:0,ha:null,tg:'3-5 ngày',dk:['Hàng giao làm 2 đợt']}));
 kt('hỏi trước khi thay đơn đang gõ dở',await p.isVisible('#dlg')&&/Chị Hai/.test(await p.textContent('#dlgMsg')),await p.textContent('#dlgMsg'));await p.click('#dlgYes');await p.waitForTimeout(350);f=await form(p);
 kt('3 món hàng, tách cước và công hạ hàng',f.hang.length===3&&f.cuoc==='850.000',[f.hang.map(x=>x.ten),f.cuoc]);kt('m dài là đơn vị riêng',f.hang[1].dvt==='md'&&f.hang[1].sl==='12,5',f.hang[1]);kt('giá bán, tiền công không lọt sang',!/420\.000|90\.000|150\.000|300\.000/.test(await p.evaluate(()=>document.body.innerText+[].map.call(document.querySelectorAll('input,textarea'),x=>x.value).join(' '))));kt('quy cách viết thường',f.hang[0].qc==='30x60x3',f.hang[0]);kt('công hạ hàng, điều khoản vào ghi chú',/Công hạ hàng/.test(f.gc)&&/2 đợt/.test(f.gc),f.gc);
 kt('nhắc ngày kiểu 3-5 ngày',/3-5 ngày/.test(f.bao),f.bao);kt('nhắc số viên khách ghi giữ nguyên',f.hang[0].vien==='100',f.hang[0]);
 await p.screenshot({path:'tudon/s3.png',fullPage:true});
 await p.reload();await p.waitForTimeout(900);f=await form(p);kt('tải lại trang: form và khung nhắc còn nguyên',f.kh==='Anh Ba'&&!f.an&&/3-5 ngày/.test(f.bao),[f.kh,f.an]);
 await p.click('[data-td-bo]');await p.waitForTimeout(150);await p.click('#dlgYes');await p.waitForTimeout(250);f=await form(p);kt('bấm "Bỏ, nhập tay": form trống',!f.kh&&f.an&&!f.cuoc,f);
 console.log('— Dữ liệu xấu, thiếu');
 await nhan(p,{id:'t4',kh:'<img src=x onerror=window.__x=1>',sdt:'<b>1</b>',diadiem:'"><script>window.__x=1</script>',items:[{ten:'<img src=x onerror=window.__x=1>',sl:'2',dvt:'<i>',gia:1}],tg:'<img src=x onerror=window.__x=1>',cuoc:{},tong:'abc',dk:'x'});await p.waitForTimeout(200);
 kt('chữ lạ chỉ hiện thành chữ',!(await p.evaluate(()=>window.__x)));await p.evaluate(()=>document.querySelector('#sub').click());await p.waitForTimeout(200);kt('thiếu cước, thiếu ngày thì không mở bảng gửi',!(await p.isVisible('#xemLai')));
 for(const o of [null,5,[],{items:null},{items:[null,5,{}]},{kh:{},items:{}}])await nhan(p,o);kt('dữ liệu hỏng không làm treo trang',!T.loi.length,T.loi);
 await p.evaluate(()=>{location.hash='nhan=@@@'});await p.waitForTimeout(100);await p.evaluate(()=>{location.hash='nhan=abcdefghij'});await p.waitForTimeout(200);kt('link hỏng thì báo chữ dễ hiểu',/Không đọc được tờ đơn/.test(await T.toast(p)),await T.toast(p));
 console.log('— Người không tạo đơn');
 const k=await T.mo(MA.kho);await nhan(k,Object.assign({},MAU,{id:'t9'}));kt('Kho bấm vào thì báo, không điền',/không tạo đơn được/.test(await T.toast(k)),await T.toast(k));
 await T.het()})().catch(e=>{console.log('HỎNG',e);process.exit(1)});
