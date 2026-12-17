/* bridge.js — new header/footer + fonts on the existing Phase 11 pages. Loaded by ag-ui.js. */
(function(){
  if(document.getElementById('agb-h'))return;
  var head=document.head;
  var f=document.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600&family=Noto+Kufi+Arabic:wght@600;700;800&family=Manrope:wght@600;700&display=swap';head.appendChild(f);
  var c=document.createElement('link');c.rel='stylesheet';c.href='/assets/bridge.css?v=1';head.appendChild(c);
  try{var t=localStorage.getItem('ag-theme');if(t)document.documentElement.setAttribute('data-theme',t)}catch(e){}
  var path=location.pathname.replace(/\.html$/,'').replace(/\/$/,'');
  var L=[['/plots','اراضي للبيع'],['/offer','اعرض قطعتك'],['/news','الأخبار'],['/beit-al-watan','المرحلة 11'],['/tools','الأدوات'],['/about','عنّي']];
  var P11=['/dashboard','/maps','/sat','/search','/faq'];
  var on=function(h){return h===path||(h==='/beit-al-watan'&&P11.indexOf(path)>-1)?' class="on"':''};
  var links=L.map(function(x){return '<a href="'+x[0]+'"'+on(x[0])+'>'+x[1]+'</a>'}).join('');
  var h=document.createElement('header');h.id='agb-h';
  h.innerHTML='<div class="w"><a class="b" href="/"><img src="/assets/logo-ag.png" alt="AG"><i></i><strong>أحمد جاب الله</strong></a><nav>'+links+'</nav><div class="t"><button type="button" class="th" aria-label="الوضع الداكن / الفاتح"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button><button type="button" class="m" aria-label="القائمة"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div></div>';
  var d=document.createElement('nav');d.id='agb-d';d.innerHTML=links+'<a href="/dashboard">الداشبورد</a><a href="/maps">الخرايط</a><a href="/faq">الأسئلة الشائعة</a>';
  document.body.insertBefore(d,document.body.firstChild);document.body.insertBefore(h,document.body.firstChild);
  h.querySelector('.th').onclick=function(){var r=document.documentElement,n=r.getAttribute('data-theme')==='dark'?'light':'dark';r.setAttribute('data-theme',n);try{localStorage.setItem('ag-theme',n)}catch(e){}};
  h.querySelector('.m').onclick=function(){d.classList.toggle('open')};
  var ft=document.createElement('div');ft.id='agb-f';
  ft.innerHTML='<a href="/">أحمد جاب الله · مستشار عقاري</a> · <a href="/privacy">سياسة الخصوصية</a><br>الموقع مستقل وغير تابع لهيئة المجتمعات العمرانية الجديدة.';
  document.body.appendChild(ft);
})();
