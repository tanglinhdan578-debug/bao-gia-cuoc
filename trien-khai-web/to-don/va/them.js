/* ---------- TỜ "ĐƠN ĐẶT HÀNG" → ĐIỀN SẴN FORM TRIỂN KHAI ----------
   Hai đường vào: nút "Triển khai" bên trang Tạo đơn (…trien-khai.html#nhan=…) và ảnh tờ đơn chọn từ máy.
   Web chỉ điền sẵn vào các ô đang có. Sale xem lại rồi tự bấm gửi; chỗ nào chưa chắc thì tô vàng.
   KHÔNG đưa giá bán, tổng tiền, tạm ứng sang đây. Đơn lưu ra y như đơn nhập tay, không thêm mục nào. */
let toDon=null,tdCho=null,tdAnhGoc=''; // tờ đơn đang nằm trong form · tờ đơn chờ đăng nhập · ảnh để so lại (đã cắt bỏ cột tiền)
const TD_DV={m2:'m2',metvuong:'m2',md:'md',m:'md',mdai:'md',metdai:'md',mettoi:'md',vien:'vien',tan:'tan',kg:'kg',ky:'kg',lit:'lit',l:'lit',bao:'bao',kien:'kien',thung:'thung',cai:'cai',chiec:'cai',cuon:'cuon',lop:'lop',bo:'bo'};
const tdSo=s=>{const x=String(s==null?'':s).trim(),v=parseFloat((/^[1-9]\d{0,2}(\.\d{3})+(,\d*)?$/.test(x)?x.replace(/\./g,''):x).replace(',','.'));return isFinite(v)&&v>0?v:0};
const tdTien=v=>{const n=typeof v==='number'?v:Number(String(v==null?'':v).replace(/\D/g,''));return isFinite(n)&&n>0&&n<1e12?Math.round(n):0};
const tdNgayTxt=s=>s.slice(8,10)+'/'+s.slice(5,7)+'/'+s.slice(0,4);
/* Ngày giao gõ tự do trên tờ đơn ("02/01/2027", "5/1", "3-5 ngày", "sáng mai", "thứ 5", "càng sớm càng tốt") → ngày cần hàng */
function tdNgay(tg,lap){const goc=String(tg||'').trim(),t=boDau(goc).replace(/\u2044/g,'/'),nay=today();
  if(!t)return{v:'',canh:'Tờ đơn không ghi ngày giao. Chọn ngày khách cần hàng.'};
  const L=/^\d{4}-\d\d-\d\d$/.test(lap||'')?lap:nay,cg=(s,n)=>{const d=dLocal(s);d.setDate(d.getDate()+n);return ymd(d)},
    hong={v:'',canh:`Tờ đơn ghi ngày giao "${goc}", web không hiểu. Chọn lại ngày.`},
    xet=(v,canh)=>v<nay?{v:'',canh:`Ngày giao trên tờ đơn (${goc}) đã qua. Chọn lại ngày.`}:{v,canh:canh||''};
  let m;
  if(m=/(\d{1,2})\s*(?:-|–|—|~|den|toi)\s*(\d{1,2})\s*(?:ngay|hom)/.exec(t))return xet(cg(L,+m[2]),`Tờ đơn ghi "${goc}", web tính tới ngày ${tdNgayTxt(cg(L,+m[2]))}. Xem lại.`);
  if(m=/(\d{1,2})(?:\s*[-–]\s*(\d{1,2}))?\s*[\/.-]\s*(\d{1,2})(?:\s*[\/.-]\s*(\d{4}|\d{2}))?(?!\d)/.exec(t)){const d=+(m[2]||m[1]),th=+m[3];let y=m[4]?+m[4]+(m[4].length===2?2000:0):0;
    const lam=n=>{const x=new Date(n,th-1,d);return x.getMonth()===th-1&&x.getDate()===d?ymd(x):''};
    if(!y){y=+L.slice(0,4);if(lam(y)&&lam(y)<cg(L,-30))y++}
    const v=lam(y);if(!v)return hong;
    if(v<nay){const v2=lam(y+1);if(m[4]&&v2>=nay&&v2<=cg(nay,90))return{v:v2,canh:`Tờ đơn ghi ngày giao ${goc} (đã qua). Web hiểu là ${tdNgayTxt(v2)}, xem lại và sửa tờ gửi khách.`}}
    return xet(v,v>cg(nay,120)?`Ngày giao ${tdNgayTxt(v)} còn rất xa, xem lại.`:m[2]?`Tờ đơn ghi "${goc}", web lấy ngày ${tdNgayTxt(v)}. Xem lại.`:'')}
  if(m=/(\d{1,2})\s*(?:ngay|hom)/.exec(t))return xet(cg(L,+m[1]),`Tờ đơn ghi "${goc}", web tính tới ngày ${tdNgayTxt(cg(L,+m[1]))}. Xem lại.`);
  if(/som|gap|cang nhanh/.test(t))return{v:'som',canh:''};
  if(/ngay mot|sang mot|chieu mot/.test(t))return xet(cg(L,2));
  if(/\bmai\b/.test(t))return xet(cg(L,1));
  if(/hom nay|trong ngay|giao ngay|^ngay$|lien/.test(t))return xet(L);
  if((m=/thu\s*([2-7])\b/.exec(t))||/chu nhat|\bcn\b/.test(t)){const k=m?+m[1]-1:0;let v=L;for(let i=0;i<8;i++){v=cg(L,i);if(dLocal(v).getDay()===k&&v>=nay)break}return xet(v,`Tờ đơn ghi "${goc}", web lấy ngày ${tdNgayTxt(v)}. Xem lại.`)}
  return hong}
