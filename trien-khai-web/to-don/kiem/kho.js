// Ảnh khó: nghiêng, bóng tối, chụp màn hình có viền. Đếm số sai mà web KHÔNG báo. node kho.js <ts|mk|tp>
const {chromium}=require('playwright'),fs=require('fs');const mau=process.argv[2];
const so=s=>+String(s||'').replace(/\D/g,'')||0,le=s=>{let x=String(s||'').trim();if(/^[1-9]\d{0,2}(\.\d{3})+$/.test(x))x=x.replace(/\./g,'');return parseFloat(x.replace(',','.'))||0};
(async()=>{const S=JSON.parse(fs.readFileSync(`mau/${mau}.json`)),b=await chromium.launch(),p=await b.newPage();await p.goto('http://localhost:8780/thu.html');
 const KIEU=[['nghiêng 0,5°',.5,0,0],['nghiêng 1,5°',1.5,0,0],['nghiêng 3° + bóng',3,1,0],['bóng tối 1 góc',0,1,0],['chụp màn hình có viền',0,0,1]];
 for(const [ten,goc,bong,vien] of KIEU){let bang=0,dongDu=0,saiBao=0,saiKin=0,sdt=0,sdtKin=0,trong=0,n=0;const ct=[];
  for(let i=0;i<4;i++){const s=S[i];n++;await p.setInputFiles('#f',`mau/${mau}${i}a.jpg`);
   const r=await p.evaluate(async([goc,bong,vien])=>{const f=document.getElementById('f').files[0],im=await createImageBitmap(f),c=document.createElement('canvas'),g=c.getContext('2d'),W=im.width,H=im.height,m=goc||vien?90:0;c.width=W+m*2;c.height=H+m*2+(vien?300:0);g.fillStyle=vien?'#1c1c1e':'#6b5a48';g.fillRect(0,0,c.width,c.height);g.save();g.translate(c.width/2,c.height/2);g.rotate(goc*Math.PI/180);g.drawImage(im,-W/2,-H/2);g.restore();
     if(bong){const q=g.createLinearGradient(0,0,c.width,c.height);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.5)');g.fillStyle=q;g.fillRect(0,0,c.width,c.height)}
     const bl=await new Promise(k=>c.toBlob(k,'image/jpeg',.75));const r=await DOC_ANH.doc(new File([bl],'x.jpg',{type:'image/jpeg'}));return{don:r.don,bang:r.bang}},[goc,bong,vien]);const d=r.don;
   if(r.bang)bang++;if(!d.items.length)trong++;if(d.items.length===s.items.length)dongDu++;else if(d.items.length&&d.dungTong!==false){saiKin++;ct.push(`${mau}${i}: ${d.items.length}/${s.items.length} dòng mà không báo`)}
   if((d.sdt||'')===s.sdt)sdt++;else if(d.sdt&&(d.sdt.length===10)&&!(d.soLech||[]).length){sdtKin++;ct.push(`${mau}${i}: SĐT sai không báo`)}
   if(d.items.length===s.items.length)s.items.forEach((x,j)=>{const y=d.items[j];if(le(y.sl)!==le(x.sl)||y.gia!==so(x.gia)){if(y.dung){saiKin++;ct.push(`${mau}${i} dòng ${j+1}: ${y.sl}×${y.gia} ≠ ${x.sl}×${x.gia}`)}else saiBao++}})}
  console.log(`${mau} · ${ten}: thấy bảng ${bang}/${n}, đủ dòng hàng ${dongDu}/${n}, không đọc được hàng ${trong}/${n}, SĐT đúng ${sdt}/${n}, sai có báo ${saiBao}, SAI MÀ KHÔNG BÁO ${saiKin+sdtKin}${ct.length?' → '+ct.join('; '):''}`)}
 await b.close()})().catch(e=>{console.log('HỎNG',e.message.slice(0,300));process.exit(1)});
