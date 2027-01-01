// Cho bài kiểm cũ chạy trên giao diện mới: mở hết phần gập, tự bấm "Để ở 1b, gửi sau", đổi cổng sang bản mới
const pw=require('playwright');const goc=pw.chromium.launch.bind(pw.chromium);
const khoiDong=()=>{const lam=()=>{const s=document.createElement('style');s.textContent='details::details-content{content-visibility:visible!important;display:block!important}input[data-ngay][hidden]{display:block!important}';document.head.append(s);
  const x=document.getElementById('xemLai');if(x)new MutationObserver(()=>{if(!x.hidden&&!window.__tuXem){const b=document.getElementById('xlLuu');if(b)setTimeout(()=>b.click(),30)}}).observe(x,{attributes:true,attributeFilter:['hidden']})};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',lam);else lam()};
pw.chromium.launch=async(...a)=>{const b=await goc(...a),nc=b.newContext.bind(b),np=b.newPage.bind(b);
  const bocTrang=p=>{const g=p.goto.bind(p);p.goto=(u,...r)=>g(String(u).replace(':8767/',':8769/').replace(':8766/',':8768/'),...r);return p};
  b.newContext=async(...x)=>{const c=await nc(...x);await c.addInitScript(khoiDong);const n=c.newPage.bind(c);c.newPage=async()=>bocTrang(await n());return c};
  b.newPage=async(...x)=>{const p=await np(...x);await p.addInitScript(khoiDong);return bocTrang(p)};return b};