/* Hàng không ghi độ dày (đá rối, kiện, viên…): lấy số kg theo các đơn cũ cùng món, không có thì cùng dòng (vd "Đá rối …") */
function tdKg(it){const m2=laM2(it),day=/d[aàâầăằ]y\s*(\d+(?:[.,]\d+)?)\s*(cm|mm|ly|li)?/i.exec(String(it.qc||'')+' '+String(it.ten||''));
  if(m2&&day){const d=num(day[1])/(/mm|ly|li/i.test(day[2]||'')?1000:100);if(d>=.004&&d<=.3)return d*2700}
  const khoa=x=>boDau(x.ten).replace(/\s+/g,' ').trim()+'|'+(x.dvt||'m2'),K=khoa(it),ho=K.split('|')[0].split(' ').slice(0,2).join(' ')+' ',dv='|'+K.split('|')[1],it0=m2?15:.5,nhieu=m2?200:3000;
  const lay=f=>{const R=[];orders.forEach(o=>{const t=+o.tan||0;if(!(t>0)||t>60)return;let kia=0,sl=0;
      for(const x of o.items||[]){if(f(khoa(x))){sl+=laM2(x)?+x.m2||0:+x.sl||0;continue}const c=tanChiTiet([x]);if(!c.t)return;kia+=c.t}
      if(sl>0){const g=(t-kia)*1000/sl;if(g>=it0&&g<=nhieu)R.push(g)}});
    return R.sort((a,b)=>a-b)};
  let R=lay(k=>k===K);if(!R.length&&m2){R=lay(k=>k.indexOf(ho)===0&&k.slice(-dv.length)===dv);if(R.length<3)R=[]}
  return R.length?R[R.length>>1]:0}
function tdTan(list){const r={t:0,uoc:[],thieu:[]};list.forEach(it=>{const c=tanChiTiet([it]),ten=(it.ten||'').trim();if(c.t){r.t+=c.t;return}
    const sl=laM2(it)?num(it.m2):num(it.sl);if(!sl||!ten)return;const k=tdKg(it);if(k){r.t+=sl*k/1000;r.uoc.push({ten,kg:k,dv:laM2(it)?'m²':DVT[it.dvt]||''})}else r.thieu.push(ten)});return r}
