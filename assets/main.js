/* 锂电工坊 LiFab — 交互脚本 */
(function () {
  "use strict";

  /* ---------- 主题 ---------- */
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem("lifab-theme"); } catch (e) {}
  if (stored) root.setAttribute("data-theme", stored);
  else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    root.setAttribute("data-theme", "dark");
  }
  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("lifab-theme", next); } catch (e) {}
    });
  });

  /* ---------- 搜索 ---------- */
  var overlay = document.querySelector(".search-overlay");
  var input = overlay && overlay.querySelector("input");
  var results = overlay && overlay.querySelector(".search-results");
  var INDEX = window.LIFAB_INDEX || [];

  function render(q) {
    if (!results) return;
    var key = (q || "").trim().toLowerCase();
    var list = key
      ? INDEX.filter(function (it) {
          return (it.t + " " + it.k + " " + it.s).toLowerCase().indexOf(key) > -1;
        })
      : INDEX.slice(0, 6);
    if (!list.length) {
      results.innerHTML = '<div class="sr-item"><b>没有匹配条目</b><span>试试「涂布」「叠片」「压实密度」「露点」</span></div>';
      return;
    }
    results.innerHTML = list
      .map(function (it) {
        return '<a class="sr-item" href="' + it.u + '"><b>' + it.t + "</b><span>" + it.s + "</span></a>";
      })
      .join("");
  }

  function openSearch() {
    if (!overlay) return;
    overlay.classList.add("is-open");
    render("");
    if (input) { input.value = ""; setTimeout(function () { input.focus(); }, 30); }
  }
  function closeSearch() { overlay && overlay.classList.remove("is-open"); }

  document.querySelectorAll("[data-search-open]").forEach(function (b) {
    b.addEventListener("click", openSearch);
  });
  if (overlay) {
    overlay.addEventListener("click", function (e) { if (e.target === overlay) closeSearch(); });
    if (input) input.addEventListener("input", function (e) { render(e.target.value); });
  }
  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); }
    if (e.key === "Escape") closeSearch();
  });

  /* ---------- 滚动入场 ---------- */
  var io = "IntersectionObserver" in window
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px" })
    : null;
  document.querySelectorAll(".reveal").forEach(function (el, i) {
    el.style.transitionDelay = (i % 5) * 45 + "ms";
    if (io) io.observe(el); else el.classList.add("is-in");
  });

  /* ---------- 知识库 Tab ---------- */
  var tabs = document.querySelectorAll("[data-tab]");
  var panels = document.querySelectorAll("[data-panel]");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var id = tab.getAttribute("data-tab");
      tabs.forEach(function (t) { t.classList.toggle("is-on", t === tab); });
      panels.forEach(function (p) {
        var on = p.getAttribute("data-panel") === id;
        p.hidden = !on;
        if (on) p.querySelectorAll(".reveal").forEach(function (r) { r.classList.add("is-in"); });
      });
    });
  });

  /* ---------- 表格筛选 ---------- */
  document.querySelectorAll("[data-filter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var group = btn.getAttribute("data-filter");
      var val = btn.getAttribute("data-value");
      document.querySelectorAll('[data-filter="' + group + '"]').forEach(function (b) {
        b.classList.toggle("is-on", b === btn);
      });
      document.querySelectorAll('[data-rows="' + group + '"] tr[data-tag]').forEach(function (tr) {
        tr.hidden = val !== "all" && tr.getAttribute("data-tag") !== val;
      });
    });
  });

  /* ---------- 产能测算器 ---------- */
  var calc = document.getElementById("calc");
  if (calc) {
    var get = function (n) { return parseFloat(calc.querySelector('[name="' + n + '"]').value) || 0; };
    var fmt = function (v, d) {
      return v.toLocaleString("zh-CN", { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
    };
    var out = {
      cells: calc.querySelector("[data-out=cells]"),
      per: calc.querySelector("[data-out=per]"),
      hours: calc.querySelector("[data-out=hours]"),
      lines: calc.querySelector("[data-out=lines]")
    };
    function run() {
      var gwh = get("gwh"), ah = get("ah"), v = get("v"),
          yld = get("yld") || 1, oee = get("oee") || 1, ct = get("ct") || 1;
      var cellsRaw = (gwh * 1e9) / (ah * v);
      var cells = cellsRaw / yld;
      var hours = 8760 * 0.9 * oee;
      var per = (hours * 3600) / ct;
      var lines = Math.ceil(cells / per);
      out.cells.textContent = fmt(cells / 1e6, 2) + " M";
      out.hours.textContent = fmt(hours) + " h";
      out.per.textContent = fmt(per / 1e6, 2) + " M";
      out.lines.textContent = lines + " 台";
    }
    calc.addEventListener("input", run);
    run();
  }

  /* ---------- 文章目录高亮 ---------- */
  var toc = document.querySelector(".toc");
  if (toc) {
    var heads = Array.prototype.slice.call(document.querySelectorAll(".prose h2[id], .prose h3[id]"));
    var links = Array.prototype.slice.call(toc.querySelectorAll("a"));
    var onScroll = function () {
      var y = window.scrollY + 120, cur = null;
      heads.forEach(function (h) { if (h.offsetTop <= y) cur = h.id; });
      links.forEach(function (a) {
        a.classList.toggle("is-on", a.getAttribute("href") === "#" + cur);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- 复制 ---------- */
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      var done = function () {
        var old = btn.textContent;
        btn.textContent = "已复制";
        setTimeout(function () { btn.textContent = old; }, 1400);
      };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () {});
    });
  });
})();
