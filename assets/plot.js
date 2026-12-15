(function(){
const {$,esc,fmt}=AG;
const code=new URLSearchParams(location.search).get('c')||'';
let X=null,ALL=[],SAMPLE=false;
const FEAT_EN={'ناصية':'Corner','على حديقة':'Garden view','على شارع رئيسي':'Main street','واجهة بحري':'North-facing','واجهة قبلي':'South-facing','واجهة شرقي':'East-facing','على فاصل':'On a green divider','على ميدان':'On a square','إطلالة':'Open view'};
function bigMap(k){
  let s='<svg viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice">';
  for(let r=0;r<2;r++)for(let c=0;c<6;c++){const T=(c===k[0]+1&&r===k[1]);s+=`<rect class="${T?'t':'g'}" x="${90+c*72}" y="${60+r*120}" width="64" height="108" rx="3" pathLength="200"/>`}
  s+='<path d="M0 320 H600" stroke="var(--line-2)" stroke-width="2" stroke-dasharray="8 10"/><path d="M60 0 V360 M540 0 V360" stroke="var(--line)"/><text x="300" y="350" text-anchor="middle" fill="var(--faint)" font-size="13">'+(AG.lang==='en'?'Illustrative layout':'رسم توضيحي')+'</text></svg>';
  return s;
}
function render(){
  const en=AG.lang==='en';
  if(!X){$('#pd').hidden=true;$('#pNone').hidden=false;$('#pCode').textContent=code||'—';return}
  $('#pd').hidden=false;$('#pNone').hidden=true;
  const city=en&&X.city_en?X.city_en:X.city,zone=en&&X.zone_en?X.zone_en:(X.zone||'');
  const k=[(X.code||'').length%4,(X.area||0)%2];
  $('#pMap').classList.remove('sk');$('#pMap').innerHTML=bigMap(k);
  $('#pCode').textContent=X.code||'';$('#pPhase').textContent=X.phase||'';
  $('#pCity').textContent=city;$('#pZone').textContent=zone;
  $('#pSpecs').innerHTML=`<div><small>${en?'Area':'المساحة'}</small><b>${fmt(X.area)} ${en?'m²':'م²'}</b></div><div><small>${en?'Down payment paid':'المقدم المدفوع'}</small><b>$${fmt(X.down)}</b></div><div><small>${en?'Code':'كود القطعة'}</small><b>${esc(X.code||'—')}</b></div>`;
  const f=String(X.features||'').split(/\s+/).filter(Boolean).map(x=>x.replace(/_/g,' '));
  $('#pFeat').innerHTML=f.map(x=>`<span>${esc(en?(FEAT_EN[x]||x):x)}</span>`).join('');
  $('#pDesc').textContent=X.desc||'';$('#pSample').hidden=!SAMPLE;
  document.querySelectorAll('form.lead').forEach(fm=>fm.dataset.code=X.code||'');
  document.title=(en?`Plot for sale in ${city}`:`قطعة أرض للبيع في ${city}`)+` – ${fmt(X.area)} ${en?'m²':'م²'} | ${en?'Ahmed Gaballah':'أحمد جاب الله'}`;
  let sim=ALL.filter(x=>x!==X&&x.city===X.city);if(sim.length<3)sim=sim.concat(ALL.filter(x=>x!==X&&x.city!==X.city)).slice(0,3);else sim=sim.slice(0,3);
  $('#simS').hidden=!sim.length;$('#sim').innerHTML=sim.map((x,i)=>AG.lotCard(x,i)).join('');
  $('#sim').querySelectorAll('.plot').forEach((c,i)=>c.dataset.code=sim[i].code||'');
  AG.tilt();AG.observe();
}
$('#sim').addEventListener('click',e=>{const c=e.target.closest('.plot');if(c)location.href='plot.html?c='+encodeURIComponent(c.dataset.code)});
$('#pShare').addEventListener('click',async()=>{
  const url=location.href,t=document.title,m=$('#pShareMsg');
  try{if(navigator.share){await navigator.share({title:t,url});return}}catch(e){if(e&&e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(url);m.className='msg ok';m.textContent=AG.lang==='en'?'Link copied.':'اتنسخ اللينك.'}
  catch(e){m.className='msg';m.textContent=url}
});
let loaded=false;document.addEventListener('ag:lang',()=>{if(loaded)render()});
AG.lots().then(d=>{loaded=true;ALL=d.lots;SAMPLE=d.sample;X=ALL.find(x=>String(x.code)===code)||(SAMPLE&&!code?ALL[0]:null);if(SAMPLE&&!X)X=ALL[0];render()});
})();