const tdTanVal=t=>fmt(Math.max(.1,Math.round(t*10)/10),1);
/* Dữ liệu thô của tờ đơn → giá trị điền form + các chỗ cần xem lại. Dữ liệu tới từ link nên ép kiểu, cắt độ dài hết */
function tdDoi(r,anh){const s=(v,n)=>String(v==null||typeof v==='object'?'':v).replace(/[\u0000-\u001f\u2028\u2029]+/g,' ').replace(/\s+/g,' ').trim().slice(0,n),canh=[],ghi=(o,t,nang)=>canh.push({o,t,nang:!!nang}),gc=[],its=[];
  let cuoc=tdTien(r.cuoc),ha=r.ha===true?'co':r.ha===false?'chua':'';const dc=s(r.diadiem,300),kd=boDau(dc),lay=/(tu|den|qua|khach)\s*(den\s*)?(kho\s*)?lay|(lay|nhan)\s*(hang\s*)?tai\s*(kho|bai)|^tai kho|^kho$/.test(kd);
  (Array.isArray(r.items)?r.items:[]).slice(0,60).forEach(x=>{x=x||{};const ten=s(x.ten,160),k=boDau(ten),sl=tdSo(x.sl),gia=tdTien(x.gia),dv=boDau(s(x.dvt,20)).replace(/²/g,'2').replace(/[^a-z0-9]/g,''),qc=s(x.qc,60).replace(/\s*[xX×*]\s*(?=\d)/g,'x');
    if(!ten&&!sl)return;
    // Dòng tiền dịch vụ không phải hàng: cước thì sang ô cước, còn lại ghi chú
    if(/^(cuoc|phi van chuyen|tien xe|van chuyen|chi phi van chuyen)/.test(k)||dv==='chuyen'){cuoc+=Math.round((sl||1)*gia);return}
    if(/^(phi|tien|cong|chi phi)\s*(ha|xuong|boc|cau|lat|op|thi cong|tho|cat|mai|nhan cong)/.test(k)){gc.push(ten);if(/ (ha|xuong|boc|cau)/.test(k))ghi('ha',`Tờ đơn có dòng "${ten}". Xem lại ô phí hạ hàng.`);return}
    const d=TD_DV[dv]||(dv?'':'m2'),vien=Math.round(tdSo(x.vien)),so=v=>String(v).replace('.',',');
    if(!sl)ghi('hang',`Dòng "${ten}" chưa có số lượng.`,1);
    if(x.dung===false&&anh)ghi('hang',`Số lượng "${ten}" web chưa đọc chắc, so lại với ảnh.`);
    if(!d)ghi('hang',`"${ten}" tính theo "${s(x.dvt,20)}", web chưa có đơn vị này. Xem lại dòng hàng.`);
    its.push(Object.assign(blank(),{ten:d?ten:`${ten} (tính theo ${s(x.dvt,20)})`,dvt:d||'cai',qc},d==='m2'?{m2:sl?so(sl):'',vien:vien?String(vien):'',manual:!!vien}:{sl:sl?so(sl):''}))});
  const kh=s(r.kh,120),sdt=s(r.sdt,40),n9=sdt.replace(/\D/g,'').length,N=tdNgay(s(r.tg,80),r.ngay),sale=SALES.find(x=>boDau(x).replace(/\s/g,'')===boDau(s(r.sale,20)).replace(/\s/g,''))||'';
  if(!its.length)ghi('hang',anh?'Web không thấy rõ bảng hàng trong ảnh. Chụp màn hình lại cho thẳng, đủ cả tờ rồi chọn lại, hoặc nhập hàng bằng tay.':'Chưa có dòng hàng nào, bạn nhập giúp.',1);
  if(anh)ghi('kh',`So tên khách, số nhà, nơi giao với ${anh===1?'ảnh gốc':'ảnh bên dưới'} (web có thể đọc sai 1 dấu).`);
  (Array.isArray(r.soLech)?r.soLech:[]).slice(0,4).forEach(x=>{if(!Array.isArray(x))return;const a=s(x[0],30),b=s(x[1],30),so9=v=>v.replace(/\D/g,'');if(!a||!b)return;
    const o=dc.includes(a)||dc.includes(b)?'dc':so9(a)&&so9(sdt).includes(so9(a))?'sdt':String(r.tg||'').includes(a)||String(r.tg||'').includes(b)?'can':'';
    if(o)ghi(o,`${o==='dc'?'Số nhà':o==='sdt'?'Số điện thoại':'Ngày giao'}: web đọc 2 lần ra khác nhau (${a} và ${b}). So lại với ảnh.`)});
  if(!kh)ghi('kh','Chưa có tên khách.',1);
  if(!sdt)ghi('sdt','Tờ đơn không có số điện thoại khách.',1);else if(n9<10||n9>11)ghi('sdt',`Số điện thoại có ${n9} số, xem lại.`);
  if(!sale)ghi('sale','Chọn sale phụ trách.',!(USER&&SALES.includes(USER.ten)));
  if(N.canh)ghi('can',N.canh,!N.v&&!/không ghi/.test(N.canh));
  if(lay)ghi('lay','Tờ đơn ghi khách lấy tại kho.');
  else{if(!dc)ghi('dc','Chưa có địa chỉ nhận hàng.',1);else if(!/\d|duong|thon|ap |hem|ngo |lo |kcn|khu |cong trinh|resort|khach san|chua |truong/.test(kd+' '))ghi('dc',`Nơi giao mới ghi "${dc}". Xin khách địa chỉ cụ thể hoặc định vị cho tài xế.`);
    if(!cuoc)ghi('cuoc',anh&&r.dungTong!==true?'Web không thấy cước xe trong ảnh. Xem lại tờ đơn rồi nhập cước.':r.vc===false?'Tờ đơn ghi CHƯA gồm vận chuyển và không có cước. Nhập cước xe.':'Giá trên tờ đơn đã gồm vận chuyển, không ghi cước riêng. Nhập cước xe.',1);
    else if(anh&&r.dungTong!==true)ghi('cuoc','Cước xe web đọc chưa chắc. So lại với ảnh.');
    if(!ha)ghi('ha','Chưa rõ cước đã gồm phí hạ hàng hay chưa.',1)}
  (Array.isArray(r.dk)?r.dk:[]).slice(0,4).forEach(x=>{const t=s(x,300);if(t)gc.push(t)});
  if(anh&&r.g1&&!/khong cam tai/.test(boDau(r.g1))&&/cam tai|xe nho|trung chuyen|hem/.test(boDau(r.g1)))gc.push(s(r.g1,300).replace(/^[-–\s]+/,''));
  if(anh&&its.length&&!canh.some(c=>c.o==='hang')){if(r.khongTong)ghi('hang','Ảnh không thấy hết bảng hàng (có thể bị cắt). Đếm lại số dòng hàng.');else if(r.dungTong===false)ghi('hang','Web cộng thử thấy chưa khớp tờ đơn. So lại từng dòng hàng với ảnh.')}
  return{f:{sale:sale||(USER&&SALES.includes(USER.ten)?USER.ten:''),kh,sdt,dc:lay?'':dc,map:'',cuoc:!lay&&cuoc?Number(cuoc).toLocaleString('vi-VN'):'',tan:'',gc:gc.join('\n'),haHang:lay?'':ha,layKho:lay,can:N.v,items:its},canh,
id:s(r.id,40)}}
/* Tờ này đã triển khai chưa: trùng đúng tờ đơn thì chắc chắn (sổ nhỏ nằm trên máy này, trang Tạo đơn dùng để hiện dấu ✅), trùng khách + hàng thì chỉ nhắc */
const tdDaLam=()=>{try{const M=JSON.parse(localStorage.getItem('tk-tu-don')||'{}');return M&&typeof M==='object'?M:{}}catch(e){return{}}};
function tdGhiNho(so,id){if(so)try{const M=tdDaLam();M[so]={id,at:Date.now()};localStorage.setItem('tk-tu-don',JSON.stringify(M))}catch(e){}}
function tdTrung(D){const q=x=>String(x||'').replace(/\D/g,'').slice(-9),dau=L=>(L||[]).map(x=>boDau(x.ten).trim()+'|'+(laM2(x)?num(x.m2):num(x.sl))).sort().join(';'),con=orders.filter(o=>o.status!==HUY);
  const da=D.id&&tdDaLam()[D.id],a=da&&con.find(o=>o.id===da.id);if(a)return{o:a,chac:true};
  const b=q(D.f.sdt).length>8&&con.find(o=>q(o.sdt)===q(D.f.sdt)&&dau(o.items)===dau(D.f.items));return b?{o:b}:null}
