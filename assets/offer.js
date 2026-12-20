(function(){
const $ = id => document.getElementById(id);
const LT=(a,e)=>AG.lang==="en"?e:a;
const SB = "https://data.ahmedgaballah.net/rest/v1/";
const T0 = Date.now();
const get = p => fetch(SB + p, { cache: "no-store" }).then(r => { if (!r.ok) throw r.status; return r.json(); });
const AR = { "٠":0,"١":1,"٢":2,"٣":3,"٤":4,"٥":5,"٦":6,"٧":7,"٨":8,"٩":9 };
const en = s => String(s || "").replace(/[٠-٩]/g, d => AR[d]);
const fmt = n => Number(n).toLocaleString("en-US", { maximumFractionDigits: 0 });
const opt = (v, t) => { const o = document.createElement("option"); o.value = v; o.textContent = t; return o; };
let ZONES = [], found = null, currency = "EGP", phase = "11", oldPhase = "", paidCur = "USD";
const OLD_PHASES = [["10c","10 تكميلية"],["10","10"],["9c","9 تكميلية"],["9","9"],["8c","8 تكميلية"],["8","8"],["7c","7 تكميلية"],["7","7"],["6","6"],["5","5"],["4","4"],["3","3"],["2","2"],["1","الأولى"],["?","مش متأكد"]];
const BW_CITIES = ["القاهرة الجديدة","الشروق","العبور","العبور الجديدة","بدر","العاشر من رمضان","السادس من أكتوبر","أكتوبر الجديدة","حدائق أكتوبر","الشيخ زايد","15 مايو","السادات","برج العرب الجديدة","العلمين الجديدة","دمياط الجديدة","المنصورة الجديدة","الإسماعيلية الجديدة","بني سويف الجديدة","الفيوم الجديدة","المنيا الجديدة","ملوي الجديدة","أسيوط الجديدة","ناصر (غرب أسيوط)","سوهاج الجديدة","أخميم الجديدة","قنا الجديدة","طيبة الجديدة","أسوان الجديدة","توشكى الجديدة","الصالحية الجديدة"];
const normCity = c => String(c || "").replace(/^مدينة\s+/, "").replace(/[أإآ]/g, "ا").replace(/ة$/, "ه").replace(/\s+/g, " ").trim();

(async function init() {
  try {
    ZONES = await get("v_stats_by_zone?select=zone_id,city,project,zone_name&order=city,project");
    const cities = [...new Set(ZONES.map(z => z.city))].sort((a, b) => a.localeCompare(b, "ar"));
    const c = $("city"); c.innerHTML = ""; c.append(opt("", "اختار المدينة"));
    cities.forEach(x => c.append(opt(x, x)));
  } catch (e) { $("city").innerHTML = '<option value="">'+LT("مقدرناش نحمّل المدن، حدّث الصفحة","Couldn’t load cities, refresh the page")+'</option>'; }
  fillOldCities();
})();

/* phase picker */
OLD_PHASES.forEach(([v, t]) => { const b = document.createElement("button"); b.type = "button"; b.dataset.v = v; b.textContent = t; b.className = "fchip"; $("oldchips").append(b); });
$("phases").addEventListener("click", e => {
  const b = e.target.closest(".ph"); if (!b) return;
  phase = b.dataset.p; [...$("phases").children].forEach(x => x.classList.toggle("on", x === b));
  $("oldsel").classList.toggle("show", phase === "old");
  $("p11").classList.toggle("show", phase === "11");
  $("pold").classList.toggle("show", phase === "old" && !!oldPhase);
  check();
});
$("oldchips").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  oldPhase = b.dataset.v; [...$("oldchips").children].forEach(x => x.classList.toggle("on", x === b));
  $("pold").classList.add("show"); check();
  if (!$("mCity").value) setTimeout(() => $("mCity").focus({ preventScroll: true }), 50);
});
function fillOldCities() {
  const seen = new Set(), list = [];
  BW_CITIES.concat(ZONES.map(z => z.city)).forEach(c => { const k = normCity(c); if (c && !seen.has(k)) { seen.add(k); list.push(c); } });
  list.sort((a, b) => a.localeCompare(b, "ar", { numeric: true }));
  const m = $("mCity"); m.innerHTML = ""; m.append(opt("", "اختار المدينة"));
  list.forEach(c => m.append(opt(c, c))); m.append(opt("__other", "مدينة تانية…"));
}
$("mCity").addEventListener("change", () => { const o = $("mCity").value === "__other"; $("mCityOther").style.display = o ? "block" : "none"; if (o) $("mCityOther").focus(); check(); });
$("pcur").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  paidCur = b.dataset.c; [...$("pcur").children].forEach(x => x.classList.toggle("on", x === b));
});
["mArea", "mPaid"].forEach(id => $(id).addEventListener("input", () => {
  const n = en($(id).value).replace(/[^\d]/g, ""); $(id).value = n ? Number(n).toLocaleString("en-US") : ""; check();
}));
["mCityOther", "mZone", "mPlot", "mBlock"].forEach(id => $(id).addEventListener("input", check));
const mCity = () => $("mCity").value === "__other" ? $("mCityOther").value.trim() : $("mCity").value;
const numOf = id => Number(en($(id).value).replace(/[^\d]/g, ""));
function manualOk() {
  return phase === "old" && oldPhase && mCity().length >= 2 && en($("mPlot").value).trim() && numOf("mArea") >= 50 && numOf("mArea") <= 100000;
}

