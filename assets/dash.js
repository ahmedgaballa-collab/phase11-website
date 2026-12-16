/* Phase 11 bookings dashboard — new design. Data: data.ahmedgaballah.net (public views). */
(function(){
const {$,esc}=AG;
const REST='https://data.ahmedgaballah.net/rest/v1/';
const id=s=>document.getElementById(s);
const fmt=n=>(n==null||isNaN(n)?'—':Number(n).toLocaleString('en-US'));
const pctOf=(b,t)=>(t?100*b/t:0);
const pctTxt=p=>(p>=10||p===0?p.toFixed(0):p.toFixed(1))+'%';
const cairo=(iso,o)=>new Date(iso).toLocaleString('ar-EG-u-nu-latn',Object.assign({timeZone:'Africa/Cairo'},o));
const zoneLabel=z=>z.zone_name?z.zone_name:'منطقة رقم '+z.zone_id;
async function get(p){const r=await fetch(REST+p,{cache:'no-store'});if(!r.ok)throw new Error(p+' → '+r.status);return r.json()}

const S={cities:[],projects:[],zones:[],open:new Set(),pick:new Set(),sortK:'total_plots',dir:-1,q:'',dayRows:[],dayLabel:''};

/* ---------- helpers ---------- */
function bar(b,t){const p=pctOf(b,t);return `<div class="pctb" title="${fmt(b)} محجوز من ${fmt(t)}"><span class="tr"><i style="width:${Math.min(100,p)}%"></i></span><b>${pctTxt(p)}</b></div>`}
function badge(b,t){if(t&&b>=t)return ' <span class="bdg full">مكتمل</span>';if(t&&b/t>=.5)return ' <span class="bdg hot">حجز عالي</span>';return ''}

/* ---------- cities table ---------- */
function cityLabel(){const n=S.pick.size;return !n?'كل المدن':n===1?[...S.pick][0]:`${n} مدن`}
function renderMulti(){
  id('cityBtnText').textContent=cityLabel();id('cityBtn').classList.toggle('has',S.pick.size>0);
  const names=S.cities.map(c=>c.city).sort((a,b)=>a.localeCompare(b,'ar'));
  id('cityList').innerHTML=names.map(c=>`<label><input type="checkbox" value="${esc(c)}"${S.pick.has(c)?' checked':''}><span>${esc(c)}</span></label>`).join('');
  id('chips').innerHTML=[...S.pick].map(c=>`<span class="chip">${esc(c)}<button type="button" data-rm="${esc(c)}" aria-label="إزالة">×</button></span>`).join('');
}
function renderCities(){
  const q=S.q.trim(),projBy={},zoneBy={};
  S.projects.forEach(p=>(projBy[p.city]??=[]).push(p));
  S.zones.forEach(z=>(zoneBy[z.city+'|'+z.project]??=[]).push(z));
  const projHit=p=>(p.project||'').includes(q)||(zoneBy[p.city+'|'+p.project]||[]).some(z=>(z.zone_name||'').includes(q));
  let rows=S.cities.map(c=>({...c,pct:pctOf(c.booked,c.total_plots)}));
  if(S.pick.size)rows=rows.filter(c=>S.pick.has(c.city));
  if(q)rows=rows.filter(c=>c.city.includes(q)||(projBy[c.city]||[]).some(projHit));
  const k=S.sortK,d=S.dir;
  rows.sort((a,b)=>k==='city'?a.city.localeCompare(b.city,'ar')*(d===-1?1:-1):(b[k]-a[k])*(d===-1?1:-1));
  document.querySelectorAll('.ctbl th[data-k]').forEach(th=>th.removeAttribute('aria-sort'));
  const th=document.querySelector(`.ctbl th[data-k="${k}"]`);if(th)th.setAttribute('aria-sort',d===-1?'descending':'ascending');
  if(!rows.length){id('cities').innerHTML='<tr><td colspan="5" class="empty sm">مفيش نتايج</td></tr>';return}
  let h='';
  for(const c of rows){
    const open=S.open.has(c.city)||(q&&!c.city.includes(q))||S.pick.size===1;
    h+=`<tr class="city${open?' open':''}" data-city="${esc(c.city)}" tabindex="0"><td><span class="car">◂</span>${esc(c.city)}${badge(c.booked,c.total_plots)}</td><td class="nm hide-sm">${fmt(c.total_plots)}</td><td class="nm">${fmt(c.booked)}</td><td class="nm av">${fmt(c.available)}</td><td>${bar(c.booked,c.total_plots)}</td></tr>`;
    if(!open)continue;
    const ps=(projBy[c.city]||[]).filter(p=>!q||c.city.includes(q)||projHit(p)).sort((a,b)=>b.total_plots-a.total_plots);
    for(const p of ps){
      h+=`<tr class="proj"><td>${esc(p.project||'—')}${badge(p.booked,p.total_plots)}</td><td class="nm hide-sm">${fmt(p.total_plots)}</td><td class="nm">${fmt(p.booked)}</td><td class="nm av">${fmt(p.available)}</td><td>${bar(p.booked,p.total_plots)}</td></tr>`;
      const zs=(zoneBy[c.city+'|'+p.project]||[]).sort((a,b)=>zoneLabel(a).localeCompare(zoneLabel(b),'ar',{numeric:true}));
      if(zs.length>1)for(const z of zs)h+=`<tr class="zone"><td>${esc(zoneLabel(z))}</td><td class="nm hide-sm">${fmt(z.total_plots)}</td><td class="nm">${fmt(z.booked)}</td><td class="nm av">${fmt(z.available)}</td><td>${bar(z.booked,z.total_plots)}</td></tr>`;
    }
  }
  id('cities').innerHTML=h;
}

/* ---------- most booked ---------- */
const TV={period:'day',level:'city'};
function renderTop(){
  let items=[],note='',tip;
  if(TV.period==='all'){
    items=TV.level==='city'?S.cities.filter(c=>c.booked>0).map(c=>({label:c.city,n:c.booked,total:c.total_plots}))
      :S.zones.filter(z=>z.booked>0).map(z=>({label:z.zone_name||z.project,sub:z.city+(z.zone_name?' · '+z.project:''),n:z.booked,total:z.total_plots}));
    tip=it=>`${it.label}: ${fmt(it.n)} محجوز من ${fmt(it.total)} (${pctTxt(pctOf(it.n,it.total))})`;note='كل الحجوزات من أول الطرح';
  }else{
    const m=new Map();
    S.dayRows.forEach(r=>{const key=TV.level==='city'?r.city:r.city+'|'+(r.zone_name||r.project);
      const it=m.get(key)||{label:TV.level==='city'?r.city:(r.zone_name||r.project),sub:TV.level==='city'?'':r.city+(r.zone_name?' · '+(r.project||''):''),n:0};it.n++;m.set(key,it)});
    items=[...m.values()];tip=it=>`${it.label}: ${fmt(it.n)} قطعة اتحجزت في اليوم ده`;
    note=S.dayLabel?`${S.dayLabel}: ${fmt(S.dayRows.length)} قطعة · بيتغير مع اليوم اللي تختاره`:'';
  }
  items.sort((a,b)=>b.n-a.n);const shown=items.slice(0,10),max=shown.length?shown[0].n:1;
  id('topNote').textContent=note+(items.length>10?` · أعلى 10 من ${fmt(items.length)}`:'');
  id('topCities').innerHTML=shown.length?shown.map((it,i)=>`<div class="hb" title="${esc(tip(it))}" style="--i:${i}"><span class="l">${esc(it.label)}${it.sub?`<small>${esc(it.sub)}</small>`:''}</span><span class="tr"><i style="width:${100*it.n/max}%"></i></span><b>${fmt(it.n)}</b></div>`).join('')
    :`<div class="empty sm">${TV.period==='day'?'مفيش حجوزات في اليوم ده لسه':'لسه مفيش حجوزات'}</div>`;
}
function wireSeg(el,key){id(el).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;TV[key]=b.dataset.v;id(el).querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));renderTop()})}
wireSeg('segPeriod','period');wireSeg('segLevel','level');