async function tdDien(r,anh){if(!r||typeof r!=='object')return;
  if(!USER){tdCho=r;tdAnhGoc=anh||'';return}
  if(!duocXem('tao-don'))return toast('Mã này không tạo đơn được. Bấm "Đổi người" rồi nhập mã của sale.',6000);
  const D=tdDoi(r,r.tuAnh?anh?2:1:0);if(!D.f.items.length&&!D.f.kh&&!D.f.sdt)return toast('Không thấy thông tin đơn hàng để điền.',5000);
  const cu=tdTrung(D);
  if(cu&&cu.chac&&!await ask(`Tờ đơn này đã triển khai rồi: ${tenDon(cu.o)} (${cu.o.id}), đang ở "${TEN_BUOC[cu.o.status]}". Vẫn tạo thêm 1 đơn nữa?`)){const v=viewCua(cu.o);go(duocXem(v)?v:'cua-toi');$('#q').value=cu.o.id;renderListForce();return}
  if(editing||$('#kh').value.trim()||items.some(it=>it.ten.trim())){if(!await ask(`${editing?'Bạn đang sửa dở 1 đơn':`Form đang có đơn gõ dở${$('#kh').value.trim()?' của '+$('#kh').value.trim():''}`}. Thay bằng tờ đơn của ${D.f.kh||'khách mới'}?`)){go('tao-don');return}
    if(editing)resetForm()}
  if(cu&&!cu.chac)D.canh.unshift({o:'',t:`Khách này đã có đơn ${cu.o.id} cùng hàng (${TEN_BUOC[cu.o.status]}). Coi chừng tạo trùng.`});
  go('tao-don');tdAnhGoc=anh||'';try{anh?localStorage.setItem('tk-anh-don',anh):localStorage.removeItem('tk-anh-don')}catch(e){}fillForm(Object.assign({},D.f,{td:{id:D.id,canh:D.canh,anh:anh?1:0}}));tdDoTan();tdVe();saveDraft();scrollTo(0,0)}
