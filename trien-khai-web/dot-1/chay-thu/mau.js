/* Đơn mẫu cho bản chạy thử: khách, số điện thoại, địa chỉ đều là bịa. Ngày tính theo lúc mở trang */
function donMau(){
  var t=Date.now(),g=3600e3,n=864e5,p2=function(x){return String(x).padStart(2,'0')};
  function id(cach,duoi){var d=new Date(t-cach),b=new Date(t);if(d.getMonth()!==b.getMonth())d=new Date(b.getFullYear(),b.getMonth(),1,d.getHours(),d.getMinutes());return 'DH'+String(d.getFullYear()).slice(2)+p2(d.getMonth()+1)+p2(d.getDate())+'-'+p2(d.getHours())+p2(d.getMinutes())+duoi}
  function ngay(x){var d=new Date();d.setDate(d.getDate()+x);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())}
  function m2(ten,qc,n,noi,xuong){var m=qc.match(/(\d+)x(\d+)/),v=m?Math.ceil(n/((+m[1]/100)*(+m[2]/100))-1e-6):0;return {ten:ten,dvt:'m2',qc:qc,unit:'auto',m2:n,vien:v,manual:false,pm:'',noi:noi,xuong:xuong||''}}
  var DV={bao:'bao',tan:'tấn',vien:'viên',lit:'lít'};
  function sl(ten,qc,n,dvt,noi,xuong){return {ten:ten,dvt:dvt,qc:qc,sl:n,m2:n+' '+DV[dvt],vien:0,noi:noi,xuong:xuong||''}}
  function bo(L){return L.map(function(i){var o=Object.assign({},i);delete o.noi;delete o.xuong;return o})}
  var ds=[],so=0;
  function don(st,cach,sale,kh,dc,its,o){so++;var b={id:id(cach,'ABCDEFGHJKLMNPQRSTUVWXYZ'[so%24]+(so%9+1)),status:st,createdAt:t-cach,createdBy:sale,sale:sale,kh:kh,sdt:'0900 000 '+String(100+so),items:its,dc:dc,map:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(dc),cuoc:600000,tan:1.6,gc:'',haHang:'co',layKho:false,can:''};
    Object.assign(b,o||{});if(st!=='Chờ gửi duyệt')b.gui={by:sale,at:t-cach+60e3};
    if(['soan','xe','Chờ xuất hàng','Đang giao','Chờ thu tiền','xong'].indexOf(st)>=0&&!b.duyet.at){b.duyet.by='Văn';b.duyet.at=t-cach+20*60e3}
    ds.push(b);return b}
  function D(noi,xuong,ng,han){return {noi:noi,xuong:xuong||'',ngay:ng,han:han}}
  var sok='Soklu';
  // 1b
  don('Chờ gửi duyệt',3*g,'Hương','Anh Phong','12 đường Mẫu 1, P. Thử Nghiệm',bo([m2('Đá ong','30x60x2',35)]),{tan:1.89,cuoc:450000,gc:'Khách hỏi thêm keo, để báo lại',su:[{loai:'tra',tu:'duyet',den:'Chờ gửi duyệt',ly:'Chưa ghi ngày giao',by:'Văn',at:t-2*g}],gui:{by:'Hương',at:t-2.8*g}});
  // 2 duyệt
  don('duyet',50*60e3,'Hương','Chị Lan','45 đường Mẫu 2, P. Thử Nghiệm',bo([m2('Đá ong','30x60x2',40),sl('Keo dán đá','bao 25kg',8,'bao')]),{tan:2.36,cuoc:550000,can:ngay(1),gc:'Gọi khách trước 30 phút'});
  don('duyet',95*60e3,'Phúc','Anh Dũng','8 đường Mẫu 3, TP. Mẫu',bo([m2('Đá bazan khò mặt','30x60x3',60),m2('Đá rối vàng','20-30',25)]),{tan:6.2,cuoc:1200000,haHang:'chua',can:ngay(2)});
  don('duyet',20*60e3,'Hương','Công ty Hoa Nắng','Khách tự lấy tại kho',bo([sl('Sỏi trắng','2-3cm bao 15kg',30,'bao')]),{tan:0.45,cuoc:0,haHang:'',map:'',layKho:true,can:ngay(0)});
  // 3 soạn hàng
  don('soan',4*g,'Hương','Anh Tuấn','101 đường Mẫu 4, P. Thử Nghiệm',[m2('Đá ong','30x60x2',50,'kho'),sl('Keo dán đá','bao 25kg',10,'bao','kho')],{tan:2.95,duyet:D('kho','',{kho:ngay(0)},ngay(0)),can:ngay(0),gc:'Giao trước 16h'});
  don('soan',26*g,'Phúc','Chị Mai','77 đường Mẫu 5, TP. Mẫu',[m2('Đá rối vàng','20-30',30,'kho'),m2('Đá bazan khò mặt','30x60x3',45,'xuong',sok)],{tan:5.1,cuoc:900000,duyet:D('ca-hai',sok,{kho:ngay(0),'x:Soklu':ngay(2)},ngay(2))});
  don('soan',30*g,'Thảo','Anh Khôi','19 đường Mẫu 6, TP. Mẫu',[m2('Đá bazan khò mặt','30x60x3',80,'xuong',sok)],{tan:6.48,cuoc:1500000,duyet:D('xuong',sok,{'x:Soklu':ngay(1)},ngay(1))});
  don('soan',50*g,'Hương','Chị Ngọc','5 đường Mẫu 7, P. Thử Nghiệm',[sl('Sỏi trắng','2-3cm bao 15kg',20,'bao','kho'),m2('Đá bazan khò mặt','40x40x3',25,'xuong',sok)],{tan:2.3,duyet:D('ca-hai',sok,{kho:ngay(-1),'x:Soklu':ngay(1)},ngay(1)),soan:{kho:{by:'Kho',at:t-20*g}}});
  // 4 điều xe
  don('xe',28*g,'Hương','Anh Bảo','230 đường Mẫu 8, TP. Mẫu',[m2('Đá ong','30x60x2',45,'kho'),sl('Keo dán đá','bao 25kg',9,'bao','kho')],{tan:2.66,cuoc:700000,duyet:D('kho','',{kho:ngay(0)},ngay(0)),soan:{kho:{by:'Kho',at:t-2*g},at:t-2*g,by:'Kho',role:'Kho'},gc:'Đường nhỏ, xe dưới 5 tấn'});
  don('xe',52*g,'Phúc','Chị Vy','64 đường Mẫu 9, TP. Mẫu',[m2('Đá rối vàng','20-30',22,'kho'),m2('Đá bazan khò mặt','30x60x3',30,'xuong',sok)],{tan:3.9,cuoc:1100000,duyet:D('ca-hai',sok,{kho:ngay(-1),'x:Soklu':ngay(0)},ngay(1)),soan:{kho:{by:'Kho',at:t-20*g},'x:Soklu':{by:'Văn',at:t-3*g},at:t-3*g,by:'Kho, Văn',role:'Kho + Trưởng phòng'}});
  // 5 xuất hàng
  function xe(bs,cach,tt,them){return Object.assign({bs:bs,tx:'',sdt:'',by:'Tú',at:t-cach,cuocXe:tt,cuocTT:tt},them||{})}
  don('Chờ xuất hàng',29*g,'Hương','Anh Sơn','310 đường Mẫu 10, P. Thử Nghiệm',[m2('Đá ong','30x60x2',28,'kho')],{tan:1.51,duyet:D('kho','',{kho:ngay(0)},ngay(0)),soan:{kho:{by:'Kho',at:t-5*g},at:t-5*g,by:'Kho',role:'Kho'},xe:xe('51C-000.01',90*60e3,550000)});
  don('Chờ xuất hàng',31*g,'Thảo','Chị Hạnh','Khách tự lấy tại kho',[sl('Keo dán đá','bao 25kg',20,'bao','kho')],{tan:0.5,cuoc:0,haHang:'',map:'',layKho:true,duyet:D('kho','',{kho:ngay(0)},ngay(0)),soan:{kho:{by:'Kho',at:t-4*g},at:t-4*g,by:'Kho',role:'Kho'},xe:{bs:'KHÁCH TỰ LẤY',tuLay:1,cuocTT:0,cuocXe:0,by:'Kho',at:t-4*g}});
  // 6 đang giao
  function so_(cach){return {kho:{by:'Kho',at:t-cach},at:t-cach,by:'Kho',role:'Kho'}}
  don('Đang giao',32*g,'Hương','Anh Lộc','18 đường Mẫu 11, TP. Mẫu',[m2('Đá ong','30x60x2',55,'kho')],{tan:2.97,duyet:D('kho','',{kho:ngay(0)},ngay(0)),soan:so_(9*g),xe:xe('51C-000.02',6*g,600000),xuat:{by:'Kho',at:t-5*g},anhXe:['tg:mau1','tg:mau2']});
  don('Đang giao',33*g,'Phúc','Chị Trâm','27 đường Mẫu 12, TP. Mẫu',[m2('Đá rối vàng','20-30',18,'kho'),sl('Keo dán đá','bao 25kg',5,'bao','kho')],{tan:1.4,duyet:D('kho','',{kho:ngay(0)},ngay(0)),soan:so_(9*g),xe:xe('51C-000.03',6*g,650000),xuat:{by:'Kho',at:t-4.5*g},anhXe:['tg:mau3']});
  don('Đang giao',34*g,'Hương','Công ty Đá Mẫu','99 đường Mẫu 13, TP. Mẫu',[m2('Đá bazan khò mặt','30x60x3',100,'xuong',sok)],{tan:8.1,cuoc:2000000,duyet:D('xuong',sok,{'x:Soklu':ngay(0)},ngay(0)),soan:{'x:Soklu':{by:'Văn',at:t-9*g},at:t-9*g,by:'Văn',role:'Trưởng phòng'},xe:xe('51C-000.04',7*g,1900000),xuat:{by:'Tú',at:t-4*g}});
  // 7 thu tiền
  function giao(x,cach){return Object.assign(x,{giaoAt:t-cach,giaoBy:'Tú'})}
  don('Chờ thu tiền',54*g,'Hương','Anh Quân','3 đường Mẫu 14, TP. Mẫu',[m2('Đá ong','30x60x2',20,'kho')],{tan:1.08,duyet:D('kho','',{kho:ngay(-1)},ngay(-1)),soan:so_(40*g),xe:giao(xe('51C-000.05',33*g,500000),28*g),xuat:{by:'Kho',at:t-32*g},anhXe:['tg:mau1'],anh:['tg:mau4']});
  don('Chờ thu tiền',55*g,'Phúc','Chị Thu','41 đường Mẫu 15, TP. Mẫu',[sl('Sỏi trắng','2-3cm bao 15kg',60,'bao','kho')],{tan:0.9,duyet:D('kho','',{kho:ngay(0)},ngay(0)),soan:so_(20*g),xe:giao(xe('51C-000.06',12*g,480000),6*g),xuat:{by:'Kho',at:t-10*g},anhXe:['tg:mau2']});
  don('Chờ thu tiền',56*g,'Hương','Anh Vinh','58 đường Mẫu 16, TP. Mẫu',[m2('Đá rối vàng','20-30',40,'kho'),m2('Đá ong','30x60x2',12,'kho')],{tan:2.9,cuoc:800000,duyet:D('kho','',{kho:ngay(0)},ngay(0)),soan:so_(20*g),xe:giao(xe('51C-000.07',12*g,850000),5*g),xuat:{by:'Kho',at:t-9*g},anhXe:['tg:mau3'],anh:['tg:mau1','tg:mau4']});
  // hoàn tất
  don('xong',76*g,'Hương','Chị Yến','6 đường Mẫu 17, TP. Mẫu',[m2('Đá ong','30x60x2',32,'kho'),sl('Keo dán đá','bao 25kg',6,'bao','kho')],{tan:1.9,duyet:D('kho','',{kho:ngay(-2)},ngay(-2)),soan:so_(70*g),xe:giao(xe('51C-000.08',60*g,580000),52*g),xuat:{by:'Kho',at:t-58*g},thu:{by:'Hương',at:t-30*g},anhXe:['tg:mau1'],anh:['tg:mau2']});
  don('xong',80*g,'Phúc','Anh Tài','14 đường Mẫu 18, TP. Mẫu',[m2('Đá bazan khò mặt','30x60x3',50,'xuong',sok)],{tan:4.05,cuoc:1300000,duyet:D('xuong',sok,{'x:Soklu':ngay(-2)},ngay(-2)),soan:{'x:Soklu':{by:'Văn',at:t-70*g},at:t-70*g,by:'Văn',role:'Trưởng phòng'},xe:giao(xe('51C-000.09',60*g,1250000),50*g),xuat:{by:'Tú',at:t-58*g},thu:{by:'Phúc',at:t-28*g}});
  return ds}
if(typeof module!=='undefined')module.exports=donMau;
