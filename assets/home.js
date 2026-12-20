(function(){
const T={
ar:{name:"أحمد جاب الله",role:"مستشار عقاري · القاهرة الجديدة",nav1:"اراضي للبيع",nav2:"الأخبار",nav3:"بيت الوطن",nav4:"الأدوات",nav5:"عنّي",cta:"تواصل معايا",
h_eye:"للمصريين في الخارج · المرحلة 11 والمراحل الجاية",h1:[["كل","اللي","محتاجه","في","بيت\u00a0الوطن"],["في","مكان","واحد."]],h_lead:"مرجعك في بيت الوطن من المرحلة 11 وللمراحل الجاية: الخرايط، والحجوزات، وكراسات الشروط، وحاسبة الأقساط، واراضي للبيع من المالك مباشرة. ولو محتاج رأي قبل ما تقرر، اسألني.",
s_city:"المدينة",q1:"عايز أشتري",q1s:"اراضي للبيع",q2:"عايز أبيع",q2s:"اعرض قطعتك",q3:"احسب أقساطك",q3s:"حاسبات سهلة",q4:"المرحلة 11",q4s:"الداشبورد",mb1:"اراضي للبيع",mb2:"اطلب استشارة",s_budget:"المقدم",s_go:"ابحث عن قطعة",pl_live:"المرحلة 11 · النتيجة النهائية",pl_zone:"مخطط توضيحي",lg1:"متاح",lg2:"محجوز",
toastC:(c,b,t)=>`<b>${c}</b>: اتحجز ${b} من ${t}`,toastS:c=>`<b>${c}</b> اتحجزت بالكامل`,facts:["<b>19 مدينة</b> اتحجزت بالكامل","<b>الشروق</b> خلصت في آخر أسبوع","<b>أكتوبر الجديدة</b> كانت الأعلى حجزاً في آخر أسبوع","<b>1,022 قطعة</b> اتحجزت في آخر أسبوع"],
marq:["أكتوبر الجديدة","حدائق العاشر","سفنكس الجديدة","السادات","الشروق","العاشر من رمضان","العبور الجديدة","أسيوط الجديدة","بدر","المنيا الجديدة"],
st1:"قطعة في الطرح الـ11",st2:"نسبة الحجز في المرحلة 11",st3:"مدينة اتحجزت بالكامل",st4:"سنين في سوق الأراضي",
p_eye:"قطع مختارة",p_title:"اراضي بيت الوطن للبيع",p_sub:"قطع بنراجع ورقها بنفسنا قبل ما تتعرض. السعر بيتقال عند التواصل.",all:"شوف كل القطع",
n_eye:"الأخبار والتحليلات",n_title:"آخر أخبار الطروحات، ببساطة",alln:"كل الأخبار",rd:"اقرا الخبر",
n1c:"قرار جديد",n1d:"13 ديسمبر 2026",n1t:"3 بدائل جديدة لرصيدك لو محجزتش في الطرح الـ11",n1p:"الوزارة أكدت إن مفيش مرحلة تكميلية. اعرف إزاي تستخدم رصيدك في «بيتك في مصر» أو في سداد أقساط أو في الأراضي الاستثمارية، وتقدّم إزاي.",
n2c:"المرحلة 11",n2d:"13 ديسمبر 2026",n2t:"انتهاء فتح المسلسلات: إيه اللي جاي؟",n2p:"كل المسلسلات اتفتحت. المتاح دلوقتي هو آخر فرصة في الطرح.",
n3c:"ملخص أسبوعي",n3d:"12 ديسمبر 2026",n3t:"الطرح عدّى 80%: 1,022 قطعة في أسبوع",n3p:"أكتوبر الجديدة في الصدارة، والشروق خلصت، و19 مدينة اتحجزت بالكامل.",
ph_eye:"بيت الوطن",ph_title:"مرجعك في طروحات بيت الوطن",ph_sub:"أرشيف المراحل، وكراسات الشروط، والخرايط في مكان واحد.",ph1e:"أرشيف",ph1t:"المرحلة الحادية عشر",ph1p:"الداشبورد اللحظي والخرايط بالقمر الصناعي، زي ما تابعناها يوم بيوم.",ph1a:"نسبة الحجز",
c1:"الداشبورد",c2:"الخرايط",c3:"القمر الصناعي",c4:"الأسئلة الشائعة",ph2e:"مراجع",r1:"كراسات الشروط لكل المراحل",r2:"خرايط المرحلة 11 (124 صفحة)",r3:"مقارنة المراحل: الأسعار والمقدمات",r3s:"جدول",r4:"المرحلة 12",r4s:"سجّل اهتمامك",
t_eye:"الأدوات",t_title:"احسبها قبل ما تقرر",t1:"حاسبة الأقساط",t1p:"اعرف قسطك السنوي وإجمالي اللي هتدفعه لأي مرحلة.",t2:"ابحث عن قطعة بالمقدم",t2p:"اكتب المقدم اللي معاك وشوف القطع اللي لسه متاحة بيه.",t3:"مقارنة المدن",t3p:"قارن المدن بالمقدم والمساحات وسرعة الحجز.",
a_eye:"عنّي",photo:"مكان صورتك",quote:"«الأرض استثمار لسنين قدام. ودوري إنك تختارها *صح،* وتتعاقد وإنت *مطمّن.»*",a_sig:"— أحمد جاب الله",
v1:"اختيار القطعة",v1p:"على حسب ميزانيتك وهدفك: سكن ولا استثمار.",v2:"مراجعة الورق",v2p:"تسلسل الملكية والتنازلات قبل ما تدفع أي حاجة.",v3:"حساب الأقساط",v3p:"التكلفة الحقيقية للقطعة لحد آخر قسط.",v4:"حتى التعاقد",v4p:"متابعة كل خطوة حتى إتمام التعاقد.",
ct_eye:"تواصل",ct_t:"اطلب استشارتك، وهتواصل معاك بنفسي",ct_p:"قولّي بتدوّر على إيه وميزانيتك في حدود كام. ولو عندك قطعة عايز تبيعها، اختار «عايز أبيع قطعتي».",
f_name:"الاسم",f_phone:"رقم الموبايل",f_msg:"المدينة، الميزانية، أو أي تفاصيل",f_send:"ابعت الطلب",f_ok:"وصلني طلبك، هتواصل معاك قريب.",f_note:"بياناتك بتوصلني أنا بس، ومش بتتشارك مع حد.",
f_about:"مستشار عقاري مستقل متخصص في أراضي بيت الوطن والقاهرة الجديدة.",f1:"الموقع",f2:"بيت الوطن",f3:"تابعني",tg:"قناة التليجرام",kw_t:"عمليات بحث شائعة",legal:"الموقع مستقل وغير تابع لهيئة المجتمعات العمرانية الجديدة.",
area:"المساحة",dp:"المقدم",m2:"م²",price:"السعر",onreq:"عند التواصل",details:"اعرف السعر",sample:"نموذج",
cities:["كل المدن","أكتوبر الجديدة","حدائق العاشر","سفنكس الجديدة","السادات","الشروق","العاشر من رمضان"],
budgets:["أي مقدم","أقل من 20 ألف $","20 – 30 ألف $","30 – 40 ألف $","أكتر من 40 ألف $"],
types:["عايز أشتري قطعة","عايز أبيع قطعتي","استشارة قبل الحجز"]},
en:{name:"Ahmed Gaballah",role:"Real Estate Consultant · New Cairo",nav1:"Plots for Sale",nav2:"News",nav3:"Beit Al Watan",nav4:"Tools",nav5:"About",cta:"Get in touch",
h_eye:"For Egyptians abroad · Phase 11 and the phases ahead",h1:[["Everything","Beit\u00a0Al\u00a0Watan,"],["in","one","place."]],h_lead:"Your Beit Al Watan reference, from Phase 11 to the phases ahead: maps, bookings, conditions booklets, the installments calculator and land for sale direct from the owner. Need advice before you decide? Ask me.",
s_city:"City",q1:"Buy a plot",q1s:"Land for sale",q2:"Sell my plot",q2s:"List your plot",q3:"Calculators",q3s:"Installments & more",q4:"Phase 11",q4s:"Live dashboard",mb1:"Land for sale",mb2:"Get advice",s_budget:"Down payment",s_go:"Find a plot",pl_live:"Phase 11 · final result",pl_zone:"Illustrative plan",lg1:"Available",lg2:"Booked",
toastC:(c,b,t)=>`<b>${c}</b>: ${b} of ${t} booked`,toastS:c=>`<b>${c}</b> is fully booked`,facts:["<b>19 cities</b> fully booked","<b>El Shorouk</b> sold out in the final week","<b>New October</b> led bookings in the final week","<b>1,022 plots</b> booked in the final week"],
marq:["New October","Hadayek El Asher","New Sphinx","Sadat","El Shorouk","10th of Ramadan","New Obour","New Assiut","Badr","New Minya"],
st1:"plots in Offering 11",st2:"booked in Phase 11",st3:"cities fully booked",st4:"years in the land market",
p_eye:"Featured",p_title:"Beit Al Watan land for sale, direct from owners",p_sub:"Every plot's paperwork is reviewed before it's listed. Price on request.",all:"View all plots",
n_eye:"News & insights",n_title:"Offering news, made simple",alln:"All news",rd:"Read more",
n1c:"New decision",n1d:"13 Dec 2026",n1t:"3 new options for your balance if you didn't book in Offering 11",n1p:"The ministry confirmed there's no complementary phase. Here's how to use your balance in 'Beitak fi Masr', toward installments, or for investment land — and how to apply.",
n2c:"Phase 11",n2d:"13 Dec 2026",n2t:"All serials are open: what's next?",n2p:"Every serial has been opened. What's available now is the last chance in this offering.",
n3c:"Weekly recap",n3d:"12 Dec 2026",n3t:"Past 80%: 1,022 plots booked in one week",n3p:"New October leads, El Shorouk sold out, and 19 cities are now fully booked.",
ph_eye:"Beit Al Watan",ph_title:"Your Beit Al Watan reference",ph_sub:"Phase archives, conditions booklets and maps — in one place.",ph1e:"Archive",ph1t:"Phase Eleven",ph1p:"The live dashboard and satellite maps, exactly as we tracked them day by day.",ph1a:"Booked",
c1:"Dashboard",c2:"Maps",c3:"Satellite",c4:"FAQ",ph2e:"References",r1:"Conditions booklets, all phases",r2:"Phase 11 maps (124 pages)",r3:"Phase comparison: prices & down payments",r3s:"Table",r4:"Phase 12",r4s:"Register interest",
t_eye:"Tools",t_title:"Run the numbers first",t1:"Installments calculator",t1p:"See your yearly installment and total cost for any phase.",t2:"Find a plot by down payment",t2p:"Enter your down payment and see the plots still available for it.",t3:"City comparison",t3p:"Compare cities by down payment, plot sizes and booking pace.",
a_eye:"About",photo:"Your photo here",quote:"“Land is an investment for years ahead. My role is to help you choose it *right* and sign with *confidence.”*",a_sig:"— Ahmed Gaballah",
v1:"Choosing the plot",v1p:"Matched to your budget and goal: living or investment.",v2:"Paperwork review",v2p:"Ownership chain and assignments checked before you pay.",v3:"Installment planning",v3p:"The true cost of the plot, down to the last payment.",v4:"Through to contract",v4p:"Every step followed until you sign.",
ct_eye:"Contact",ct_t:"Request a consultation",ct_p:"Tell me what you're looking for and your budget — I'll get back to you personally. Selling a plot? Choose “I want to sell my plot”.",
f_name:"Name",f_phone:"Mobile number",f_msg:"City, budget, or any details",f_send:"Send request",f_ok:"Got it — I'll be in touch soon.",f_note:"Your details reach me only and are never shared.",
f_about:"Independent real estate consultant specialising in Beit Al Watan and New Cairo land.",f1:"Site",f2:"Beit Al Watan",f3:"Follow",tg:"Telegram channel",kw_t:"Popular searches",legal:"This is an independent site, not affiliated with the New Urban Communities Authority.",
area:"Area",dp:"Down payment",m2:"m²",price:"Price",onreq:"On request",details:"Get the price",sample:"Sample",
cities:["All cities","New October","Hadayek El Asher","New Sphinx","Sadat","El Shorouk","10th of Ramadan"],
budgets:["Any","Under $20k","$20k – 30k","$30k – 40k","Over $40k"],
types:["I want to buy a plot","I want to sell my plot","Advice before booking"]}
};

const {$,$$}=AG;const RM=AG.RM;let lang=AG.lang;
/* ---------- live plan ---------- */
const svg=$('#planSvg'),NS='http://www.w3.org/2000/svg';let plots=[];
function el(t,a){const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e}
function buildPlan(){
  svg.appendChild(el('path',{class:'road',d:'M-10 250 C 150 200, 260 300, 420 240 S 610 200, 620 220'}));
  svg.appendChild(el('circle',{class:'park',cx:300,cy:230,r:46}));
  const bw=104,bh=96,gx=40,gy=34,ox=22,oy=26;
  for(let r=0;r<4;r++)for(let c=0;c<5;c++){
    const x=ox+c*(bw+12),y=oy+r*(bh+12);
    if(Math.hypot(x+bw/2-300,y+bh/2-230)<70)continue;
    svg.appendChild(el('rect',{class:'blk',x:x-3,y:y-3,width:bw+6,height:bh+6,rx:4,pathLength:1,style:`transition-delay:${(r*5+c)*.04}s`}));
    for(let pr=0;pr<2;pr++)for(let pc=0;pc<4;pc++){
      const p=el('rect',{class:'pl',x:x+pc*(bw/4)+1,y:y+pr*(bh/2)+1,width:bw/4-2,height:bh/2-2,rx:1.5});
      const dist=Math.hypot(x-300,y-230);p.style.transitionDelay=(0.6+dist/900).toFixed(2)+'s';
      svg.appendChild(p);plots.push(p);
    }
  }
}
function setPct(){const b=plots.filter(p=>p.classList.contains('bk')).length;$('#pct').textContent=Math.round(b/plots.length*100)+'%'}
let toastT,tIdx=0,TL=[];
function ripple(p){const x=+p.getAttribute('x')+ +p.getAttribute('width')/2,y=+p.getAttribute('y')+ +p.getAttribute('height')/2;
  const r=el('circle',{class:'rip',cx:x,cy:y,r:2});svg.appendChild(r);setTimeout(()=>r.remove(),1300)}
function toast(html){$('#toastTx').innerHTML=html;$('#toast').classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>$('#toast').classList.remove('on'),2400)}
function toastList(S){
  const L=T[AG.lang];
  if(S.cities&&S.cities.length){const c=[...S.cities].sort((a,b)=>b.booked-a.booked);
    return c.slice(0,14).map(x=>+x.available===0?L.toastS(AG.esc(x.city)):L.toastC(AG.esc(x.city),AG.fmt(x.booked),AG.fmt(x.total_plots)))}
  return L.facts;
}
function startPlan(){
  $('.plan').parentElement.classList.add('drawn');
  AG.stats().then(S=>{
    const target=Math.round(plots.length*S.booked/S.total);
    const sh=[...plots].sort(()=>Math.random()-.5).slice(0,target);
    sh.forEach((p,i)=>setTimeout(()=>{p.classList.add('bk');if(i%9===0&&!RM)ripple(p);setPct()},RM?0:1300+i*(2600/target)));
    if(RM)return;
    setTimeout(()=>{$('#pct').textContent=(Math.round(S.booked/S.total*1000)/10)+'%';
      (function cyc(){TL=toastList(S);const bk=plots.filter(p=>p.classList.contains('bk'));ripple(bk[Math.floor(Math.random()*bk.length)]);toast(TL[tIdx++%TL.length]);setTimeout(cyc,3200)})()},4200);
  });
}

AG.addDict(T);
function opts(el,arr){const i=el.selectedIndex;el.innerHTML=arr.map(x=>`<option>${x}</option>`).join('');if(i>0)el.selectedIndex=i}
let LOTS=[],SAMPLE=false;
function renderHome(){
  lang=AG.lang;const L=T[lang];
  const CL=window.CITYLIST||[];const cs=$('#sCity'),ci=cs.selectedIndex;cs.innerHTML=`<option value="">${L.cities[0]}</option>`+CL.map(c=>`<option value="${c[0]}">${AG.lang==='en'?c[2]:c[1]}</option>`).join('');if(ci>0)cs.selectedIndex=ci;opts($('#sBudget'),L.budgets);
  let d=0;$('#h1').innerHTML=L.h1.map((line,li)=>line.map(w=>`<span class="w"><span class="${li?'gtext':''}" style="transition-delay:${(.15+(d++)*.08).toFixed(2)}s">${w}</span></span>`).join(' ')).join('<br>');
  const m=(window.CITYLIST||[]).map(c=>`<span><a href="city-${c[0]}.html">${AG.lang==='en'?c[2]:c[1]}</a></span>`).join('');$('#marq').innerHTML=m+m;
  $('#quote').innerHTML=L.quote.split(' ').map(w=>w.startsWith('*')?`<span class="qw gw">${w.replace(/\*/g,'')}</span>`:`<span class="qw">${w}</span>`).join(' ');
  renderLots();quote();
}
function renderLots(){
  if(!LOTS.length)return;
  const x=LOTS.find(AG.isPremium)||LOTS[0];if(x){const en=AG.lang==='en';$('#hmLot').hidden=false;$('#hmLot').href=x.code?'plot.html?c='+encodeURIComponent(x.code):'plots.html';$('#hmLotT').textContent=(en&&x.city_en?x.city_en:x.city)+' · '+AG.fmt(x.area)+(en?' m²':' م²');$('#hmLotS').textContent=(en?'Down payment ':'المقدم ')+'$'+AG.fmt(x.down)+(en?' · Get the price →':' · اعرف السعر ←')}
  const SH=LOTS.map((x,i)=>[x,i]).sort((a,b)=>(AG.isPremium(b[0])-AG.isPremium(a[0]))||(a[1]-b[1])).slice(0,6);
  $('#plotGrid').innerHTML=SH.map(([x,i])=>AG.lotCard(x,i)).join('');
  $('#sampleNote').hidden=!SAMPLE;AG.tilt();AG.observe();emapMark();
}
function quote(){
  const q=$('#quote');if(!q)return;const r=q.getBoundingClientRect(),k=Math.min(1,Math.max(0,(innerHeight*.85-r.top)/(r.height+innerHeight*.35)));
  const ws=q.querySelectorAll('.qw'),n=Math.round(ws.length*k);ws.forEach((w,i)=>w.classList.toggle('lit',i<n||RM));
}
document.addEventListener('ag:lang',()=>{renderHome();if(!$('#loader'))$('#hero').classList.add('go')});
document.addEventListener('ag:scroll',quote);
document.addEventListener('click',e=>{
  const c=e.target.closest('.plot');if(c){const x=LOTS[+c.dataset.i];location.href=x&&x.code?'plot.html?c='+encodeURIComponent(x.code):'plots.html'}
});

/* ---- hero: buy / sell / calculate tabs ---- */
(function(){const tabs=$$('.hs-tabs button'),ink=$('.hs-ink');if(!tabs.length)return;
  function set(b){tabs.forEach(t=>{const on=t===b;t.classList.toggle('on',on);t.setAttribute('aria-selected',on)});$$('.hs-p').forEach(p=>p.hidden=p.dataset.p!==b.dataset.t);
    if(ink){ink.style.width=b.offsetWidth+'px';ink.style.transform=`translateX(${b.offsetLeft}px)`}}
  tabs.forEach(b=>b.addEventListener('click',()=>set(b)));const r=()=>set($('.hs-tabs .on'));addEventListener('resize',r);document.addEventListener('ag:lang',()=>setTimeout(r,30));setTimeout(r,60);
})();
/* ---- hero: Egypt cities map ---- */
const EM={full:[0,0,446,408],gc:[211,44,60,54.9]};let emVB=EM.full.slice(),emZ=false,emRaf=0;
const emSvg=$('#emapSvg'),emTip=$('#emTip');
function emCount(ar){return LOTS.filter(x=>x.city===ar).length}
function emapMark(){if(!emSvg)return;$$('#eDots .ed').forEach(a=>a.classList.toggle('has',emCount(a.dataset.nar)>0))}
function emApply(vb){emSvg.setAttribute('viewBox',vb.map(v=>v.toFixed(2)).join(' '));const k=vb[2]/446;emSvg.style.setProperty('--k',k);
  $$('#eDots circle',emSvg).forEach(c=>c.setAttribute('r',(c.classList.contains('ed-p')?5:2.6)*Math.max(k,.24)))}
function emGo(to){cancelAnimationFrame(emRaf);const fr=emVB.slice(),t0=performance.now(),D=RM?1:750;
  (function st(t){const p=Math.min(1,(t-t0)/D),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;emVB=fr.map((v,i)=>v+(to[i]-v)*e);emApply(emVB);if(p<1)emRaf=requestAnimationFrame(st)})(t0)}
function emChips(){const c=$('#emChips');if(!c)return;const en=AG.lang==='en';c.innerHTML=$$('#eDots .ed.r-gc').map(a=>`<a href="${a.getAttribute('href')}" data-s="${a.dataset.s}"${a.classList.contains('has')?' class="has"':''}>${en?a.dataset.nen:a.dataset.nar}</a>`).join('');
  c.querySelectorAll('a').forEach(x=>{const d=()=>$(`#eDots .ed[data-s="${x.dataset.s}"]`);x.addEventListener('mouseenter',()=>emShow(d()));x.addEventListener('focus',()=>emShow(d()))})}
function emZoom(z){emZ=z;$('#emap').classList.toggle('z',z);$('#emBack').hidden=!z;$('.em-f').hidden=z;$('#emChips').hidden=!z;if(z)emChips();emHide();emGo(z?EM.gc:EM.full)}
function emHide(){if(emTip){emTip.hidden=true;$$('#eDots .ed.act').forEach(a=>a.classList.remove('act'))}}
function emShow(a){const en=AG.lang==='en',n=emCount(a.dataset.nar),box=$('#emap').getBoundingClientRect(),r=a.querySelector('.ed-c').getBoundingClientRect();
  $$('#eDots .ed.act').forEach(x=>x.classList.remove('act'));a.classList.add('act');
  emTip.innerHTML=`<b>${en?a.dataset.nen:a.dataset.nar}</b><span>${n?(en?`${n} plot${n>1?'s':''} for sale`:(n===1?'قطعة واحدة معروضة':n===2?'قطعتين معروضين':`${n} ${n<11?'قطع معروضة':'قطعة معروضة'}`)):(en?'Ask for a plot here':'اطلب قطعة هنا')}</span><a href="${a.getAttribute('href')}">${en?'Open city →':'افتح المدينة ←'}</a>`;
  emTip.hidden=false;emTip.classList.toggle('t',matchMedia('(hover:none)').matches);const x=r.left-box.left+r.width/2,y=r.top-box.top;emTip.style.left=Math.min(box.width-90,Math.max(90,x))+'px';emTip.style.top=y+'px';emTip.classList.toggle('dn',y<90)}
if(emSvg){emApply(emVB);const coarse=matchMedia('(hover:none)').matches;
  $$('#eDots .ed').forEach(a=>{a.addEventListener('mouseenter',()=>{if(!coarse&&(emZ||!a.classList.contains('r-gc')))emShow(a)});a.addEventListener('focus',()=>{if(!coarse)emShow(a)});
    a.addEventListener('click',e=>{if(!emZ&&a.classList.contains('r-gc')){e.preventDefault();emZoom(true);return}if(coarse&&!a.classList.contains('act')){e.preventDefault();emShow(a)}})});
  $('#emap').addEventListener('mouseleave',()=>{if(!coarse)emHide()});
  const clu=$('#eClu');clu.addEventListener('click',()=>emZoom(true));clu.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();emZoom(true)}});
  $('#emBack').addEventListener('click',()=>emZoom(false));
  document.addEventListener('click',e=>{if(!e.target.closest('#emap'))emHide()});
  $('#sCity').addEventListener('change',e=>{const a=$(`#eDots .ed[data-s="${e.target.value}"]`);if(!a)return;const gc=a.classList.contains('r-gc');if(gc!==emZ)emZoom(gc);setTimeout(()=>emShow(a),gc!==emZ?800:0)});
  document.addEventListener('ag:lang',()=>{emHide();if(emZ)emChips()});
  // gentle intro: dots light up from north to south
  $$('#eDots .ed').sort((a,b)=>+a.querySelector('circle').getAttribute('cy')-+b.querySelector('circle').getAttribute('cy')).forEach((a,i)=>a.style.setProperty('--d',(.6+i*.05).toFixed(2)+'s'));
}
$('#searchForm').addEventListener('submit',e=>{e.preventDefault();const c=$('#sCity').value,b=$('#sBudget').selectedIndex;location.href=c?`city-${c}.html`:'plots.html'+(b?`?b=${b}`:'')+'#all'});
AG.lots().then(d=>{LOTS=d.lots;SAMPLE=d.sample;renderLots()});
if($('#planSvg'))buildPlan();
function bootHome(){const ld=$('#loader');if(ld)ld.classList.add('out');setTimeout(()=>{$('#hero').classList.add('go');if($('#planSvg'))startPlan()},RM?0:350);setTimeout(()=>{const l=$('#loader');if(l)l.remove()},1300)}
const SEEN=document.documentElement.classList.contains('seen');
if(RM||SEEN)bootHome();else addEventListener('load',()=>setTimeout(bootHome,700));


})();
