/* ahmedgaballah.net — shared site script */
function phL(p){return document.documentElement.lang==='en'?String(p).replace('المرحلة','Phase').replace(/من\s*/,'').trim():p}
(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE=matchMedia('(pointer:fine)').matches;
const API='https://data.ahmedgaballah.net/';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>(n===''||n==null||isNaN(n))?'—':Number(n).toLocaleString('en-US',{maximumFractionDigits:0});
const AR={'٠':0,'١':1,'٢':2,'٣':3,'٤':4,'٥':5,'٦':6,'٧':7,'٨':8,'٩':9};
const enNum=s=>String(s||'').replace(/[٠-٩]/g,d=>AR[d]);

const COMMON={
ar:{name:"أحمد جاب الله",role:"مستشار عقاري · القاهرة الجديدة",nav1:"اراضي للبيع",nav2:"الأخبار",nav3:"بيت الوطن",nav4:"الأدوات",nav5:"عنّي",cta:"تواصل معايا",
f_about:"مستشار عقاري مستقل متخصص في أراضي بيت الوطن والقاهرة الجديدة.",f1:"الموقع",f2:"بيت الوطن",f3:"تابعني",tg:"قناة التليجرام",c1:"الداشبورد",c2:"الخرايط",c4:"الأسئلة الشائعة",r4:"المرحلة 12",sellp:"اعرض قطعتك",
kw_t:"عمليات بحث شائعة",legal:"الموقع مستقل وغير تابع لهيئة المجتمعات العمرانية الجديدة.",mb1:"اراضي للبيع",mb2:"اطلب استشارة",p11:"المرحلة 11",nb:"الموقع اتجدد ✦ صفحات المرحلة 11 لسه هنا زي ما هي",nbl:"افتحها",ask:"اسأل المساعد",
sending:"جاري الإرسال…",sent:"وصلني طلبك، وهتواصل معاك قريب.",neterr:"مشكلة في الاتصال، جرّب تاني بعد شوية.",badphone:"اكتب رقم موبايل صحيح.",needok:"لازم توافق علشان أقدر أتواصل معاك.",sample:"بيانات تجريبية للعرض"},
en:{name:"Ahmed Gaballah",role:"Real Estate Consultant · New Cairo",nav1:"Plots for Sale",nav2:"News",nav3:"Beit Al Watan",nav4:"Tools",nav5:"About",cta:"Get in touch",
f_about:"Independent real estate consultant specialising in Beit Al Watan and New Cairo land.",f1:"Site",f2:"Beit Al Watan",f3:"Follow",tg:"Telegram channel",c1:"Dashboard",c2:"Maps",c4:"FAQ",r4:"Phase 12",sellp:"List your plot",
kw_t:"Popular searches",legal:"This is an independent site, not affiliated with the New Urban Communities Authority.",mb1:"Land for sale",mb2:"Get advice",p11:"Phase 11",nb:"The site has a new look ✦ the Phase 11 pages are still here",nbl:"Open them",ask:"Ask the helper",
sending:"Sending…",sent:"Got it — I'll be in touch soon.",neterr:"Connection problem, please try again shortly.",badphone:"Please enter a valid mobile number.",needok:"Please agree so I can contact you.",sample:"Sample data for preview"}
};
let DICT={ar:{...COMMON.ar},en:{...COMMON.en}};
let lang=document.documentElement.lang==='en'?'en':'ar';
const t=k=>DICT[lang][k]??DICT.ar[k]??'';

function applyLang(){
  const r=document.documentElement;r.lang=lang;r.dir=lang==='ar'?'rtl':'ltr';
  $$('[data-i18n]').forEach(e=>{const v=DICT[lang][e.dataset.i18n];if(typeof v==='string')e.textContent=v});
  $$('[data-i18n-ph]').forEach(e=>{const v=DICT[lang][e.dataset.i18nPh];if(v)e.placeholder=v});
  $$('[data-en]').forEach(e=>{if(e.dataset.ar==null)e.dataset.ar=e.innerHTML;e.innerHTML=lang==='en'?e.dataset.en:e.dataset.ar});
  $$('[data-en-ph]').forEach(e=>{if(e.dataset.arPh==null)e.dataset.arPh=e.placeholder;e.placeholder=lang==='en'?e.dataset.enPh:e.dataset.arPh});
  $$('option[data-en]').forEach(o=>{});
  const tt=document.querySelector('meta[name="title-en"]');if(tt){if(!document.documentElement.dataset.titleAr)document.documentElement.dataset.titleAr=document.title;document.title=lang==='en'?tt.content:document.documentElement.dataset.titleAr}
  $$('.arr').forEach(e=>e.textContent=lang==='ar'?'←':'→');
  const lb=$('#langBtn');if(lb)lb.textContent=lang==='ar'?'EN':'ع';
  document.dispatchEvent(new CustomEvent('ag:lang',{detail:lang}));
}

/* theme */
function syncIcon(){const d=document.documentElement.dataset.theme==='dark';const s=$('#icSun'),m=$('#icMoon');if(s){s.style.display=d?'block':'none';m.style.display=d?'none':'block'}}
function themeClick(e){
  const r=document.documentElement,n=r.dataset.theme==='dark'?'light':'dark';
  const apply=()=>{r.dataset.theme=n;try{localStorage.setItem('ag-theme',n)}catch(_){}syncIcon()};
  if(!document.startViewTransition||RM){apply();return}
  r.classList.add('vt-theme');
  const x=e.clientX||innerWidth/2,y=e.clientY||40,rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  document.startViewTransition(apply).ready.then(()=>r.animate({clipPath:[`circle(0 at ${x}px ${y}px)`,`circle(${rad}px at ${x}px ${y}px)`]},{duration:700,easing:'cubic-bezier(.22,1,.36,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{}).finally(()=>setTimeout(()=>r.classList.remove('vt-theme'),750));
}

/* reveal + counters */
let io;
function count(e){
  const to=+e.dataset.count,suf=e.dataset.suf||'';if(RM){e.textContent=(to%1?to.toFixed(1):fmt(to))+suf;return}
  const t0=performance.now(),dur=1800;
  (function f(n){const k=Math.min(1,(n-t0)/dur),v=1-Math.pow(1-k,4);e.textContent=(to%1?(to*v).toFixed(1):fmt(Math.round(to*v)))+suf;if(k<1)requestAnimationFrame(f)})(t0);
}
function observe(){
  if(!('IntersectionObserver' in window)){$$('.rv').forEach(e=>e.classList.add('shown'));return}
  if(!io)io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('shown');x.target.querySelectorAll('[data-count]').forEach(count);io.unobserve(x.target)}}),{threshold:.12,rootMargin:'0px 0px -5% 0px'});
  $$('.rv:not(.shown)').forEach(e=>io.observe(e));
}

