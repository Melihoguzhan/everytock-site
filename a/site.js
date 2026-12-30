// Everytock sitesi: ust kadran, katalog, popup, katmanlar
{
const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)];
const S=window.S,dil=document.documentElement.lang,az=matchMedia('(prefers-reduced-motion:reduce)').matches;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const adi=k=>k[0].toUpperCase()+k.slice(1);
const taban=()=>({t:Date.now(),bat:78,hr:72+Math.round(3*Math.sin(Date.now()/2300)),st:6480,h24:true});
let egim=[0,0];addEventListener('pointermove',e=>{egim=[(e.clientX/innerWidth-.5)*30,(e.clientY/innerHeight-.5)*30]});
$('#dil').onchange=e=>{location.href=e.target.value};

// kadran denetleyicisi: popup ve kadran sayfasi ayni kodu kullanir
const sayi=n=>Math.round(n).toLocaleString(dil),iki=n=>String(n).padStart(2,'0');
const yuzde=new Intl.NumberFormat(dil,{style:'percent'});
const OZ={
 saat:{min:0,max:1439,al:p=>{const d=new Date(p.t);return d.getHours()*60+d.getMinutes()},ver:(p,v)=>{const d=new Date(p.t);d.setHours(0,Math.floor(v),new Date().getSeconds());p.t=+d;p.sabit=1},yaz:p=>{const d=new Date(p.t),h=d.getHours();return(p.h24?iki(h):(h%12||12))+':'+iki(d.getMinutes())+(p.h24?'':h<12?' AM':' PM')},tur:(p,q)=>p.t=Date.now()+q*12*36e5},
 step:{min:0,max:10000,al:p=>p.st,ver:(p,v)=>p.st=v,yaz:p=>sayi(p.st),tur:(p,q)=>p.st=q<.75?q/.75*10000:10000-(q-.75)/.25*3520},
 bpm:{min:40,max:190,al:p=>p.hr,ver:(p,v)=>p.hr=v,yaz:p=>sayi(p.hr)+' bpm',tur:(p,q)=>p.hr=72+88*Math.sin(q*Math.PI)},
 bat:{min:0,max:100,al:p=>p.bat,ver:(p,v)=>p.bat=v,yaz:p=>yuzde.format(Math.round(p.bat)/100),tur:(p,q)=>p.bat=q<.7?100-q/.7*92:8+(q-.7)/.3*70},
 date:{min:0,max:30,al:p=>p.gun,ver:(p,v)=>{p.t+=(v-p.gun)*864e5;p.gun=v;p.sabit=1},yaz:p=>new Date(p.t).toLocaleDateString(dil,{day:'numeric',month:'long',weekday:'short'}),tur:(p,q)=>{const v=Math.min(6,Math.floor(q*7));p.gun=v;p.t=Date.now()+v*864e5}},
 hava:{min:0,max:5,al:p=>p.hava||0,ver:(p,v)=>p.hava=v,yaz:p=>S.hv[p.hava||0],tur:(p,q)=>p.hava=Math.min(5,Math.floor(q*6))},
 yil:{min:1,max:365,al:p=>{const d=new Date(p.t);return Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,1))/864e5)+1},ver:(p,v)=>{const d=new Date(p.t);d.setMonth(0,Math.round(v));p.t=+d;p.sabit=1},yaz:p=>new Date(p.t).toLocaleDateString(dil,{day:'numeric',month:'long'}),tur:(p,q)=>{const d=new Date;d.setMonth(0,1+Math.floor(q*364));p.t=+d}},
 aygun:{min:1,max:31,al:p=>new Date(p.t).getDate(),ver:(p,v)=>{const d=new Date(p.t);d.setMonth(0,v);p.t=+d;p.sabit=1},yaz:p=>new Date(p.t).toLocaleDateString(dil,{day:'numeric',month:'long',weekday:'short'}),tur:(p,q)=>{const d=new Date;d.setMonth(0,1+Math.floor(q*30));p.t=+d}},
 moon:{min:0,max:28,al:p=>p.moon??Motor.ayEvre(p.t),ver:(p,v)=>p.moon=v,yaz:p=>S.ay[[0,1,2,3,4,3,5,1][Math.round((p.moon??Motor.ayEvre(p.t))/3.5)%8]],tur:(p,q)=>p.moon=(Motor.ayEvre(Date.now())+q*28)%28}};
