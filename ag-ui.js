/* ag-ui.js — shared touches for every page (2026-11-08):
   1) the page menu fits on a phone (no hidden "الخرائط" / "عنّي")
   2) a floating WhatsApp button on every page (search.html already has its own) */
(function () {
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

  // floating WhatsApp (skip pages that already have one)
  if (document.querySelector(".wa-float") || document.body.hasAttribute("data-no-wa")) return;
  var a = document.createElement("a");
  a.className = "ag-wa";
  a.href = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(MSG);
  a.target = "_blank";
  a.rel = "noopener";
  a.title = "كلّمني واتساب";
  a.setAttribute("aria-label", "واتساب");
  a.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.35 5.07L2 22l5.06-1.32A9.94 9.94 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm5.2 14.2c-.22.62-1.28 1.18-1.77 1.24-.45.06-1.02.09-1.65-.1-.38-.12-.87-.28-1.5-.55-2.64-1.14-4.36-3.8-4.5-3.98-.13-.18-1.08-1.44-1.08-2.75 0-1.3.68-1.94.92-2.2.24-.26.53-.33.7-.33.18 0 .35 0 .5.01.16.01.38-.06.6.46.22.53.75 1.83.82 1.96.07.13.11.29.02.47-.09.18-.13.29-.26.44-.13.16-.28.35-.4.47-.13.13-.27.28-.12.55.16.26.7 1.16 1.5 1.88 1.04.93 1.91 1.22 2.17 1.36.26.13.42.11.57-.07.16-.18.66-.77.84-1.04.18-.26.35-.22.6-.13.24.09 1.54.73 1.8.86.27.13.44.2.51.31.07.11.07.62-.15 1.24z"/></svg>';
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
