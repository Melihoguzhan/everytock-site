// Kadran motoru: kadranin kendi cizim agacini tuvale cizer. Butun kadranlar ayni dosyayi kullanir.
window.KADRAN=window.KADRAN||{};
const Motor=(()=>{
const depo={};
const ad={};
function adlar(l){return ad[l]||(ad[l]={g:Array.from({length:7},(_,i)=>new Date(2026,0,4+i).toLocaleDateString(l,{weekday:'short'})),a:Array.from({length:12},(_,i)=>new Date(2026,i,4).toLocaleDateString(l,{month:'short'})),G:Array.from({length:7},(_,i)=>new Date(2026,0,4+i).toLocaleDateString(l,{weekday:'long'})),A:Array.from({length:12},(_,i)=>new Date(2026,i,4).toLocaleDateString(l,{month:'long'}))})}
// hava: acik, bulutlu, yagmur, kar, firtina, sis (Watch Face Format kodlari)
const HAVA=[1,2,6,7,9,3],DERECE=[21,14,9,-1,17,6];
const TSAAT=[[14,1,2,2,6,6,14,1],[2,14,2,6,6,2,2,14],[6,6,4,2,2,14,1,1],[7,7,5,7,2,2,14,1],[9,4,6,6,2,2,14,1],[3,13,2,2,14,1,1,1]],TGUN=[14,6,2,1,7];
const gunduz=h=>h>=7&&h<18;
function hv(d,h){const n=d.hava||0,D=DERECE[n]-(gunduz(h)?0:6),HO={},DA={};
  for(let i=1;i<9;i++)HO[i]={IS_AVAILABLE:true,CONDITION:TSAAT[n][i-1],IS_DAY:gunduz((h+i)%24),TEMPERATURE:D+[1,2,3,2,0,-1,-2,-3][i-1]};
  for(let i=1;i<6;i++)DA[i]={IS_AVAILABLE:true,CONDITION_DAY:TGUN[(i-1+n)%5],TEMPERATURE_HIGH:DERECE[n]+[1,-2,-1,3,0][i-1],TEMPERATURE_LOW:DERECE[n]-[7,9,8,6,9][i-1],CHANCE_OF_PRECIPITATION:[10,80,20,0,65][(i-1+n)%5]};
  return{CONDITION:HAVA[n],IS_AVAILABLE:true,IS_DAY:gunduz(h),TEMPERATURE:D,TEMPERATURE_UNIT:1,DAY_TEMPERATURE_HIGH:DERECE[n]+3,DAY_TEMPERATURE_LOW:DERECE[n]-6,CHANCE_OF_PRECIPITATION:[10,30,85,80,95,40][n],UV_INDEX:[6,3,1,1,1,2][n],HOURS:HO,DAYS:DA}}
const iki=n=>String(n).padStart(2,'0');
const ayEvre=t=>((t/864e5-10962.76)/29.530588853%1+1)%1*28;

function yukle(k){
  if(depo[k])return depo[k];
  const im={},js=new Promise((ok,no)=>{if(KADRAN[k])return ok();const s=document.createElement('script');s.src=`/k/${k}.js`;s.onload=ok;s.onerror=no;document.head.append(s)});
  const p=depo[k]=Promise.all([fetch(`/k/${k}.json`).then(r=>{if(!r.ok)throw new Error(k);return r.json()}),js]).then(([j])=>Promise.all([
    ...Object.entries(j.im).map(([n,b])=>new Promise((ok,no)=>{const i=im[n]=new Image;i.onload=ok;i.onerror=no;i.src='data:image/webp;base64,'+b})),
    ...Object.entries(j.yazi).map(([f,b])=>new FontFace(f,`url(data:font/woff2;base64,${b})`).load().then(x=>document.fonts.add(x)).catch(()=>0))])).then(()=>({K:KADRAN[k],im}));
  p.catch(()=>delete depo[k]);
  return p;
}
// d: {t:ms, bat, hr, st, moon, h24, amb, tx, ty}
function baglam(d,dil){
  const T=new Date(d.t),h=T.getHours(),m=T.getMinutes(),s=T.getSeconds(),ms=T.getMilliseconds(),h12=h%12||12;
  return{UTC_TIMESTAMP:d.t,ACCELEROMETER_ANGLE_X:d.tx||0,ACCELEROMETER_ANGLE_Y:d.ty||0,MILLISECOND:ms,SECOND:s,SECOND_MILLISECOND:s+ms/1e3,MINUTE:m,MINUTE_SECOND:m+s/60,MINUTE_Z:iki(m),
  HOUR_0_23:h,HOUR_1_12:h12,HOUR_0_11_MINUTE:h%12+m/60,HOUR_0_23_Z:iki(h),HOUR_1_12_Z:iki(h12),IS_24_HOUR_MODE:d.h24!==false,MONTH:T.getMonth()+1,MONTH_S:adlar(dil).a[T.getMonth()],DAY:T.getDate(),DAY_Z:iki(T.getDate()),
  DAY_OF_WEEK:T.getDay()+1,DAY_OF_WEEK_S:adlar(dil).g[T.getDay()],BATTERY_PERCENT:Math.round(d.bat),HEART_RATE:Math.round(d.hr),STEP_COUNT:Math.round(d.st),STEP_PERCENT:Math.min(100,d.st/100),MOON_PHASE_POSITION:d.moon??ayEvre(d.t),HOUR_0_11:h%12,DAY_OF_YEAR:Math.floor((Date.UTC(T.getFullYear(),T.getMonth(),T.getDate())-Date.UTC(T.getFullYear(),0,1))/864e5)+1,YEAR:T.getFullYear(),MONTH_F:adlar(dil).A[T.getMonth()],DAY_OF_WEEK_F:adlar(dil).G[T.getDay()],CONFIGURATION:{yarikure:'0'},WEATHER:hv(d,h)};
}
const R=Math.PI/180;
function ciz(cv,{K,im},d,dil='en',sec){
  let g=cv.getContext('2d');const S=cv.width,c=baglam(d,dil),amb=!!d.amb;
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,S,S);g.direction='ltr';g.save();
  g.beginPath();g.arc(S/2,S/2,S/2,0,7);g.clip();
  if(!sec){g.fillStyle='#000';g.fillRect(0,0,S,S)}
  g.scale(S/K.N,S/K.N);g.imageSmoothingQuality='high';
  const metin=e=>{let i=0;const p=(e.p||[]).map(f=>f(c));const s=e.s.replace(/%[s%]/g,x=>x==='%%'?'%':p[i++]);return e.u?s.toLocaleUpperCase(dil):s};
  // cok renkli ve/veya kavisli yazi
  const parca=(e,w,h)=>{
    g.textBaseline='alphabetic';g.textAlign='left';let W=0;const L=e.F.map(f=>{g.font=`${f.z}px ${f.ff}, Onest, sans-serif`;const s=metin(f),m=g.measureText(s),q={f,s,b:m.width,d:(m.fontBoundingBoxAscent-m.fontBoundingBoxDescent)/2};W+=m.width;return q}),kur=f=>{g.font=`${f.z}px ${f.ff}, Onest, sans-serif`;g.fillStyle=f.c};
    if(!e.Q){let x=e.al==='START'?0:e.al==='END'?w-W:(w-W)/2;for(const q of L){kur(q.f);g.fillText(q.s,x,h/2+q.d);x+=q.b}return}
    const[cx,cy,r,a0,a1,y]=e.Q,D=u=>y*u/r/R,A=e.al==='START'?a0:e.al==='END'?a1-D(W):(a0+a1)/2-D(W/2);let u=0;
    for(const q of L){kur(q.f);const K=[...q.s];let o=0,s='';for(const k of K){s+=k;const n=g.measureText(s).width,b=n-o,t=(A+D(u+o+b/2))*R;g.save();g.translate(cx+r*Math.sin(t),cy-r*Math.cos(t));g.rotate(y>0?t:t-Math.PI);g.fillText(k,-g.measureText(k).width/2,q.d);g.restore();o=n}u+=q.b}
  };
  const yaz=(e,w,h)=>{
    if(e.F)return parca(e,w,h);
    let i=0;const p=(e.p||[]).map(f=>f(c));let s=e.s.replace(/%[s%]/g,x=>x==='%%'?'%':p[i++]);if(e.u)s=s.toLocaleUpperCase(dil);
    if(e.b){const B=K.bf[e.b],o=e.z/B['0'][2],q=[...s].map(x=>B[x]).filter(Boolean);let x=(w-q.reduce((a,b)=>a+b[1]*o,0))/2;for(const b of q){g.drawImage(im[b[0]],x,(h-e.z)/2,b[1]*o,e.z);x+=b[1]*o}return}
    g.font=`${e.z}px ${e.ff}, Onest, sans-serif`;g.fillStyle=e.c;g.textBaseline='alphabetic';g.textAlign=e.al==='START'?'left':e.al==='END'?'right':'center';
    const m=g.measureText(s);g.fillText(s,e.al==='START'?0:e.al==='END'?w:w/2,h/2+(m.fontBoundingBoxAscent-m.fontBoundingBoxDescent)/2);
  };
  const sekil=k=>{
    g.beginPath();
    if(k.t==='R')g.roundRect(k.x||0,k.T&&k.T.y?+k.T.y(c):k.y||0,k.w,k.T&&k.T.height?+k.T.height(c):k.h,k.r||0);
    if(k.t==='E')g.ellipse((k.x||0)+k.w/2,(k.y||0)+k.h/2,k.w/2,k.h/2,0,0,7);
    if(k.t==='L'){g.moveTo(k.x1,k.y1);g.lineTo(k.x2,k.y2)}
    if(k.t==='A'){let a=k.sa,b=k.ea;if(k.T){if(k.T.startAngle)a=k.T.startAngle(c);if(k.T.endAngle)b=k.T.endAngle(c)}if(b-a<.3)return;g.arc(k.cx,k.cy,k.w/2,(a-90)*R,(b-90)*R)}
    if(k.f){g.fillStyle=k.f;g.fill()}
    if(k.s){g.strokeStyle=k.s;g.lineWidth=k.sw;g.lineCap=k.cap?'round':'butt';g.stroke()}
  };
  const oge=(e,al)=>{
    if(e.t==='C'){for(const[f,q]of e.q)if(f(c)){q.forEach(x=>oge(x,al));return}e.d.forEach(x=>oge(x,al));return}
    const P={x:e.x||0,y:e.y||0,width:e.w||0,height:e.h||0,angle:e.a||0,alpha:e.o??255,scaleX:1,scaleY:1};
    for(const q in e.T)P[q]=+e.T[q](c);
    for(const q in e.Y)P[q]+=+e.Y[q](c);
    if(amb)for(const q in e.V)P[q]=+e.V[q](c);
    if(P.alpha<=0)return;
    const w=P.width,h=P.height,px=w*(e.px??.5),py=h*(e.py??.5),a2=al*Math.min(1,P.alpha/255);
    g.save();g.globalAlpha=a2;g.translate(P.x+px,P.y+py);if(P.angle)g.rotate(P.angle*R);if(P.scaleX!==1||P.scaleY!==1)g.scale(P.scaleX,P.scaleY);g.translate(-px,-py);
    if(e.t==='G'&&e.k.some(x=>x.m)){ // maskeli grup: once icerik, sonra maske
      const o=g,b=o.getTransform(),y=[0,1].map(i=>{const c=(cv.yan=cv.yan||[])[i]||(cv.yan[i]=document.createElement('canvas'));if(c.width!==S||c.height!==S)c.width=c.height=S;const q=c.getContext('2d');q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.clearRect(0,0,S,S);q.setTransform(b);q.imageSmoothingQuality='high';return q});
      g=y[0];e.k.forEach(x=>x.m||oge(x,1));g=y[1];e.k.forEach(x=>x.m&&oge(x,1));g=o;
      y[0].setTransform(1,0,0,1,0,0);y[0].globalCompositeOperation='destination-in';y[0].drawImage(cv.yan[1],0,0);g.setTransform(1,0,0,1,0,0);g.drawImage(cv.yan[0],0,0);
    }
    else if(e.t==='G')(e.n==='gunduz'&&sec?e.k.filter(sec):e.k).forEach(x=>oge(x,a2));
    else if(e.t==='I')g.drawImage(im[e.r],0,0,w,h);
    else if(e.t==='D')e.k.forEach(sekil);
    else yaz(e,w,h);
    g.restore();
  };
  K.sc.forEach(e=>oge(e,1));g.restore();
}
// kadran 12/24 saat ayarini kullaniyor mu
const agac=(e,f)=>Array.isArray(e)?e.some(x=>agac(x,f)):typeof e==='function'?f.test(e.toString()):e&&typeof e==='object'?Object.values(e).some(x=>agac(x,f)):false;
return{yukle,ciz,ayEvre,kullanir:(k,ad)=>agac(KADRAN[k].sc,new RegExp('c\\.'+ad))};
})();