/* tilt */
function tilt(){
  if(RM||!FINE)return;
  $$('.plot').forEach(c=>{
    c.onmousemove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      c.style.transform=`perspective(900px) rotateX(${(.5-y)*6}deg) rotateY(${(x-.5)*8}deg) translateY(-4px)`;c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%')};
    c.onmouseleave=()=>{c.style.transform=''};
  });
}

/* resale lots (live on the real domain, sample elsewhere) */
const SAMPLE=[
 {code:"S-101",city:"أكتوبر الجديدة",city_en:"New October",zone:"عمراني 2 · الحي الثاني",zone_en:"Urban 2 · District 2",area:450,down:24500,phase:"المرحلة 11",features:"ناصية"},
 {code:"S-102",city:"سفنكس الجديدة",city_en:"New Sphinx",zone:"منطقة 145 فدان",zone_en:"145 Feddan zone",area:400,down:19800,phase:"المرحلة 11",features:"على_حديقة"},
 {code:"S-103",city:"حدائق العاشر",city_en:"Hadayek El Asher",zone:"المنطقة الخامسة",zone_en:"Zone 5",area:500,down:21300,phase:"المرحلة 11",features:""},
 {code:"S-104",city:"الشروق",city_en:"El Shorouk",zone:"الحي الرابع",zone_en:"District 4",area:420,down:38900,phase:"المرحلة 10",features:"ناصية"},
 {code:"S-105",city:"أكتوبر الجديدة",city_en:"New October",zone:"جنوب الواحات",zone_en:"South El Wahat",area:480,down:26700,phase:"المرحلة 11",features:"على_حديقة"},
 {code:"S-106",city:"السادات",city_en:"Sadat",zone:"المنطقة الثالثة",zone_en:"Zone 3",area:550,down:16400,phase:"المرحلة 9",features:""},
 {code:"S-107",city:"العاشر من رمضان",city_en:"10th of Ramadan",zone:"الحي الثالث عشر",zone_en:"District 13",area:390,down:14200,phase:"المرحلة 8",features:""},
 {code:"S-108",city:"حدائق العاشر",city_en:"Hadayek El Asher",zone:"المنطقة الثانية",zone_en:"Zone 2",area:600,down:29800,phase:"المرحلة 11",features:"ناصية على_حديقة"}
];
let lotsP=null;
function lots(){
  if(!lotsP){const get=u=>fetch(u,{cache:'no-store'}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{if(!(d.lots||[]).length)throw 0;return{lots:d.lots,sample:false}});lotsP=get('data/resale.json').catch(()=>get(API+'resale.json')).catch(()=>({lots:SAMPLE,sample:true}))}
  return lotsP;
}
const feats=x=>String(x.features||'').split(/\s+/).filter(Boolean).map(f=>f.replace(/_/g,' '));
const FEAT_EN={'ناصية':'Corner','على حديقة':'Garden view','على شارع رئيسي':'Main street','واجهة بحري':'North-facing','واجهة قبلي':'South-facing','واجهة شرقي':'East-facing','على فاصل':'On a green divider','على ميدان':'On a square','إطلالة':'Open view'};
const FT_ORDER=['ناصية','على حديقة','واجهة بحري','على ميدان','على فاصل','إطلالة','على شارع رئيسي','واجهة شرقي','واجهة قبلي'];
const FT_KEY={'ناصية':'corner','على حديقة':'garden','واجهة بحري':'north','على ميدان':'square','على فاصل':'divider','إطلالة':'view','على شارع رئيسي':'street','واجهة شرقي':'sun','واجهة قبلي':'sun'};
const FT_ICO={corner:'<path d="M5 19V5h14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="5" cy="5" r="2.2"/>',
 garden:'<path d="M12 21v-7M12 14c-4 0-7-3-7-8 4 0 7 3 7 8zm0 0c0-5 3-8 7-8 0 5-3 8-7 8z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
 north:'<path d="M12 3l5 16-5-4-5 4z" fill="currentColor"/>',
 square:'<circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="2.5"/>',
 divider:'<path d="M4 8h16M4 16h16" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M7 12h10" stroke="currentColor" stroke-width="2.2" stroke-dasharray="2 3"/>',
 view:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3"/>',
 street:'<path d="M8 3L6 21M16 3l2 18M12 4v3m0 4v3m0 4v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'};
