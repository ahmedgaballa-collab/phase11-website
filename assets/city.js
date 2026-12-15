(function(){
const {$,esc,fmt}=AG;const C=window.CITY;const API='https://data.ahmedgaballah.net/rest/v1/';
let LOTS=[],SAMPLE=false,PH='',ZONES=null,LIVE=false;
const en=()=>AG.lang==='en';
function zonesLoad(){
  return fetch(API+'v_stats_by_zone?select=project,zone_name,total_plots,booked&city=eq.'+encodeURIComponent(C.ar),{cache:'no-store'}).then(r=>{if(!r.ok)throw 0;return r.json()})
   .then(a=>{LIVE=true;return a.map(z=>[z.zone_name&&z.zone_name!==z.project?z.project+' - '+z.zone_name:(z.zone_name||z.project),+z.booked,+z.total_plots])})
   .catch(()=>window.ZSNAP||[]);
}
let SHAPES=(window.ZSHAPES||[]);
const nk=s=>String(s||'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^؀-ۿa-z0-9]/gi,'');
function drawShapes(){
  const box=$('#zshapes');if(!SHAPES.length||!ZONES){box.hidden=true;return false}
  box.hidden=false;
  box.innerHTML=SHAPES.map((sh,i)=>{const [name,w,h,pts]=sh,z=ZONES.find(z=>nk(z[0])===nk(name))||ZONES.find(z=>nk(z[0]).includes(nk(name))||nk(name).includes(nk(z[0])))||[name,0,0];
    const f=z[2]?z[1]/z[2]:0,id='zs'+i;
    return `<figure class="zc" style="--f:${(f*100).toFixed(0)}%;--d:${(i*.07).toFixed(2)}s"><svg viewBox="-3 -3 106 106"><defs><clipPath id="${id}"><polygon points="${pts}"/></clipPath></defs><polygon class="zb" points="${pts}"/><g clip-path="url(#${id})"><rect class="zf" x="-5" y="0" width="115" height="110"/></g><polygon class="zo" points="${pts}"/></svg>
      <figcaption><b>${esc(name)}</b><span>${f>=1?(en()?'Sold out':'خلصت'):Math.round(f*100)+'%'} · ${fmt(z[1])}/${fmt(z[2])}</span></figcaption></figure>`}).join('');
  requestAnimationFrame(()=>box.classList.add('on'));return true;
}
function drawZones(){
  if(!ZONES)return;
  const tot=ZONES.reduce((s,z)=>s+(z[2]||0),0),bk=ZONES.reduce((s,z)=>s+(z[1]||0),0);
  $('#cPct').textContent=tot?Math.round(bk/tot*100)+'%':'—';
  const sh=drawShapes();$('#zlist').hidden=sh;
  if(!ZONES.length){$('#zlist').innerHTML=`<p class="note-line">${en()?'Zone figures show on the live site.':'أرقام المناطق بتظهر على الموقع نفسه.'}</p>`;$('#zNote').textContent='';return}
  $('#zlist').innerHTML=[...ZONES].sort((a,b)=>b[2]-a[2]).map((z,i)=>{const f=z[2]?z[1]/z[2]:0;
    return `<div class="zr" style="--f:${(f*100).toFixed(1)}%;--d:${(i*.06).toFixed(2)}s"><div class="zr-t"><span>${esc(z[0])}</span><b>${f>=1?(en()?'Sold out':'خلصت'):Math.round(f*100)+'%'}</b></div><div class="zr-b"><i></i></div><small>${en()?'Booked':'اتحجز'} ${fmt(z[1])} ${en()?'of':'من'} ${fmt(z[2])}</small></div>`}).join('');
  $('#zNote').textContent=LIVE?(en()?'Live from the platform.':'محدّث تلقائياً من المنصة.'):(en()?'As of 14 December 2026.':'لحد 14 ديسمبر 2026.');
  requestAnimationFrame(()=>$('#zlist').classList.add('on'));
}
function render(){
  const list=LOTS.map((l,i)=>[l,i]).filter(([l])=>!PH||l.phase===PH);
  $('#cN').textContent=LOTS.length;
  const downs=LOTS.map(l=>+l.down).filter(Boolean);$('#cDown').textContent=downs.length?'$'+fmt(Math.min(...downs)):'—';
  const phases=[...new Set(LOTS.map(l=>l.phase).filter(Boolean))];
  $('#phChips').innerHTML=phases.length>1?[`<button class="fchip${PH?'':' on'}" data-p="">${en()?'All phases':'كل المراحل'}</button>`].concat(phases.map(p=>`<button class="fchip${PH===p?' on':''}" data-p="${esc(p)}">${esc(p)}</button>`)).join(''):'';
  const g={};list.forEach(([l,i])=>{const k=(en()&&l.zone_en)||l.zone||(en()?'Other zones':'مناطق تانية');(g[k]=g[k]||[]).push([l,i])});
  $('#cgroups').innerHTML=Object.entries(g).map(([k,arr])=>`<div class="zgroup"><h3 class="zg-h"><span>${esc(k)}</span><small>${arr.length} ${en()?(arr.length>1?'plots':'plot'):(arr.length>2&&arr.length<11?'قطع':'قطعة')}</small></h3><div class="grid3">${arr.map(([l,i],n)=>AG.lotCard(l,n).replace('data-i="'+n+'"','data-i="'+i+'"')).join('')}</div></div>`).join('');
  $('#cEmpty').hidden=!!LOTS.length;$('#sampleNote').hidden=!SAMPLE||!LOTS.length;
  AG.tilt();AG.observe();
}
$('#phChips').addEventListener('click',e=>{const b=e.target.closest('.fchip');if(!b)return;PH=b.dataset.p;render()});
$('#cgroups').addEventListener('click',e=>{const c=e.target.closest('.plot');if(!c)return;const x=LOTS[+c.dataset.i];location.href='plot.html?c='+encodeURIComponent(x.code||'')});
let loaded=false;document.addEventListener('ag:lang',()=>{drawZones();if(loaded)render()});
fetch('maps/zones-lite.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{if(!SHAPES.length&&d[C.ar])SHAPES=d[C.ar];drawZones()}).catch(()=>{});
zonesLoad().then(z=>{ZONES=z;drawZones()});
AG.lots().then(d=>{loaded=true;SAMPLE=d.sample;LOTS=d.lots.filter(l=>l.city===C.ar);render()});
})();
