const MA=JSON.parse(process.env.TK_MA||'{}'); // mã truy cập KHÔNG để trong kho mã công khai: truyền qua biến TK_MA
// Tự ghi lỗi. node thu/n_loi.js [cổng] ; biến CU=1: cầu nối bản 12 (chưa biết ghi lỗi)
if(!process.env.CU)process.env.GS='/tmp/claude-0/s/022764382223/scratchpad/f/Code.gs';
const moT=require('../../dot-1/kiem/chung.js');(async()=>{const T=await moT({cong:+process.argv[2]||8769});const {kt,api,book}=T,S=()=>(book['_Lỗi web']||{rows:[]}).rows;
 const p=await T.mo(MA.huong,{W:375,H:667,cham:true});const gay=m=>p.evaluate(m=>{setTimeout(()=>{throw new Error(m)},0)},m);
 const ganNhau=()=>p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));
 await gay('=Hỏng thử 0901 234 567');await gay('=Hỏng thử 0901 234 567');await p.evaluate(()=>{Promise.reject(new Error('ngầm thử'));Promise.reject(Object.assign(new Error('huỷ'),{name:'AbortError'}))});await p.waitForTimeout(200);
 const nho=await p.evaluate(()=>JSON.parse(localStorage.getItem('tk-loi')));kt('nhớ 2 lỗi, lỗi lặp chỉ tăng số lần',nho.length===2&&nho[0].s===2,nho);kt('che số điện thoại',!/0901/.test(JSON.stringify(nho))&&/…/.test(nho[0].m));
 T.loi=[];await ganNhau();await p.waitForTimeout(3600);
 if(process.env.CU){kt('cầu nối bản 12: không gọi gì thêm',!T.goi.includes('loi'),T.goi);kt('lỗi vẫn để dành trong máy',(await p.evaluate(()=>JSON.parse(localStorage.getItem('tk-loi')))).every(x=>!x.g));return T.het()}
 kt('đã ghi vào trang Lỗi web: dòng đầu + 2 lỗi',S().length===3,S());kt('có tên trang, người, bản web, số lần',/@\d+:/.test(S()[1][1])&&S()[1][3]===2&&S()[1][4]==='Hương'&&/^2027-/.test(S()[1][5]),S()[1]);kt('không thành công thức',S()[1].concat(S()[2]).every(x=>!/^[=+@-]/.test(String(x))),S()[1]);kt('chạy ngầm, không hiện gì',!(await T.toast(p)));
 const n=T.goi.filter(x=>x==='loi').length;await p.reload();await p.waitForTimeout(3900);kt('mở lại trang không gửi lại',T.goi.filter(x=>x==='loi').length===n);
 const c=api.run_({a:'loi',ma:'0000',ds:[[1,'x','y',1]]});kt('sai mã: không ghi',!!c.loi&&S().length===3);
 for(let i=0;i<30;i++)api.run_({a:'loi',ma:MA.tu,ds:Array(25).fill([Date.now(),'a','b',1])});kt('không phình mãi',S().length<=625,S().length);
 T.het()})().catch(e=>{console.log('HỎNG',e.message.slice(0,500));process.exit(1)});
