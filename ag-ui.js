/* ag-ui.js — shared touches for every page (2026-11-08):
   1) the page menu fits on a phone (no hidden "الخرائط" / "عنّي")
   2) a floating "ask the helper" button on every page (was WhatsApp until 2026-12-02) */
(function () {
  // Cloudflare Web Analytics (2026-12-05): free visitor counts, no cookies — loads once on every page
  if (!document.querySelector('script[src*="cloudflareinsights.com/beacon"]')) {
    var cf = document.createElement("script");
    cf.defer = true;
    cf.src = "https://static.cloudflareinsights.com/beacon.min.js";
    cf.setAttribute("data-cf-beacon", '{"token": "cec11dd4b99f46d8af61dc5463029045"}');
    document.head.appendChild(cf);
  }

  var PHONE = "201009566779";
  var MSG = "مساء الخير، عايز أستشير حضرتك في أراضي المرحلة 11";

  var css = document.createElement("style");
  css.textContent =
    "@media (max-width:560px){" +
    ".nav,.site-nav{gap:2px!important;padding:3px!important}" +
    ".nav a,.site-nav a{flex:1 1 auto!important;padding:7px 4px!important;font-size:12px!important;text-align:center}" +
    "}" +
    ".nav a.ag-sell-tab,.site-nav a.ag-sell-tab{background:var(--gold,#B8912F)!important;color:#fff!important;font-weight:800!important}" +
    "@media (min-width:561px){.nav a.ag-sell-tab,.site-nav a.ag-sell-tab{padding-inline:11px!important}}" +
    ".nav a.ag-sell-tab.on,.site-nav a.ag-sell-tab.on{background:var(--ink,#0B1F3F)!important}" +
    ".ag-wa{position:fixed;bottom:18px;left:18px;z-index:40;width:56px;height:56px;border-radius:50%;" +
    "background:#25D366;color:#fff;display:flex;align-items:center;justify-content:center;" +
    "box-shadow:0 8px 22px rgba(0,0,0,.28);text-decoration:none;transition:bottom .2s,transform .15s}" +
    ".ag-wa:hover{transform:scale(1.06)}" +
    ".ag-wa svg{width:30px;height:30px}" +
    ".ag-wa::after{content:'';position:absolute;inset:0;border-radius:50%;box-shadow:0 0 0 0 rgba(37,211,102,.55);animation:agwa 2.4s infinite}" +
    "@keyframes agwa{70%{box-shadow:0 0 0 14px rgba(37,211,102,0)}100%{box-shadow:0 0 0 0 rgba(37,211,102,0)}}" +
    "@media print{.ag-wa{display:none}}";
  document.head.appendChild(css);

  // FAQ tab on every page's menu (2026-11-18)
  document.querySelectorAll(".nav, .site-nav").forEach(function (nav) {
    if (nav.querySelector('a[href^="/faq"]')) return;
    var l = document.createElement("a");
    l.href = "/faq.html"; l.textContent = "الأسئلة";
    nav.appendChild(l);
  });

  // "sell your plot" tab, gold, at the end of every menu (2026-11-19)
  document.querySelectorAll(".nav, .site-nav").forEach(function (nav) {
    var l = nav.querySelector('a[href^="/offer"]');
    if (!l) { l = document.createElement("a"); l.href = "/offer.html"; nav.appendChild(l); }
    l.classList.add("ag-sell-tab"); l.dataset.full = "💰 بيع قطعتك"; l.dataset.short = "💰 بيع";
    if (/\/offer(\.html)?$/.test(location.pathname)) l.classList.add("on");
  });

  // clean header (2026-11-25): one row — brand · main links · "more" · sell button · Telegram · theme; a menu on phones
  (function () {
    var bar = document.querySelector(".topbar .wrap"), nav = bar && bar.querySelector(".nav"), acts = bar && bar.querySelector(".top-actions");
    if (!nav || !acts) return;
    var path = location.pathname.replace(/\.html$/, "").replace(/\/$/, "") || "/";
    var is = function (h) { var x = h.replace(/\.html$/, "").replace(/\/$/, "") || "/"; return x === path; };
    var MAIN = [["/search", "البحث"], ["/dashboard", "الحجوزات"], ["/maps", "الخرائط"]];
    var MORE = [["/about", "عنّي"], ["/faq.html", "الأسئلة الشائعة"]];
    var SELL = ["/offer.html", "بيع قطعتك"];
    var link = function (x) { return '<a href="' + x[0] + '"' + (is(x[0]) ? ' class="on"' : "") + ">" + x[1] + "</a>"; };
    var moreOn = MORE.some(function (x) { return is(x[0]); });
    nav.classList.add("ag-nav");
    nav.innerHTML = MAIN.map(link).join("") +
      '<div class="ag-more"><button type="button" class="ag-more-b' + (moreOn ? " on" : "") + '" aria-haspopup="true" aria-expanded="false">المزيد <span aria-hidden="true">▾</span></button>' +
      '<div class="ag-more-m" role="menu">' + MORE.map(link).join("") + "</div></div>";
    var tg = acts.querySelector(".tg-btn");
    var cta = document.createElement("a");
    cta.className = "ag-cta" + (is(SELL[0]) ? " on" : ""); cta.href = SELL[0]; cta.textContent = SELL[1];
    acts.insertBefore(cta, acts.firstChild);
    if (tg) tg.classList.add("ag-tg");
    var burger = document.createElement("button");
    burger.type = "button"; burger.className = "ag-burger"; burger.setAttribute("aria-label", "القايمة"); burger.setAttribute("aria-expanded", "false");
    burger.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
    acts.appendChild(burger);
    var panel = document.createElement("div");
    panel.className = "ag-panel"; panel.hidden = true;
    panel.innerHTML = [["/", "الرئيسية"]].concat(MAIN).map(link).join("") +
      '<a class="ag-panel-sell" href="' + SELL[0] + '">💰 ' + SELL[1] + "</a>" + MORE.map(link).join("") +
      '<a class="ag-panel-tg" href="https://t.me/BEITALWATANAG" target="_blank" rel="noopener">قناة التليجرام</a>';
    bar.parentNode.insertBefore(panel, bar.nextSibling);
    var mb = nav.querySelector(".ag-more-b"), mm = nav.querySelector(".ag-more-m");
    mb.onclick = function (e) { e.stopPropagation(); var o = !mm.classList.contains("open"); mm.classList.toggle("open", o); mb.setAttribute("aria-expanded", o); };
    burger.onclick = function (e) { e.stopPropagation(); panel.hidden = !panel.hidden; burger.setAttribute("aria-expanded", !panel.hidden); burger.classList.toggle("on", !panel.hidden); };
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".ag-more")) { mm.classList.remove("open"); mb.setAttribute("aria-expanded", "false"); }
      if (!e.target.closest(".ag-panel") && !e.target.closest(".ag-burger")) { panel.hidden = true; burger.classList.remove("on"); burger.setAttribute("aria-expanded", "false"); }
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { mm.classList.remove("open"); panel.hidden = true; burger.classList.remove("on"); } });
    var st = document.createElement("style");
    st.textContent =
      ".topbar .wrap{flex-wrap:nowrap!important;height:64px!important;padding-top:0!important;padding-bottom:0!important;gap:14px!important}" +
      ".topbar .nav.ag-nav{order:0!important;width:auto!important;margin:0 0 0 0!important;margin-inline-start:18px!important;background:none!important;border:0!important;padding:0!important;gap:2px!important;overflow:visible!important;display:flex!important;align-items:center}" +
      ".topbar .nav.ag-nav>a,.ag-more-b{position:relative;flex:none!important;font:inherit;font-size:14.5px!important;font-weight:600!important;color:var(--ink-2,#4A5873)!important;background:none!important;border:0;border-radius:10px!important;padding:8px 12px!important;text-decoration:none;cursor:pointer;white-space:nowrap}" +
      ".topbar .nav.ag-nav>a:hover,.ag-more-b:hover{color:var(--ink,#0B1F3F)!important;background:var(--surface-2,#F8FAFC)!important}" +
      ".topbar .nav.ag-nav>a.on,.ag-more-b.on{color:var(--ink,#0B1F3F)!important;font-weight:800!important}" +
      ".topbar .nav.ag-nav>a.on::after,.ag-more-b.on::after{content:'';position:absolute;left:12px;right:12px;bottom:-1px;height:2px;border-radius:2px;background:var(--gold,#B8912F)}" +
      ".ag-more{position:relative}.ag-more-b span{font-size:11px;opacity:.7}" +
      ".ag-more-m{display:none;position:absolute;top:calc(100% + 8px);inset-inline-start:0;min-width:190px;background:var(--surface,#fff);border:1px solid var(--line,#E3E8EF);border-radius:14px;padding:6px;box-shadow:0 14px 34px -12px rgba(11,31,63,.28);z-index:60}" +
      ".ag-more-m.open{display:block}" +
      ".ag-more-m a{display:block;padding:9px 12px;border-radius:10px;color:var(--ink,#0B1F3F);text-decoration:none;font-size:14.5px;font-weight:600}" +
      ".ag-more-m a:hover,.ag-more-m a.on{background:var(--gold-soft,#F7F0DE)}" +
      ".ag-cta{display:inline-flex;align-items:center;height:38px;padding:0 16px;border-radius:999px;background:var(--gold,#B8912F);color:#fff!important;font-weight:800;font-size:14px;text-decoration:none;white-space:nowrap}" +
      ".ag-cta:hover{filter:brightness(1.06)}.ag-cta.on{background:var(--ink,#0B1F3F)}" +
      ".topbar .tg-btn.ag-tg{width:38px;padding:0!important;justify-content:center;flex:none}.topbar .tg-btn.ag-tg span{display:none!important}" +
      ".ag-burger{display:none;width:38px;height:38px;border-radius:50%;border:1px solid var(--line,#E3E8EF);background:var(--surface,#fff);color:var(--ink,#0B1F3F);place-items:center;cursor:pointer;flex:none}" +
      ".ag-burger.on{border-color:var(--gold,#B8912F)}" +
      ".ag-panel{position:sticky;top:64px;z-index:19;background:var(--surface,#fff);border-bottom:1px solid var(--line,#E3E8EF);box-shadow:0 18px 30px -18px rgba(11,31,63,.35);padding:8px 16px 14px;display:grid;gap:2px}" +
      ".ag-panel[hidden]{display:none}" +
      ".ag-panel a{display:block;padding:11px 12px;border-radius:12px;color:var(--ink,#0B1F3F);text-decoration:none;font-size:16px;font-weight:600}" +
      ".ag-panel a.on{background:var(--surface-2,#F8FAFC);font-weight:800}" +
      ".ag-panel a.ag-panel-sell{background:var(--gold,#B8912F);color:#fff;font-weight:800;margin:6px 0}" +
      ".ag-panel a.ag-panel-tg{color:#229ED9;font-weight:800}" +
      "@media (max-width:1060px){.topbar .brand small{display:none}}" +
      "@media (max-width:900px){.topbar .nav.ag-nav{display:none!important}.ag-cta{display:none}.ag-burger{display:grid}.topbar .wrap{height:60px!important}.ag-panel{top:60px}.topbar .live{display:none!important}}";
    document.head.appendChild(st);
  })();

  // short label on phones so all five tabs fit
  var mq = window.matchMedia("(max-width:1320px)");
  function labels() {
    document.querySelectorAll('.nav a[href="/search"], .site-nav a[href="/search"]').forEach(function (a) {
      if (!a.dataset.full) a.dataset.full = a.textContent;
      a.textContent = mq.matches ? "البحث" : a.dataset.full;
    });
    document.querySelectorAll(".ag-sell-tab").forEach(function (l) { l.textContent = mq.matches ? l.dataset.short : l.dataset.full; });
    var on = document.querySelector(".nav a.on, .site-nav a.on");
    if (on && on.scrollIntoView) try { on.scrollIntoView({ block: "nearest", inline: "center" }); } catch (e) {}
  }
  labels();
  if (mq.addEventListener) mq.addEventListener("change", labels);

  // the site helper instead of a WhatsApp button (2026-12-02): it answers the common
  // questions itself and sends serious requests to Ahmed; ag-assist.js loads on first tap
  // Telegram channel prompts where people care most (2026-12-06):
  // 1) a banner on the bookings page  2) a line above the search results  3) a different line when looking at booked plots
  (function () {
    var TG = "https://t.me/BEITALWATANAG";
    var st = document.createElement("style");
    st.textContent =
      ".ag-tgb{display:flex;align-items:center;gap:12px;flex-wrap:wrap;background:linear-gradient(90deg,#0B1F3F,#16305c);color:#fff;border-radius:16px;padding:14px 16px;margin:14px 0;font-family:Tajawal,system-ui,sans-serif}" +
      ".ag-tgb .i{font-size:26px;line-height:1}.ag-tgb .tx{flex:1;min-width:200px}.ag-tgb b{font-size:16px;font-weight:800}.ag-tgb small{display:block;color:#C9D3E6;font-size:13.5px}" +
      ".ag-tgb a,.ag-tgl a{background:#229ED9;color:#fff!important;text-decoration:none;font-weight:800;border-radius:999px;padding:9px 18px;white-space:nowrap;font-size:14px}" +
      ".ag-tgl{display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:#EAF6FC;border:1px solid #BFE3F5;color:#0B1F3F;border-radius:12px;padding:9px 12px;margin:0 0 12px;font:600 14px Tajawal,system-ui,sans-serif}" +
      ".ag-tgl span{flex:1;min-width:180px}.ag-tgl a{padding:6px 14px;font-size:13px}" +
      "[data-theme=dark] .ag-tgl{background:#10263a;border-color:#1f4a66;color:#E6EEF8}" +
      "@media print{.ag-tgb,.ag-tgl{display:none!important}}";
    document.head.appendChild(st);
    var go = '<a href="' + TG + '" target="_blank" rel="noopener">';
    var path = location.pathname.replace(/\.html$/, "").replace(/\/$/, "");
    // 1) bookings page: right under the numbers at the top
    if (path === "/dashboard") {
      var k = document.querySelector(".grid-kpi");
      if (k && !document.querySelector(".ag-tgb")) {
        var b = document.createElement("div"); b.className = "ag-tgb";
        b.innerHTML = '<div class="i">📢</div><div class="tx"><b>القطع بتتحجز دلوقتي</b><small>كل قطعة بتتحجز بتنزل على القناة في نفس اللحظة، وملخص كل يوم بالليل.</small></div>' + go + "تابع القناة على التليجرام</a>";
        k.parentNode.insertBefore(b, k.nextSibling);
      }
    }
    // 2) + 3) search page: one line above the results; it changes when the visitor looks at booked plots
    var ra = document.getElementById("resultsArea");
    if (ra && !document.querySelector(".ag-tgl")) {
      var l = document.createElement("div"); l.className = "ag-tgl";
      var txt = {
        open: "⏱ القطع دي ممكن تتحجز في أي لحظة. تابع القناة علشان تعرف أول بأول.",
        booked: "❌ القطعة اتحجزت؟ تابع القناة علشان تعرف لو قطعة رجعت تتاح."
      };
      var set = function (kind) { l.innerHTML = "<span>" + txt[kind] + "</span>" + go + "تابع القناة</a>"; };
      set("open");
      ra.parentNode.insertBefore(l, ra);
      var tog = document.getElementById("statusToggle");
      if (tog) tog.addEventListener("click", function (e) {
        var bt = e.target.closest("[data-status]"); if (!bt) return;
        set(bt.getAttribute("data-status") === "reserved" ? "booked" : "open");
      });
    }
    // 4) the maps page — the most visited page (2026-12-09): above the city cards, and inside a city under its numbers
    if (path === "/maps") {
      var add = function (before, text) {
        if (!before || !before.parentNode || before.parentNode.querySelector(":scope > .ag-tgl")) return;
        var l = document.createElement("div"); l.className = "ag-tgl";
        l.innerHTML = "<span>" + text + "</span>" + go + "تابع القناة</a>";
        before.parentNode.insertBefore(l, before);
      };
      add(document.getElementById("cities"), "📢 كل قطعة بتتحجز بتنزل على القناة في نفس اللحظة، بالمنطقة والمساحة والمقدم.");
      var lay = document.querySelector("#vCity .layout");
      add(lay, "📢 اعرف أول ما قطعة في المدينة دي تتحجز، وفاضل كام في كل منطقة.");
    }
  })();

  if (document.body.hasAttribute("data-no-wa")) return;
  var wf = document.querySelector(".wa-float"); if (wf) wf.style.display = "none";
  var ac = document.createElement("style");
  ac.textContent = ".ag-ask{position:fixed;bottom:18px;left:18px;z-index:59;display:flex;align-items:center;gap:8px;height:52px;padding:0 18px 0 16px;border:0;border-radius:999px;" +
    "background:#0B1F3F;color:#fff;font:800 15px Tajawal,system-ui,sans-serif;box-shadow:0 10px 26px rgba(11,31,63,.35);cursor:pointer;transition:bottom .2s,transform .15s}" +
    ".ag-ask:hover{transform:translateY(-2px)}.ag-ask b{color:#E8CC85;font-weight:900}.ag-ask .i{font-size:20px;line-height:1}" +
    "@media (max-width:560px){.ag-ask{height:50px;padding:0 14px}.ag-ask .t{display:none}}@media print{.ag-ask,.aga{display:none!important}}";
  document.head.appendChild(ac);
  var a = document.createElement("button");
  a.type = "button";
  a.className = "ag-ask";
  a.setAttribute("aria-label", "اسأل المساعد");
  a.innerHTML = '<span class="i">💬</span><span><span class="t">عندك سؤال؟ </span><b>اسأل المساعد</b></span>';
  a.onclick = function () {
    if (window.AGAssist) return window.AGAssist.toggle();
    a.disabled = true;
    var sc = document.createElement("script");
    sc.src = "/ag-assist.js?v=1";
    sc.onload = function () { a.disabled = false; window.AGAssist.open(); };
    sc.onerror = function () { a.disabled = false; location.href = "/faq.html"; };
    document.head.appendChild(sc);
  };
  document.body.appendChild(a);

  // stay above the maps page's bottom "filters" bar on phones
  function lift() {
    var fab = document.querySelector(".fab");
    var h = 0;
    if (fab && getComputedStyle(fab).display !== "none" && fab.offsetHeight) h = fab.offsetHeight + 14;
    a.style.bottom = (18 + h) + "px";
  }
  lift();
  window.addEventListener("resize", lift);
  setInterval(lift, 800);
})();

