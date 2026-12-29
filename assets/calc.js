/* Beit Al Watan installments calculator — terms from each phase's conditions booklet (الاشتراطات المالية، الأراضي السكنية) */
(function(){
const {$,$$,esc}=AG;
const CBE_RATE=21; // سعر الإقراض، البنك المركزي المصري، اجتماع 17 ديسمبر 2026
const FX_NOW=53.85; // سعر الدولار في البنوك، 29 ديسمبر 2026 (الزائر بيعدّله)
const FX0={11:52.1,'10c':47.7,10:49.4}; // جنيه/دولار وقت الطرح: وسيط (سعر المتر بالجنيه ÷ بالدولار) من جدول الأسعار في كراسة كل مرحلة
const ALT2_7={k:"usd",t:"نظام 5 لـ 7 سنين",te:"5 to 7 years",d:"فايدة بمتوسط الشهادات الدولارية في البنوك الحكومية يوم القسط",de:"Average USD certificate rate at state banks on each due date",years:[7,6,5]};
const ALT1_3={k:"cbe",t:"نظام 3 سنين",te:"3 years",d:"السعر بالجنيه والسداد بالدولار بسعر يوم القسط. أول قسط من غير فايدة",de:"Priced in EGP, paid in USD at each due date’s rate. No interest on the first installment"};
const FIX5={k:"fixed",t:"نظام 5 سنين · 3.5%",te:"5 years · 3.5%",d:"5 أقساط سنوية بفايدة 3.5% على الرصيد",de:"5 yearly installments at 3.5% on the balance",n:5,rate:3.5};
const C15={pct:15,base:"total",t:"سداد فوري لكامل ثمن الأرض بالدولار تحويل من الخارج: خصم 15% من الثمن الإجمالي",te:"Full immediate payment in USD from abroad: 15% off the total price"};
const C75={pct:7.5,base:"rest",t:"سداد كامل الثمن بعد المقدم: خصم 7.5% من المبلغ المتبقي",te:"Paying the full balance after the down payment: 7.5% off the remainder"};
const PH=[
 {id:"11",name:"المرحلة 11",en:"Phase 11",plans:[
   {k:"fix11",t:"نظام لحد 7 سنين",te:"Up to 7 years",d:"فايدة ثابتة 4.75% + نصيب المالية + 0.5% على الرصيد",de:"Fixed 4.75% + Finance Ministry share + 0.5% on the balance",years:[7,6,5,4,3],mof:1},
   {k:"cbe",t:"نظام 3 سنين",te:"3 years",d:"السعر بالجنيه والسداد بالدولار بسعر يوم القسط. أول قسط من غير فايدة",de:"Priced in EGP, paid in USD at each due date’s rate. No interest on the first installment"}],
  src:"كراسة شروط المرحلة 11 (يونيو 2026)، الاشتراطات المالية صفحة 9",note:"نصيب وزارة المالية: الكراسة بتقول «النسبة المقررة» من غير رقم، والمراحل اللي قبلها كانت 1%."},
 {id:"10c",name:"المرحلة العاشرة التكميلية",en:"Phase 10 (complementary)",plans:[ALT2_7,ALT1_3],src:"كراسة شروط المرحلة العاشرة التكميلية (سبتمبر 2025)، صفحة 8 في ملف الـPDF"},
 {id:"10",name:"المرحلة العاشرة",en:"Phase 10",plans:[ALT2_7,ALT1_3],src:"كراسة شروط المرحلة العاشرة (يناير 2025)، صفحة 14 في ملف الـPDF"},
 {id:"9c",name:"المرحلة التاسعة التكميلية",en:"Phase 9 (complementary)",plans:[ALT2_7,ALT1_3],cash:C15,src:"كراسة شروط المرحلة التاسعة التكميلية، صفحة 7"},
 {id:"9",name:"المرحلة التاسعة",en:"Phase 9",plans:[ALT2_7,ALT1_3],cash:C15,src:"كراسة شروط المرحلة التاسعة، صفحة 9"},
 {id:"8c",name:"المرحلة الثامنة التكميلية",en:"Phase 8 (complementary)",plans:[ALT2_7,ALT1_3],cash:C15,src:"كراسة شروط الطرح الثامن التكميلي، صفحة 9"},
 {id:"8",name:"المرحلة الثامنة",en:"Phase 8",plans:[FIX5],cash:C75,src:"كراسة شروط الطرح الثامن، صفحة 9"},
 {id:"7c",name:"المرحلة السابعة التكميلية",en:"Phase 7 (complementary)",plans:[FIX5],src:"كراسة شروط المرحلة السابعة التكميلية، صفحة 7"},
 {id:"7",name:"المرحلة السابعة",en:"Phase 7",plans:[FIX5],src:"كراسة شروط المرحلة السابعة، صفحة 8"},
 {id:"6",name:"المرحلة السادسة (القاهرة الجديدة)",en:"Phase 6 (New Cairo)",plans:[{k:"fixed",t:"نظام 5 سنين · فوائد بنكية",te:"5 years · bank interest",d:"الكراسة بتقول «محملة بالفوائد البنكية» من غير ما تحدد النسبة",de:"The booklet says “with bank interest” without a rate",n:5,rate:null}],cash:C75,src:"كراسة شروط المرحلة السادسة، صفحة 6"},
 {id:"5",name:"المرحلة الخامسة",en:"Phase 5",plans:[FIX5],cash:{...C75,t:"سداد كامل المبلغ خلال شهر من فتح باب الحجز: خصم 7.5% من المبلغ المتبقي بعد المقدم",te:"Paying in full within a month of booking opening: 7.5% off the remainder"},src:"كراسة شروط المرحلة الخامسة، الاشتراطات المالية",note:"المقدم 25% متضمن 1% لصالح صندوق الإسكان الاجتماعي."}
];
const AR="٠١٢٣٤٥٦٧٨٩";
const enN=s=>String(s??'').replace(/[٠-٩]/g,d=>AR.indexOf(d)).replace(/[٫]/g,'.');
const num=s=>{const v=parseFloat(enN(s).replace(/[^\d.]/g,''));return isFinite(v)?v:0};
const usd=n=>'⁦$'+Math.round(n).toLocaleString('en-US')+'⁩';
const pct=n=>'⁦'+(Math.round(n*100)/100)+'%⁩';
const E=()=>AG.lang==='en';
const L=(a,e)=>E()?e:a;
let LAST=null;
let S={ph:0,plan:0,mode:'down',years:7,cbe:CBE_RATE,mof:1,usdr:'',r6:'',fx0:{},fx1:FX_NOW,extra:false};

const fx0=()=>{const i=PH[S.ph].id;return S.fx0[i]!=null?S.fx0[i]:(FX0[i]||0)};
const egp=n=>'\u2066'+Math.round(n).toLocaleString('en-US')+'\u2069 '+L('جنيه','EGP');
function drawPhase(){
  $('#kPh').innerHTML=PH.map((p,i)=>`<option value="${i}"${i===S.ph?' selected':''}>${esc(E()?p.en:p.name)}</option>`).join('');
}
function drawPlans(){
  const ph=PH[S.ph],P=ph.plans;
  $('#kPlans').innerHTML=P.map((p,i)=>`<button type="button" class="plan${i===S.plan?' on':''}" data-i="${i}"><b>${esc(L(p.t,p.te))}</b><small>${esc(L(p.d,p.de))}</small></button>`).join('');
  const p=P[S.plan];let h='';
  if(p.years){if(!p.years.includes(S.years))S.years=p.years[0];
    h+=`<div class="fld"><label><span>${L('عدد السنين','Number of years')}</span></label><div class="seg" id="kYr">${p.years.slice().reverse().map(y=>`<button type="button" data-y="${y}" class="${y===S.years?'on':''}">${y}</button>`).join('')}</div></div>`}
  if(p.k==='cbe')h+=`<div class="fld"><label for="kCbe"><span>${L('فايدة البنك المركزي %','CBE rate %')}</span></label><input type="number" id="kCbe" step=".25" value="${S.cbe}"></div>`;
  if(p.k==='cbe'){const f0=fx0();
    h+=`<div class="row2" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div class="fld${f0?'':' need'}"><label for="kFx0"><span>${L('سعر الدولار وقت الطرح','USD rate at launch')}</span></label><input type="number" id="kFx0" style="width:100%;min-width:0" step=".05" min="0" value="${f0||''}" placeholder="?"></div><div class="fld"><label for="kFx1"><span>${L('سعر الدولار يوم القسط','USD rate on due date')}</span></label><input type="number" id="kFx1" style="width:100%;min-width:0" step=".05" min="0" value="${S.fx1}"></div></div>
    <p class="note-line" style="margin:-4px 0 14px">${L('سعر الطرح = سعر المتر بالجنيه ÷ سعره بالدولار في إعلان مرحلتك.','Launch rate = price per metre in EGP ÷ in USD, from your phase’s announcement.')}</p>
    <label class="chk" style="margin-bottom:16px"><input type="checkbox" id="kEx"${S.extra?' checked':''}><span>${L('ضيف 1% للمالية و0.5% إدارية على الفايدة (مكتوبين في الكراسة)','Add 1% Finance Ministry and 0.5% admin to the interest (stated in the booklet)')}</span></label>`}
  if(p.k==='fix11')h+=`<div class="fld"><label for="kMof"><span>${L('نصيب وزارة المالية %','Finance Ministry share %')}</span></label><input type="number" id="kMof" step=".25" value="${S.mof}"></div>`;
  if(p.k==='usd')h+=`<div class="fld need"><label for="kUsd"><span>${L('متوسط فايدة الشهادات الدولارية %','Average USD certificate rate %')}</span><b>${L('اكتب السعر الحالي','Enter today’s rate')}</b></label><input type="number" id="kUsd" step=".25" value="${S.usdr}" placeholder="?"></div>`;
  if(p.k==='fixed'&&p.rate==null)h+=`<div class="fld need"><label for="kR6"><span>${L('نسبة الفايدة %','Interest rate %')}</span><b>${L('من إخطار التخصيص','From your allocation notice')}</b></label><input type="number" id="kR6" step=".25" value="${S.r6}" placeholder="?"></div>`;
  $('#kRates').innerHTML=h;
  const on=(id,f)=>{const el=$('#'+id);if(el)el.addEventListener('input',()=>{f(el.value);calc()})};
  on('kCbe',v=>S.cbe=num(v));on('kFx0',v=>S.fx0[PH[S.ph].id]=num(v));on('kFx1',v=>S.fx1=num(v));{const x=$('#kEx');if(x)x.addEventListener('change',()=>{S.extra=x.checked;calc()})}on('kMof',v=>S.mof=num(v));on('kUsd',v=>S.usdr=v);on('kR6',v=>S.r6=v);
}
function landPrice(){
  if(S.mode==='down')return num($('#kDown').value)/.25;
  if(S.mode==='price')return num($('#kPrice').value);
  return num($('#kArea').value)*num($('#kPpm').value)*(1+num($('#kPrem').value)/100);
}
function planRate(p){
  if(p.k==='fixed')return p.rate!=null?{r:p.rate,parts:[[L('فايدة ثابتة','Fixed'),p.rate]]}:(S.r6===''?null:{r:num(S.r6),parts:[[L('فايدة بنكية','Bank interest'),num(S.r6)]]});
  if(p.k==='fix11')return{r:4.75+S.mof+.5,parts:[[L('عائد ثابت','Fixed return'),4.75],[L('نصيب المالية','Finance Ministry'),S.mof],[L('مصاريف إدارية','Admin'),.5]]};
  if(p.k==='cbe'){if(!(fx0()>0&&S.fx1>0))return null;return S.extra?{r:S.cbe+1.5,parts:[[L('البنك المركزي','CBE'),S.cbe],[L('وزارة المالية','Finance Ministry'),1],[L('مصاريف إدارية','Admin'),.5]]}:{r:S.cbe,parts:[[L('البنك المركزي','CBE'),S.cbe]]}}
  if(p.k==='usd')return S.usdr===''?null:{r:num(S.usdr),parts:[[L('متوسط الشهادات الدولارية','USD certificates avg.'),num(S.usdr)]]};
}
const yrs=k=>E()?(k===1?'1 year':k+' years'):(k===1?'سنة':k===2?'سنتين':k+' سنين');
const dfmt=d=>d.toLocaleDateString(E()?'en-GB':'ar-EG-u-nu-latn',{day:'numeric',month:'long',year:'numeric'});
function addM(d,m){const x=new Date(d);x.setMonth(x.getMonth()+m);return x}

function calc(){
  const ph=PH[S.ph],p=ph.plans[S.plan],P=landPrice();
  const down=P*.25,rest=P-down,fees=P*.015,n=p.n||(p.k==='cbe'?3:S.years),rr=planRate(p),cb3=p.k==='cbe',f=cb3&&rr?fx0()/S.fx1:1,due=rest*f,part=due/n;
  const hv=$('#kHand').value,hand=hv?new Date(hv+'T00:00:00'):null;
  let rows='',cards='',ti=0;
  if(rr&&P>0)for(let k=1;k<=n;k++){
    const bal=part*(n-k+1),it=k===1?0:bal*rr.r/100;ti+=it;
    const when=hand?dfmt(k===1?addM(hand,1):addM(hand,12*(k-1))):(k===1?L('خلال شهر من الاستلام','Within a month of handover'):L(`بعد ${yrs(k-1)} من الاستلام`,`${yrs(k-1)} after handover`));
    cards+=`<div class="ic"><div class="ic-h"><span class="ic-n">${k}</span><span class="ic-w">${when}</span><b>${usd(part+it)}</b></div>${cb3?`<div class="ic-w" style="text-align:end">${egp((part+it)*S.fx1)}</div>`:''}<div class="ic-d"><span>${L('أصل','Principal')}<b>${usd(part)}</b></span><span>${L('فايدة','Interest')}<b>${it?usd(it):'—'}</b></span><span>${L('الرصيد بعده','Balance')}<b>${usd(bal-part)}</b></span></div></div>`;
    rows+=`<tr><td>${k}</td><td>${when}</td><td class="nc">${usd(part)}</td><td class="nc">${it?usd(it):`<span style="color:var(--faint)">${L('من غير فايدة','No interest')}</span>`}</td><td class="nc">${usd(bal-part)}</td><td class="nc"><b>${usd(part+it)}</b>${cb3?`<br><small>${egp((part+it)*S.fx1)}</small>`:''}</td></tr>`;
  }
  const ok=P>0&&rr,total=down+due+ti+fees;
  LAST={ph,p,P,down,rest,fees,n,rr,ti,due,cb3,fx:S.fx1,total,ok:!!(P>0&&rr),hand};
  $('#rTitle').textContent=`${E()?ph.en:ph.name} · ${L(p.t,p.te)}${p.years?' · '+yrs(n):''}`;
  $('#rTotal').innerHTML=ok?usd(total):'—';
  $('#rPrice').innerHTML=P>0?usd(P):'—';$('#rDown').innerHTML=P>0?usd(down):'—';$('#rRest').innerHTML=P>0?usd(due):'—';$('#rInt').innerHTML=ok?usd(ti):'—';
  const T=total||1;$('#sD').style.width=(ok?down/T*100:0)+'%';$('#sP').style.width=(ok?(due+fees)/T*100:0)+'%';$('#sI').style.width=(ok?ti/T*100:0)+'%';
  $('#rMsg').hidden=!!ok;$('#rMsg').textContent=!(P>0)?L('اكتب المقدم المدفوع أو ثمن الأرض علشان يطلع جدول الأقساط.','Enter the down payment or land price to see the schedule.'):(cb3?L('اكتب سعر الدولار وقت الطرح ويوم القسط علشان يطلع الجدول.','Enter the dollar rate at launch and on the due date to see the schedule.'):L('اكتب نسبة الفايدة في الخانة المعلّمة علشان يطلع الجدول.','Enter the interest rate in the highlighted field to see the schedule.'));
  $('#rTable').hidden=!ok;
  if(ok)$('#rows').innerHTML=`<tr class="fee"><td>—</td><td>${L('قبل الاستلام','Before handover')}</td><td colspan="3">${L('مصاريف إدارية 1% + مجلس أمناء المدينة 0.5%','1% admin + 0.5% city trustees')}</td><td class="nc"><b>${usd(fees)}</b></td></tr>${rows}<tr class="tot"><td></td><td>${L('الإجمالي بعد المقدم','Total after down payment')}</td><td class="nc">${usd(due)}</td><td class="nc">${usd(ti)}</td><td></td><td class="nc"><b>${usd(due+ti+fees)}</b></td></tr>`;
  if(ok)$('#rCards').innerHTML=`<div class="ic fee"><div class="ic-h"><span class="ic-n">—</span><span class="ic-w">${L('قبل الاستلام: مصاريف 1% + مجلس أمناء 0.5%','Before handover: 1% admin + 0.5% trustees')}</span><b>${usd(fees)}</b></div></div>${cards}<div class="ic tot"><div class="ic-h"><span class="ic-n">Σ</span><span class="ic-w">${L('الإجمالي بعد المقدم','Total after down payment')}</span><b>${usd(due+ti+fees)}</b></div><div class="ic-d"><span>${L('أصل','Principal')}<b>${usd(due)}</b></span><span>${L('فوايد','Interest')}<b>${usd(ti)}</b></span><span>${L('مصاريف','Fees')}<b>${usd(fees)}</b></span></div></div>`;
  $('#rRate').innerHTML=ok?`${L('الفايدة','Interest')} ${pct(rr.r)} ${L('سنوياً على الرصيد','a year on the balance')} = ${rr.parts.map(x=>`${esc(x[0])} ${pct(x[1])}`).join(' + ')}`:'';
  const c=ph.cash,cb=$('#rCash');cb.hidden=!(c&&P>0);
  if(c&&P>0){const base=c.base==='total'?P:rest,disc=base*c.pct/100,pay=base-disc;
    cb.innerHTML=`<b>${L('خصم السداد الكاش','Cash payment discount')} · ${pct(c.pct)}</b><p>${esc(L(c.t,c.te))}</p><p>${L('الخصم','Discount')}: <strong>${usd(disc)}</strong> · ${L(c.base==='total'?'المطلوب للأرض كاملة':'المطلوب بعد المقدم',c.base==='total'?'Pay for the whole plot':'Pay after down payment')}: <strong>${usd(pay)}</strong>${rr?` · ${L('توفّر عن التقسيط','Saves vs. installments')}: <strong>${usd((c.base==='total'?down:0)+due+ti-pay)}</strong>`:''}</p>`}
  const N=E()?["25% down payment; the rest in equal yearly installments.","The first installment is due within a month of handover with no interest; each one after it carries a year’s interest on the remaining balance.","Before handover you pay 1.5% of the price: 1% admin + 0.5% city trustees."]
    :["المقدم 25% من ثمن الأرض، والباقي على أقساط سنوية متساوية.","أول قسط بيتدفع خلال شهر من استلام الأرض ومن غير فايدة، وكل قسط بعده عليه فايدة سنة على الرصيد المتبقي.","قبل الاستلام بيتدفع 1.5% من ثمن الأرض: 1% مصاريف إدارية + 0.5% مجلس أمناء المدينة."];
  if(p.k==='cbe')N.push(L("نظام 3 سنين: القسط بيتحسب بالجنيه وبيتدفع بالدولار بسعر يوم الاستحقاق، فالرقم بالدولار هنا تقديري. لو الدولار زاد القسط بالدولار بيقل، ولو نزل بيزيد. وفايدة البنك المركزي بتتحسب بسعرها يوم القسط.","3-year system: each installment is calculated in EGP and paid in USD at that day’s rate, so the dollar figures here are estimates. If the dollar rises you pay fewer dollars, and the reverse. The CBE rate is the one on each due date."));
  if(cb3&&!S.extra)N.push(L('الكراسة كاتبة كمان 1% لوزارة المالية و0.5% مصاريف إدارية فوق فايدة البنك المركزي، ومش محسوبين هنا. علّم الخانة اللي فوق لو عايز تضيفهم.','The booklet also states 1% for the Finance Ministry and 0.5% admin on top of the CBE rate. They are not counted here; tick the box above to add them.'));
  if(p.k==='usd')N.push(L("نظام 5 لـ 7 سنين: الفايدة بمتوسط الشهادات الدولارية يوم كل قسط، يعني ممكن تتغير من سنة للتانية.","5–7 year system: interest follows the average USD certificate rate on each due date, so it can change year to year."));
  if(ph.note&&!E())N.push(ph.note);
  N.push(L("التأخير في السداد عليه غرامة بسعر الفايدة، وعدم سداد قسطين متتاليين بيدي الحق في إلغاء التخصيص.","Late payment carries a penalty at the interest rate, and missing two installments in a row allows the allocation to be cancelled."));
  $('#rNotes').innerHTML=N.map(x=>`<li>${esc(x)}</li>`).join('');
  $('#rSrc').textContent=L(`المصدر: ${ph.src}. ده حساب للتوضيح، والمرجع النهائي هو إخطار التخصيص من جهاز المدينة.`,`Source: the phase’s conditions booklet. This is an illustration; your allocation notice from the city authority is final.`);
  {const a=document.createElement('a');a.href='docs/files/booklet-phase-'+ph.id+'.pdf';a.target='_blank';a.rel='noopener';a.className='src-doc';a.textContent=L(' افتح كراسة الشروط ↖',' Open the booklet ↗');$('#rSrc').appendChild(a);}
}

function sheetHTML(){
  const D=LAST,en=E();if(!D||!D.ok)return '';
  const {ph,p,P,down,rest,fees,n,rr,ti,hand,due,cb3,fx,total}=D,part=due/n;
  const plain=v=>'$'+Math.round(v).toLocaleString('en-US');
  let rows='';
  for(let k=1;k<=n;k++){const bal=part*(n-k+1),it=k===1?0:bal*rr.r/100;
    const when=hand?dfmt(k===1?addM(hand,1):addM(hand,12*(k-1))):(k===1?L('خلال شهر من الاستلام','Within a month of handover'):L(`بعد ${yrs(k-1)} من الاستلام`,`${yrs(k-1)} after handover`));
    rows+=`<tr><td>${k}</td><td>${when}</td><td>${plain(part)}</td><td>${it?plain(it):'—'}</td><td>${plain(bal-part)}</td><td><b>${plain(part+it)}</b>${cb3?`<br><small>${egp((part+it)*fx)}</small>`:''}</td></tr>`}
  const cn=($('#kCn').value||'').trim(),cp=($('#kCp').value||'').trim();
  const today=new Date().toLocaleDateString(en?'en-GB':'ar-EG-u-nu-latn',{day:'numeric',month:'long',year:'numeric'});
  const notes=[...$('#rNotes').querySelectorAll('li')].map(li=>`<li>${esc(li.textContent)}</li>`).join('');
  return `<div class="sh" dir="${en?'ltr':'rtl'}">
   <div class="sh-h"><img src="assets/logo-ag.png" alt="AG"><div><b>${L('أحمد جاب الله','Ahmed Gaballah')}</b><span>${L('مستشار عقاري · القاهرة الجديدة','Real Estate Consultant · New Cairo')}</span></div>
     <div class="sh-c"><span dir="ltr">01009566779</span><span dir="ltr">www.ahmedgaballah.net</span></div></div>
   <div class="sh-t"><h1>${L('جدول أقساط','Installment schedule')} · ${esc(en?ph.en:ph.name)}</h1><span>${esc(L(p.t,p.te))}${p.years?' · '+yrs(n):''} · ${today}</span></div>
   ${cn||cp?`<div class="sh-cl">${cn?`<span>${L('العميل','Client')}: <b>${esc(cn)}</b></span>`:''}${cp?`<span>${L('القطعة','Plot')}: <b>${esc(cp)}</b></span>`:''}</div>`:''}
   <div class="sh-k"><div class="m"><small>${L('الإجمالي بالفوايد والمصاريف','Total incl. interest & fees')}</small><b>${plain(total)}</b></div><div><small>${L('ثمن الأرض','Land price')}</small><b>${plain(P)}</b></div><div><small>${L('المقدم 25%','25% down')}</small><b>${plain(down)}</b></div><div><small>${L('على أقساط','On installments')}</small><b>${plain(due)}</b></div><div><small>${L('إجمالي الفوايد','Total interest')}</small><b>${plain(ti)}</b></div></div>
   <table class="sh-tb"><thead><tr><th>#</th><th>${L('الموعد','Due')}</th><th>${L('أصل القسط','Principal')}</th><th>${L('الفايدة','Interest')}</th><th>${L('الرصيد بعده','Balance')}</th><th>${L('المطلوب','Amount due')}</th></tr></thead>
   <tbody><tr class="f"><td>—</td><td>${L('قبل الاستلام','Before handover')}</td><td colspan="3">${L('مصاريف إدارية 1% + مجلس أمناء المدينة 0.5%','1% admin + 0.5% city trustees')}</td><td><b>${plain(fees)}</b></td></tr>${rows}
   <tr class="t"><td></td><td>${L('الإجمالي بعد المقدم','Total after down payment')}</td><td>${plain(due)}</td><td>${plain(ti)}</td><td></td><td><b>${plain(due+ti+fees)}</b></td></tr></tbody></table>
   <p class="sh-r">${$('#rRate').textContent}</p>
   <h3>${L('شروط السداد','Payment terms')}</h3><ul>${notes}</ul>
   <div class="sh-f"><span>${esc($('#rSrc').firstChild?$('#rSrc').firstChild.textContent:'')}</span><span>${L('الموقع مستقل وغير تابع لهيئة المجتمعات العمرانية الجديدة.','Independent site, not affiliated with the New Urban Communities Authority.')}</span></div>
  </div>`;
}
function exportPDF(){
  calc();const h=sheetHTML();
  if(!h){$('#rMsg').hidden=false;return}
  let sh=document.getElementById('sheet');if(!sh){sh=document.createElement('div');sh.id='sheet';document.body.appendChild(sh)}
  sh.innerHTML=h;const t=document.title;
  document.title=L('جدول أقساط','Installments')+' - '+(($('#kCn').value||'').trim()||(E()?PH[S.ph].en:PH[S.ph].name))+' - ahmedgaballah.net';
  const img=sh.querySelector('img');const go=()=>{window.print();setTimeout(()=>{document.title=t},500)};
  if(img&&!img.complete){img.onload=go;img.onerror=go}else go();
}
$('#kPdf').addEventListener('click',exportPDF);
function all(){drawPhase();drawPlans();calc()}
$('#kPh').addEventListener('change',e=>{S.ph=+e.target.value;S.plan=0;drawPlans();calc()});
$('#kPlans').addEventListener('click',e=>{const b=e.target.closest('.plan');if(!b)return;S.plan=+b.dataset.i;drawPlans();calc()});
$('#kRates').addEventListener('click',e=>{const b=e.target.closest('#kYr button');if(!b)return;S.years=+b.dataset.y;drawPlans();calc()});
$('#kMode').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S.mode=b.dataset.m;$$('#kMode button').forEach(x=>x.classList.toggle('on',x===b));
  $('#mDown').hidden=S.mode!=='down';$('#mPrice').hidden=S.mode!=='price';$('#mArea').hidden=S.mode!=='area';calc()});
['kDown','kPrice','kArea','kPpm','kPrem','kHand','kCn','kCp'].forEach(id=>$('#'+id).addEventListener('input',calc));
$('#kReset').addEventListener('click',()=>{S={ph:0,plan:0,mode:'down',years:7,cbe:CBE_RATE,mof:1,usdr:'',r6:'',fx0:{},fx1:FX_NOW,extra:false};$('#kDown').value=25000;$('#kPrice').value='';$('#kArea').value='';$('#kPpm').value='';$('#kPrem').value=0;$('#kHand').value='';
  $$('#kMode button').forEach((x,i)=>x.classList.toggle('on',i===0));$('#mDown').hidden=false;$('#mPrice').hidden=true;$('#mArea').hidden=true;all()});
document.addEventListener('ag:lang',all);
all();
})();