const PREMIUM=new Set(['ناصية','على حديقة','واجهة بحري','على ميدان']);
const sortF=f=>[...f].sort((a,b)=>(FT_ORDER.indexOf(a)+99)%(99+FT_ORDER.length)-(FT_ORDER.indexOf(b)+99)%(99+FT_ORDER.length));
const isPremium=x=>feats(x).filter(t=>PREMIUM.has(t)).length>=2;  // badge only for 2+ prime features, so it stays special
function featHTML(f,E){return sortF(f).map(t=>{const k=FT_KEY[t]||'';return `<span class="ft${PREMIUM.has(t)?' top':''}">${k?`<svg viewBox="0 0 24 24" aria-hidden="true">${FT_ICO[k]}</svg>`:''}${esc(E?(FEAT_EN[t]||t):t)}</span>`}).join('')}
function mapUrl(l){return !l?'':l.map_area?`maps.html?city=${encodeURIComponent(l.city)}&area=${encodeURIComponent(l.map_area)}`:l.map_group?`maps.html?city=${encodeURIComponent(l.city)}&group=${encodeURIComponent(l.map_group)}`:''}
document.addEventListener('click',e=>{const m=e.target.closest&&e.target.closest('.lr-map');if(!m)return;e.preventDefault();e.stopPropagation();location.href=m.dataset.href});
document.addEventListener('keydown',e=>{if(e.key!=='Enter')return;const m=e.target.closest&&e.target.closest('.lr-map');if(m){e.preventDefault();location.href=m.dataset.href}});
function foldGroups(root){if(!root||innerWidth>640)return;const g=root.querySelectorAll('.lgroup');if(g.length<2)return;g.forEach((x,k)=>x.classList.toggle('closed',k>0))}
document.addEventListener('click',e=>{const h=e.target.closest&&e.target.closest('.lgroup .lg-h');if(!h||innerWidth>640||e.target.closest('a'))return;h.parentNode.classList.toggle('closed')});
function lotRow(l,i,o){
  const E=lang==='en',f=feats(l),pr=f.filter(t=>PREMIUM.has(t)).length>=2,z=E&&l.zone_en?l.zone_en:(l.zone||'');
  return `<a class="lrow${o&&o.zone?' wz':''}${pr?' prem':''}" href="plot.html?c=${encodeURIComponent(l.code||'')}" data-i="${i}">
    ${o&&o.zone?`<div class="lr-z">${esc(z)}</div>`:''}
    <div class="lr-k"><small>${E?'Area':'المساحة'}</small><b><bdi>${fmt(l.area)}</bdi> <span class="u">${E?'m²':'م²'}</span></b></div>
    <div class="lr-k"><small>${E?'Down payment paid':'المقدم المدفوع'}</small><b><bdi>$${fmt(l.down)}</bdi></b></div>
    <div class="lr-tags">${featHTML(f,E)}</div>
    <div class="lr-meta">${l.phase?`<span class="pc-ph${/11/.test(l.phase)?' p11':''}">${esc(phL(l.phase))}</span>`:''}<span class="code">${esc(l.code||'')}</span>${mapUrl(l)?`<span class="lr-map" role="link" tabindex="0" data-href="${mapUrl(l)}">${E?'Zone map':'خريطة المنطقة'}</span>`:''}</div>
    <span class="lr-go">${E?'Details & price':'التفاصيل والسعر'} <span class="arr">${E?'→':'←'}</span></span></a>`;
}
function lotCard(x,i,ask){
  const en=lang==='en',city=en&&x.city_en?x.city_en:x.city,zone=en&&x.zone_en?x.zone_en:(x.zone||'');
  const f=feats(x),pr=f.filter(t=>PREMIUM.has(t)).length>=2;
  return `<article class="plot pc rv${pr?' prem':''}" style="--dl:${(i%3)*.07}s" data-i="${i}" tabindex="0">
    <div class="pc-top"><span class="pc-l">${x.phase?`<span class="pc-ph">${esc(phL(x.phase))}</span>`:''}${pr?`<span class="pc-star">★ ${en?'Prime plot':'قطعة مميزة'}</span>`:''}</span><span class="code">${esc(x.code||'')}</span></div>
    <h3 class="d">${esc(city)}</h3><div class="zone">${esc(zone)}</div>
    <div class="pc-facts"><div><small>${en?'Area':'المساحة'}</small><b><bdi>${fmt(x.area)}</bdi> <span class="u">${en?'m²':'م²'}</span></b></div><div><small>${en?'Down payment paid':'المقدم المدفوع'}</small><b><bdi>$${fmt(x.down)}</bdi></b></div></div>
    ${f.length?`<div class="pc-tags">${featHTML(f,en)}</div>`:''}
    ${x.desc?`<p class="desc">${esc(x.desc)}</p>`:''}
    <div class="pc-foot"><span class="pc-price">${en?'Price on request':'السعر عند التواصل'}</span><button type="button" class="btn btn-gold ask-btn">${en?'Get the price':'اعرف السعر'}</button></div>
  </article>`;
}