/* ---------- bookings by allocation day (10:00 Cairo, Sun–Thu, minus holidays) ---------- */
const ALLOC_HOUR=10,OFF=[5,6];let HOL=new Set(['2026-10-08']);
const cDate=ms=>new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo'}).format(new Date(ms));
function offMin(d){const part=new Intl.DateTimeFormat('en-US',{timeZone:'Africa/Cairo',timeZoneName:'shortOffset'}).formatToParts(new Date(d+'T12:00:00Z')).find(p=>p.type==='timeZoneName').value;const m=part.match(/GMT([+-]\d+)(?::(\d+))?/);return m?parseInt(m[1],10)*60+Math.sign(parseInt(m[1],10))*parseInt(m[2]||'0',10):120}
function shift(d,n){const [y,mo,dd]=d.split('-').map(Number);return new Date(Date.UTC(y,mo-1,dd+n)).toISOString().slice(0,10)}
const isAlloc=d=>!OFF.includes(new Date(d+'T12:00:00Z').getUTCDay())&&!HOL.has(d);
function onOrBefore(d){for(let i=0;i<60&&!isAlloc(d);i++)d=shift(d,-1);return d}
function nextA(d){d=shift(d,1);for(let i=0;i<60&&!isAlloc(d);i++)d=shift(d,1);return d}
const prevA=d=>onOrBefore(shift(d,-1));
const curA=()=>onOrBefore(cDate(Date.now()-ALLOC_HOUR*3600000));
function startUTC(d){const [y,mo,dd]=d.split('-').map(Number);return Date.UTC(y,mo-1,dd,ALLOC_HOUR)-offMin(d)*60000}
const dLabel=(d,o)=>new Date(d+'T12:00:00Z').toLocaleDateString('ar-EG-u-nu-latn',Object.assign({timeZone:'UTC'},o));
async function loadHol(){try{const r=await get('no_allocation_days?select=day');HOL=new Set(r.map(x=>x.day))}catch(e){}}

