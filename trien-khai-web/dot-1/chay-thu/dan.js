/* ---------- BẢN CHẠY THỬ: đổi vai, danh sách 9 điểm mới, tin Telegram ---------- */
const VAI={sale:['0001','tao-don'],tp:['0002','duyet'],kho:['0003','soan-hang']};
// [tên, tóm tắt, vai, tab, cách thử]. Số thứ tự trùng với danh sách đã gửi trong khung chat
const DIEM=[
 ['Khung đơn gọn lại','Mọi bước: chỉ còn phần cần để làm việc','tp','soan-hang','Kéo xuống xem các đơn. Mỗi đơn chỉ còn phần cần để làm. Bấm "Xem chi tiết" hoặc "Thao tác khác" để mở phần còn lại.'],
 ['Ô "Ngày khách cần hàng"','Bước 1: bấm Hôm nay, Mai hoặc chọn ngày','sale','tao-don','Đơn mẫu đã điền sẵn. Kéo xuống ô viền vàng rồi bấm Mai. Ngày này tự sang bước Duyệt, khỏi gõ vào ghi chú.'],
 ['Nút "Gửi duyệt luôn"','Bước 1: tạo xong gửi ngay, khỏi qua 1b','sale','tao-don','Kéo xuống cuối, bấm "Kiểm tra lại & gửi". Soát lại đơn rồi bấm "Gửi duyệt luôn". Chưa chắc thì chọn "Để ở 1b, gửi sau".'],
 ['Duyệt: chọn sẵn Kho, Xưởng, ngày xong','Bước 2: xem lại rồi bấm Duyệt','tp','duyet','Dòng màu vàng là web đoán theo đơn đã duyệt trước. Sai thì bấm sửa, đúng thì bấm Duyệt luôn. Hàng Xưởng bạn tự chọn ngày xong (thử đơn Anh Dũng).'],
 ['Việc của Kho lên đầu','Bước 3: đơn chỉ chờ xưởng gom xuống dưới','kho','soan-hang','Kho chỉ thấy đơn có việc của Kho ở trên. Đơn đang chờ xưởng gom vào 1 dòng viền vàng ở cuối, bấm vào mới mở.'],
 ['Khách đổi món: sửa ngay tại chỗ','Bước 3 đến 5: khỏi trả về duyệt lại','tp','soan-hang','Ở đơn đầu tiên bấm "Thao tác khác", chọn "Khách đổi món". Sửa số lượng hoặc thêm món rồi lưu. Kho và Sale nhận tin ngay, xem ở nút 🔔 phía trên.'],
 ['Điều xe: bớt ô, chép tin gửi tài xế','Bước 4: chỉ cần biển số và cước','tp','dieu-xe','Bấm "Chép tin gửi tài xế" rồi mở Zalo dán vào. Tin có địa chỉ, định vị, nơi bốc, hàng, số tấn; không có cước. Ô tài xế và SĐT đã gập lại.'],
 ['Nhãn "Thiếu ảnh"','Bước 5, 6: quên chụp thì bổ sung sau','tp','thu-tien','Đơn chưa có ảnh hiện nhãn cam, bổ sung được cả khi đã sang Thu tiền hay Hoàn tất. Ảnh bạn chọn ở bản thử chỉ nằm trên máy bạn.'],
 ['Chọn nhiều đơn, xác nhận 1 lần','Bước 6, 7: Đã giao và Thu tiền','tp','dang-giao','Bấm ô vuông ở 2 hoặc 3 đơn, rồi bấm nút ở dưới cùng màn hình. Bấm nhầm thì có 4 giây để Hoàn tác.']];
let dVai='tp',dSo=0,dChua=0,daThu={};
const DON_MAU={sale:'Hương',kh:'Chị Thử',sdt:'0900 000 200',dc:'20 đường Mẫu 20, TP. Mẫu',cuoc:'500.000',haHang:'co',tan:'1,2',gc:'',items:[{ten:'Đá ong',dvt:'m2',qc:'30x60x2',unit:'auto',m2:20,vien:112},{ten:'Keo dán đá',dvt:'bao',qc:'bao 25kg',sl:4}]};
function dVaoVai(v,tab){thaGiu();day();if(editing)resetForm();$('#q').value='';dVai=v;dangNhap(VAI[v][0],false);if(SALES.includes(USER.ten)&&v!=='sale')setSale(USER.ten);
  const t=tab||(duocXem(view)?view:VAI[v][1]);go(t);dDien();dVe()}