/* live phase-11 numbers (final results). Falls back to the 12 Dec snapshot when the API isn't reachable. */
const SNAP={total:15544,booked:12719,available:2825,soldout:19,cities:null,live:false};
let statsP=null;
function stats(){
  if(!statsP)statsP=Promise.all([
    fetch(API+'rest/v1/v_stats_overall?select=total_plots,booked,available',{cache:'no-store'}).then(r=>{if(!r.ok)throw 0;return r.json()}),
    fetch(API+'rest/v1/v_stats_by_city?select=city,total_plots,booked,available',{cache:'no-store'}).then(r=>{if(!r.ok)throw 0;return r.json()})
  ]).then(([o,c])=>{const a=o[0]||{};return{total:+a.total_plots,booked:+a.booked,available:+a.available,soldout:c.filter(x=>+x.available===0).length,cities:c,live:true}}).catch(()=>SNAP);
  return statsP;
}
function fillStats(){
  stats().then(S=>{
    document.documentElement.style.setProperty('--pct',(S.total?S.booked/S.total*100:81.8)+'%');
    const v={total:S.total,booked:S.booked,available:S.available,soldout:S.soldout,pct:S.total?Math.round(S.booked/S.total*1000)/10:0};
    $$('[data-live]').forEach(e=>{const k=e.dataset.live,x=v[k];if(x==null||isNaN(x))return;
      const txt=k==='pct'?x.toFixed(1)+'%':fmt(x);
      if(e.hasAttribute('data-count')){e.dataset.count=k==='pct'?x:x;if(k==='pct')e.dataset.suf='%'}
      if(!e.closest('.rv')||e.closest('.rv.shown')||!e.hasAttribute('data-count'))e.textContent=txt});
    $$('[data-asof]').forEach(e=>{e.textContent=S.live?(lang==='en'?'Live from the platform':'محدّث تلقائياً من المنصة'):(lang==='en'?'As of 12 December 2026':'لحد 12 ديسمبر 2026')});
  });
}