// Mở lại form (bản nháp, sửa đơn, xoá form): khung báo và ảnh theo đúng đơn đang nằm trong form
function tdMo(td){toDon=td&&Array.isArray(td.canh)?td:null;if(toDon&&toDon.anh){if(!tdAnhGoc)try{tdAnhGoc=localStorage.getItem('tk-anh-don')||''}catch(e){}}else if(!editing){tdAnhGoc='';try{localStorage.removeItem('tk-anh-don')}catch(e){}}delete $('#tan').dataset.uoc}
// Số tấn: có độ dày thì trang tự tính sẵn; không có thì ước theo đơn cũ và nhắc xem lại
function tdDoTan(){if(!toDon)return;const x=$('#tan'),u=tdTan(items);toDon.canh=toDon.canh.filter(c=>c.o!=='tan');
  if(u.uoc.length&&!u.thieu.length){x.value=tdTanVal(u.t);delete x.dataset.tu;x.dataset.uoc='1';
    toDon.canh.push({o:'tan',t:`Số tấn ${x.value}: web ước theo đơn cũ (${u.uoc.map(y=>`${y.ten} khoảng ${fmt(y.kg,0)} kg/${y.dv}`).join(', ')}). Xem lại.`})}
  if(u.uoc.length&&!u.thieu.length)updTan();
  else if(u.thieu.length){x.value='';delete x.dataset.tu;delete x.dataset.uoc;toDon.canh.push({o:'tan',nang:true,t:`Nhập số tấn: web chưa biết ${u.thieu.slice(0,3).join(', ')} nặng bao nhiêu${u.t?` (phần còn lại khoảng ${tdTanVal(u.t)} tấn)`:''}.`})}}
