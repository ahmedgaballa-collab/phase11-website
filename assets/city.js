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
let ZF='',SORT='down';
const kD=n=>n>=1000?'$'+(Math.round(n/100)/10).toLocaleString('en-US')+'k':'$'+fmt(n);
const lrow=(l,i)=>AG.lotRow(l,i);
function render(){
  const E=en(),zk=l=>(E&&l.zone_en)||l.zone||(E?'Other zones':'مناطق تانية');
  $('#cN').textContent=LOTS.length;
  const downs=LOTS.map(l=>+l.down).filter(Boolean);$('#cDown').textContent=downs.length?'$'+fmt(Math.min(...downs)):'—';
  let base=LOTS.map((l,i)=>[l,i]).filter(([l])=>!PH||l.phase===PH);
  const zc={};base.forEach(([l])=>{const k=zk(l);zc[k]=(zc[k]||0)+1});
  const zn=Object.keys(zc).sort((a,b)=>zc[b]-zc[a]);if(ZF&&!zc[ZF])ZF='';
  const phases=[...new Set(LOTS.map(l=>l.phase).filter(Boolean))];
  $('#phChips').innerHTML=phases.length>1?[`<button class="fchip${PH?'':' on'}" data-p="">${E?'All phases':'كل المراحل'}</button>`].concat(phases.map(p=>`<button class="fchip${PH===p?' on':''}" data-p="${esc(p)}">${esc(p)}</button>`)).join(''):'';
  $('#zChips').innerHTML=zn.length>1?[`<button class="fchip${ZF?'':' on'}" data-z="">${E?'All zones':'كل المناطق'} <small>${base.length}</small></button>`].concat(zn.map(z=>`<button class="fchip${ZF===z?' on':''}" data-z="${esc(z)}">${esc(z)} <small>${zc[z]}</small></button>`)).join(''):'';
  $('#lTools').hidden=!LOTS.length;
  let list=base.filter(([l])=>!ZF||zk(l)===ZF);
  const S={down:(a,b)=>a[0].down-b[0].down,downd:(a,b)=>b[0].down-a[0].down,area:(a,b)=>a[0].area-b[0].area,aread:(a,b)=>b[0].area-a[0].area,new:(a,b)=>parseInt(String(b[0].code).replace(/\D/g,''))-parseInt(String(a[0].code).replace(/\D/g,''))};
  list.sort(S[SORT]||S.down);
  const g={};list.forEach(x=>{const k=zk(x[0]);(g[k]=g[k]||[]).push(x)});
  const order=Object.keys(g).sort((a,b)=>g[b].length-g[a].length);
  $('#cgroups').innerHTML=order.map(k=>{const arr=g[k],d=arr.map(x=>+x[0].down).filter(Boolean),ar=arr.map(x=>+x[0].area).filter(Boolean);
    const rng=d.length?(Math.min(...d)===Math.max(...d)?kD(Math.min(...d)):`${kD(Math.min(...d))} – ${kD(Math.max(...d))}`):'';
    const arng=ar.length?(Math.min(...ar)===Math.max(...ar)?fmt(Math.min(...ar)):`${fmt(Math.min(...ar))} – ${fmt(Math.max(...ar))}`):'';
    return `<section class="lgroup rv"><div class="lg-h"><div><h3>${esc(k)}</h3><p>${arr.length} ${E?(arr.length>1?'plots':'plot'):(arr.length>2&&arr.length<11?'قطع':'قطعة')}${arng?` · ${E?'Area':'مساحات'} <bdi>${arng}</bdi> ${E?'m²':'م²'}`:''}${rng?` · ${E?'Down':'مقدم'} <bdi>${rng}</bdi>`:''}</p></div>${AG.mapUrl(arr[0][0])?`<a class="lg-more lg-map" href="${AG.mapUrl(arr[0][0])}">${E?'Zone map ↗':'خريطة المنطقة ↖'}</a>`:''}</div>
      <div class="lrows">${arr.map(([l,i])=>lrow(l,i)).join('')}</div></section>`}).join('');
  AG.foldGroups($('#cgroups'));
  $('#cEmpty').hidden=!!LOTS.length;$('#sampleNote').hidden=!SAMPLE||!LOTS.length;
  AG.observe();
}
$('#zChips').addEventListener('click',e=>{const b=e.target.closest('.fchip');if(!b)return;ZF=b.dataset.z;render()});
$('#lSort').addEventListener('change',e=>{SORT=e.target.value;render()});
$('#phChips').addEventListener('click',e=>{const b=e.target.closest('.fchip');if(!b)return;PH=b.dataset.p;render()});
let loaded=false;document.addEventListener('ag:lang',()=>{drawZones();if(loaded)render()});
fetch('maps/zones-lite.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{if(!SHAPES.length&&d[C.ar])SHAPES=d[C.ar];drawZones()}).catch(()=>{});
zonesLoad().then(z=>{ZONES=z;drawZones()});
AG.lots().then(d=>{loaded=true;SAMPLE=d.sample;LOTS=d.lots.filter(l=>l.city===C.ar);render()});
})();
