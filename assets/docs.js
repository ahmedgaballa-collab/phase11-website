(function(){
const {$,$$,esc}=AG;let D=window.DOCS,cat='',q='';
const PH={"11":"المرحلة 11","10c":"10 تكميلي","10":"المرحلة 10","9c":"9 تكميلي","9":"المرحلة 9","8c":"8 تكميلي","8":"المرحلة 8","7c":"7 تكميلي","7":"المرحلة 7","6":"المرحلة 6","5":"المرحلة 5"};
const PHE={"11":"Phase 11","10c":"10 compl.","10":"Phase 10","9c":"9 compl.","9":"Phase 9","8c":"8 compl.","8":"Phase 8","7c":"7 compl.","7":"Phase 7","6":"Phase 6","5":"Phase 5"};
const ico='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>';
const pg=d=>{const m=/booklet-phase-(\d+c?)\.pdf$/.exec(d.file||'');return m?`booklet-phase-${m[1]}.html`:''};
function render(){
  const en=AG.lang==='en',n=s=>String(s||'').toLowerCase();
  $('#dTabs').innerHTML=[['',en?'All':'الكل',en?'All':'الكل']].concat(D.cats).map(c=>`<button class="fchip${cat===c[0]?' on':''}" data-c="${c[0]}">${esc(en?c[2]:c[1])} <small>${c[0]?D.docs.filter(d=>d.cat===c[0]).length:D.docs.length}</small></button>`).join('');
  const L=D.docs.filter(d=>(!cat||d.cat===cat)&&(!q||n(d.ar+' '+d.en+' '+(PH[d.phase]||'')).includes(n(q))));
  $('#dList').innerHTML=L.length?L.map(d=>{const has=d.file||d.link;
    return `<article class="doc"><span class="doc-i">${ico}</span><div class="doc-b"><div class="doc-m">${d.phase?`<span class="pc-ph">${esc(en?PHE[d.phase]:PH[d.phase])}</span>`:''}${d.date?`<span>${esc(d.date)}</span>`:''}${d.file?`<span>PDF${d.pages?` · ${d.pages} ${en?'pages':'صفحة'}`:''}${d.size?` · <bdi>${d.size}</bdi> ${en?'MB':'ميجا'}`:''}</span>`:''}</div><h3>${pg(d)?`<a href="${pg(d)}">${esc(en?d.en:d.ar)}</a>`:esc(en?d.en:d.ar)}</h3>${d.note&&!en?`<p>${esc(d.note)}</p>`:''}</div>
    <div class="doc-a">${pg(d)?`<a class="btn btn-line" href="${pg(d)}">${en?'Summary':'الملخص'}</a>`:''}${d.file?`<a class="btn btn-gold" href="${esc(d.file)}" target="_blank" rel="noopener">${en?'Open':'افتح'}</a><a class="btn btn-line" href="${esc(d.file)}" download>${en?'Download':'تحميل'}</a>`:d.link?`<a class="btn btn-line" href="${esc(d.link)}">${en?'View':'اعرض'}</a>`:`<span class="soon">${en?'Coming soon':'هيترفع قريباً'}</span>`}</div></article>`}).join('')
    :`<div class="empty"><b>${en?'Nothing matches':'مفيش نتايج'}</b>${en?'Try another word.':'جرّب كلمة تانية.'}</div>`;
}
$('#dTabs').addEventListener('click',e=>{const b=e.target.closest('.fchip');if(!b)return;cat=b.dataset.c;render()});
$('#dQ').addEventListener('input',e=>{q=e.target.value.trim();render()});
document.addEventListener('ag:lang',render);render();
fetch('docs/docs.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{D=j;render()}).catch(()=>{});
})();