// satista olmayan kadran: tek parca resim (renk ve kisik ekran da resim)
const canli=k=>S.canli.includes(k);
function duz(kok,k){
  const kutu=$('#buyuk',kok),U=$('#oz',kok);let i=$('img',kutu),r=0,g=false,no=0;kutu.classList.add('duz');$('#tur',kok).hidden=true;
  const koy=()=>{const n=++no,y=new Image;y.onload=()=>{if(n===no&&kutu.classList.contains('duz'))i.src=y.src};y.src=`/k/${k}${g?'-g':r?'-'+r+'-b':'-b'}.webp`};
  const li=[];
  if(S.renkler[k]){const l=el('li','renk'),b=el('div');l.append(el('span','',S.renk),b);b.setAttribute('role','group');b.setAttribute('aria-label',S.renk);
    b.append(...S.renkler[k].map(([a,c],n)=>{const x=el('button');x.type='button';x.setAttribute('aria-label',S.renk+' '+(n+1));x.setAttribute('aria-pressed',!n);x.style.background=`linear-gradient(135deg,${a} 50%,${c} 50%)`;
      x.onclick=()=>{$$('button',b).forEach(y=>y.setAttribute('aria-pressed',y===x));r=n;g=false;an.setAttribute('aria-checked',false);koy()};return x}));li.push(l)}
  const l=el('li'),d=el('div','sat'),an=el('button','anah');an.type='button';an.setAttribute('role','switch');an.setAttribute('aria-label',S.amb);an.setAttribute('aria-checked',false);d.append(el('span','',S.amb),an);l.append(d);an.onclick=()=>{g=!g;an.setAttribute('aria-checked',g);koy()};li.push(l);
  U.replaceChildren(...li);koy();
}
function Denetci(kok){
  const bc=$('#buyuk canvas',kok),U=$('#oz',kok),TB=$('#tur',kok);let P=null,once=0,no=0;
  const uz=x=>x==='hava'||x==='yil'||x==='aygun';
  const sifir=()=>Object.assign(P,taban(),{moon:undefined,gun:0,amb:false,sabit:0,hava:0});
  const isaret=x=>$$('li',U).forEach(l=>l.classList.toggle('on',l.dataset.o===x));
  const odak=x=>{const y=x&&P.D.K.yer[x];if(!y){bc.style.transform='';return}const z=Math.max(1,Math.min(1.9,.34/y[2])),m=(1-1/z)/2,a=.5-y[0],b=.5-y[1],q=Math.min(1,m/(Math.hypot(a,b)||1));bc.style.transform=`scale(${z}) translate(${a*q*100}%,${b*q*100}%)`};
  const basla=()=>{sifir();P.tur={i:-1,t:0};TB.textContent=S.dur};
  const bitir=()=>{if(P)P.tur=null;TB.textContent=S.tur;isaret(null)};
  TB.onclick=()=>{if(!P)return;if(P.tur){bitir();sifir();odak(null)}else basla()};
  function panel(){
    const{D,k}=P;P.list=['saat',...(Motor.kullanir(k,'WEATHER.CONDITION')?['hava']:[]),...['step','bpm','bat','date','moon'].filter(x=>D.K.yer[x]).map(x=>x!=='date'?x:Motor.kullanir(k,'(DAY_OF_YEAR|CONFIGURATION)')?'yil':k==='thirtylantern'?'aygun':x)];const uzun=P.list.filter(x=>['hava','yil','aygun'].includes(x));P.list=['saat',...uzun,...P.list.filter(x=>x!=='saat'&&!uzun.includes(x))];
    U.replaceChildren(...(S.renkler[k]?[renkler(k)]:[]),...P.list.map(x=>{const o=OZ[x],li=el('li'),l=el('label','',S[x]||S.date),q=el('output'),r=el('input');r.type='range';r.id='r-'+x;l.htmlFor=r.id;r.min=o.min;r.max=o.max;r.step=x==='moon'?.1:1;l.append(q);li.dataset.o=x;li.append(l,r);if(x==='hava')r.setAttribute('aria-valuetext',S.hv[0]);
      r.oninput=()=>{bitir();o.ver(P,+r.value);odak(x==='saat'?null:x);isaret(x)};r.onchange=()=>odak(null);return li}),
     ...['amb',...(Motor.kullanir(k,'IS_24_HOUR_MODE')?['h24']:[])].map(x=>{const li=el('li'),d=el('div','sat'),b=el('button','anah');b.type='button';b.setAttribute('role','switch');b.setAttribute('aria-label',S[x]);b.dataset.a=x;li.dataset.o=x;d.append(el('span','',S[x]),b);li.append(d);b.onclick=()=>{bitir();P[x]=!P[x];odak(null)};return li}));
  }
  // renk secenekleri: her renk ayri paket, secilince yuklenir
  function renkler(k){const li=el('li','renk'),b=el('div');li.append(el('span','',S.renk),b);b.setAttribute('role','group');b.setAttribute('aria-label',S.renk);
    b.append(...S.renkler[k].map(([a,c],i)=>{const x=el('button');x.type='button';x.setAttribute('aria-label',S.renk+' '+(i+1));x.setAttribute('aria-pressed',!i);x.style.background=`linear-gradient(135deg,${a} 50%,${c} 50%)`;
      x.onclick=async()=>{$$('button',b).forEach(y=>y.setAttribute('aria-pressed',y===x));const p=P,s=p.sira=(p.sira||0)+1,D=await Motor.yukle(i?k+'-'+i:k).catch(()=>0);if(D&&P===p&&s===p.sira)p.D={K:{...D.K,yer:p.D.K.yer},im:D.im}};return x}));return li}
  function dongu(n){
    if(!P)return;requestAnimationFrame(dongu);if(document.hidden)return;const dt=Math.min(60,n-once||16);once=n;
    if(P.tur){const T=P.tur,A=[...P.list,'amb'];
      if(T.i<0||n-T.t>(A[T.i]==='saat'?3800:A[T.i]==='amb'?3000:uz(A[T.i])?7600:3400)){T.i++;T.t=n;sifir();
        if(T.i>=A.length){bitir();odak(null)}else{const x=A[T.i];isaret(x);odak(x==='saat'||x==='amb'?null:x)}}
      if(P.tur){const x=A[T.i],u=n-T.t,q=Math.max(0,Math.min(1,(u-(x==='saat'?300:800))/(x==='saat'?2900:uz(x)?6600:2200))),e=uz(x)?q:q<.5?2*q*q:1-(2-2*q)**2/2;P.t=Date.now();if(x==='amb')P.amb=u>300&&u<2700;else OZ[x].tur(P,e)}
    }else if(P.sabit)P.t+=dt;else P.t=Date.now();
    P.tx=egim[0];P.ty=egim[1];Motor.ciz(bc,P.D,P,dil);
    for(const li of $$('li',U)){const x=li.dataset.o,o=OZ[x];if(o){const r=$('input',li),v=o.al(P);if(document.activeElement!==r||P.tur||x==='saat')r.value=v;r.style.setProperty('--d',(v-o.min)/(o.max-o.min)*100+'%');const y=o.yaz(P),q=$('output',li);if(q.textContent!==y){q.textContent=y;if(x==='hava')r.setAttribute('aria-valuetext',y)}}else if(x)$('.anah',li).setAttribute('aria-checked',!!P[x])}
  }
  return{async ac(k){const n=++no;P=null;bc.style.transform='';bc.getContext('2d').clearRect(0,0,bc.width,bc.height);U.replaceChildren();if(!canli(k)){duz(kok,k);return}$('#buyuk',kok).classList.remove('duz');TB.hidden=false;const D=await Motor.yukle(k);if(n!==no)return;P={k,D};sifir();panel();if(az)bitir();else basla();requestAnimationFrame(dongu)},kapat(){no++;P=null;bc.style.transform=''}};
}