const TD_O={kh:'#kh',sdt:'#sdt',dc:'#dc',cuoc:'#cuoc',tan:'#tan',can:'#canSeg',ha:'#haSeg',lay:'#laySeg',sale:'#saleSeg',hang:'#items'};
const tdHop=o=>{const x=TD_O[o]&&$(TD_O[o]);return x?o==='hang'||o==='sale'?x:x.closest('.grid>div')||x.parentNode:null};
function tdVe(tien){const el=$('#toDon');[].forEach.call(document.querySelectorAll('#f .tdX'),x=>x.classList.remove('tdX'));
  if(tien){el.hidden=false;el.className='toDon';el.innerHTML=`<b>📷 ${esc(tien.t)}…</b><div class="tdBar"><i style="width:${Math.round(tien.p*100)}%"></i></div><p>Ảnh được đọc ngay trên máy bạn, không gửi đi đâu.</p>`;return}
  if(!toDon||editing){el.hidden=true;el.innerHTML='';return}
  const con=toDon.canh.filter(c=>!c.ok),nang=con.filter(c=>c.nang);con.forEach(c=>{const h=tdHop(c.o);if(h)h.classList.add('tdX')});
  el.hidden=false;el.className='toDon'+(con.length?' can':'');
  el.innerHTML=`<b>${con.length?`✅ Đã điền sẵn. Còn ${con.length} chỗ cần xem (ô viền vàng)`:'✅ Đã điền sẵn, mọi ô đã có'}</b>
    ${toDon.canh.length?`<ul>${toDon.canh.map((c,i)=>`<li${c.ok?' class="ok"':''}><button type="button" data-td-toi="${i}">${c.ok?'✓':c.nang?'✏️':'⚠️'} ${esc(c.t)}</button></li>`).join('')}</ul>`:''}
    ${tdAnhGoc?`<button type="button" class="tdAnh" data-td-anh aria-label="Phóng to ảnh tờ đơn"><img alt="Ảnh tờ đơn để so lại"></button>`:''}
    <div class="tdNut"><button type="button" class="pri" data-td-gui>${nang.length?`Điền nốt ${nang.length} ô`:'Kiểm tra lại & gửi'}</button><button type="button" class="link" data-td-bo>Bỏ, nhập tay</button></div>`;
  const im=el.querySelector('img');if(im)im.src=tdAnhGoc}
const tdToi=c=>{const h=tdHop(c.o);if(h){h.scrollIntoView({block:'center'});const x=h.querySelector('input:not([type=radio]),textarea');if(x&&c.nang)x.focus()}};
$('#toDon').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||!toDon)return;const D=b.dataset;
  if(D.tdToi!=null)return tdToi(toDon.canh[+D.tdToi]);
  if('tdAnh' in D){b.classList.toggle('to');return}
  if('tdGui' in D){const c=toDon.canh.find(x=>x.nang&&!x.ok);return c?tdToi(c):$('#sub').click()}
  if('tdBo' in D&&await ask('Xoá những gì web vừa điền để nhập tay?'))resetForm()});