/* 3) save Supabase data (2026-11-11): the pages refresh themselves every few
   minutes; a tab left open in the background kept downloading all day.
   - while the tab is hidden (phone locked, another app/tab), wait until it is
     visible again before asking Supabase for data
   - the same request asked again within 60 s is answered from memory */
(function () {
  var orig = window.fetch;
  if (!orig) return;
  var SB = /(supabase\.co|data\.ahmedgaballah\.net)\/rest\/v1\//, cache = {}, keys = [], MAX_AGE = 60000;
  function visible() {
    if (!document.hidden) return Promise.resolve();
    return new Promise(function (ok) {
      function h() { if (!document.hidden) { document.removeEventListener("visibilitychange", h); ok(); } }
      document.addEventListener("visibilitychange", h);
    });
  }
  function header(init, name) {
    var h = init && init.headers;
    if (!h) return "";
    if (typeof h.get === "function") return h.get(name) || "";
    for (var k in h) if (k.toLowerCase() === name) return h[k];
    return "";
  }
  window.fetch = function (input, init) {
    var url = typeof input === "string" ? input : (input && input.url) || String(input || "");
    var method = String((init && init.method) || (input && input.method) || "GET").toUpperCase();
    if (!SB.test(url) || method !== "GET") return orig.apply(this, arguments);
    var self = this, args = arguments, key = url + "|" + header(init, "range");
    return visible().then(function () {
      var c = cache[key];
      if (c && Date.now() - c.t < MAX_AGE)
        return c.body.then(function (b) { return new Response(b, { status: c.status, headers: c.headers }); });
      return orig.apply(self, args).then(function (r) {
        if (r.ok) {
          var hd = { "content-type": r.headers.get("content-type") || "application/json" };
          var cr = r.headers.get("content-range"); if (cr) hd["content-range"] = cr;
          if (!cache[key]) { keys.push(key); if (keys.length > 40) delete cache[keys.shift()]; }
          cache[key] = { t: Date.now(), body: r.clone().text(), status: r.status, headers: hd };
          cache[key].body.catch(function () { delete cache[key]; });
        }
        return r;
      });
    });
  };
})();