$("city").addEventListener("change", () => {
  const z = $("zone"); z.innerHTML = ""; reset(true);
  const list = ZONES.filter(x => x.city === $("city").value);
  z.disabled = !list.length;
  z.append(opt("", list.length ? "اختار المنطقة" : "اختار المدينة الأول"));
  list.forEach(x => z.append(opt(x.zone_id, x.zone_name && x.zone_name !== x.project ? x.project + " — " + x.zone_name : (x.zone_name || x.project))));
  if (list.length === 1) { z.value = list[0].zone_id; z.dispatchEvent(new Event("change")); }
});

$("zone").addEventListener("change", async () => {
  reset(true);
  const b = $("block"); b.innerHTML = ""; b.append(opt("", "جاري التحميل…")); b.disabled = true;
  if (!$("zone").value) return;
  try {
    const rows = await get(`plots?select=block&zone_id=eq.${$("zone").value}&is_active=eq.true&limit=5000`);
    const blocks = [...new Set(rows.map(r => r.block || ""))].sort((a, c) => a.localeCompare(c, "ar", { numeric: true }));
    b.innerHTML = ""; b.append(opt("", "المربع"));
    blocks.forEach(x => b.append(opt(x, x || "—")));
    b.disabled = false; $("plot").disabled = false;
    if (blocks.length === 1) b.value = blocks[0];
  } catch (e) { b.innerHTML = '<option value="">حصلت مشكلة — جرّب تاني</option>'; }
});

let timer;
["block", "plot"].forEach(id => $(id).addEventListener(id === "plot" ? "input" : "change", () => { clearTimeout(timer); timer = setTimeout(lookup, 450); }));

async function lookup() {
  found = null; check();
  const plot = en($("plot").value).trim(), card = $("card");
  if (!plot || !$("zone").value) { card.className = "plotcard"; return; }
  try {
    let q = `plots?select=block,plot_number,area_sqm,down_payment,corner,garden,view&zone_id=eq.${$("zone").value}&plot_number=eq.${encodeURIComponent(plot)}&is_active=eq.true&limit=2`;
    if ($("block").value) q += `&block=eq.${encodeURIComponent($("block").value)}`;
    const r = await get(q);
    if (r.length === 1) {
      found = r[0];
      const f = [found.corner && LT("ناصية","Corner"), found.garden && LT("حديقة","Garden"), found.view && LT("إطلالة","View")].filter(Boolean).join(" · ");
      card.className = "plotcard ok";
      card.innerHTML = `<div class="t">${LT("دي قطعتك؟","Is this your plot?")}</div><div class="g"><span>المربع: <b>${found.block || "—"}</b></span><span>القطعة: <b>${found.plot_number}</b></span><span>المساحة: <b>${fmt(found.area_sqm)} م²</b></span><span>المقدم: <b>$${fmt(found.down_payment)}</b></span>${f ? `<span>${f}</span>` : ""}</div>`;
      if (!$("block").value) $("block").value = found.block || "";
    } else if (r.length > 1) {
      card.className = "plotcard bad"; card.textContent = "فيه أكتر من قطعة بالرقم ده — اختار المربع.";
    } else {
      card.className = "plotcard bad"; card.textContent = "مش لاقيين القطعة دي — راجع المربع ورقم القطعة.";
    }
  } catch (e) { card.className = "plotcard bad"; card.textContent = "حصلت مشكلة في التحميل — جرّب تاني."; }
  check();
}

