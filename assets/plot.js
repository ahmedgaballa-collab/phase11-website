(function(){
const {$,esc,fmt}=AG;
const code=new URLSearchParams(location.search).get('c')||'';
let X=null,ALL=[],SAMPLE=false;
const FEAT_EN={'ناصية':'Corner','على حديقة':'Garden view','على شارع رئيسي':'Main street','واجهة بحري':'North-facing','واجهة قبلي':'South-facing','واجهة شرقي':'East-facing','على فاصل':'On a green divider','على ميدان':'On a square','إطلالة':'Open view'};
function bigMap(X){
  const E=AG.lang==='en',f=String(X.features||''),has=t=>f.includes(t);
  const side=has('واجهة_بحري')?'N':has('واجهة_قبلي')?'S':has('واجهة_شرقي')?'E':'S';
  const R={x:215,y:95,w:170,h:170};
  const band=(s,cls,w,lab)=>{let x,y,W,H;if(s==='N'){x=0;y=R.y-w;W=600;H=w}else if(s==='S'){x=0;y=R.y+R.h;W=600;H=w}else if(s==='E'){x=R.x+R.w;y=0;W=w;H=360}else{x=R.x-w;y=0;W=w;H=360}
    const tx=x+W/2,ty=y+H/2,gp=Math.max(40,lab.length*5.5);const rot=(s==='E'||s==='W')?` transform="rotate(-90 ${tx} ${ty})"`:'';
    return `<rect class="${cls}" x="${x}" y="${y}" width="${W}" height="${H}"/>${cls==='st'?(s==='E'||s==='W'?`<line class="stl" x1="${tx}" y1="0" x2="${tx}" y2="${ty-gp-6}"/><line class="stl" x1="${tx}" y1="${ty+gp+6}" x2="${tx}" y2="360"/>`:`<line class="stl" x1="0" y1="${ty}" x2="${tx-gp}" y2="${ty}"/><line class="stl" x1="${tx+gp}" y1="${ty}" x2="600" y2="${ty}"/>`):''}<text class="bl" x="${tx}" y="${ty+5}"${rot}>${lab}</text>`};
  const opp={N:'S',S:'N',E:'W',W:'E'},perp={N:'W',S:'W',E:'S',W:'S'};
  let s='<svg viewBox="0 0 600 360" preserveAspectRatio="xMidYMid meet">';
  // neighbours for context
  const nb=[];if(side==='N'||side==='S'){nb.push([R.x-R.w-6,R.y],[R.x+R.w+6,R.y])}else{nb.push([R.x,R.y-R.h-6],[R.x,R.y+R.h+6])}
  if(has('ناصية'))nb.shift();
  nb.forEach(([x,y])=>s+=`<rect class="nb" x="${x}" y="${y}" width="${R.w}" height="${R.h}" rx="4"/>`);
  const fac=has('واجهة_')?(E?{N:'north',S:'south',E:'east'}[side]:{N:'بحري',S:'قبلي',E:'شرقي'}[side]):'';
  s+=band(side,'st',54,fac?(E?`Street · ${fac}-facing front`:`شارع · الواجهة ${fac}`):(E?'Street':'شارع'));
  if(has('ناصية'))s+=band(perp[side],'st',44,E?'Side street':'شارع جانبي');
  if(has('على_حديقة'))s+=band(has('ناصية')?opp[side]:opp[side],'gd',46,E?'Garden':'حديقة');
  if(has('على_فاصل')&&!has('على_حديقة'))s+=band(opp[side],'gd',26,E?'Green divider':'فاصل أخضر');
  if(has('على_ميدان'))s+=`<circle class="sq" cx="${R.x-30}" cy="${side==='N'?R.y-30:R.y+R.h+30}" r="34"/><text class="bl" x="${R.x-30}" y="${(side==='N'?R.y-30:R.y+R.h+30)+5}">${E?'Square':'ميدان'}</text>`;
  s+=`<rect class="pl" x="${R.x}" y="${R.y}" width="${R.w}" height="${R.h}" rx="6" pathLength="200"/>
    <text class="pa" x="${R.x+R.w/2}" y="${R.y+R.h/2+4}">${AG.fmt(X.area)}</text><text class="pu" x="${R.x+R.w/2}" y="${R.y+R.h/2+30}">${E?'m²':'م²'}</text>`;
  s+=`<g class="cmp" transform="translate(548 52)"><circle r="24"/><path d="M0-15 6 4 0 0-6 4z"/><text y="40">${E?'N':'شمال'}</text></g>`;
  return s+'</svg>';
}
function render(){
  const en=AG.lang==='en';
  if(!X){$('#pd').hidden=true;$('#pNone').hidden=false;$('#pCode').textContent=code||'—';return}
  $('#pd').hidden=false;$('#pNone').hidden=true;
  const city=en&&X.city_en?X.city_en:X.city,zone=en&&X.zone_en?X.zone_en:(X.zone||'');
  $('#pMap').classList.remove('sk');$('#pMap').innerHTML=bigMap(X)+`<p class="pm-note">${en?'Illustration based on the plot’s features; street and garden positions are approximate. Not an official map.':'رسم توضيحي حسب مميزات القطعة، ومكان الشوارع والحديقة تقريبي. مش خريطة رسمية.'} <a href="${AG.mapUrl(X)||'maps.html?city='+encodeURIComponent(X.city||'')}">${AG.mapUrl(X)?(en?'See this zone’s map':'شوف خريطة المنطقة'):(en?'See the city maps':'شوف خرايط المدينة')} ${en?'↗':'↖'}</a></p>`;
  $('#pCode').textContent=X.code||'';$('#pPhase').innerHTML=esc(X.phase||'')+(AG.isPremium(X)?` <span class="pc-star">★ ${en?'Prime plot':'قطعة مميزة'}</span>`:'');
  $('#pCity').textContent=city;$('#pZone').textContent=zone;
  $('#pSpecs').innerHTML=`<div><small>${en?'Area':'المساحة'}</small><b>${fmt(X.area)} ${en?'m²':'م²'}</b></div><div><small>${en?'Down payment paid':'المقدم المدفوع'}</small><b>$${fmt(X.down)}</b></div><div><small>${en?'Code':'كود القطعة'}</small><b>${esc(X.code||'—')}</b></div>`;
  const f=String(X.features||'').split(/\s+/).filter(Boolean).map(x=>x.replace(/_/g,' '));
  $('#pFeat').innerHTML=AG.featHTML(f,en);$('#pd').classList.toggle('prem',AG.isPremium(X));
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
