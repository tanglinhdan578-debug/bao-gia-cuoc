const MA=JSON.parse(process.env.TK_MA||'{}'); // mã truy cập KHÔNG để trong kho mã công khai: truyền qua biến TK_MA
const {chromium}=require('playwright');const donMau=require('./mau.js');
(async()=>{let ds=donMau();const log=[];const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:375,height:667},hasTouch:true,isMobile:true});
 await ctx.route('https://script.google.com/**',async r=>{const q=JSON.parse(r.request().postData());if(q.a!=='list')log.push(q);if(q.a==='patch')ds=ds.map(x=>x.id===q.id?Object.assign({},x,q.sua):x);if(q.a==='save')ds=ds.concat(q.don);if(q.a==='del')ds=ds.filter(x=>x.id!==q.id);r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(q.a==='tg'?{ok:[1]}:{ds,v:3,tg:1,luuAnh:1})})});
 const p=await ctx.newPage();p.on('pageerror',e=>console.log('LOI TRANG',e.message));await p.goto('http://localhost:8768/index.html');await p.waitForTimeout(300);await p.fill('#ma',MA.huong);await p.waitForTimeout(1500);log.length=0;
 await p.click('nav a[data-v=tao-don]');await p.fill('#kh','Anh Thử');await p.fill('#sdt','0900 000 999');await p.fill('#items [data-k=ten]','đá ong 30');await p.waitForTimeout(150);await p.click('#items [data-sp]');await p.fill('#items [data-k=m2]','42');
 await p.fill('#dc','1 đường Thử');await p.fill('#cuoc','500000');await p.click('#haSeg label:first-child');await p.click('#canSeg label:nth-child(2)');
 await p.screenshot({path:'thu/f1.png',fullPage:true});
 await p.click('#sub');await p.waitForTimeout(300);await p.screenshot({path:'thu/f2.png'});console.log('bảng xem lại:',(await p.textContent('#xlNd')).replace(/\s+/g,' '));
 await p.click('#xlGui');await p.waitForTimeout(600);await p.screenshot({path:'thu/f3.png'});await p.waitForTimeout(600);
 console.log(log.map(q=>q.a==='save'?'save '+q.don.status+' can='+q.don.can+' gui='+(q.don.gui||{}).by:q.a==='tg'?'tg '+q.ms.map(m=>m.n+': '+m.t.replace(/<[^>]+>/g,'')).join():q.a).join('\n'));
 await b.close()})();