function reset(clearPlot) { found = null; $("card").className = "plotcard"; if (clearPlot) { $("plot").value = ""; $("plot").disabled = true; } check(); }

$("over").addEventListener("input", () => {
  const n = en($("over").value).replace(/[^\d]/g, "");
  $("over").value = n ? Number(n).toLocaleString("en-US") : ""; check();
});
["phone", "consent"].forEach(id => $(id).addEventListener("input", check));
$("consent").addEventListener("change", check);

function phoneOk() {
  let p = en($("phone").value).replace(/[\s\-().]/g, "");
  if (/^(\+|00)20/.test(p)) p = "0" + p.replace(/^(\+|00)20/, "");
  return /^01[0125]\d{8}$/.test(p) || /^(\+|00)\d{8,15}$/.test(p);
}
function check() {
  const over = Number(en($("over").value).replace(/[^\d]/g, ""));
  const plotOk = phase === "11" ? !!found : manualOk();
  $("send").disabled = !(plotOk && over > 0 && phoneOk() && $("consent").checked);
}

$("f").addEventListener("submit", async e => {
  e.preventDefault(); if ($("send").disabled) return;
  $("send").disabled = true; $("send").textContent = LT("جاري الإرسال…","Sending…"); $("err").style.display = "none";
  try {
    // bots: hidden field filled, or the form sent within 3 s of opening -> pretend it worked
    if ($("website").value || Date.now() - T0 < 3000) { $("f").style.display = "none"; $("done").style.display = "block"; return; }
    const over = Number(en($("over").value).replace(/[^\d]/g, ""));
    const body = phase === "11" ? {
      p_zone_id: Number($("zone").value), p_block: found.block || "", p_plot: String(found.plot_number),
      p_overprice: over, p_currency: currency,
      p_phone: $("phone").value, p_name: $("name").value, p_consent: $("consent").checked } : {
      p_phase: oldPhase, p_city: mCity(), p_zone: $("mZone").value.trim(), p_block: $("mBlock").value.trim(),
      p_plot: en($("mPlot").value).trim(), p_area: numOf("mArea"), p_paid: numOf("mPaid") || null, p_paid_currency: paidCur,
      p_features: $("mFeat").value.trim(), p_overprice: over, p_currency: currency,
      p_phone: $("phone").value, p_name: $("name").value, p_consent: $("consent").checked };
    const r = await fetch(SB + (phase === "11" ? "rpc/submit_offer" : "rpc/submit_offer_old"), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (r.ok && j.ok) { $("f").style.display = "none"; $("done").style.display = "block"; $("done").scrollIntoView({ behavior: "smooth", block: "center" }); return; }
    throw new Error(j.error || LT("حصلت مشكلة، جرّب تاني","Something went wrong, please try again"));
  } catch (err) {
    $("err").textContent = err.message === "Failed to fetch" ? LT("مشكلة في الاتصال، جرّب تاني بعد شوية.","Connection problem, please try again shortly.") : (err.message || LT("حصلت مشكلة، جرّب تاني","Something went wrong, please try again")); $("err").style.display = "block";
    $("send").textContent = LT("ابعت العرض بسرية","Send privately"); check();
  }
});


})();
