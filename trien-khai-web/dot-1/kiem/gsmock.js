// Chạy Code.gs thật trong Node với Google giả lập (1 file Sheet/tháng trong bộ nhớ)
const fs=require('fs'),crypto=require('crypto');
module.exports=function(files,tgLog){const cacheM={},mapsLog=[];
  const mkSheet=rows=>({rows,getLastRow(){return this.rows.length},
    getRange(r,c,nr,nc){nr=nr||1;nc=nc||1;const S=this;return{getValues(){const o=[];for(let i=0;i<nr;i++){o.push([]);for(let j=0;j<nc;j++)o[i].push(((S.rows[r-1+i]||[])[c-1+j])??'')}return o},
      getValue(){return this.getValues()[0][0]},setValues(v){for(let i=0;i<nr;i++){S.rows[r-1+i]=S.rows[r-1+i]||[];for(let j=0;j<nc;j++)S.rows[r-1+i][c-1+j]=v[i][j]}},setValue(x){this.setValues([[x]])}}},
    deleteRow(r){this.rows.splice(r-1,1)}});
  const book={};Object.keys(files).forEach(id=>{book[id]=mkSheet(files[id])});
  const props={};if(!process.env.NOPROP)Object.keys(files).forEach(id=>props['f_'+id]=id);
  const fmt=(d,tz,f)=>{const p=new Intl.DateTimeFormat('en-GB',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(d).reduce((a,x)=>(a[x.type]=x.value,a),{});return f.replace('yyyy',p.year).replace('MM',p.month).replace('dd',p.day).replace('HH',p.hour).replace('mm',p.minute)};
  const g={process,Utilities:{sleep(){},formatDate:fmt,DigestAlgorithm:{SHA_256:1,MD5:'MD5'},Charset:{UTF_8:1},
      base64EncodeWebSafe:b=>Buffer.from(b.map?b.map(x=>x&255):b).toString('base64').replace(/\+/g,'-').replace(/\//g,'_'),DigestAlgorithm_:0,computeDigest:(a,s)=>[...crypto.createHash(a==='MD5'?'md5':'sha256').update(s,'utf8').digest()].map(x=>x>127?x-256:x),
      base64Decode:s=>Buffer.from(s,'base64'),base64Encode:b=>Buffer.from(b).toString('base64'),newBlob:(d,m,n)=>({blob:true,d,m,n})},
    PropertiesService:{getScriptProperties:()=>({getProperty:k=>props[k]||null,setProperty:(k,v)=>props[k]=v})},
    LockService:{getScriptLock:()=>({waitLock(){},tryLock(){return true},releaseLock(){}})},
    SpreadsheetApp:{flush(){},openById:id=>({getSheetByName:n=>n==='Đơn hàng'?book[id]:n==='Các tháng'&&id.startsWith('1-Xnb')?mkSheet([['Tháng','Link'],[new Date(2026,11,1),'https://docs.google.com/spreadsheets/d/2026-12/edit']]):null})},

    CacheService:{getScriptCache:()=>({get:k=>cacheM[k]||null,put:(k,v)=>{cacheM[k]=v},remove:k=>{delete cacheM[k]}})},
    Maps:{newGeocoder:()=>({setRegion(){return this},setLanguage(){return this},geocode:t=>{const c=(global.GEO||{})[Object.keys(global.GEO||{}).find(k=>t.toLowerCase().includes(k))];mapsLog.push('geo:'+t);return c?{status:'OK',results:[{geometry:{location:{lat:c[0],lng:c[1]}}}]}:{status:'ZERO_RESULTS',results:[]}}}),
      DirectionFinder:{Mode:{DRIVING:'d'}},
      newDirectionFinder:()=>{const st={w:[]};const H=(a,b)=>{const r=Math.PI/180,x=Math.sin((b[0]-a[0])*r/2),y=Math.sin((b[1]-a[1])*r/2);return 12742*Math.asin(Math.sqrt(x*x+Math.cos(a[0]*r)*Math.cos(b[0]*r)*y*y))*1.25};
        const perm=a=>a.length<2?[a]:a.flatMap((x,i)=>perm(a.filter((_,j)=>j!==i)).map(p=>[x,...p]));
        return {setOrigin(a,b){st.o=[a,b];return this},setDestination(a,b){st.d=[a,b];return this},setMode(){return this},addWaypoint(a,b){st.w.push([a,b]);return this},setOptimizeWaypoints(){return this},
          getDirections(){mapsLog.push('dir');let best=null;perm(st.w.map((_,i)=>i)).forEach(pm=>{const pts=[st.o,...pm.map(i=>st.w[i]),st.d];let km=0;for(let i=1;i<pts.length;i++)km+=H(pts[i-1],pts[i]);if(!best||km<best.km)best={km,pm}});
            return {status:'OK',routes:[{waypoint_order:best.pm,legs:[{distance:{value:best.km*1000}}]}]}}}}},
    ContentService:{createTextOutput:t=>({setMimeType(){return t}}),MimeType:{JSON:1}},
    DriveApp:{getFileById:()=>({})},ScriptApp:{},Logger:{log:console.log},
    UrlFetchApp:{fetch:(u,o)=>{if(/maps\.app\.goo\.gl|google\.com\/maps/.test(u)){mapsLog.push('url:'+u);const L=(global.LINK||{})[u.split('?')[0]];return{getHeaders:()=>L?{Location:L}:{},getContentText:()=>'',getResponseCode:()=>L?302:200}}const m=u.split('/').pop();tgLog.push({m,u,p:o&&o.payload});
      const body=m==='sendPhoto'?{ok:true,result:{photo:[{file_id:'nho'},{file_id:'ANH'+tgLog.length}]}}:m==='getFile'?{ok:true,result:{file_path:'photos/x.jpg'}}:m==='sendMessage'?{ok:true,result:{message_id:tgLog.length}}:m==='sendMediaGroup'?{ok:true,result:JSON.parse(o.payload.media).map((x,i)=>({message_id:tgLog.length*100+i,photo:[{file_id:'nho'},{file_id:'ALB'+tgLog.length+'_'+i}]}))}:{ok:true};
      return{getContentText:()=>JSON.stringify(body),getContent:()=>Buffer.from('ẢNH-'+u),getResponseCode:()=>200}}}};
  const src=fs.readFileSync(process.env.GS||'/home/user/bao-gia-cuoc/trien-khai-web/Code.gs','utf8').replace("'DIEN_TOKEN_BOT'","'1234567:TOKEN'").replace("'DIEN_ID_GOOGLE_SHEET'","'1-Xnb'").replace("tp: '', kho: '', xe: '', sale: ''","tp:'-1',kho:'-2',xe:'-3',sale:'-4'").replace("'DIEN_LINK_KHO'","'https://maps.app.goo.gl/KHO'").replace("'DIEN_LINK_SOKLU'","'https://maps.app.goo.gl/SOKLU'").replace("function homNay_() {","function homNay_() { if (process.env.HN) return process.env.HN;");
  const api=new Function(...Object.keys(g),src+';return {run_,nhacThuTien,ghi_}')(...Object.values(g));
  return {api,book,mapsLog,cacheM};
};