// katalogdaki kadranlar: uzerine gelince calisir
$$('[data-k]').forEach(b=>{
  if(!canli(b.dataset.k))return;const k=b.dataset.k,c=$('.c',b);let can=0,v=null;
  const basla=async()=>{const no=++can,D=await Motor.yukle(k).catch(()=>0);if(!D||no!==can)return;if(!v){v=el('canvas');v.width=v.height=520;c.append(v);v.offsetWidth}
    const t0=performance.now(),d0=new Date;d0.setHours(10,8,32,0);const a=+d0;c.classList.add('can');
    const kare=n=>{if(no!==can)return;const p=az?1:Math.min(1,(n-t0)/1100),q=1-(1-p)**3,d=taban();d.t=a+(d.t-a)*q;d.tx=egim[0];d.ty=egim[1];Motor.ciz(v,D,d,dil);requestAnimationFrame(kare)};requestAnimationFrame(kare)};
  const bitir=()=>{can++;c.classList.remove('can')};
  b.addEventListener('pointerenter',e=>e.pointerType!=='touch'&&basla());b.addEventListener('pointerleave',bitir);b.addEventListener('focus',()=>b.matches(':focus-visible')&&basla());b.addEventListener('blur',bitir);
});

const pop=$('#pop'),sayfa=$('.kad');
if(sayfa)Denetci(sayfa).ac(sayfa.dataset.ad).catch(()=>{});
if(pop){
  const den=Denetci(pop),ev=location.pathname,liste=Object.fromEntries($$('#izgara a').map(a=>[a.dataset.k,a]));
  const ac=(k,git=true)=>{const a=liste[k];if(!a)return;const G=$('.gp',pop),i=$('img',G),y=a.dataset.gp;
    $('#pad').textContent=adi(k);$('#pac').textContent=a.dataset.s;$('#buyuk img',pop).src=`/k/${k}.webp`;
    const yeni=el('div','gp');if(y){const l=el('a');l.href=y;l.append(i);yeni.append(l)}else yeni.append(el('span','',S.yakinda),i);G.replaceWith(yeni);$('.w5',pop).hidden=!('w5'in a.dataset);
    if(!pop.open){pop.son=document.activeElement;pop.showModal();document.documentElement.style.overflow='hidden'}$('.bil',pop).scrollTop=0;
    if(git)history.pushState({k},'',a.getAttribute('href'));den.ac(k).catch(()=>location.href=a.href)};
  const kapa=()=>{if(pop.open)pop.close()};
  pop.addEventListener('close',()=>{den.kapat();document.documentElement.style.overflow='';if(history.state?.k)history.back();pop.son?.focus?.({preventScroll:true})});
  addEventListener('popstate',e=>{if(e.state?.k)ac(e.state.k,false);else kapa()});
  $('#kapat').onclick=kapa;
  $$('#izgara a').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();ac(a.dataset.k)}));
  if(history.state?.k)history.replaceState(null,'',ev);

  // suzgec: ilk acilista one cikanlar, sonra hepsi
  let suz='hep',hepsi=false;const ILK=24,H=$('#hepsi');
  const goster=()=>{let n=0;for(const a of Object.values(liste)){const u=suz==='hep'||a.dataset.t===suz;a.hidden=!u||(suz==='hep'&&!hepsi&&n>=ILK);if(u)n++}H.hidden=suz!=='hep'||hepsi;$$('#suz button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===suz))};
  $$('#suz button').forEach(b=>b.onclick=()=>{suz=b.dataset.t;goster()});
  H.onclick=()=>{hepsi=true;const x=Object.values(liste)[ILK];goster();x.focus({preventScroll:true})};goster();

  // ust: halka her ceyrek dakikada dolar, dolunca kadran degisir
  const VITRIN=S.vitrin,cv=$$('#halka canvas');let on=0,simdi=null,istek=null;
  const ceyrek=()=>Math.floor(Date.now()/15000)%VITRIN.length;
  async function vitrin(k){istek=k;const D=await Motor.yukle(k);if(istek!==k)return;const ilk=simdi===null;simdi=k;const y=ilk?on:1-on;cv[y].D=D;Motor.ciz(cv[y],D,taban(),dil);cv[y].style.opacity=1;if(!ilk){cv[on].style.opacity=0;on=y}
    $('#simdi strong').textContent=adi(k);$('#simdi p').textContent=liste[k].dataset.s;$('#simdi .w5').hidden=!('w5'in liste[k].dataset);$('#hbtn').setAttribute('aria-label',adi(k)+'. '+S.dene);Motor.yukle(VITRIN[(VITRIN.indexOf(k)+1)%VITRIN.length]).catch(()=>{})}
  const gor={ust:true,katman:false},go=new IntersectionObserver(a=>a.forEach(e=>gor[e.target.id]=e.isIntersecting));go.observe($('#ust'));go.observe($('#katman'));
  $('#hbtn').onclick=$('#dene').onclick=()=>simdi&&ac(simdi);

  // katmanlar
  const yg=$('#yigin');let KD=null;
  const eleman=r=>e=>e.t==='I'&&r.includes(e.r)||e.t==='G'&&(e.k||[]).some(x=>r.includes(x.r));
  const KAT=[e=>e.t==='I'&&e.r==='gok',eleman(['govde']),e=>e.t==='T'||e.t==='C',eleman(['n1','n2','n3','n4','ok']),eleman(['ust']),eleman(['akrep','yelkovan']),eleman(['saniye'])];
  const kcv=KAT.map(()=>{const c=el('canvas');c.width=c.height=640;yg.append(c);return c});
  const A=$('#ac'),ayir=()=>{const v=+A.value;A.style.setProperty('--d',v+'%');kcv.forEach((c,i)=>c.style.transform=`translateZ(${(i-(KAT.length-1)/2)*v*.92}px)`)};A.oninput=ayir;ayir();
  let sonK=0;
  function akis(n){
    requestAnimationFrame(akis);if(pop.open||document.hidden)return;
    if(gor.ust){const t=Date.now()/1000%60,b=Math.floor(t/15)*15;$('#yay').setAttribute('stroke-dasharray',`${(t-b).toFixed(2)} 60`);$('#yay').setAttribute('stroke-dashoffset',-b);const k=VITRIN[ceyrek()];if(k!==istek)vitrin(k).catch(()=>{})}
    if(n-sonK<32)return;sonK=n;const d=taban();d.tx=egim[0];d.ty=egim[1];
    if(gor.ust)cv.forEach((c,i)=>c.D&&i===on&&Motor.ciz(c,c.D,d,dil));
    if(gor.katman){if(KD)KAT.forEach((f,i)=>Motor.ciz(kcv[i],KD,d,dil,f));else if(KD===null){KD=0;Motor.yukle('navyrosette').then(D=>KD=D).catch(()=>{})}}
  }
  requestAnimationFrame(akis);
}
}