let viewDay=null;
async function loadDay(d){
  const cur=curA();if(d>cur)d=cur;d=onOrBefore(d);viewDay=d;const isCur=d===cur,today=cDate(Date.now());
  const pk=id('dPick');pk.value=d;pk.max=today;pk.min=cDate(Date.now()-7*864e5);
  id('dNext').disabled=isCur;id('dPrev').disabled=d<=pk.min;
  id('dayTitle').textContent=(isCur&&d===today)?'حجوزات النهارده':'حجوزات تخصيص '+dLabel(d,{weekday:'long',day:'numeric',month:'long'});
  id('dayNote').textContent=`من ${ALLOC_HOUR} الصبح ${dLabel(d,{weekday:'long'})} لحد ${ALLOC_HOUR} الصبح ${dLabel(nextA(d),{weekday:'long'})}`;
  id('today').innerHTML='<li class="empty sm">جاري التحميل…</li>';id('today-count').textContent='';
  try{
    const from=new Date(startUTC(d)).toISOString(),to=new Date(startUTC(nextA(d))).toISOString();
    const ch=await get('plot_changes?select=plot_id,created_at&type=eq.status&to_value=eq.unavailable'+`&created_at=gte.${encodeURIComponent(from)}&created_at=lt.${encodeURIComponent(to)}&order=created_at.desc&limit=2000`);
    const when={};ch.forEach(c=>{if(!when[c.plot_id])when[c.plot_id]=c.created_at});
    const ids=Object.keys(when),plots=[];
    for(let i=0;i<ids.length;i+=40){const list=ids.slice(i,i+40).map(x=>'"'+x.replace(/"/g,'\\"')+'"').join(',');
      plots.push(...await get(`plots?select=id,city,project,zone_name,block,plot_number,area_sqm,down_payment,down_payment_type&id=in.(${encodeURIComponent(list)})`))}
    if(viewDay!==d)return;
    const rows=plots.map(p=>({...p,at:when[p.id],late:cDate(when[p.id])!==d})).sort((a,b)=>b.at.localeCompare(a.at));
    renderDay(rows,isCur);S.dayRows=rows;S.dayLabel=(isCur&&d===today)?'النهارده':'تخصيص '+dLabel(d,{weekday:'long',day:'numeric',month:'long'});renderTop();
    if(isCur)id('k-today').textContent=fmt(rows.length);
  }catch(e){id('today').innerHTML='<li class="empty sm">مقدرناش نحمّل حجوزات اليوم ده، جرّب تاني</li>'}
}
function renderDay(list,isCur){
  const late=list.filter(b=>b.late).length;
  id('today-count').textContent=list.length?`· ${fmt(list.length)} قطعة`+(late?` (${fmt(late)} متأخر)`:''):'';
  if(!list.length){id('today').innerHTML=`<li class="empty sm">${isCur?'لسه مفيش حجوزات جديدة في تخصيص النهارده':'مفيش حجوزات اتسجلت في اليوم ده'}</li>`;return}
  id('today').innerHTML=list.slice(0,300).map(b=>`<li${b.late?' class="late"':''}>
    <span class="t">${cairo(b.at,{hour:'numeric',minute:'2-digit'})}${b.late?`<small>${cairo(b.at,{weekday:'short'})}</small>`:''}</span>
    <div class="w"><div class="w1"><b>${esc(b.city)}</b>${b.late?'<span class="tg late">متأخر</span>':''}${b.down_payment_type==='big'?'<span class="tg big">مقدم كبير</span>':b.down_payment_type==='low'?'<span class="tg low">مقدم صغير</span>':''}</div>
    <div class="w2">${esc(b.zone_name||b.project||'')}</div>
    <div class="w3">${b.block&&b.block!==b.project&&String(b.block).length<=15?'بلوك '+esc(b.block)+' · ':''}قطعة ${esc(b.plot_number)}${b.area_sqm?' · <bdi>'+fmt(Math.round(b.area_sqm))+'</bdi> م²':''}${b.down_payment?' · مقدم <bdi>$'+fmt(Math.round(b.down_payment))+'</bdi>':''}</div></div></li>`).join('');
}

/* ---------- official notices ---------- */
async function loadNews(){
  try{const rows=await get('nuca_news?select=nid,title,summary,body,news_date,url,first_seen&order=nid.desc&limit=8');
    if(!rows.length)return;const [a,...rest]=rows;const fresh=Date.now()-new Date(a.first_seen).getTime()<864e5;
    const text=(a.body&&a.body.length>a.title.length)?a.body:(a.summary||'');
    id('newsLatest').innerHTML=`<h3>${esc(a.title)}</h3>${text&&text!==a.title?`<p>${esc(text)}</p>`:''}<div class="dn-m">${fresh?'<span class="new">جديد</span>':''}<span>${esc(a.news_date||cairo(a.first_seen,{day:'numeric',month:'long'}))}</span>${a.url?`<a href="${esc(a.url)}" target="_blank" rel="noopener">التنويه الرسمي ↖</a>`:''}</div>`;
    id('newsMore').innerHTML=rest.map(n=>`<li>${n.url?`<a href="${esc(n.url)}" target="_blank" rel="noopener">${esc(n.title)}</a>`:esc(n.title)}<small>${esc(n.news_date||cairo(n.first_seen,{day:'numeric',month:'short'}))}</small></li>`).join('');
    id('newsMoreWrap').hidden=!rest.length;id('newsCard').hidden=false;AG.observe();
  }catch(e){}
}

/* ---------- main load ---------- */
async function load(){
  try{
    const [ov,cities,projects,zones,runs]=await Promise.all([get('v_stats_overall'),get('v_stats_by_city'),get('v_stats_by_project'),get('v_stats_by_zone'),get('scrape_runs?select=finished_at,status&status=neq.fail&order=id.desc&limit=1')]);
    const o=ov[0]||{},bp=pctOf(o.booked,o.total_plots);
    id('k-total').textContent=fmt(o.total_plots);id('k-cities').textContent=cities.length?`في ${fmt(cities.length)} مدينة`:'';
    id('k-avail').textContent=fmt(o.available);id('k-booked').textContent=fmt(o.booked);
    id('k-booked-bar').style.width=Math.min(100,bp)+'%';id('k-booked-pct').textContent=o.total_plots?pctTxt(bp)+' من الإجمالي':'';
    if(o.booked_today!=null)id('k-today').textContent=fmt(o.booked_today);
    for(const [k,t,b] of [['low',o.low_dp_total,o.low_dp_booked],['big',o.big_dp_total,o.big_dp_booked]]){
      id('m-'+k+'-n').innerHTML=`${fmt((t||0)-(b||0))} <span>متاح من ${fmt(t)}</span>`;id('m-'+k).style.width=Math.min(100,pctOf(b,t))+'%';
      id('m-'+k+'-b').textContent=`${fmt(b)} محجوز`;id('m-'+k+'-a').textContent=`نسبة الحجز ${pctTxt(pctOf(b,t))}`}
    S.cities=cities;S.projects=projects;S.zones=zones;renderMulti();renderCities();renderTop();
    if(!viewDay||viewDay>=curA())loadDay(curA());
    const last=(runs[0]&&runs[0].finished_at)||o.last_update;
    id('updated').textContent=last?'آخر تحديث '+cairo(last,{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}):'متابعة لحظية';
    id('dot').classList.add('on');id('err').hidden=true;
  }catch(e){id('err').textContent='حصلت مشكلة في تحميل البيانات، هنحاول تاني تلقائياً.';id('err').hidden=false}
}

/* ---------- interactions ---------- */
id('dPrev').addEventListener('click',()=>loadDay(prevA(viewDay||curA())));
id('dNext').addEventListener('click',()=>loadDay(nextA(viewDay||curA())));
id('dPick').addEventListener('change',e=>{const v=e.target.value;if(v)loadDay(v<e.target.min?e.target.min:v)});
const tog=tr=>{const c=tr.dataset.city;S.open.has(c)?S.open.delete(c):S.open.add(c);renderCities()};
id('cities').addEventListener('click',e=>{const tr=e.target.closest('tr.city');if(tr)tog(tr)});
id('cities').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const tr=e.target.closest('tr.city');if(tr){e.preventDefault();tog(tr)}}});
document.querySelectorAll('.ctbl th[data-k]').forEach(th=>th.addEventListener('click',()=>{const k=th.dataset.k;S.dir=S.sortK===k?-S.dir:-1;S.sortK=k;id('sortSel').value=k;renderCities()}));
id('sortSel').addEventListener('change',e=>{S.sortK=e.target.value;S.dir=-1;renderCities()});
id('q').addEventListener('input',e=>{S.q=e.target.value;renderCities()});
(function(){const btn=id('cityBtn'),pop=id('cityPop');const open=v=>{pop.hidden=!v;btn.setAttribute('aria-expanded',v)};
  btn.addEventListener('click',e=>{e.stopPropagation();open(pop.hidden)});pop.addEventListener('click',e=>e.stopPropagation());
  document.addEventListener('click',()=>open(false));document.addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});
  id('cityList').addEventListener('change',e=>{e.target.checked?S.pick.add(e.target.value):S.pick.delete(e.target.value);
    id('cityBtnText').textContent=cityLabel();btn.classList.toggle('has',S.pick.size>0);
    id('chips').innerHTML=[...S.pick].map(c=>`<span class="chip">${esc(c)}<button type="button" data-rm="${esc(c)}" aria-label="إزالة">×</button></span>`).join('');renderCities()});
  id('cityClear').addEventListener('click',()=>{S.pick.clear();renderMulti();renderCities()});
  id('cityDone').addEventListener('click',()=>open(false));
  id('chips').addEventListener('click',e=>{const b=e.target.closest('[data-rm]');if(!b)return;S.pick.delete(b.dataset.rm);renderMulti();renderCities()});
})();

loadNews();loadHol().then(load);
setInterval(load,60*1000); // refresh every minute
document.addEventListener('visibilitychange',()=>{if(!document.hidden)load()});
})();