// Form trống thì điền sẵn đơn mẫu, chỉ chừa ô ngày để thử
function dDien(){if(view!=='tao-don'||dVai!=='sale'||editing||$('#kh').value)return;const n=orders.filter(o=>/^Chị Thử/.test(o.kh)).length;fillForm(Object.assign({},DON_MAU,n?{kh:'Chị Thử '+(n+1),sdt:'0900 000 20'+n%10}:{}))}
$('#nav').addEventListener('click',()=>setTimeout(dDien,0));
function dVe(){const m=DIEM[dSo-1];document.body.dataset.muc=dSo||'';
  [].forEach.call(document.querySelectorAll('#dBar [data-vai]'),b=>{b.className=b.dataset.vai===dVai?'on':'';b.setAttribute('aria-pressed',b.dataset.vai===dVai)});
  $('#dMuc').innerHTML='<div>'+(m?`<b>${dSo}. ${esc(m[0])}</b><p>${esc(m[4])}</p><div class="n"><button type="button" data-d="${dSo-1}"${dSo>1?'':' disabled'}>‹ Trước</button><button type="button" data-d="ds">Danh sách 9 điểm</button><button type="button" data-d="${dSo<9?dSo+1:'ds'}">${dSo<9?'Tiếp ›':'Xong'}</button></div>`
    :`<b>Bản chạy thử, đơn mẫu</b><p>Đổi vai bằng hàng nút đen phía trên. Muốn đi trọn 1 đơn: Sale tạo và gửi, Trưởng phòng duyệt, Kho soạn, rồi điều xe, giao, thu tiền.</p><div class="n" style="grid-template-columns:minmax(0,1fr)"><button type="button" data-d="ds">Danh sách 9 điểm mới</button></div>`)+'</div>'}
function dMoDs(){$('#dL').innerHTML=DIEM.map((m,i)=>`<button type="button" data-d="${i+1}"${daThu[i+1]?' class="xong"':''}><i>${i+1}</i><span><b>${esc(m[0])}</b><small>${esc(m[1])}</small></span><u>${daThu[i+1]?'✓':'›'}</u></button>`).join('');$('#dDs').hidden=false;$('#dDs .cuon').scrollTop=0}
function dMuc(n){if(n==='ds')return dMoDs();dSo=+n;const m=DIEM[dSo-1];daThu[dSo]=1;$('#dDs').hidden=true;dVaoVai(m[2],m[3]);scrollTo(0,0)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-d]'),v=e.target.closest('#dBar [data-vai]'),a=e.target.closest('a[data-tg]');
  if(b)return dMuc(b.dataset.d);
  if(v){if(dSo&&DIEM[dSo-1][2]!==v.dataset.vai)dSo=0;dVaoVai(v.dataset.vai);scrollTo(0,0)}
  if(a){e.preventDefault();const im=a.querySelector('img');if(im&&im.src){$('#dAnh img').src=im.src;$('#dAnh').hidden=false}}},true);
$('#dAnh').onclick=()=>{$('#dAnh').hidden=true};$('#dDong').onclick=()=>{$('#dDs').hidden=true};
$('#dLai').onclick=()=>{hop=[];hopTg=[];catHop();MAU.lai();daThu={};dSo=0;dChua=0;dDem();resetForm();$('#dDs').hidden=true;dVaoVai('tp','soan-hang');load();toast('Đã trả đơn mẫu về như lúc đầu')};
/* Tin Telegram */
const TEN_NHOM={tp:'Nhóm Trưởng phòng',kho:'Nhóm Kho',xe:'Nhóm Xe',sale:'Nhóm Sale'};
const dChu=t=>String(t).replace(/https:\/\/www\.google\.com\/maps\S*/g,'(link bản đồ)').split(/(<\/?b>)/).map(x=>/^<\/?b>$/.test(x)?x:esc(x.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&'))).join('');
function dDem(){$('#dSo').textContent=dChua;$('#dTinNut').className=dChua?'co':''}
MAU.bao=()=>{dChua=MAU.tin.filter(t=>!t.xem).length;dDem()};
$('#dTinNut').onclick=()=>{$('#dTL').innerHTML=MAU.tin.map(t=>`<article${t.cu?' class="cu"':''}><small><b>${esc(TEN_NHOM[t.n]||t.n)}</b><span>${t.cu?'tin cũ, đã tự xoá · ':''}${esc(dt(t.at).slice(0,5))}</span></small>${dChu(t.t)}</article>`).join('')||'<p>Chưa có tin nào. Bạn thử duyệt 1 đơn hoặc bấm Kho soạn xong rồi mở lại.</p>';
  $('#dTin').hidden=false;$('#dTin .cuon').scrollTop=0;MAU.tin.forEach(t=>{t.xem=1});dChua=0;dDem()};
$('#dTinDong').onclick=()=>{$('#dTin').hidden=true};
// Trang được cập nhật lúc đang mở thì giữ nguyên chỗ đang thử
const nong=window.claude&&window.claude.hot;
function dBatDau(d){if(d&&d.ds){MAU.ds=d.ds;MAU.tin=d.tin||[];daThu=d.daThu||{};dSo=d.so||0}dVaoVai(d&&d.vai||'tp',d&&d.tab||'soan-hang');MAU.bao();load();if(d&&d.ds)$('#dDs').hidden=true;else dMoDs()}
dBatDau();if(nong&&nong.snapshot)nong.snapshot(()=>({ds:MAU.ds,tin:MAU.tin.map(t=>Object.assign({},t)),daThu:daThu,so:dSo,vai:dVai,tab:view}));if(nong&&nong.ready)nong.ready(d=>{if(d&&d.ds)dBatDau(d)});
setInterval(()=>{if(!document.hidden)load()},30000);
