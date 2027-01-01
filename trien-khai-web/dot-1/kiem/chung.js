const MA=JSON.parse(process.env.TK_MA||'{}'); // mã truy cập KHÔNG để trong kho mã công khai: truyền qua biến TK_MA
// Đồ dùng chung cho bài kiểm mới: nhiều người dùng trên 1 cầu nối giả lập chạy mã thật (bản 12 đang dùng)
process.env.GS=process.env.GS||require('path').join(__dirname,'../../Code.gs');
const {chromium}=require('playwright');const M=require('./gsmock');
const G={'-1':'TP','-2':'KHO','-3':'XE','-4':'SALE'};
const dienMap=p=>{const f=p.fill.bind(p);p.fill=async(s,v,...r)=>{const k=await f(s,v,...r);if(s==='#dc'&&v&&await p.isVisible('#map')&&!await p.inputValue('#map'))await f('#map','https://maps.app.goo.gl/ThuNghiem1');return k};return p};
module.exports=async function(opt){opt=Object.assign({cong:8769},opt);opt.cong=process.env['CONG_'+opt.cong]||opt.cong;const tgLog=[];const ym=(d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'))(new Date());
  const d0=new Date();d0.setDate(0);const truoc=d0.getFullYear()+'-'+String(d0.getMonth()+1).padStart(2,'0');
  const {api,book}=M({[truoc]:[['h']],[ym]:[['h']]},tgLog);const b=await chromium.launch();let seen=0,dung=0,sai=0,mat=false,tre=0;
  const T={b,api,book,tgLog,loi:[],goi:[],nhatKy:[],sau:0,dut:''};
  T.kt=(ten,dk,ct)=>{if(dk){dung++;console.log('  ✓ '+ten)}else{sai++;console.log('  ✗ SAI: '+ten+(ct!==undefined?' → '+(typeof ct==='string'?ct:JSON.stringify(ct)):''))}};
  T.het=async()=>{if(T.loi.length){sai+=T.loi.length;console.log('  ✗ LỖI TRANG: '+T.loi.join(' | '))}console.log(`== ${dung} đúng, ${sai} sai`);await b.close();process.exit(sai?1:0)};
  T.mat=v=>{mat=v};T.tre=v=>{tre=v};
  T.mo=async(ma,o)=>{o=Object.assign({W:390,H:844},o);const ctx=await b.newContext(Object.assign({viewport:{width:o.W,height:o.H}},o.cham?{hasTouch:true,isMobile:true}:{},o.quyen?{permissions:o.quyen}:{}));
    await ctx.route('https://script.google.com/**',async r=>{if(mat)return r.abort();const q=JSON.parse(r.request().postData());T.goi.push(q.a);if(tre)await new Promise(x=>setTimeout(x,tre));let j;try{j=api.run_(q)}catch(e){j={loi:e.message}}if(T.dut&&q.a===T.dut){T.dut='';return r.abort()}if(T.sau)await new Promise(x=>setTimeout(x,T.sau));T.nhatKy.push([Date.now(),ma,q.a,q.id||'']);r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(j)}).catch(()=>{})});
    await ctx.route('https://fonts.g*/**',r=>r.abort());
    const p=dienMap(await ctx.newPage());p.setDefaultTimeout(6000);p.on('pageerror',e=>T.loi.push(ma+': '+e.message));await p.goto(`http://localhost:${opt.cong}/index.html`);await p.waitForTimeout(150);await p.fill('#ma',ma);await p.waitForTimeout(500);return p};
  T.don=id=>{for(const k of Object.keys(book))for(const r of book[k].rows.slice(1))if(r[24]){const o=JSON.parse(r[24]);if(o.id===id)return o}return null};
  T.hang=id=>{for(const k of Object.keys(book))for(const r of book[k].rows.slice(1))if(r[0]===id)return r;return null};
  T.them=o=>{const don=Object.assign({createdAt:Date.now()-5*3600e3,createdBy:o.sale||'Hương',sale:'Hương',kh:'Khách '+o.id.slice(-2),sdt:'0900000'+String(100+book[ym].rows.length),dc:'Số '+book[ym].rows.length+' đường Thử',map:'',cuoc:600000,tan:2,gc:'',haHang:'co',layKho:false},o);const r=api.run_({ma:MA.tu,a:'save',don});if(r.loi)throw new Error(r.loi);return don};
  // tin Telegram mới từ lần hỏi trước: [nhóm] dòng đầu; và tin bị xoá
  T.tin=()=>{const L=tgLog.slice(seen);seen=tgLog.length;return {gui:L.filter(x=>x.m==='sendMessage').map(x=>({n:G[x.p.chat_id],t:x.p.text.replace(/<\/?[a-z]+>/g,'')})),xoa:L.filter(x=>/^deleteMessage/.test(x.m)).map(x=>({n:G[x.p.chat_id],id:x.p.message_id||x.p.message_ids}))}};
  T.nhom=t=>t.gui.map(x=>x.n+':'+x.t.split('\n')[0].replace(/^[^\p{L}]+/u,'').slice(0,34));
  T.cho=(p,ms)=>p.waitForTimeout(ms||350);
  T.tab=async(p,v)=>{await p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await p.waitForTimeout(250);await p.click(`nav a[data-v=${v}]`);await p.waitForTimeout(200)};
  T.mo1=async(p,id,kg)=>p.evaluate(([id,kg])=>{const c=document.querySelector(`.card[data-id="${id}"]`);[].forEach.call(c.querySelectorAll(kg?`details[data-kg="${kg}"]`:'details'),d=>{d.open=true})},[id,kg]);
  T.toast=p=>p.evaluate(()=>[].map.call(document.querySelectorAll('.toast'),t=>t.textContent).join(' | '));
  T.hoi=async(p,chon)=>{await p.waitForTimeout(120);if(await p.isVisible('#dlg')){const m=await p.textContent('#dlgMsg');await p.click(chon===false?'#dlgNo':'#dlgYes');await p.waitForTimeout(150);return m}return ''};
  T.ngay=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
  T.id=(d=>s=>`DH${String(d.getFullYear()).slice(2)}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}-${s}`)(new Date());
  T.m2=(ten,qc,n,noi,xuong)=>{const m=qc.match(/(\d+)x(\d+)/);return {ten,dvt:'m2',qc,unit:'auto',m2:n,vien:m?Math.ceil(n/((+m[1]/100)*(+m[2]/100))-1e-6):0,manual:false,pm:'',...(noi?{noi,xuong:xuong||''}:{})}};
  T.bao=(ten,n,noi)=>({ten,dvt:'bao',qc:'bao 25kg',sl:n,m2:n+' bao',vien:0,...(noi?{noi,xuong:''}:{})});
  T.duyet=(its,ng,han)=>{const ns=[...new Set(its.map(i=>i.noi))];return {noi:ns.length>1?'ca-hai':ns[0],xuong:[...new Set(its.filter(i=>i.noi==='xuong').map(i=>i.xuong))].join(', '),ngay:ng,han,by:'Văn',at:Date.now()-3*3600e3}};
  return T};