/* lead form → submit_request */
function phoneNorm(v){let p=enNum(v).replace(/[\s\-().]/g,'');if(/^(\+|00)20/.test(p))p='0'+p.replace(/^(\+|00)20/,'');return p}
const phoneOk=p=>/^01[0125]\d{8}$/.test(p)||/^(\+|00)\d{8,15}$/.test(p);
function done(f){
  const E=lang==='en';let b=f.querySelector('.done-box');
  if(!b){b=document.createElement('div');b.className='done-box';b.setAttribute('role','status');f.appendChild(b)}
  b.innerHTML=`<span class="db-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><b>${E?'Your request was sent':'طلبك وصل'}</b><p>${E?'Thank you. I’ll get back to you myself soon — no need to send it again.':'شكراً ليك. هتواصل معاك بنفسي قريب، ومش محتاج تبعته تاني.'}</p><button type="button" class="db-again">${E?'Send another request':'ابعت طلب تاني'}</button>`;
  f.classList.add('done');
  b.querySelector('.db-again').addEventListener('click',()=>{f.classList.remove('done');const m=f.querySelector('.msg');if(m){m.className='msg';m.textContent=''}});
  try{b.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}
}
function bindForm(f){
  const T0=Date.now();
  f.addEventListener('submit',async e=>{
    e.preventDefault();
    const msg=f.querySelector('.msg'),btn=f.querySelector('button[type=submit],button:not([type])');
    const set=(c,txt)=>{msg.className='msg '+c;msg.textContent=txt};
    const ph=phoneNorm(f.elements.phone.value);
    if(!phoneOk(ph))return set('bad',t('badphone'));
    if(f.elements.consent&&!f.elements.consent.checked)return set('bad',t('needok'));
    if((f.elements.website&&f.elements.website.value)||Date.now()-T0<2500){set('ok',t('sent'));f.reset();return}
    const type=f.elements.type?f.elements.type.options[f.elements.type.selectedIndex].text:'';
    const note=[type,f.dataset.topic||'',f.elements.note?f.elements.note.value.trim():''].filter(Boolean).join(' · ');
    btn.disabled=true;set('',t('sending'));
    try{
      const r=await fetch(API+'rest/v1/rpc/submit_request',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({p_code:f.dataset.code||'',p_name:(f.elements.name.value||'').trim(),p_phone:ph,p_budget:f.elements.budget?f.elements.budget.value:'',p_note:note,p_consent:true})});
      const d=await r.json().catch(()=>({}));
      if(!r.ok||d.ok===false)throw new Error(d.error||t('neterr'));
      set('ok',t('sent'));f.reset();done(f);f.dispatchEvent(new Event('ag:sent'));
    }catch(err){set('bad',err.message==='Failed to fetch'?t('neterr'):(err.message||t('neterr')))}
    btn.disabled=false;
  });
}

/* scroll */
let lastY=0;
function onScroll(){
  const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
  const p=$('#prog');if(p)p.style.transform=`scaleX(${h>0?y/h:0})`;
  const hd=$('#hdr');if(hd)hd.classList.toggle('solid',y>30||document.body.classList.contains('sub'));
  lastY=y;document.dispatchEvent(new Event('ag:scroll'));
}

