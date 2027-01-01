# Định vị Google Map bắt buộc ở form triển khai. python3 va_map.py <trang vào> <trang ra>
import sys
s=open(sys.argv[1],encoding='utf-8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:110]);s=s.replace(a,b)
r('<label for="map">Link Google Map địa chỉ khách</label><input id="map" inputmode="url" placeholder="https://maps.app.goo.gl/…">\n            <div class="hint">Chưa có link? <a id="mapq" href="https://www.google.com/maps" target="_blank" rel="noopener">Tìm địa chỉ trên Google Maps</a> rồi dán link vào đây.</div></div>',
 '<label for="map">Định vị Google Map nhà khách *</label><input id="map" inputmode="url" autocomplete="off" placeholder="Dán link https://maps.app.goo.gl/…">\n            <div class="hint" id="mapOk" role="status"></div>\n            <div class="hint">Lấy link: mở vị trí khách gửi bằng Google Maps, bấm <b>Chia sẻ</b> → <b>Sao chép đường liên kết</b>, rồi dán vào đây. Khách chưa gửi thì <a id="mapq" href="https://www.google.com/maps" target="_blank" rel="noopener">tìm địa chỉ trên Google Maps</a>.</div></div>')
r("const FIELDS=['kh',","""/* Định vị khách: nhận link Google Map (dán kèm chữ cũng được) hoặc toạ độ "10.55, 106.41". Không phải định vị thì trả về rỗng */
function layMap(t){t=String(t||'').trim();
  const m=/(?:https?:\\/\\/)?(?:maps\\.app\\.goo\\.gl\\/[\\w-]{4,}|goo\\.gl\\/maps\\/[\\w-]{4,}|(?:www\\.|maps\\.)?google\\.[a-z]{2,3}(?:\\.[a-z]{2})?\\/(?:maps\\/?(?:[?@]|[a-z]+\\/)|\\?q=)[^\\s<>"]+|maps\\.google\\.[a-z]{2,3}(?:\\.[a-z]{2})?\\/[^\\s<>"]+)[^\\s<>"]*/i.exec(t);
  if(m)return 'https://'+m[0].replace(/^https?:\\/\\//i,'').replace(/[.,;)]+$/,'');
  const c=/^\\(?\\s*(\\d{1,2}\\.\\d{3,})\\s*[,; ]\\s*(\\d{3}\\.\\d{3,})\\s*\\)?$/.exec(t);
  return c&&+c[1]>7&&+c[1]<24&&+c[2]>101&&+c[2]<111?`https://www.google.com/maps/search/?api=1&query=${c[1]},${c[2]}`:''}
const loiMap=t=>!String(t||'').trim()?'Chưa có định vị Google Map của khách. Dán link vào để tài xế giao đúng nhà.':/maps\\.apple\\.com/i.test(t)?'Đây là link bản đồ Apple. Cần link Google Map.':'Link này không phải định vị Google Map. Chép lại link từ Google Maps.';
function veMap(){const t=$('#map').value.trim(),u=layMap(t),h=$('#mapOk');h.innerHTML=u?`✅ Đã có định vị. <a href="${esc(u)}" target="_blank" rel="noopener">Mở xem đúng nhà chưa</a>`:t?'⚠️ '+esc(loiMap(t)):'';h.hidden=!t}
$('#map').addEventListener('input',veMap);
$('#map').addEventListener('change',()=>{const u=layMap($('#map').value);if(u&&u!==$('#map').value){$('#map').value=u;veMap();saveDraft()}});
const FIELDS=['kh',""")
r("$('#dc').dispatchEvent(new Event('input'));renderItems();tdVe();","$('#dc').dispatchEvent(new Event('input'));veMap();renderItems();tdVe();")
r("$('#laySeg').addEventListener('change',()=>{veLay();saveDraft()});","$('#laySeg').addEventListener('change',()=>{veLay();if(toDon)tdVe();saveDraft()});")
r("  if(!lay&&!haVal()){toast('Chọn cước đã gồm phí hạ hàng hay chưa.');$(","  if(!lay&&!layMap($('#map').value)){toast(loiMap($('#map').value),5000);return nhay('#map')}\n  if(!lay&&!haVal()){toast('Chọn cước đã gồm phí hạ hàng hay chưa.');$(")
r("map:$('#map').value.trim(),\n","map:layMap($('#map').value),\n")
r("  if(!lay&&!safeUrl(d.map))thieu.push('Chưa có <b>link Google Map</b>, tài xế sẽ tìm theo địa chỉ chữ.');\n","")
# tờ đơn chuyển sang: tờ không có định vị nên luôn nhắc dán
r("    if(!cuoc)ghi('cuoc',anh&&","    ghi('map','Dán link định vị Google Map nhà khách.',1);\n    if(!cuoc)ghi('cuoc',anh&&")
r("dc:'#dc',cuoc:'#cuoc',tan:'#tan',can:'#canSeg'","dc:'#dc',map:'#map',cuoc:'#cuoc',tan:'#tan',can:'#canSeg'")
r("if(c.nang&&!/radio|checkbox/.test(x.type)&&!x.value.trim())return;","if(c.nang&&!/radio|checkbox/.test(x.type)&&!x.value.trim()||c.o==='map'&&!layMap(x.value))return;")
# khách tự lấy tại kho thì khỏi nhắc địa chỉ, định vị, cước
r("function tdVe(tien){","const tdCan=c=>!c.ok&&!(layVal()&&/^(dc|map|cuoc|ha)$/.test(c.o));\nfunction tdVe(tien){")
r("con=toDon.canh.filter(c=>!c.ok),","con=toDon.canh.filter(tdCan),")
r("${toDon.canh.map((c,i)=>`<li${c.ok?' class=\"ok\"':''}><button type=\"button\" data-td-toi=\"${i}\">${c.ok?","${toDon.canh.map((c,i)=>`<li${!tdCan(c)?' class=\"ok\"':''}><button type=\"button\" data-td-toi=\"${i}\">${!tdCan(c)?")
r("toDon.canh.find(x=>x.nang&&!x.ok)","toDon.canh.find(x=>x.nang&&tdCan(x))")
# đơn cũ nằm ở 1b chưa có định vị: chưa cho gửi, mở form ra để dán
r("else if('gui' in b.dataset){if(o.status!==NHAP)return;","else if('gui' in b.dataset){if(o.status!==NHAP)return;if(!layKho(o)&&!layMap(o.map)){moSua(o);toast('Đơn này chưa có định vị Google Map. Dán link vào rồi gửi nhé.',6000);return nhay('#map')}")
import re
s,n=re.subn(r"const BAN='[^']*'","const BAN='2027-01-01e'",s);assert n==1
open(sys.argv[2],'w',encoding='utf-8').write(s)
