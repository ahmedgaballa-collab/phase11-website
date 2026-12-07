/* ag-assist.js — the site's helper (2026-12-02). No AI: it answers from the site's
   FAQ and from the live plots data, and sends serious requests to Ahmed on Telegram.
   Loaded by ag-ui.js only when someone opens it. */
(function () {
  if (window.AGAssist) return;
  var API = "https://data.ahmedgaballah.net/rest/v1/";
  var KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im11cG1rZWN4Z25pY2ttYmR2bG5vIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk5OTY3NTAsImV4cCI6MjEwNTU3Mjc1MH0.Y5fHBT7cRfYB-CG2v674l_FH7kYs7ZQjE5bd5bQ0AzI";
  var H = { apikey: KEY, Authorization: "Bearer " + KEY };

  /* ---------------- the FAQ: [question, answer (html), extra words people use, new?] ---------------- */
  var FAQ = [
    ["مسلسلي هييجي دوره إمتى؟", "بعد كل يوم تخصيص الهيئة بتنزل تنويه فيه آخر مسلسل خلص، والمسلسل اللي هيتفتح لحده التخصيص الجاي وميعاده. عدد المسلسلات بيتغير من يوم ليوم، والتخصيص بيبدأ الساعة 10 الصبح. اكتب رقم مسلسلك في <a href=\"/faq.html#calc\">حاسبة المسلسل</a> وهتقولك يومك المتوقع من آخر تنويه.<span class=\"aga-serial\"></span>", "مسلسل دوري دور ترتيب امتي امتى ميعاد هيجي يجي رقمي"],
    ["إزاي أعرف إن الفلوس نزلت في حسابي؟", "ادخل على قائمة الطلبات، وبعدين طلب الحجز اللي فيه الكود اللي حوّلت عليه التنشيطة. هتلاقي خانة المبلغ المدفوع اتغيرت من صفر لمبلغ الحوالة بتاعتك.", "فلوس نزلت وصلت حواله تحويل تنشيطه حساب المبلغ رصيد"],
    ["لو جه دوري ومحجزتش، بيحصل إيه؟", "فلوسك بتفضل في الحساب زي ما هي، وتقدر تحجز بيها قطعة في أي وقت بعد كده.", "محجزتش ملحقتش فاتني فاتتني دوري ضاع"],
    ["لو القطعة اللي عايزها اتحجزت قبلي؟", "لما ييجي ترتيبك، تقدر تختار قطعة تانية بنفس المقدم أو أقل. وعشان كده جهّز أكتر من اختيار قبل يوم دورك.", "اتحجزت قبلي سبقني راحت خدها"],
    ["ينفع أحجز أكتر من قطعة؟", "ينفع، لو فضلت قطع متاحة بعد ما تسجيل المسلسلات يخلص. بيبقى فيه لفة أولى ولفة تانية للقطع اللي تبقى، وده حسب أولوية وصول التحويلات.", "اكتر قطعتين تانيه اتنين لفه"],
    ["في مرحلة تكميلية للمرحلة 11؟", "لأ، الهيئة نوّهت إن مفيش تكميلية للمرحلة 11.", "تكميليه تكميلي جديده 12"],
    ["ينفع أحوّل فلوس دلوقتي؟", "لأ، فترة التحويلات خلصت.", "احول اتحول تحويل لسه ادفع"],
    ["ينفع أعدّل الحجز أو ألغيه؟", "مفيش تعديل في أي حجز بعد ما يتأكد على الموقع. ولو طلبت إلغاء التخصيص قبل استلام الأرض، بيتخصم 1% مصاريف إدارية + 0.5% مجلس أمناء من إجمالي ثمن الأرض، والهيئة بتسوّي أي متأخرات عليك وبترجعلك الصافي. ولو الإلغاء بعد الاستلام، بيتخصم كمان مقابل إشغال 0.5% من ثمن الأرض عن كل سنة.", "الغي الغاء الغيه اعدل تعديل اغير استرد ارجع فلوسي"],
    ["نظام السداد إيه؟", "مقدم 25% من قيمة الأرض، والباقي بواحد من بديلين:<br>• <b>البديل الأول:</b> 3 أقساط سنوية متساوية. السعر بالجنيه والسداد بالدولار بسعر يوم القسط، بفايدة البنك المركزي المعلنة + النسبة المقررة لوزارة المالية + 0.5% مصاريف إدارية.<br>• <b>البديل التاني:</b> السعر بيتثبت بالدولار وقت الطرح، والباقي على 7 سنين بحد أقصى، بعائد ثابت 4.75% + النسبة المقررة لوزارة المالية + 0.5% مصاريف إدارية.<br>وأول قسط بيتدفع خلال شهر من استلام الأرض.", "سداد قسط اقساط تقسيط فايده فوايد بديل سنين سنه 7 10 نظام"],
    ["ينفع أدفع كاش من غير فوايد؟", "أيوه، ينفع تكيّش الأرض وتدفع باقي ثمنها من غير فوايد.", "كاش تكييش اكيش واحده"],
    ["القطعة الناصية سعرها بيفرق؟", "أيوه. القطعة الناصية عليها 5% زيادة، والقطعة اللي على حديقة أو منطقة مفتوحة 5%، واللي على النيل أو البحر مباشرة 15%.", "ناصيه حديقه زياده تميز نيل بحر"],
    ["بعد الحجز بيحصل إيه؟ ومحتاج ورق؟", "مفيش ورق مطلوب بعد الحجز. بتستنى استلام القطعة. الاستلام بيبقى حسب برنامج تسليم الهيئة بتعلنه، وبعد توفير المرافق (طريق ممهد ومصدر مياه). وقبل الاستلام بتختار بديل السداد وتوقّع في جهاز المدينة، وبتدفع 1% مصاريف إدارية + 0.5% مجلس أمناء من إجمالي ثمن الأرض.", "بعد الحجز ورق اوراق استلام تسليم مرافق جهاز"],
    ["ينفع حد يخلّص الإجراءات بتوكيل؟", "أيوه. الاستلام والإجراءات ينفع يعملها وكيلك الرسمي، بس التوكيل لازم يكون خاص ومحدد الغرض، أو عام رسمي مخصص.", "توكيل وكيل بره مسافر برا الخارج اخويا بدالي"],
    ["كام وحدة سكنية مسموح أبنيها في القطعة؟", "في كل المدن ما عدا العلمين الجديدة، الحد الأقصى في الدور الواحد حسب مساحة القطعة: لحد 550 م² وحدتين، من 551 لـ 750 م² 3 وحدات، من 751 لـ 950 م² 4 وحدات، و951 م² وأكتر 5 وحدات، بشرط إن الوحدة متقلش عن 100 م².", "وحده وحدات شقه شقق"],
    ["عايز أبيع قطعتي، أعمل إيه؟", "تقدر تعرض قطعتك على أحمد بسرية، من أي مرحلة: بتكتب بيانات القطعة والأوفر ورقمك، وهو بيكلمك على الخاص. رقمك وقطعتك مش بيتنشروا. <a href=\"/offer.html\">اعرض قطعتك ←</a>", "ابيع بيع اوفر اتنازل تنازل قطعتي ارضي"],
    ["قدامي قد إيه أبني؟", "قدامك 5 سنين من تاريخ الاستلام تطلّع فيها الترخيص وتخلّص البناء، والبناء لازم يلتزم بالنموذج المعماري الموحد للواجهات اللي بيسلّمه جهاز المدينة، وللسكن بس.", "ابني بناء مده ترخيص"],
    // new (2026-12-02) — written from the booklet / the site, reviewed by Ahmed
    ["الموقع ده تبع الهيئة؟", "لأ، الموقع ده مش تابع للهيئة. ده موقع مستقل من أحمد جاب الله، هدفه بس يساعد الحاجزين يتابعوا الحجوزات ويختاروا قطعتهم. والحجز نفسه بيتم على موقع الهيئة الرسمي بس.", "تبع الهيئه رسمي حكومي الموقع ده تابع", 1],
    ["الأرقام اللي على الموقع بتتحدث كل قد إيه؟", "أول بأول، وأغلب المناطق بتتحدث كل كام دقيقة. وفي صفحة الحجوزات مكتوب «آخر تحديث» علشان تعرف البيانات جديدة ولا لأ.", "تحديث بتتحدث دقيقه اخر جديده مظبوطه", 1],
    ["القطعة المحجوزة ممكن ترجع تتاح؟", "أحيانًا، لما حجز يتلغي أو الهيئة ترجّع قطع للطرح. الموقع بيعرضها أول ما ترجع، وتقدر تتابع الجديد أول بأول على قناة التليجرام.", "ترجع تتاح اتلغت ملغيه رجعت", 1],
    ["إيه المصاريف اللي بدفعها غير تمن الأرض؟", "قبل الاستلام بتدفع 1% مصاريف إدارية + 0.5% مجلس أمناء من إجمالي ثمن الأرض. ولو القطعة ناصية أو على حديقة عليها 5% زيادة، واللي على النيل أو البحر مباشرة 15%.", "مصاريف رسوم اداريه امناء زياده", 1],
    ["الفرق بين البديل الأول والتاني إيه؟", "• <b>البديل الأول:</b> الباقي على 3 أقساط سنوية بس، وسعره بالجنيه بيتدفع بالدولار بسعر يوم القسط، والفايدة مرتبطة بفايدة البنك المركزي.<br>• <b>البديل التاني:</b> السعر متثبت بالدولار، والباقي لحد 7 سنين بعائد ثابت 4.75% + نسبة وزارة المالية + 0.5%.<br>الاختيار بيتم قبل الاستلام في جهاز المدينة.", "فرق بديل الاول التاني انهي احسن", 1],
    ["أشوف مكان القطعة على الخريطة إزاي؟", "من صفحة <a href=\"/maps\">الخرائط</a> تلاقي خريطة كل منطقة بأرقام القطع، ومن <a href=\"/sat\">القمر الصناعي</a> تشوف المنطقة على الطبيعة.", "خريطه خرايط مكان موقع قمر صناعي فين", 1],
    ["أتابع الحجوزات أول بأول إزاي؟", "كل قطعة بتتحجز بتنزل في نفس اللحظة تقريبًا على <a href=\"https://t.me/BEITALWATANAG\" target=\"_blank\" rel=\"noopener\">قناة التليجرام</a>، وملخص اليوم بينزل كل يوم تخصيص بالليل بعد ما اليوم يخلص.", "تليجرام قناه اتابع متابعه اول باول", 1],
    ["ينفع أشتري قطعة بأوفر من حد حاجز؟", "أيوه، فيه ملاك بيعرضوا قطعهم بأوفر في مراحل مختلفة. أحمد بيعرض عليك اللي يناسب ميزانيتك، من غير ما يقولك بيانات المالك غير لما تتفق. دوس «🏷️ قطع للبيع بأوفر».", "اشتري اوفر حاجز تنازل اعاده بيع", 1]
  ];

  var SPECS = {
    "حدائق العاشر": ["غرب الحي 28 (مناطق 1 لـ 5): بنائية 50% · أرضي + 3 أدوار · ردود 3م أمامي، 4م خلفي، 3م جانبي", "قرية المعرفة (A-B-C): بنائية 50% · أرضي + 3 أدوار · ردود 3م أمامي، 5م خلفي، 3م جانبي"],
    "أكتوبر الجديدة": ["عمراني 2 (جنوب طريق الواحات): بنائية 50% · أرضي + 3 أدوار · ردود 3م أمامي، 5م خلفي، 3م جانبي", "الأب تاون (المجاورة التاسعة منطقة 2): بنائية 45% · أرضي + دورين · ردود 3م أمامي، 4م خلفي، 3م جانبي"],
    "السادات": ["المحور المركزي التاني، الحي المتميز، والحي الرابع (حي الزهور): بنائية 50% · أرضي + 3 أدوار · ردود 3م أمامي، 5م خلفي، 3م جانبي"],
    "سفنكس الجديدة": ["شمال السليمانية 145 فدان، والحي الأول: بنائية 50% · أرضي + دورين · ردود 3م أمامي، 5م خلفي، 3م جانبي"],
    "أخميم الجديدة": ["وحدة الجوار السادسة عشر: بنائية 50% · أرضي + 3 أدوار · ردود 2.5م أمامي، 4م خلفي، 3م جانبي", "المجاورتين 19-20: بنائية 50% · أرضي + 3 أدوار · ردود 3م أمامي، 4م خلفي، 3م جانبي"],
    "سوهاج الجديدة": ["التوسعات الجنوبية (الحي الثامن)، ومنطقة 127 فدان: بنائية 50% · أرضي + 5 أدوار · ردود 3م أمامي، 5م خلفي، 3م جانبي"],
    "أسيوط الجديدة": ["الحي الخامس المجاورة الرابعة: بنائية 50% · أرضي + 3 أدوار", "الإسكان المتميز 230 فدان: بنائية 50% · أرضي + 3 أدوار", "الحي السادس: بنائية 50% · أرضي + 4 أدوار"],
    "الشروق": ["زهرة الشروق (جنيفة): بنائية 50% · أرضي + 6 أدوار · ردود 3م أمامي، 5م خلفي، 3م جانبي"]
  };

  /* ---------------- helpers ---------------- */
  var fmt = function (n) { return Number(n || 0).toLocaleString("en-US", { maximumFractionDigits: 0 }); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var norm = function (s) { return String(s).replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }).replace(/[؟?!.,،:()]/g, " ").toLowerCase(); };
  var STOP = {}; "في من على عن ده دي دا انا انت هو هي ايه اي ازاي لو و او يا مع كده بتاع بتاعي اللي الي ال هل عايز عاوز ممكن ينفع اعرف حضرتك لو سمحت".split(" ").forEach(function (w) { STOP[w] = 1; });
  var toks = function (s) { return norm(s).split(/\s+/).map(function (w) { return w.replace(/^(وال|بال|لل|ال|و|ب|ف)(?=..)/, ""); }).filter(function (w) { return w.length > 1 && !STOP[w]; }); };
  var INDEX = FAQ.map(function (f) { var o = {}; toks(f[0] + " " + f[2]).forEach(function (w) { o[w] = 1; }); return o; });
  function search(text) {
    var t = toks(text);
    return INDEX.map(function (set, i) {
      var s = 0, keys = Object.keys(set);
      t.forEach(function (w) { if (set[w]) s += 2; else if (keys.some(function (x) { return x.length > 3 && w.length > 2 && (x.indexOf(w) === 0 || w.indexOf(x) === 0); })) s += 1; });
      return [s, i];
    }).sort(function (a, b) { return b[0] - a[0]; });
  }
  function get(path) {
    return fetch(API + path, { headers: H, cache: "no-store" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }
  // the server hands out at most 1,000 rows per call, so read big lists page by page
  function getAll(path, off, acc) {
    off = off || 0; acc = acc || [];
    return get(path + "&order=id&limit=1000&offset=" + off).then(function (rows) {
      acc = acc.concat(rows);
      return rows.length === 1000 && off < 20000 ? getAll(path, off + 1000, acc) : acc;
    });
  }
  function rpc(name, body) {
    return fetch(API + "rpc/" + name, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw new Error(j.error || r.status); return j; }); });
  }

  /* ---------------- UI ---------------- */
  var css = document.createElement("style");
  css.textContent =
    ".aga{position:fixed;bottom:86px;left:18px;z-index:60;width:390px;max-width:calc(100vw - 24px);height:min(640px,calc(100vh - 110px));background:#fff;color:#0B1F3F;border:1px solid #E3E8EF;border-radius:20px;box-shadow:0 24px 60px -18px rgba(11,31,63,.45);display:none;flex-direction:column;overflow:hidden;font-family:Tajawal,system-ui,sans-serif;font-size:15px;line-height:1.6;direction:rtl;text-align:right}" +
    ".aga.on{display:flex}" +
    ".aga *{box-sizing:border-box}" +
    ".aga-hd{display:flex;align-items:center;gap:10px;padding:11px 14px;background:#0B1F3F;color:#fff}" +
    ".aga-av{width:36px;height:36px;border-radius:11px;background:#13284d;border:1px solid #2a4170;display:grid;place-items:center;font-weight:900;color:#E8CC85;flex:none;font-size:14px}" +
    ".aga-hd b{display:block;font-size:15px}.aga-hd small{display:block;font-size:11.5px;color:#b9c6de}" +
    ".aga-x{margin-inline-start:auto;background:none;border:0;color:#fff;font-size:24px;cursor:pointer;line-height:1}" +
    ".aga-ms{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:9px;background:#F8FAFC}" +
    ".aga-m{max-width:92%;padding:9px 12px;border-radius:15px;font-size:14.5px;overflow-wrap:anywhere}" +
    ".aga-m.b{background:#fff;border:1px solid #E3E8EF;border-bottom-right-radius:4px;align-self:flex-start}" +
    ".aga-m.u{background:#0B1F3F;color:#fff;border-bottom-left-radius:4px;align-self:flex-end}" +
    ".aga-m a{color:#8F6E1F;font-weight:800}" +
    ".aga-m table{width:100%;border-collapse:collapse;margin:6px 0;font-size:13.5px}" +
    ".aga-m td{padding:4px 2px;border-bottom:1px dashed #E3E8EF;vertical-align:top}" +
    ".aga-m td.n{text-align:left;font-weight:800;white-space:nowrap}" +
    ".aga-q{font-weight:900;color:#B8912F;margin-bottom:3px}" +
    ".aga-src{display:block;margin-top:6px;font-size:11.5px;color:#7D889C}" +
    ".aga-p{border:1px solid #E3E8EF;border-radius:12px;padding:8px 10px;margin:6px 0;background:#F8FAFC}" +
    ".aga-p b{color:#0B1F3F}.aga-p small{color:#4A5873}" +
    ".aga-ok{color:#1F8A4C;font-weight:900}.aga-no{color:#A23B3B;font-weight:900}" +
    ".aga-o{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}" +
    ".aga-o button{border:1px solid #E3E8EF;background:#F8FAFC;color:#0B1F3F;border-radius:999px;padding:6px 12px;font:inherit;font-size:13px;font-weight:700;cursor:pointer}" +
    ".aga-o button:hover{border-color:#B8912F;background:#F7F0DE}" +
    ".aga-o button.k{background:#F7F0DE;border-color:#e8d9ac}" +
    ".aga-t{align-self:flex-start;background:#fff;border:1px solid #E3E8EF;border-radius:15px;padding:10px 14px;display:flex;gap:4px}" +
    ".aga-t i{width:7px;height:7px;border-radius:50%;background:#7D889C;animation:agat 1s infinite}.aga-t i:nth-child(2){animation-delay:.15s}.aga-t i:nth-child(3){animation-delay:.3s}" +
    "@keyframes agat{0%,60%,100%{opacity:.3}30%{opacity:1}}" +
    ".aga-in{display:flex;gap:8px;padding:9px 12px 10px;border-top:1px solid #E3E8EF;background:#fff}" +
    ".aga-in input{flex:1;min-width:0;height:44px;border:1px solid #E3E8EF;border-radius:12px;padding:0 12px;font:inherit;font-size:16px;background:#F8FAFC;color:#0B1F3F}" +
    ".aga-in button{width:44px;height:44px;border:0;border-radius:12px;background:#0B1F3F;color:#fff;font-size:18px;cursor:pointer;flex:none}" +
    ".aga-ft{font-size:11px;color:#7D889C;text-align:center;padding:0 12px 8px;background:#fff}" +
    ".aga-f{background:#E6F4EC;border:1px solid #bfe3cc;border-radius:12px;padding:9px;margin-top:8px;display:grid;gap:6px}" +
    ".aga-f input{height:40px;border:1px solid #cfe7d8;border-radius:10px;padding:0 10px;font:inherit;font-size:16px;background:#fff;color:#0B1F3F}" +
    ".aga-f button{height:40px;border:0;border-radius:10px;background:#1F8A4C;color:#fff;font:inherit;font-weight:800;cursor:pointer}" +
    ".aga-f .e{color:#A23B3B;font-size:13px;font-weight:700}" +
    "@media (max-width:560px){.aga{left:6px;right:6px;width:auto;max-width:none;bottom:78px;height:calc(100vh - 92px);height:calc(100dvh - 92px)}}";
  document.head.appendChild(css);

  var box = document.createElement("section");
  box.className = "aga";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-label", "مساعد أحمد جاب الله");
  box.innerHTML = '<div class="aga-hd"><div class="aga-av">AG</div><div><b>مساعد أحمد جاب الله</b><small>بيرد من بيانات الموقع الحية والأسئلة الشائعة</small></div><button class="aga-x" aria-label="إغلاق">×</button></div>' +
    '<div class="aga-ms"></div>' +
    '<div class="aga-in"><input placeholder="اكتب سؤالك هنا…" autocomplete="off" enterkeyhint="send" maxlength="300"><button aria-label="إرسال">➤</button></div>' +
    '<div class="aga-ft">إجابات عامة للمساعدة · الموقع مش تابع للهيئة · للتواصل مع أحمد دوس «📞 كلم أحمد»</div>';
  document.body.appendChild(box);
  var ms = box.querySelector(".aga-ms"), inp = box.querySelector(".aga-in input");

  function add(cls, html) { var d = document.createElement("div"); d.className = "aga-m " + cls; d.innerHTML = html; ms.appendChild(d); ms.scrollTop = ms.scrollHeight; return d; }
  function me(t) { add("u", esc(t)); HIST.push(t); }
  function opts(d, list) {
    if (!list || !list.length) return;
    var o = document.createElement("div"); o.className = "aga-o";
    list.forEach(function (x) { var b = document.createElement("button"); b.type = "button"; b.textContent = x[0]; if (x[2]) b.className = "k"; b.onclick = x[1]; o.appendChild(b); });
    d.appendChild(o); ms.scrollTop = ms.scrollHeight;
  }
  // the latest serial announcement, read live (2026-12-07): "التخصيص الجاي/النهارده من مسلسل X لـ Y" or "التسجيل وصل لحد مسلسل X"
  var SER = null;
  function serialLine() {
    if (SER) return Promise.resolve(SER);
    return get("nuca_news?select=title,summary,body,news_date&order=nid.desc&limit=6").then(function (rows) {
      var dg = function (s) { return String(s || "").replace(/[٠-٩]/g, function (c) { return "٠١٢٣٤٥٦٧٨٩".indexOf(c); }); };
      for (var k = 0; k < rows.length; k++) {
        var r = rows[k], t = dg([r.body, r.summary, r.title].sort(function (x, y) { return String(y || "").length - String(x || "").length; })[0]);
        var a = t.match(/انتهاء[^\d]{0,40}(\d{3,6})/), b = t.match(/استئناف[\s\S]{0,120}?حت[يى]\s*مسلسل\s*(\d{3,6})/), d = t.match(/(20\d\d)\/(\d{1,2})\/(\d{1,2})/);
        if (!a) continue;
        var n = function (x) { return (+x).toLocaleString("en-US"); };
        if (b && +b[1] > +a[1]) {
          var when = "الجاي", now = new Date(Date.now() + 2 * 3600e3);
          if (d) { var day = Date.UTC(+d[1], +d[2] - 1, +d[3]), td = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
            when = day === td ? "النهارده" : day > td ? "الجاي (" + (+d[3]) + "/" + (+d[2]) + ")" : "الأخير"; }
          SER = "🎫 التخصيص " + when + ": من مسلسل " + n(+a[1] + 1) + " لـ " + n(b[1]);
        } else SER = "🎫 التسجيل وصل لحد مسلسل " + n(a[1]);
        SER += ' <small style="opacity:.7">(تنويه ' + esc(r.news_date || "") + ")</small>";
        return SER;
      }
      return "";
    }).catch(function () { return ""; });
  }
  function fillSerial(d) {
    var s = d && d.querySelector && d.querySelector(".aga-serial:empty"); if (!s) return;
    serialLine().then(function (t) { if (t) { s.innerHTML = "<br><b>" + t + "</b>"; ms.scrollTop = ms.scrollHeight; } });
  }
  function bot(html, list) {
    var t = document.createElement("div"); t.className = "aga-t"; t.innerHTML = "<i></i><i></i><i></i>"; ms.appendChild(t); ms.scrollTop = ms.scrollHeight;
    return new Promise(function (res) { setTimeout(function () { t.remove(); var d = add("b", html); opts(d, list); fillSerial(d); res(d); }, 450); });
  }
  function wait() { var t = document.createElement("div"); t.className = "aga-t"; t.innerHTML = "<i></i><i></i><i></i>"; ms.appendChild(t); ms.scrollTop = ms.scrollHeight; return t; }
  var HIST = [];

  /* ---------------- menus ---------------- */
  function MENU() {
    return [["🔍 قطع على قد مقدمي", budget, 1], ["🔢 قطعة معينة اتحجزت؟", lookup], ["🏷️ قطع للبيع بأوفر", resale], ["🏗️ اشتراطات البناء", specs], ["❓ أسئلة شائعة", faqList], ["📞 كلم أحمد", lead]];
  }
  function home() { bot("أهلًا 👋 أنا مساعد أحمد جاب الله.<br>أقدر أدورلك على قطعة على قد مقدمك، أو أقولك قطعة معينة اتحجزت ولا لأ، أو أرد على أسئلة الحجز والسداد.<br>اختار من تحت، أو اكتب سؤالك عادي.", MENU()); }
  function back() { return [["🏠 القايمة", function () { bot("اختار 👇", MENU()); }]]; }

  /* ---------- 1) by down payment & city (live) ---------- */
  var BUD = [["لحد 15 ألف $", 15000], ["لحد 20 ألف $", 20000], ["لحد 25 ألف $", 25000], ["لحد 30 ألف $", 30000], ["لحد 40 ألف $", 40000], ["أي مقدم", 0]];
  var S = {};
  function budget() {
    me("🔍 قطع على قد مقدمي");
    bot("مقدمك لحد كام دولار؟", BUD.map(function (b) { return [b[0], function () { pickBudget(b); }]; }));
  }
  function pickBudget(b, silent) {
    if (!silent) me(b[0]);
    S = { max: b[1], label: b[0] };
    var w = wait();
    getAll("plots?select=city&status=eq.available&is_active=eq.true" + (b[1] ? "&down_payment=lte." + b[1] : "")).then(function (rows) {
      w.remove();
      var c = {}; rows.forEach(function (r) { c[r.city] = (c[r.city] || 0) + 1; });
      var list = Object.keys(c).sort(function (a, z) { return c[z] - c[a]; });
      if (!list.length) return bot("للأسف مفيش قطع متاحة دلوقتي بالمقدم ده 😕<br>ممكن تشوف القطع المعروضة للبيع بأوفر، أو تسيب طلبك وأحمد يبلغك لو ظهرت قطعة مناسبة.", [["🏷️ قطع للبيع بأوفر", resale, 1], ["📞 كلم أحمد", lead]]);
      bot("لقيت <b>" + fmt(rows.length) + " قطعة متاحة</b> " + esc(b[1] ? "مقدمها " + b[0] : "") + " في " + list.length + " مدن. اختار المدينة:",
        list.map(function (k) { return [k + " (" + fmt(c[k]) + ")", function () { pickCity(k); }]; }).concat([["كل المدن", function () { pickCity(""); }]]));
    }).catch(fail);
  }
  function pickCity(city) {
    me(city || "كل المدن"); S.city = city;
    bot("عايز ميزة معينة؟", [["مش فارقة", function () { results(""); }, 1], ["🔺 ناصية", function () { results("corner"); }], ["🌳 على حديقة", function () { results("garden"); }]]);
  }
  function results(f) {
    me(f === "corner" ? "🔺 ناصية" : f === "garden" ? "🌳 على حديقة" : "مش فارقة");
    var q = "plots?select=id,city,zone_id,zone_name,project,block,plot_number,area_sqm,down_payment,corner,garden,view&status=eq.available&is_active=eq.true" +
      (S.max ? "&down_payment=lte." + S.max : "") + (S.city ? "&city=eq." + encodeURIComponent(S.city) : "") + (f ? "&" + f + "=eq.true" : "") + "&order=down_payment.asc&limit=200";
    var w = wait();
    get(q).then(function (rows) {
      w.remove();
      if (!rows.length) return bot("مفيش قطع بالمواصفات دي دلوقتي 😕 جرّب ميزة تانية أو مدينة تانية.", [["🔍 دوّر تاني", budget, 1], ["📞 كلم أحمد", lead]]);
      var top = rows.slice(0, 5), zones = {};
      rows.forEach(function (r) { zones[r.zone_id] = 1; });
      var html = (top.length === 1 ? "لقيت قطعة واحدة متاحة دلوقتي:" : "أرخص " + top.length + " قطع متاحة دلوقتي" + (rows.length > 5 ? " (من " + (rows.length >= 200 ? "أكتر من 200" : fmt(rows.length)) + " قطعة)" : "") + ":") +
        top.map(function (p) {
          var ft = [p.corner && "🔺 ناصية", p.garden && "🌳 حديقة", p.view && "🌊 إطلالة"].filter(Boolean).join(" · ");
          return '<div class="aga-p"><b>' + esc(p.city) + "</b> — " + esc(p.zone_name || p.project) + "<br><small>" + (p.block && String(p.block).length < 16 ? "مربع " + esc(p.block) + " · " : "") + "قطعة " + esc(p.plot_number) + " · " + fmt(p.area_sqm) + " م²" + (ft ? " · " + ft : "") + "</small><br>مقدم <b>$" + fmt(p.down_payment) + "</b></div>";
        }).join("") + '<span class="aga-src">بتتحدث أول بأول · القطعة ممكن تتحجز في أي لحظة</span>';
      bot(html, [["🗺️ شوفها على القمر الصناعي", function () { location.href = "/sat?zones=" + Object.keys(zones).slice(0, 12).join(","); }, 1],
                 ["🔎 كل النتايج في صفحة البحث", function () { location.href = "/search"; }],
                 ["🏗️ اشتراطات البناء", specs], ["📞 عايز أحجز — كلم أحمد", lead]]);
    }).catch(fail);
  }

  /* ---------- 2) one plot: booked or not (live) ---------- */
  var CITIES = null;
  function cities() {
    if (CITIES) return Promise.resolve(CITIES);
    return get("v_stats_by_zone?select=city,available").then(function (z) {
      var c = {}; z.forEach(function (r) { c[r.city] = (c[r.city] || 0) + (r.available || 0); });
      CITIES = Object.keys(c).sort(function (a, b) { return (c[b] > 0) - (c[a] > 0) || a.localeCompare(b, "ar"); });
      return CITIES;
    });
  }
  var LK = {};
  function lookup() {
    me("🔢 قطعة معينة اتحجزت؟");
    var w = wait();
    cities().then(function (list) { w.remove(); bot("القطعة في أنهي مدينة؟", list.map(function (c) { return [c, function () { me(c); LK = { city: c, step: "num" }; bot("اكتب رقم القطعة في الخانة اللي تحت 👇 (ممكن تكتب المربع كمان، زي: <b>ب 125</b>)"); inp.focus(); }]; })); }).catch(fail);
  }
  function lookupNum(text) {
    var t = norm(text).replace(/قطعه|رقم|مربع/g, " ").trim(), m = t.match(/\d+[a-z]?/i);
    if (!m) return bot("اكتب رقم القطعة بالأرقام لو سمحت 🙏");
    var num = m[0], blk = t.replace(num, "").trim();
    LK.step = "";
    var w = wait();
    get("plots?select=city,zone_id,zone_name,project,block,plot_number,area_sqm,down_payment,status,corner,garden&is_active=eq.true&city=eq." + encodeURIComponent(LK.city) + "&plot_number=eq." + encodeURIComponent(num) + "&limit=30").then(function (rows) {
      w.remove();
      if (blk) { var nb = norm(blk); var f = rows.filter(function (r) { return norm(r.block || "").indexOf(nb) >= 0 || norm(r.zone_name || "").indexOf(nb) >= 0; }); if (f.length) rows = f; }
      if (!rows.length) return bot("ملقتش قطعة رقم " + esc(num) + " في " + esc(LK.city) + " 🤔 اتأكد من الرقم والمدينة.", [["🔢 جرّب تاني", lookup, 1]].concat(back()));
      var html = (rows.length > 1 ? "فيه " + rows.length + " قطع بالرقم ده في " + esc(LK.city) + " (في مناطق أو مربعات مختلفة):" : "") +
        rows.slice(0, 8).map(function (p) {
          var ok = p.status === "available";
          return '<div class="aga-p">' + (ok ? '<span class="aga-ok">✅ متاحة</span>' : '<span class="aga-no">❌ محجوزة</span>') + " — " + esc(p.zone_name || p.project) +
            "<br><small>" + (p.block && String(p.block).length < 16 ? "مربع " + esc(p.block) + " · " : "") + "قطعة " + esc(p.plot_number) + " · " + fmt(p.area_sqm) + " م²" + (p.corner ? " · 🔺 ناصية" : "") + (p.garden ? " · 🌳 حديقة" : "") + "</small><br>مقدم <b>$" + fmt(p.down_payment) + "</b></div>";
        }).join("") + '<span class="aga-src">بتتحدث أول بأول · اتأكد على موقع الهيئة قبل الحجز</span>';
      var booked = rows.filter(function (r) { return r.status !== "available"; });
      var o = [];
      if (booked.length) o.push(["🔍 قطع شبهها لسه متاحة", function () { similar(booked[0]); }, 1]);
      o.push(["🔢 قطعة تانية", lookup], ["📞 كلم أحمد", lead]);
      bot(html, o);
    }).catch(fail);
  }
  function similar(p) {
    me("🔍 قطع شبهها لسه متاحة");
    var lo = Math.round(p.down_payment * 0.85), hi = Math.round(p.down_payment * 1.15), w = wait();
    get("plots?select=zone_name,project,block,plot_number,area_sqm,down_payment,corner,garden,zone_id&status=eq.available&is_active=eq.true&city=eq." + encodeURIComponent(p.city) +
        "&down_payment=gte." + lo + "&down_payment=lte." + hi + "&order=down_payment.asc&limit=60").then(function (rows) {
      w.remove();
      var same = rows.filter(function (r) { return r.zone_id === p.zone_id; });
      var pick = same.concat(rows.filter(function (r) { return r.zone_id !== p.zone_id; })).slice(0, 5);
      if (!pick.length) return bot("مفيش قطع متاحة بمقدم قريب في " + esc(p.city) + " دلوقتي 😕", [["🔍 دوّر بالمقدم في كل المدن", budget, 1], ["🏷️ قطع للبيع بأوفر", resale]]);
      bot("قطع متاحة في " + esc(p.city) + " بمقدم قريب ($" + fmt(lo) + " – $" + fmt(hi) + ")" + (same.length ? "، أولها في نفس المنطقة" : "") + ":" +
        pick.map(function (r) { return '<div class="aga-p">' + esc(r.zone_name || r.project) + "<br><small>" + (r.block && String(r.block).length < 16 ? "مربع " + esc(r.block) + " · " : "") + "قطعة " + esc(r.plot_number) + " · " + fmt(r.area_sqm) + " م²" + (r.corner ? " · 🔺 ناصية" : "") + (r.garden ? " · 🌳 حديقة" : "") + "</small><br>مقدم <b>$" + fmt(r.down_payment) + "</b></div>"; }).join(""),
        [["📞 عايز أحجز — كلم أحمد", lead, 1]].concat(back()));
    }).catch(fail);
  }

  /* ---------- 3) resale plots Ahmed lists (from the office sheet, ticked rows only) ---------- */
  function resale() {
    me("🏷️ قطع للبيع بأوفر");
    var w = wait();
    fetch("https://data.ahmedgaballah.net/resale.json", { cache: "no-store" }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
      w.remove();
      var lots = (j && j.lots) || [];
      if (!lots.length) throw 0;
      bot("دي قطع ملاكها عارضينها للبيع بأوفر (السعر عند التواصل):" + lots.slice(0, 6).map(function (l) {
        return '<div class="aga-p"><b>' + esc(l.code) + "</b> — " + esc(l.city) + (l.zone ? " · " + esc(l.zone) : "") + "<br><small>" + (l.phase ? "المرحلة " + esc(l.phase) + " · " : "") + (l.area ? fmt(l.area) + " م²" : "") + (l.down ? " · مدفوع $" + fmt(l.down) : "") + (l.features ? " · " + esc(l.features) : "") + "</small></div>";
      }).join("") + (lots.length > 6 ? "و" + (lots.length - 6) + " قطع تانية. " : ""), [["📞 مهتم — كلم أحمد", function () { lead("🏷️ عايز أشتري أوفر"); }, 1], ["🔍 أو دوّر في المتاح من الهيئة", budget]]);
    }).catch(function () {
      w.remove();
      bot("أحمد عنده قطع معروضة للبيع من ملاكها في مراحل مختلفة، وبيتحدّث كل يوم. قولّه ميزانيتك والمدينة اللي عايزها، وهو يبعتلك المناسب.", [["📞 ابعت طلبي لأحمد", function () { lead("🏷️ عايز أشتري أوفر"); }, 1], ["🔍 دوّر في المتاح من الهيئة", budget]]);
    });
  }

  /* ---------- 4) building rules ---------- */
  function specs() {
    me("🏗️ اشتراطات البناء");
    bot("في أنهي مدينة؟ (المدن اللي لسه فيها قطع متاحة)", Object.keys(SPECS).map(function (c) {
      return [c, function () { me(c); bot('<div class="aga-q">' + esc(c) + "</div>" + SPECS[c].map(function (s) { return "• " + esc(s); }).join("<br>") + '<span class="aga-src">من كراسة الشروط</span>', [["كام وحدة مسموح أبنيها؟", function () { faq(13); }], ["🔍 قطع متاحة هنا", budget, 1]]); }];
    }));
  }

  /* ---------- 5) FAQ ---------- */
  function faqList() { me("❓ أسئلة شائعة"); bot("اختار سؤالك:", FAQ.map(function (f, i) { return [f[0], function () { faq(i); }]; })); }
  function faq(i, typed) {
    if (!typed) me(FAQ[i][0]);
    var near = search(FAQ[i][0] + " " + FAQ[i][2]).filter(function (x) { return x[1] !== i && x[0] > 2; }).slice(0, 2).map(function (x) { return [FAQ[x[1]][0], function () { faq(x[1]); }]; });
    bot('<div class="aga-q">' + FAQ[i][0] + "</div>" + FAQ[i][1] + '<span class="aga-src">من الأسئلة الشائعة على الموقع</span>', near.concat(back()));
  }

  /* ---------- 6) talk to Ahmed: 3 short questions, then Telegram ---------- */
  var L = {};
  function lead(preset) {
    if (typeof preset === "string") { L = { kind: preset }; return budgetQ(); }
    me("📞 كلم أحمد"); L = {};
    bot("تمام 👍 عايز إيه بالظبط؟", [["🏠 أحجز قطعة", function () { me("🏠 أحجز قطعة"); L.kind = "أحجز قطعة"; budgetQ(); }, 1],
      ["🏷️ أشتري قطعة بأوفر", function () { me("🏷️ أشتري قطعة بأوفر"); L.kind = "عايز أشتري أوفر"; budgetQ(); }],
      ["💰 أبيع قطعتي", function () { me("💰 أبيع قطعتي"); bot("اعرض قطعتك على أحمد بسرية من صفحة «بيع قطعتك»، من أي مرحلة من الأولى لحد 11. رقمك وقطعتك مش بيتنشروا، وهو بيكلمك على الخاص.", [["افتح «بيع قطعتك» ←", function () { location.href = "/offer.html"; }, 1]]); }],
      ["💬 استشارة", function () { me("💬 استشارة"); L.kind = "استشارة"; budgetQ(); }]]);
  }
  function budgetQ() {
    bot("ميزانيتك أو مقدمك تقريبًا كام؟", ["لحد 20 ألف $", "20 – 30 ألف $", "30 – 40 ألف $", "أكتر من 40 ألف $", "لسه مش محدد"].map(function (b) {
      return [b, function () { me(b); L.budget = b; form(); }];
    }));
  }
  function form() {
    bot('آخر خطوة 👇 اسمك ورقم الواتساب، وأحمد هيكلمك بنفسه.<div class="aga-f"><input class="n" placeholder="الاسم" maxlength="60"><input class="p" placeholder="رقم الواتساب (بكود الدولة لو بره مصر)" dir="ltr" style="text-align:right" inputmode="tel" maxlength="20"><input class="c" placeholder="المدينة اللي بتفكر فيها (اختياري)" maxlength="60"><div class="e"></div><button type="button">ابعت لأحمد</button></div>').then(function (d) {
      var f = d.querySelector(".aga-f");
      f.querySelector("button").onclick = function () {
        var btn = this, ph = f.querySelector(".p").value.replace(/[٠-٩]/g, function (x) { return "٠١٢٣٤٥٦٧٨٩".indexOf(x); }).replace(/[\s\-()]/g, "");
        if (!/^(\+|00)?\d{8,15}$/.test(ph)) { f.querySelector(".e").textContent = "اكتب رقم صحيح لو سمحت"; return; }
        btn.disabled = true; btn.textContent = "جاري الإرسال…";
        var lastQ = HIST.filter(function (t) { return t.length > 6 && !/^(📞|🏠|🏷️|💬|💰|🔍|🔢|🏗️|❓|🔺|🌳|🗺️|لحد|أي مقدم|20 –|30 –|أكتر من|لسه مش|مش فارقة|كل المدن)/.test(t); }).pop() || "";
        rpc("submit_lead", { p_kind: L.kind || "", p_budget: L.budget || "", p_city: f.querySelector(".c").value.trim(), p_name: f.querySelector(".n").value.trim(), p_phone: ph, p_note: lastQ, p_page: location.pathname })
          .then(function () { f.outerHTML = "<div style=\"margin-top:8px\"><b>✅ وصل لأحمد، وهيكلمك في أقرب وقت.</b></div>"; })
          .catch(function (e) { btn.disabled = false; btn.textContent = "ابعت لأحمد"; f.querySelector(".e").textContent = (e && e.message && !/^\d+$/.test(e.message)) ? e.message : "حصلت مشكلة — جرّب تاني بعد شوية"; });
      };
    });
  }

  function fail() { ms.querySelectorAll(".aga-t").forEach(function (t) { t.remove(); }); bot("حصلت مشكلة في تحميل البيانات 😕 جرّب تاني بعد شوية.", back()); }

  /* ---------------- typed questions ---------------- */
  function typed(v) {
    me(v);
    if (LK.step === "num") return lookupNum(v);
    var n = norm(v);
    if (/(اتحجزت|محجوزه|متاحه|حالتها|حاله)/.test(n) && /\d/.test(n) && !/مقدم|الف/.test(n)) { LK = { step: "" }; return bot("قولّي القطعة في أنهي مدينة الأول 👇", [["🔢 اختار المدينة", function () { HIST.pop(); lookup(); }, 1]]); }
    if (/(مقدم|ميزاني|معايا|الف|\$|دولار)/.test(n) && !/(قسط|فايد|سداد|تحويل|حساب)/.test(n)) {
      var m = n.replace(/,/g, "").match(/\d+(\.\d+)?/), val = m ? +m[0] : 0;
      if (val > 0 && val < 1000) val *= 1000;
      if (val >= 5000 && val <= 300000) return pickBudget(["لحد " + fmt(Math.round(val / 1000)) + " ألف $", Math.round(val)], true);
      return bot("خليني أدورلك 👇 مقدمك لحد كام؟", BUD.map(function (b) { return [b[0], function () { pickBudget(b); }]; }));
    }
    var city = Object.keys(SPECS).filter(function (c) { return n.indexOf(norm(c).replace(/ الجديده$/, "")) >= 0; })[0];
    if (city && /(بنا|ادوار|دور|اشتراط|ارتفاع|ردود)/.test(n)) return bot('<div class="aga-q">اشتراطات البناء — ' + esc(city) + "</div>" + SPECS[city].map(function (s) { return "• " + esc(s); }).join("<br>") + '<span class="aga-src">من كراسة الشروط</span>');
    if (/(اوفر|للبيع|اشتري)/.test(n) && !/ابيع|قطعتي/.test(n)) { HIST.pop(); return resale(); }
    var r = search(v);
    if (r[0][0] >= 2) {
      var alt = r.slice(1).filter(function (x) { return x[0] >= 2; }).slice(0, 2).map(function (x) { return [FAQ[x[1]][0], function () { faq(x[1]); }]; });
      return bot('<div class="aga-q">' + FAQ[r[0][1]][0] + "</div>" + FAQ[r[0][1]][1] + '<span class="aga-src">من الأسئلة الشائعة على الموقع</span>',
        alt.length ? [["مش ده سؤالي 🤔", function () { bot("يمكن قصدك:", alt.concat([["📞 ابعت سؤالي لأحمد", lead]])); }]] : back());
    }
    rpc("log_question", { p_q: v, p_page: location.pathname }).catch(function () {});
    bot("السؤال ده معنديش إجابته لسه 🙏 وصّلته لأحمد علشان يضيف إجابته. تحب يكلمك على طول؟", [["📞 أيوه كلمني", lead, 1], ["❓ الأسئلة الشائعة", faqList]]);
  }
  function send() { var v = inp.value.trim(); if (!v) return; inp.value = ""; typed(v.slice(0, 300)); }
  box.querySelector(".aga-in button").onclick = send;
  inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); send(); } });
  box.querySelector(".aga-x").onclick = function () { window.AGAssist.close(); };

  var started = false;
  window.AGAssist = {
    open: function () { box.classList.add("on"); if (!started) { started = true; home(); } setTimeout(function () { if (innerWidth > 560) inp.focus(); }, 50); },
    close: function () { box.classList.remove("on"); },
    toggle: function () { box.classList.contains("on") ? this.close() : this.open(); }
  };
})();
