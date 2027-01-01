/* ---------- BẢN XEM THỬ: tờ đơn đặt hàng → điền sẵn đơn triển khai ---------- */
const xtMa={sale:'0001',tp:'0002'},xtKhung=$('#dKhung');
let xtB=1,xtTT='1',xtGiay=0; // bước đang xem · lời nhắc đang hiện · số giây đọc ảnh
const xtSo=n=>String(Math.round(n*10)/10).replace('.',',');
// [tiêu đề, lời nhắc, [[việc, chữ trên nút, nút chính]]]
const xtLoi={
 1:()=>['Vẫn là trang Tạo đơn của bạn, thêm nút xanh 🚚','Khách chốt đơn thì bấm "🚚 Triển khai đơn này". Khỏi gõ lại lần nữa.',[['trong','Tờ đơn ở máy khác? Đọc từ ảnh 📷']]],
 nut:()=>['Web đã điền sẵn từ tờ đơn','Xem lại chỗ viền vàng, rồi bấm "Kiểm tra lại & gửi".',[]],
 trong:()=>['Cách 2: đọc từ ảnh tờ đơn','Bấm nút 📷 bên dưới để chọn ảnh trong máy bạn, hoặc dùng ảnh mẫu. Ảnh đọc ngay trên máy, không gửi đi đâu.',[['mau','Dùng ảnh mẫu',1],['1','Về cách 1']]],
 anh:()=>[`Đọc xong ảnh trong ${xtSo(xtGiay)} giây`,'So lại với ảnh, sửa chỗ viền vàng, rồi bấm "Kiểm tra lại & gửi".',[]],
 xong:()=>['Đã gửi đơn','Xem Trưởng phòng nhận được gì ở bước 3.',[['3','Sang bước 3',1]]],
 3:()=>['Trưởng phòng nhận đơn đủ thông tin','Duyệt như mọi khi, các bước sau không đổi.',[['thu','Xem bước Thu tiền',1],['lai','Làm lại từ đầu']]],
 thu:()=>['Bước Thu tiền thấy luôn số còn phải thu','Số này lấy từ tờ đơn. Chỉ Sale và Trưởng phòng thấy, nhóm Kho và nhóm Xe không thấy.',[['lai','Làm lại từ đầu']]]};
function xtVe(){const L=xtLoi[xtTT]();document.body.dataset.b=xtB;$('#dDon').hidden=xtB!==1;
  [].forEach.call(document.querySelectorAll('#dBar [data-b]'),b=>{const on=+b.dataset.b===xtB;b.className=on?'on':xtTT==='xong'&&b.dataset.b==='3'?'toi':'';if(on)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
  $('#dMuc').innerHTML=`<div><b>${esc(L[0])}</b><p>${esc(L[1])}</p>${L[2].length?`<div class="n">${L[2].map(n=>`<button type="button" data-viec="${n[0]}"${n[2]?' class="xtChinh"':''}>${esc(n[1])}</button>`).join('')}</div>`:''}<small>Bản xem thử: khách là mẫu, không đụng đơn thật, không gửi Telegram thật.</small></div>`}
function xtVai(v,tab){thaGiu();day();if(editing)resetForm();$('#q').value='';dangNhap(xtMa[v],false);go(tab)}
function xtBuoc(n,tt){xtB=n;xtTT=tt||(n===2?toDon?(toDon.anh?'anh':'nut'):'trong':String(n));if(n===2)xtVai('sale','tao-don');if(n===3)xtVai('tp',xtTT==='thu'?'thu-tien':'duyet');xtVe();scrollTo(0,0)}
async function xtMau(){try{const r=await fetch('mau-don.jpg');if(!r.ok)throw 0;await tdDocAnh(new File([await r.blob()],'mau-don.jpg',{type:'image/jpeg'}))}catch(e){toast('Chưa tải được ảnh mẫu, bạn bấm lại giúp.')}}
// Đọc ảnh xong thì báo mất bao nhiêu giây
const xtDoc=tdDocAnh;tdDocAnh=async f=>{const k=await xtDoc(f);if(k&&toDon){xtGiay=k.ms/1000;xtTT='anh';xtVe()}return k};
MAU.luu=d=>{if(d.don&&d.don.id&&xtKhung.contentWindow)xtKhung.contentWindow.postMessage({tkXong:[d.don.id,d.id]},'*');MAU.ds=MAU.ds.filter(o=>o.status!=='duyet'||o.don);if(xtB===2){xtTT='xong';xtVe()}}; // bước 3 chỉ còn đơn vừa gửi cho dễ thấy
document.addEventListener('click',e=>{const b=e.target.closest('#dBar [data-b]'),v=e.target.closest('[data-viec]');if(b)return xtBuoc(+b.dataset.b);if(!v)return;const k=v.dataset.viec;
  if(k==='mau')return xtMau();
  if(k==='lai'){hop=[];hopTg=[];catHop();MAU.lai();try{localStorage.removeItem('tk-tu-don')}catch(x){}resetForm();xtKhung.src='tao-don.html';load();return xtBuoc(1)}
  if(k==='trong'){if(toDon)resetForm();return xtBuoc(2,'trong')}
  if(k==='thu')return xtBuoc(3,'thu');xtBuoc(+k)});
addEventListener('message',e=>{if(e.source!==xtKhung.contentWindow||!e.data)return;
  if(e.data.tdH)xtKhung.style.height=Math.max(600,+e.data.tdH+16||0)+'px';
  if(typeof e.data.nhan==='string'){let r=null;try{r=JSON.parse(decodeURIComponent(escape(atob(e.data.nhan.replace(/-/g,'+').replace(/_/g,'/')))))}catch(x){}
    if(r){xtBuoc(2,'nut');tdDien(r,'').then(()=>{if(!toDon&&view!=='tao-don')xtTT='xong';xtVe()})}}});
// Trang được cập nhật lúc đang mở thì giữ nguyên chỗ đang thử
const nong=window.claude&&window.claude.hot;
function xtBatDau(d){if(d&&d.ds)MAU.ds=d.ds;xtVai('sale','tao-don');load();if(d&&d.nhap)try{fillForm(JSON.parse(d.nhap))}catch(e){}xtBuoc(d&&d.b||1)}
xtBatDau();if(nong&&nong.snapshot)nong.snapshot(()=>({ds:MAU.ds,b:xtB,nhap:(()=>{try{return localStorage.getItem('tk-draft')}catch(e){return null}})()}));if(nong&&nong.ready)nong.ready(d=>{if(d&&d.ds)xtBatDau(d)});