/* boot */
function boot(){
  try{const l=localStorage.getItem('ag-lang');if(l==='en')lang='en'}catch(e){}
  const tb=$('#themeBtn');if(tb)tb.addEventListener('click',themeClick);syncIcon();
  const lb=$('#langBtn');if(lb)lb.addEventListener('click',()=>{lang=lang==='ar'?'en':'ar';try{localStorage.setItem('ag-lang',lang)}catch(e){}applyLang();$$('.rv').forEach(e=>e.classList.add('shown'))});
  const nb=$('#newbar');try{if(nb&&!localStorage.getItem('ag-nb1')&&Date.now()<Date.parse('2027-02-01')){nb.hidden=false;document.documentElement.classList.add('has-nb')}}catch(e){}
  const nbx=$('#nbX');if(nbx)nbx.onclick=()=>{nb.hidden=true;document.documentElement.classList.remove('has-nb');try{localStorage.setItem('ag-nb1','1')}catch(e){}};
  $$('.dd>button').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const o=b.parentElement.classList.toggle('open');b.setAttribute('aria-expanded',o)}));
  document.addEventListener('click',()=>$$('.dd.open').forEach(d=>d.classList.remove('open')));
  const mb=$('.menu');if(mb)mb.addEventListener('click',()=>$('#hdr').classList.toggle('open'));
  $$('.drawer a').forEach(a=>a.addEventListener('click',()=>$('#hdr').classList.remove('open')));
  const here=(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'')||'index';
  const sec=document.body.dataset.section||here;
  $$('.links a,.drawer a').forEach(a=>{const h=(a.getAttribute('href')||'').replace(/\.html$/,'');if(h===sec)a.classList.add('cur')});
  if(sec==='beit-al-watan'){const d=$('.dd');if(d)d.classList.add('cur')}
  $$('form.lead').forEach(bindForm);
  const SK='<article class="plot ske"><div class="pmap sk"></div><div class="body"><span class="skl" style="width:55%;height:1.1em"></span><span class="skl" style="width:35%"></span><span class="skl" style="width:80%;margin-top:14px"></span><span class="skl" style="width:60%"></span></div></article>';
  $$('#plotGrid,#grid').forEach(g=>{if(!g.children.length)g.innerHTML=SK.repeat(6)});
  try{localStorage.setItem('ag-seen','1')}catch(e){}
  addEventListener('scroll',onScroll,{passive:true});
  if(!RM&&FINE){
    const g=$('#glow');let gx=0,gy=0,tx=0,ty=0;
    addEventListener('mousemove',e=>{tx=e.clientX;ty=e.clientY});
    if(g)(function loop(){gx+=(tx-gx)*.12;gy+=(ty-gy)*.12;g.style.transform=`translate(${gx-260}px,${gy-260}px)`;requestAnimationFrame(loop)})();
    document.addEventListener('mousemove',e=>{const b=e.target.closest&&e.target.closest('.mag');$$('.mag').forEach(m=>{if(m!==b)m.style.transform=''});
      if(b){const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`}});
  }
  applyLang();onScroll();observe();fillStats();document.addEventListener('ag:lang',fillStats);
  /* analytics (same as the old pages): Cloudflare beacon + Vercel, only on the real domain */
  if(/ahmedgaballah\.net$/.test(location.hostname)){
    const cf=document.createElement('script');cf.defer=true;cf.src='https://static.cloudflareinsights.com/beacon.min.js';cf.setAttribute('data-cf-beacon','{"token": "cec11dd4b99f46d8af61dc5463029045"}');document.head.appendChild(cf);
    window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};const vs=document.createElement('script');vs.defer=true;vs.src='/_vercel/insights/script.js';document.head.appendChild(vs);
  }
  /* the site helper (ag-assist.js) on a gold button; loads on first tap */
  const ask=document.createElement('button');ask.type='button';ask.className='agk';ask.setAttribute('aria-label','اسأل المساعد');
  ask.innerHTML='<span class="agk-i">✦</span><span class="agk-t" data-i18n="ask">اسأل المساعد</span>';
  ask.onclick=()=>{if(window.AGAssist)return window.AGAssist.toggle();ask.disabled=true;const sc=document.createElement('script');sc.src='/ag-assist.js?v=1';
    sc.onload=()=>{ask.disabled=false;window.AGAssist&&window.AGAssist.open()};sc.onerror=()=>{ask.disabled=false;location.href='/faq'};document.head.appendChild(sc)};
  document.body.appendChild(ask);applyLang();
  if(!document.body.dataset.home)requestAnimationFrame(()=>document.body.classList.add('go'));
}
window.AG={$,$$,esc,fmt,enNum,t,lots,stats,lotCard,lotRow,mapUrl,foldGroups,feats,FEAT_EN,featHTML,isPremium,tilt,observe,bindForm,get lang(){return lang},addDict(d){Object.assign(DICT.ar,d.ar||{});Object.assign(DICT.en,d.en||{})},applyLang,RM};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
(function(){function c(){var a=document.querySelector('.p11nav a.on');if(a&&a.parentNode.scrollWidth>a.parentNode.clientWidth){var n=a.parentNode;n.scrollLeft+=a.getBoundingClientRect().left-n.getBoundingClientRect().left-(n.clientWidth-a.offsetWidth)/2}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',c);else c()})();
/* ---- app: install + notifications (22 Dec 2026) ---- */
(function(){
const API='https://data.ahmedgaballah.net/';
const ST={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const E=()=>document.documentElement.lang==='en',T=(a,e)=>E()?e:a;
const swOK='serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')&&/ahmedgaballah|vercel\.app|localhost/.test(location.hostname);
const pushOK=swOK&&'PushManager' in window&&'Notification' in window;
let deferred=null;
if(swOK)addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
if(standalone())ST.set('ag-app','installed');

/* install */
function helpIOS(){
  let d=document.getElementById('appHelp');
  if(!d){d=document.createElement('dialog');d.id='appHelp';d.className='ask app-help';document.body.appendChild(d)}
  d.innerHTML=`<div class="dlg-h"><div><h3 class="d">${T('ثبّت الأبليكيشن على الآيفون','Install the app on iPhone')}</h3><p>${T('3 خطوات من Safari:','Three steps in Safari:')}</p></div><button class="x" type="button" aria-label="close">×</button></div>
  <ol class="app-steps"><li>${T('اضغط زرار المشاركة <b>⬆︎</b> تحت في Safari','Tap the Share button <b>⬆︎</b> in Safari')}</li><li>${T('اختار <b>«إضافة إلى الشاشة الرئيسية»</b> (Add to Home Screen)','Choose <b>Add to Home Screen</b>')}</li><li>${T('اضغط <b>«إضافة»</b>، وافتح الأبليكيشن من على الشاشة','Tap <b>Add</b>, then open the app from your home screen')}</li></ol>
  <p class="app-note">${T('بعد ما تفتحه من الأيقونة، تقدر تفعّل التنبيهات.','Once opened from the icon, you can turn on notifications.')}</p>`;
  d.querySelector('.x').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d)d.close()});
  try{d.showModal()}catch(e){d.setAttribute('open','')}
}
function install(){if(deferred){deferred.prompt();deferred.userChoice.then(c=>{if(c&&c.outcome==='accepted')ST.set('ag-app','installed')}).finally(()=>{deferred=null;hideBar();paintFoot()})}else if(ios)helpIOS();else alert(T('من قايمة المتصفح اختار «تثبيت التطبيق» أو «إضافة للشاشة الرئيسية».','Use your browser menu: “Install app” or “Add to Home screen”.'))}
function canInstall(){return !standalone()&&(deferred||ios)}
function hideBar(){const b=document.getElementById('appBar');if(b)b.remove()}
function showBar(){
  if(!canInstall()||innerWidth>820||document.getElementById('appBar'))return;
  if(Date.now()-(+ST.get('ag-app-x')||0)<7*864e5)return;
  const b=document.createElement('div');b.id='appBar';b.className='app-bar';
  b.innerHTML=`<img src="/icon-192.png" alt="" width="44" height="44"><div class="ab-t"><b>${T('أبليكيشن AG بيت الوطن','AG Beit Al Watan app')}</b><small>${T('الخرايط والحجوزات على شاشة موبايلك','Maps and bookings on your home screen')}</small></div><button type="button" class="btn btn-gold" data-a="i">${T('تثبيت','Install')}</button><button type="button" class="ab-x" data-a="x" aria-label="close">×</button>`;
  b.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;if(a.dataset.a==='x'){ST.set('ag-app-x',Date.now());hideBar()}else install()});
  document.body.appendChild(b);requestAnimationFrame(()=>b.classList.add('on'));
}
function paintFoot(){
  const s=document.querySelector('footer .soc');if(!s)return;let a=s.querySelector('.sl-app');
  if(!canInstall()){if(a)a.remove();return}
  if(!a){a=document.createElement('a');a.href='#';a.className='sl sl-app';a.onclick=e=>{e.preventDefault();install()};s.appendChild(a)}
  a.innerHTML=`<i><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v7m-3-3 3 3 3-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></i><span><b>${T('أبليكيشن AG بيت الوطن','AG Beit Al Watan app')}</b><small>${T('ثبّته على موبايلك','Install it on your phone')}</small></span>`;
}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;paintFoot();if((+ST.get('ag-visits')||0)>=1)showBar()});
addEventListener('appinstalled',()=>{ST.set('ag-app','installed');deferred=null;hideBar();paintFoot()});

/* notifications */
const b64=u=>{const s=atob((u+'='.repeat((4-u.length%4)%4)).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(s,c=>c.charCodeAt(0))};
const RPC=(fn,body)=>fetch(API+'rest/v1/rpc/'+fn,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
async function getSub(reg){
  let sub=await reg.pushManager.getSubscription();
  if(!sub){const key=(await (await fetch(API+'push-key')).text()).trim();sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64(key)})}
  return sub;
}
async function save(sub,topics){
  const j=sub.toJSON(),old=ST.get('ag-push-ep');
  const r=await RPC('push_subscribe',{p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth,p_topics:topics,p_lang:E()?'en':'ar'});
  const d=await r.json().catch(()=>({}));if(!r.ok||d.ok===false)throw new Error('server');
  if(old&&old!==j.endpoint)RPC('push_unsubscribe',{p_endpoint:old}).catch(()=>{});
  ST.set('ag-push',topics.join(','));ST.set('ag-push-ep',j.endpoint);ST.set('ag-push-t',String(Date.now()));
}
async function subscribe(topics){
  if(await Notification.requestPermission()!=='granted')throw new Error('denied');
  await save(await getSub(await navigator.serviceWorker.ready),topics);
}
/* keep the server in step: the browser can renew a subscription silently (e.g. after an app update) */
async function resync(){
  const tp=ST.get('ag-push');if(!tp||!pushOK||Notification.permission!=='granted')return;
  try{
    const reg=await navigator.serviceWorker.ready,sub=await getSub(reg);
    const stale=Date.now()-(+ST.get('ag-push-t')||0)>3*864e5;
    if(sub.endpoint!==ST.get('ag-push-ep')||stale)await save(sub,tp.split(','));
  }catch(_){}
}
async function unsubscribe(){
  const reg=await navigator.serviceWorker.ready,sub=await reg.pushManager.getSubscription();
  if(sub){RPC('push_unsubscribe',{p_endpoint:sub.endpoint}).catch(()=>{});await sub.unsubscribe()}
  ST.set('ag-push','');ST.set('ag-push-ep','');
}
const BELL='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 10a6 6 0 1 1 12 0c0 4 1.5 6 2 7H4c.5-1 2-3 2-7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M10 20a2 2 0 0 0 4 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
function paintCard(c){
  const tp=(c.dataset.push||'news').split(','),plotsFirst=tp[0]==='plots';
  const on=(ST.get('ag-push')||'')&&pushOK&&Notification.permission==='granted';
  const head=`<div class="pc-ic">${BELL}</div><div class="pc-tx"><h3>${T('اعرف أول بأول','Be the first to know')}</h3><p>${plotsFirst?T('تنبيه على موبايلك أول ما قطعة جديدة تنزل للبيع، أو المرحلة 12 تتعلن.','A notification on your phone when a new plot is listed or Phase 12 is announced.'):T('تنبيه على موبايلك أول ما المرحلة 12 تتعلن، أو يطلع قرار جديد يخص رصيدك.','A notification on your phone the moment Phase 12 is announced or a new decision affects your balance.')}</p></div>`;
  let act='';
  if(ios&&!standalone()){act=`<button type="button" class="btn btn-gold" data-p="ios">${T('ثبّت الأبليكيشن الأول','Install the app first')}</button><small class="pc-n">${T('على الآيفون التنبيهات بتشتغل من الأبليكيشن بس.','On iPhone, notifications work from the installed app.')}</small>`}
  else if(!pushOK){c.hidden=true;return}
  else if(Notification.permission==='denied'){act=`<small class="pc-n">${T('التنبيهات مقفولة من إعدادات المتصفح. افتحها من إعدادات الموقع وارجع هنا.','Notifications are blocked in your browser settings. Allow them for this site, then come back.')}</small>`}
  else if(on){act=`<span class="pc-on">✓ ${T('التنبيهات شغالة','Notifications are on')}</span><button type="button" class="pc-off" data-p="off">${T('إيقاف','Turn off')}</button>`}
  else{act=`<div class="pc-tp"><label><input type="checkbox" value="news" ${tp.includes('news')?'checked':''}> ${T('أخبار وطروحات','News and offerings')}</label><label><input type="checkbox" value="plots" ${tp.includes('plots')?'checked':''}> ${T('قطع جديدة للبيع','New plots for sale')}</label></div><button type="button" class="btn btn-gold" data-p="on">${T('فعّل التنبيهات','Turn on notifications')}</button>`}
  c.innerHTML=head+`<div class="pc-act">${act}<span class="pc-msg" role="status"></span></div>`;c.hidden=false;c.classList.add('shown');
}
function paintAll(){document.querySelectorAll('[data-push]').forEach(paintCard)}
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-p]');if(!b||!b.closest('[data-push]'))return;const c=b.closest('[data-push]'),m=c.querySelector('.pc-msg');
  if(b.dataset.p==='ios'){helpIOS();return}
  b.disabled=true;
  try{
    if(b.dataset.p==='off'){await unsubscribe()}
    else{const tp=[...c.querySelectorAll('.pc-tp input:checked')].map(i=>i.value);await subscribe(tp.length?tp:['news'])}
    paintAll();
  }catch(err){b.disabled=false;m.textContent=err.message==='denied'?T('لازم توافق على التنبيهات من الرسالة اللي ظهرت.','Please allow notifications in the prompt.'):T('حصلت مشكلة، جرّب تاني بعد شوية.','Something went wrong, please try again.')}
});
function boot(){ST.set('ag-visits',(+ST.get('ag-visits')||0)+1);paintAll();paintFoot();if(ios&&!standalone()&&(+ST.get('ag-visits')||0)>=2)setTimeout(showBar,2500);setTimeout(resync,3000)}
document.addEventListener('ag:lang',()=>{paintAll();paintFoot();const b=document.getElementById('appBar');if(b){b.remove();showBar()}});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
