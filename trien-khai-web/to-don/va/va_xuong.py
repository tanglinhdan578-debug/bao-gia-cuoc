# Trưởng phòng chép đơn gửi xưởng: chỉ mã đơn, hàng, hạn xong. python3 va_xuong.py <vào> <ra>
import sys
s=open(sys.argv[1],encoding='utf-8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:110]);s=s.replace(a,b)
r("async function chepTin(t,dan){","async function chepTin(t,dan,bao){")
r("if(ok)return toast('📋 Đã chép. Mở Zalo","if(ok)return toast(bao||'📋 Đã chép. Mở Zalo")
r("document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-chep],[data-chep-ghep]');if(!b)return;","""/* ---------- Đơn gửi xưởng: CHỈ mã đơn + hàng của đúng xưởng đó + hạn xong. Tuyệt đối không thêm khách, SĐT, địa chỉ, sale, ghi chú, hạn giao khách ---------- */
const hangXuong=(o,k)=>(o.items||[]).filter(it=>diemKey(o,it)===k);
function tinXuong(o,k){const L=hangXuong(o,k),n=ngayDiem(o,k);
  return [`MÃ ĐƠN: ${o.id}`,'',...L.map((i,x)=>`${L.length>1?x+1+'. ':''}${i.ten}${i.qc?`\\n- Quy cách: ${i.qc}`:''}\\n- Số lượng: ${slTxt(i)}`),'',`HẠN XONG CHẬM NHẤT: ${n?n.split('-').reverse().join('/'):'(chưa có)'}`].join('\\n')}
// Sale lỡ ghi tên / SĐT / địa chỉ khách vào ô tên hàng, quy cách thì không cho chép. Trả về tên món bị vướng
function loKhach(o,k){const gon=v=>' '+chu(v).replace(/[^a-z0-9]+/g,' ').trim()+' ',so=v=>String(v||'').replace(/\\D/g,''),ten=gon(o.kh),T=[ten,ten.replace(/^ (anh|chi|co|chu|bac|em|ong|ba|a|c|cty|cong ty) /,' '),gon(o.dc)].filter(x=>x.trim().split(' ').length>1&&x.trim().length>4),s=so(o.sdt);
  const x=hangXuong(o,k).find(i=>{const g=[i.ten,i.qc].map(v=>String(v||'')).join(' | ');return /(^|\\D)(\\+?84|0)([ .-]?\\d){8,10}(?!\\d)/.test(g)||s.length>7&&so(g).includes(s)||T.some(t=>gon(g).includes(t))});return x?x.ten:''}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-chep-xuong]');if(!b||!toanQuyen())return;
  const k=b.dataset.chepXuong,o=find(b.closest('.card').dataset.id);if(!o)return;const v=loKhach(o,k);
  if(v)return toast(`⛔ Chưa chép: món "${v}" có ghi tên, SĐT hoặc địa chỉ khách. Bấm "Khách đổi món / đổi số lượng" để sửa lại tên hàng rồi chép.`,9000);
  chepTin(tinXuong(o,k),'',`📋 Đã chép đơn cho ${diemTen(k)}: chỉ có mã đơn, hàng và hạn xong, không có thông tin khách. Mở Zalo xưởng rồi Dán.`)});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-chep],[data-chep-ghep]');if(!b)return;""")
r("${nhanNgay(o,k)}</div>${duocSoan(k)?`<button type=\"button\" class=\"pri chinh\" data-soan=","${nhanNgay(o,k)}</div>${tq&&k!=='kho'?`<button type=\"button\" data-chep-xuong=\"${esc(k)}\">📋 Copy đơn gửi xưởng</button>`:''}${duocSoan(k)?`<button type=\"button\" class=\"pri chinh\" data-soan=")
r("const BAN='2027-01-01f'","const BAN='2027-01-01g'")
open(sys.argv[2],'w',encoding='utf-8').write(s)