/* 4) visitor counts (2026-11-11): Vercel Web Analytics — page views and visitors
   show up in Vercel > project > Analytics (free up to 50,000 page views a month) */
(function () {
  if (window.va || /localhost|127\.0\.0\.1/.test(location.hostname)) return;
  window.va = function () { (window.vaq = window.vaq || []).push(arguments); };
  var s = document.createElement("script");
  s.defer = true;
  s.src = "/_vercel/insights/script.js";
  document.head.appendChild(s);
})();

/* 5) rights line (2026-11-15): added at the bottom of every page's footer */
(function () {
  function add() {
    if (document.querySelector(".ag-rights")) return;
    var f = document.querySelector("footer");
    var d = document.createElement("div");
    d.className = "ag-rights";
    d.innerHTML = "© " + new Date().getFullYear() + " أحمد جاب الله — جميع الحقوق محفوظة";
    var s = document.createElement("style");
    s.textContent = ".ag-rights{width:100%;flex-basis:100%;text-align:center;font-size:12px;line-height:1.7;opacity:.75;" +
      "padding:10px 16px 14px;border-top:1px solid rgba(127,127,127,.18);margin-top:6px}" +
      "@media (max-width:700px){.ag-rights{padding-bottom:84px}}" +
      ".ag-sell{display:flex;align-items:center;gap:12px;max-width:1180px;margin:16px auto 4px;padding:14px 18px;border-radius:14px;" +
      "background:var(--gold-soft,#F7F0DE);border:1px solid var(--gold,#B8912F);color:var(--ink,#0B1F3F);text-decoration:none;box-sizing:border-box;width:calc(100% - 32px)}" +
      ".ag-sell>span:first-child{font-size:22px}.ag-sell b{display:block;font-size:15.5px;font-weight:900}" +
      ".ag-sell small{display:block;font-size:13px;opacity:.8}.ag-sell em{font-style:normal;margin-inline-start:auto;font-weight:900;white-space:nowrap;" +
      "background:var(--ink,#0B1F3F);color:var(--surface,#fff);border-radius:999px;padding:8px 16px;font-size:14px}" +
      ".ag-dsell{display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;margin-top:14px;padding:12px 16px;border-radius:14px;text-decoration:none;" +
      "background:var(--gold-soft,#F7F0DE);border:1px solid var(--gold,#B8912F);color:var(--ink,#0B1F3F)}" +
      ".ag-dsell b{font-size:15px;font-weight:900}.ag-dsell small{font-size:13px;opacity:.8}" +
      ".ag-dsell em{font-style:normal;margin-inline-start:auto;font-weight:900;font-size:14px;color:var(--gold-ink,#8a6a1c);white-space:nowrap}" +
      "@media (max-width:560px){.ag-sell{flex-wrap:wrap}.ag-sell em{margin-inline-start:0;width:100%;text-align:center}}";
    document.head.appendChild(s);
    // "sell your plot" strip on every page except the offer page itself (2026-11-19)
    if (!/\/offer(\.html)?$/.test(location.pathname) && !document.querySelector(".go.sell")) {
      var o = document.createElement("a");
      o.className = "ag-sell"; o.href = "/offer.html";
      o.innerHTML = "<span>💰</span><span><b>عندك قطعة عايز تبيعها؟</b><small>اعرضها بسرية — رقمك ومكان قطعتك مش هيتنشروا</small></span><em>اعرض قطعتك ←</em>";
      if (f) f.insertBefore(o, f.firstChild); else document.body.appendChild(o);
    }

    // dashboard: "booked a plot and want to sell?" line under the KPIs (2026-11-20)
    if (/\/dashboard(\.html)?$/.test(location.pathname) && !document.querySelector(".ag-dsell")) {
      var k = document.querySelector(".grid-kpi");
      if (k) {
        var ds = document.createElement("a");
        ds.className = "ag-dsell"; ds.href = "/offer.html";
        ds.innerHTML = "<span>💰</span><b>حجزت قطعة وعايز تبيعها؟</b><small>اعرضها بسرية — رقمك ومكان قطعتك مش هيتنشروا</small><em>اعرض قطعتك ←</em>";
        k.parentNode.insertBefore(ds, k.nextSibling);
      }
    }
    if (f) f.appendChild(d); else document.body.appendChild(d);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", add); else add();
})();
/* new site look (header, footer, fonts) for the Phase 11 pages */
(function(){if(document.getElementById('agb-js'))return;var s=document.createElement('script');s.id='agb-js';s.src='/assets/bridge.js?v=1';s.defer=true;document.head.appendChild(s)})();
