/* ---------- Máy chủ giả của bản chạy thử: mọi thứ nằm trong trang này, không gọi ra ngoài ---------- */
var MAU=(function(){
  var M={ds:donMau(),tin:[],anh:{},bao:function(){}},so=0;
  function J(o){return Promise.resolve({ok:true,status:200,json:function(){return Promise.resolve(JSON.parse(JSON.stringify(o)))},text:function(){return Promise.resolve(JSON.stringify(o))}})}
  function them(n,t,k,x,id,anh){M.tin.unshift({n:n,t:t,k:k||'',x:x==null?null:x,id:id||'',at:Date.now(),anh:anh||0});if(M.tin.length>80)M.tin.length=80}
  // Ảnh mẫu vẽ tại chỗ: xe chở đá (1-3) và đống đá đã giao trước nhà (4)
  function ve(i){var c=document.createElement('canvas'),g=c.getContext('2d'),x,y;c.width=480;c.height=360;
    g.fillStyle='#cfe3ee';g.fillRect(0,0,480,230);g.fillStyle='#9a9388';g.fillRect(0,230,480,130);
    var mau=[['#c98a4b','#b87838'],['#8d8f93','#77797d'],['#c9b48a','#b59f72'],['#c98a4b','#b87838']][(i-1)%4];
    function da(x0,y0,cot,hang){for(y=0;y<hang;y++)for(x=0;x<cot;x++){g.fillStyle=mau[(x+y)%2];g.fillRect(x0+x*46,y0-y*18,43,15)}}
    if(i===4){g.fillStyle='#f2e8d5';g.fillRect(50,60,200,175);g.fillStyle='#8a4b2f';g.beginPath();g.moveTo(35,62);g.lineTo(150,10);g.lineTo(265,62);g.fill();g.fillStyle='#5d7d8f';g.fillRect(120,140,52,95);da(275,270,4,6)}
    else{g.fillStyle='#27699b';g.fillRect(345,110,95,130);g.fillStyle='#d9eef7';g.fillRect(365,125,60,45);g.fillStyle='#4a5057';g.fillRect(40,215,312,26);da(52,196,6,4+i%3);g.fillStyle='#1e2124';[95,275,392].forEach(function(q){g.beginPath();g.arc(q,252,25,0,7);g.fill()})}
    g.fillStyle='rgba(0,0,0,.55)';g.fillRect(0,318,480,42);g.fillStyle='#fff';g.font='600 22px sans-serif';g.fillText('Ảnh mẫu '+i,16,346);
    return c.toDataURL('image/jpeg',.8).split(',')[1]}
  window.fetch=function(u,o){var q={};try{q=JSON.parse(o.body)}catch(e){return Promise.resolve({ok:false,status:404,json:function(){return Promise.resolve({})},text:function(){return Promise.resolve('')}})}
    var L=M.ds,i,x;
    if(q.a==='patch')for(i=0;i<L.length;i++)if(L[i].id===q.id){x=Object.assign({},L[i],q.sua);delete x._cot;L[i]=x}
    if(q.a==='save'){x=Object.assign({},q.don);delete x._cot;M.ds=L=L.filter(function(y){return y.id!==x.id}).concat(x)}
    if(q.a==='del')M.ds=L=L.filter(function(y){return y.id!==q.id});
    if(q.a==='tg'){x=q.xoa;if(x)M.tin.forEach(function(e){if(e.id===q.id&&!e.cu&&(x.tatCa||((x.k||[]).indexOf(e.k)>=0&&(x.x==null||e.x==null||e.x===x.x))))e.cu=1});
      (q.ms||[]).forEach(function(m){them(m.n,m.t,m.k||q.k,m.x,q.id)});M.bao();return J({ok:1})}
    if(q.a==='album'||q.a==='anh'){var D=q.a==='anh'?[{data:q.data}]:q.ds,ids=D.map(function(d){var k='up'+(++so);M.anh[k]=d.data;return 'tg:'+k});
      them(q.nhom,String(q.caption||''),'',null,q.id,D.length);M.bao();return J(q.a==='anh'?{anh:ids[0]}:{anh:ids})}
    if(q.a==='xemAnh'){var m=/^mau(\d)$/.exec(q.f);return J({data:M.anh[q.f]||(M.anh[q.f]=ve(m?+m[1]:1))})}
    if(q.a==='tuyen'){var K=(q.ds||[]).filter(function(d){return d.goc==='kho'}).slice(0,3);return J({nhom:K.length>1?[{goc:'kho',ids:K.map(function(d){return d.id}),km:26,kmThem:4,kmRieng:43,link:'https://www.google.com/maps'}]:[],hong:[]})}
    return J({ds:M.ds,v:3,tg:1,luuAnh:1})};
  M.lai=function(){M.ds=donMau();M.tin=[]};
  try{Object.keys(localStorage).forEach(function(k){if(/^tk-/.test(k))localStorage.removeItem(k)})}catch(e){}
  try{indexedDB.deleteDatabase('tk-anh')}catch(e){}
  return M})();