// Sale đụng vào ô nào thì ô đó coi như đã xem. Ô để trống thì vẫn còn thiếu
$('#f').addEventListener('input',e=>{if(!toDon)return;if(e.target.id==='tan')delete e.target.dataset.uoc;
  if($('#tan').dataset.uoc==='1'&&e.target.closest('#items')){const u=tdTan(items);if(u.t&&!u.thieu.length)$('#tan').value=tdTanVal(u.t)}
  tdXem(e.target)});
$('#f').addEventListener('change',e=>{if(toDon)tdXem(e.target)});
function tdXem(x){let doi=false;toDon.canh.forEach(c=>{const h=tdHop(c.o);if(c.ok||!h||!h.contains(x))return;if(c.nang&&!/radio|checkbox/.test(x.type)&&!x.value.trim())return;c.ok=true;doi=true});if(doi){const y=x;tdVe();if(document.activeElement!==y&&/text|tel|^$/.test(y.type||''))y.focus();saveDraft()}}
/* Nhận từ link: …trien-khai.html#nhan=<dữ liệu>. Đọc xong xoá khỏi thanh địa chỉ ngay */
function tdHash(){const m=/^#nhan=([\w-]{8,40000})$/.exec(location.hash);if(!m)return;
  try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
  let r=null;try{r=JSON.parse(decodeURIComponent(escape(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')))))}catch(e){}
  if(!r)return toast('Không đọc được tờ đơn chuyển sang. Bạn bấm lại nút Triển khai giúp nhé.',6000);
  if(USER&&!ready&&!orders.length){tdCho=r;tdAnhGoc='';return} // máy mới mở lần đầu: chờ tải danh sách để dò đơn trùng
  tdDien(r,'')}
function tdTiep(){if(!USER||!tdCho)return;const r=tdCho,a=tdAnhGoc;tdCho=null;tdDien(r,a)}
addEventListener('hashchange',tdHash);
/* Đọc từ ảnh: bộ đọc chữ chỉ tải khi bấm lần đầu */
async function tdDocAnh(f){if(!f)return;const o=$('#anhDonO');o.hidden=true;
  try{tdVe({t:'Đang mở ảnh',p:.02});
    if(!window.DOC_ANH)await new Promise((ok,hong)=>{const s=document.createElement('script');s.src='doc-anh/docanh.js';s.onload=ok;s.onerror=()=>hong(new Error('mạng yếu, chưa tải được bộ đọc chữ'));document.head.append(s)});
    DOC_ANH.danhMuc(SP);if(!DOC_ANH.daHoc){DOC_ANH.daHoc=1;DOC_ANH.tuDien(orders.map(o=>(o.kh||'')+' '+(o.dc||'')))}const k=await DOC_ANH.doc(f,(t,p)=>tdVe({t,p}));tdVe();k.don.tuAnh=1;
    if(!k.don.items.length&&!k.don.kh)toast('Ảnh này không giống tờ "Đơn đặt hàng" nên web không đọc được. Bạn chọn ảnh khác hoặc nhập tay.',7000);
    else{await tdDien(k.don,k.anh);return k}}
  catch(err){tdVe();toast('Chưa đọc được ảnh: '+(err&&err.message||err),6000)}
  finally{o.hidden=false}}
$('#anhDon').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';tdDocAnh(f)});
// Máy tính: chụp màn hình xong (Win + Shift + S) thì bấm Ctrl + V ngay ở form
document.addEventListener('paste',e=>{const c=e.clipboardData;if(!c||view!=='tao-don'||editing||cheDoHang||$('#anhDonO').hidden||document.querySelector('.ov:not([hidden])')||c.getData('text/plain'))return;
  const f=[].filter.call(c.files||[],x=>/^image\//.test(x.type))[0];if(f){e.preventDefault();tdDocAnh(f)}});
