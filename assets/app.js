/* LMS Ôn tập — ứng dụng một trang, chạy hoàn toàn trên trình duyệt (dữ liệu lưu trong localStorage).
   Hai giao diện: "classic" (mặc định, kiểu Moodle cổ điển) và "modern". */
(function () {
  "use strict";
  var C = window.COURSE, PAGES = window.PAGES, BANK0 = window.QUESTION_BANK, CATS = window.CATEGORIES, OBJS = window.OBJECTIVES;
  var LS_KEY = "mocklms.genai.v1";
  var app = document.getElementById("app");
  var modalRoot = document.getElementById("modal-root");
  var timerHandle = null;
  var DOMAINS = { "1": "Nền tảng AI tạo sinh", "2": "Prompt cơ bản", "3": "Tinh chỉnh và xác minh", "4": "Pháp lý, rủi ro, xã hội" };

  /* ---------- Lưu trữ ---------- */
  function defaults() { return { completion: {}, attempts: {}, submissions: {}, forum: [], custom: [], drawer: true, collapsed: {}, theme: "classic", qstats: {}, imports: [] }; }
  function load() {
    try { var s = JSON.parse(localStorage.getItem(LS_KEY) || "{}"); var d = defaults(); for (var k in d) if (s[k] === undefined) s[k] = d[k]; return s; }
    catch (e) { return defaults(); }
  }
  var state = load();
  function save() { try { localStorage.setItem(LS_KEY, JSON.stringify(state)); return true; } catch (e) { return false; } }
  function isClassic() { return state.theme !== "modern"; }

  /* ---------- Tiện ích ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function nl2br(s) { return esc(s).replace(/\n/g, "<br>"); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function range(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function fmtDate(t) { if (!t) return "—"; var d = new Date(t); return d.toLocaleString("vi-VN", { weekday: "long", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }); }
  function fmtDur(ms) { var s = Math.max(0, Math.round(ms / 1000)); var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), ss = s % 60; var out = []; if (h) out.push(h + " giờ"); if (m) out.push(m + " phút"); if (ss || !out.length) out.push(ss + " giây"); return out.join(" "); }
  function fmtNum(x, d) { return Number(x).toFixed(d == null ? 2 : d).replace(".", ","); }
  function pct(g) { return Math.round(g * 10) + "%"; }
  function clock(ms) { var s = Math.max(0, Math.ceil(ms / 1000)); var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), ss = s % 60; return (h ? h + ":" : "") + String(m).padStart(2, "0") + ":" + String(ss).padStart(2, "0"); }
  function stripTags(s) { return String(s || "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ").trim(); }
  function normC(c) { return c.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").charAt(0) || c; }
  function norm(s) { return String(s).split("").map(normC).join(""); }

  /* ---------- Chỉ mục khóa học ---------- */
  var ACTS = {}, ACT_SECTION = {};
  C.sections.forEach(function (sec) { sec.activities.forEach(function (a) { ACTS[a.id] = a; ACT_SECTION[a.id] = sec; }); });
  function allQuestions() { return BANK0.concat(state.custom || []); }
  function catName(id) { for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i].name; return id; }
  function objName(id) { for (var i = 0; i < OBJS.length; i++) if (OBJS[i].id === id) return OBJS[i].name; return id; }
  function inCat(q, cat) { return q.cat === cat || (q.cat || "").indexOf(cat + ".") === 0; }
  function objMatch(q, o) { if (!q.obj) return false; var l = Array.isArray(o) ? o : [o]; return l.some(function (x) { return q.obj === x || q.obj.indexOf(x + ".") === 0; }); }
  function pickMatch(q, p) { return p.cat ? inCat(q, p.cat) : p.obj ? objMatch(q, p.obj) : false; }
  function getAct(id) {
    if (ACTS[id]) return ACTS[id];
    var im = (state.imports || []).filter(function (x) { return x.id === id; })[0];
    if (im) return { id: im.id, type: "quiz", name: im.name, desc: "Quiz nhập từ tệp " + im.file, quiz: { questions: im.questions, pass: im.pass || 0 }, imported: true };
    return null;
  }
  function actOf(at) { return getAct(at.quizId) || at.virt; }
  function baseCrumbs(a) {
    var sec = ACT_SECTION[a.id];
    if (sec) return [{ text: sec.name, href: "#/s" + sec.id }];
    if (a.imported) return [{ text: "Nhập quiz", href: "#/import" }];
    return [{ text: "Luyện điểm yếu", href: "#/drill" }];
  }
  function quizHome(a) { return a.back || "#/" + a.id; }

  var TYPE_LABEL = { quiz: "Bài trắc nghiệm", assign: "Bài tập", video: "Video bài giảng", page: "Trang", resource: "Tệp", forum: "Diễn đàn" };
  var ICONS = {
    quiz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    assign: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 18v-6M9 15h6"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="15" height="14" rx="2"/><path d="M17 10l5-3v10l-5-3z"/></svg>',
    page: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/></svg>',
    resource: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>',
    forum: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>'
  };
  function icon(type) { return '<span class="icon i-' + type + '" aria-hidden="true">' + (ICONS[type] || "") + "</span>"; }
  function svg(path) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + "</svg>"; }
  var UI = {
    menu: svg('<path d="M4 6h16M4 12h16M4 18h10"/>'),
    home: svg('<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),
    list: svg('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'),
    chart: svg('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
    target: svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'),
    chev: svg('<path d="M6 9l6 6 6-6"/>'),
    info: svg('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>'),
    search: svg('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>'),
    inbox: svg('<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>')
  };
  var mobileDrawer = false;
  function isMobile() { return window.matchMedia("(max-width: 1023px)").matches; }
  function applyDrawer() { if (isClassic()) { document.body.classList.remove("drawer-open"); return; } document.body.classList.toggle("drawer-open", isMobile() ? mobileDrawer : !!state.drawer); }
  function toggleDrawer() { if (isMobile()) mobileDrawer = !mobileDrawer; else { state.drawer = !state.drawer; save(); } applyDrawer(); }
  function empty(title, text) { return '<div class="empty">' + UI.inbox + "<b>" + esc(title) + "</b>" + (text || "") + "</div>"; }
  function fmtScore(g) { return fmtNum(g) + '<small> / 10</small>'; }

  /* ---------- Giao diện ---------- */
  function syncTheme() {
    var t = isClassic() ? "classic" : "modern";
    document.documentElement.className = "theme-" + t;
    document.body.classList.toggle("theme-classic", t === "classic");
    document.body.classList.toggle("theme-modern", t === "modern");
    if (t === "classic") document.body.classList.remove("drawer-open");
    var c = document.getElementById("cssClassic"), m = document.getElementById("cssModern");
    if (c) c.media = t === "classic" ? "all" : "not all";
    if (m) m.media = t === "modern" ? "all" : "not all";
  }
  function setTheme(t) {
    state.theme = t; save();
    syncTheme();
    mobileDrawer = false; render(); window.scrollTo(0, 0);
  }
  function themeBtn() {
    return '<button class="theme-btn" data-theme-toggle title="Chuyển giao diện">' + (isClassic() ? "Giao diện hiện đại" : "Giao diện cổ điển") + "</button>";
  }

  /* ---------- Hoàn thành & điểm ---------- */
  function quizAttempts(qid) { return (state.attempts[qid] || []); }
  function finishedAttempts(qid) { return quizAttempts(qid).filter(function (a) { return a.state === "finished"; }); }
  function activeAttempt(qid) { var l = quizAttempts(qid); for (var i = 0; i < l.length; i++) if (l[i].state === "inprogress") return l[i]; return null; }
  function bestGrade(qid) { var f = finishedAttempts(qid); if (!f.length) return null; return Math.max.apply(null, f.map(function (a) { return a.grade; })); }
  function isDone(a) {
    if (a.type === "label") return null;
    if (a.type === "quiz") { var b = bestGrade(a.id); if (b === null) return false; return a.quiz.pass ? b >= a.quiz.pass / 10 - 1e-9 : true; }
    if (a.type === "assign") return !!state.submissions[a.id];
    return !!state.completion[a.id];
  }
  function trackable() { var l = []; C.sections.forEach(function (s) { s.activities.forEach(function (a) { if (a.type !== "label") l.push(a); }); }); return l; }
  function completionBadge(a) {
    var d = isDone(a); if (d === null) return "";
    if (a.type === "quiz") {
      var b = bestGrade(a.id);
      if (b === null) return '<span class="badge todo">' + (a.quiz.pass ? "Cần đạt ≥ " + a.quiz.pass + "%" : "Chưa làm") + "</span>";
      return '<span class="badge ' + (d ? "done" : "fail") + '">' + (d ? "✓ " : "") + fmtNum(b) + " / 10</span>";
    }
    if (a.type === "assign") return '<span class="badge ' + (d ? "done" : "todo") + '">' + (d ? "✓ Đã nộp" : "Chưa nộp") + "</span>";
    return '<button class="btn btn-sm ' + (d ? "btn-done" : "btn-outline") + '" data-toggle-done="' + a.id + '" aria-pressed="' + (d ? "true" : "false") + '">' + (d ? "✓ Đã xong" : "Đánh dấu đã xong") + "</button>";
  }

  /* ---------- Khung trang ---------- */
  function layout(opts, inner) { if (isClassic()) layoutClassic(opts, inner); else layoutModern(opts, inner); bindCommon(); }

  function layoutModern(opts, inner) {
    var r0 = currentRoute()[0];
    var where = { results: "results", grades: "results", bank: "bank", drill: "drill", import: "import" }[r0] || (opts.currentAct === "drill" ? "drill" : "course");
    function cur(k) { return where === k ? ' aria-current="page"' : ""; }
    var nav = '<a class="skip" href="#main">Chuyển tới nội dung chính</a><header class="navbar">' +
      '<button class="icon-btn" id="drawerBtn" aria-label="Mục lục khóa học" aria-controls="drawer">' + UI.menu + "</button>" +
      '<a class="brand" href="#/"><span class="brand-mark" aria-hidden="true">LMS</span><span>GenAI LMS</span></a>' +
      '<nav class="navlinks" aria-label="Điều hướng chính"><a href="#/"' + cur("course") + '>Khóa học</a>' +
      '<a href="#/drill"' + cur("drill") + '>Luyện điểm yếu</a>' +
      '<a href="#/results"' + cur("results") + '>Kết quả</a>' +
      '<a href="#/import"' + cur("import") + '>Nhập quiz</a>' +
      '<a href="#/bank"' + cur("bank") + '>Ngân hàng</a></nav>' +
      '<div class="nav-right"><a class="icon-btn" href="#/search/" aria-label="Tìm trong khóa học" title="Tìm trong khóa học">' + UI.search + '</a>' + themeBtn() + '<span class="avatar" aria-hidden="true">HV</span></div></header>';
    var drawer = '<aside class="drawer" id="drawer" aria-label="Mục lục khóa học">' + courseIndex(opts.currentAct) + '</aside><div class="drawer-backdrop" id="drawerBack"></div>';
    var tabbar = '<nav class="tabbar" aria-label="Điều hướng"><a href="#/"' + cur("course") + ">" + UI.home + "Khóa học</a>" +
      '<button id="tabIndex">' + UI.list + "Mục lục</button>" +
      '<a href="#/drill"' + cur("drill") + ">" + UI.target + "Luyện tập</a>" +
      '<a href="#/results"' + cur("results") + ">" + UI.chart + "Kết quả</a></nav>";
    var footer = '<div class="footer">Bản mô phỏng giao diện LMS để tự ôn tập, không phải hệ thống chính thức. Ghi chú, bài tập và câu hỏi được biên soạn lại theo chủ đề của khóa học.</div>';
    app.innerHTML = nav + '<div class="page">' + drawer + '<div class="main-wrap"><main class="main" id="main" tabindex="-1">' + inner + footer + "</main></div></div>" + tabbar;
    applyDrawer();
    document.getElementById("drawerBtn").onclick = toggleDrawer;
    document.getElementById("tabIndex").onclick = toggleDrawer;
    document.getElementById("drawerBack").onclick = function () { mobileDrawer = false; applyDrawer(); };
    var curItem = app.querySelector(".ci-item.current"); if (curItem) curItem.scrollIntoView({ block: "nearest" });
  }
  function courseIndex(cur) {
    var h = "<h5>Mục lục khóa học</h5>";
    C.sections.forEach(function (s) {
      h += '<div class="ci-section"><a href="#/s' + s.id + '">' + esc(s.name) + "</a>";
      s.activities.forEach(function (a) {
        if (a.type === "label") return;
        var d = isDone(a);
        h += '<a class="ci-item' + (cur === a.id ? " current" : "") + '" href="#/' + a.id + '"><span class="ci-dot' + (d ? " done" : "") + '"></span><span>' + esc(a.name) + "</span></a>";
      });
      h += "</div>";
    });
    return h;
  }

  function layoutClassic(opts, inner) {
    var r0 = currentRoute()[0], tr = trackable(), done = tr.filter(isDone).length;
    var links = [["#/guide", "Hướng dẫn", "guide"], ["#/s5", "Luyện thi", "s5"], ["#/mock", "Thi mô phỏng", "mock"], ["#/drill", "Luyện điểm yếu", "drill"], ["#/results", "Kết quả của tôi", "results"], ["#/import", "Nhập quiz", "import"]];
    var q = r0 === "search" ? decodeURIComponent(currentRoute().slice(1).join("/") || "") : "";
    var head = '<a class="skip" href="#main">Chuyển tới nội dung chính</a>' +
      '<header class="c-head"><a class="c-logo" href="#/" aria-label="Trang chủ GenAI LMS"><span class="c-mark"><b>Gen</b><i>AI</i></span><span class="c-sys">Hệ thống<br>Ôn tập trực tuyến</span></a>' +
      '<div class="c-right"><div class="c-prog"><span>Đã hoàn thành <b>' + done + "/" + tr.length + '</b> hoạt động</span><div class="c-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + tr.length + '" aria-valuenow="' + done + '"><i style="width:' + (done / tr.length * 100).toFixed(1) + '%"></i></div></div>' + themeBtn() + "</div></header>" +
      '<nav class="c-nav" aria-label="Điều hướng chính"><a class="c-home" href="#/">GenAI LMS</a>' +
      '<button class="c-burger" id="cBurger" aria-expanded="false" aria-controls="cLinks" aria-label="Mở menu"><span></span><span></span><span></span></button>' +
      '<div class="c-links" id="cLinks">' + links.map(function (l) { return '<a href="' + l[0] + '"' + (r0 === l[2] ? ' aria-current="page"' : "") + ">" + l[1] + "</a>"; }).join("") + "</div>" +
      '<form class="c-search" id="cSearch" role="search"><input type="search" id="cQ" placeholder="Tìm trong khóa học" aria-label="Tìm trong khóa học" value="' + esc(q) + '"><button type="submit" aria-label="Tìm">' + UI.search + "</button></form></nav>";
    var side = '<aside class="c-side" id="cSide" aria-label="Khối bên">' + navBlock(opts.currentAct) + adminBlock() + "</aside>";
    var foot = '<footer class="c-foot">Bản mô phỏng giao diện LMS để tự ôn tập, không phải hệ thống chính thức. Ghi chú, bài tập và câu hỏi được biên soạn lại theo chủ đề của khóa học. Tiến độ chỉ lưu trên trình duyệt này.</footer>';
    app.innerHTML = head + '<div class="c-page"><div class="c-crumb" id="cCrumb"></div><div class="c-cols"><main class="c-main" id="main" tabindex="-1">' + inner + "</main>" + side + "</div></div>" + foot;
    var bc = app.querySelector("#main .breadcrumb"); if (bc) document.getElementById("cCrumb").appendChild(bc);
    var qn = app.querySelector("#main .qnav");
    if (qn) {
      var blk = document.createElement("section"); blk.className = "block";
      blk.innerHTML = '<h2 class="block-h">Bảng câu hỏi</h2><div class="block-b"></div>';
      blk.querySelector(".block-b").appendChild(qn);
      var sideEl = document.getElementById("cSide"); sideEl.insertBefore(blk, sideEl.firstChild);
    }
    var burger = document.getElementById("cBurger");
    burger.onclick = function () { var open = app.querySelector(".c-nav").classList.toggle("open"); burger.setAttribute("aria-expanded", open ? "true" : "false"); };
    document.getElementById("cSearch").onsubmit = function (e) { e.preventDefault(); var v = document.getElementById("cQ").value.trim(); location.hash = "#/search/" + encodeURIComponent(v); };
  }
  function navBlock(curId) {
    var curSec = curId && ACT_SECTION[curId] ? ACT_SECTION[curId].id : null;
    var r = currentRoute(); if (curSec === null && /^s\d+$/.test(r[0])) curSec = +r[0].slice(1);
    var h = '<section class="block"><h2 class="block-h">Điều hướng</h2><div class="block-b"><ul class="tree"><li><a href="#/">Trang chủ</a></li><li><span class="tree-course">' + esc(C.title) + "</span><ul>";
    C.sections.forEach(function (s) {
      h += "<li><details" + (s.id === curSec ? " open" : "") + '><summary><a href="#/s' + s.id + '">' + esc(s.nav || s.name) + "</a></summary><ul>";
      s.activities.forEach(function (a) {
        if (a.type === "label") return;
        h += '<li><a href="#/' + a.id + '"' + (a.id === curId ? ' class="cur" aria-current="page"' : "") + ">" + icon(a.type) + "<span>" + esc(a.name) + "</span></a></li>";
      });
      h += "</ul></details></li>";
    });
    return h + "</ul></li></ul></div></section>";
  }
  function adminBlock() {
    return '<section class="block"><h2 class="block-h">Khu vực quản lý</h2><div class="block-b"><ul class="admin">' +
      '<li><a href="#/drill">Luyện điểm yếu</a></li><li><a href="#/results">Kết quả theo mục tiêu thi</a></li>' +
      '<li><a href="#/import">Nhập quiz từ Moodle</a></li><li><a href="#/bank">Ngân hàng câu hỏi</a></li>' +
      '<li><button class="linkbtn" data-reset>Xóa toàn bộ tiến độ</button></li></ul></div></section>';
  }
  function crumbs(items) {
    var sep = '<span class="sep" aria-hidden="true">' + (isClassic() ? "›" : "/") + "</span>";
    var h = '<nav class="breadcrumb" aria-label="Breadcrumb">' + (isClassic() ? '<a href="#/">Trang chủ</a>' + sep : "") + (items.length ? '<a href="#/">' + esc(C.title) + "</a>" : '<span aria-current="page">' + esc(C.title) + "</span>");
    items.forEach(function (it) { h += sep + (it.href ? '<a href="' + it.href + '">' + esc(it.text) + "</a>" : '<span aria-current="page">' + esc(it.text) + "</span>"); });
    return h + "</nav>";
  }
  function bindCommon() {
    app.querySelectorAll("[data-toggle-done]").forEach(function (b) {
      b.onclick = function (e) { e.preventDefault(); var id = b.getAttribute("data-toggle-done"); state.completion[id] = !state.completion[id]; save(); render(); };
    });
    app.querySelectorAll("[data-theme-toggle]").forEach(function (b) { b.onclick = function () { setTheme(isClassic() ? "modern" : "classic"); }; });
    app.querySelectorAll("[data-reset]").forEach(function (b) { b.onclick = function (e) { e.preventDefault(); confirmReset(); }; });
    var j = document.getElementById("jumpSel"); if (j) j.onchange = function () { if (j.value) location.hash = "#/" + j.value; };
  }
  function confirmReset() {
    modal("Xóa toàn bộ tiến độ", "<p>Xóa toàn bộ lần làm bài, đánh dấu hoàn thành, bài nộp và kết quả luyện tập? Câu hỏi và quiz bạn đã nhập vẫn được giữ lại. Không thể hoàn tác.</p>",
      [{ text: "Hủy" }, { text: "Xóa", primary: true, fn: function () { var keep = { custom: state.custom, imports: state.imports, theme: state.theme }; state = defaults(); for (var k in keep) state[k] = keep[k]; save(); render(); } }]);
  }

  /* ---------- Trang khóa học ---------- */
  function reqText(a) {
    if (a.type === "quiz") return "Yêu cầu: " + quizCount(a) + " câu, đạt từ " + a.quiz.pass + "%" + (a.quiz.timeLimit ? ", " + a.quiz.timeLimit + " phút" : "");
    if (a.type === "page" && a.mins) return "Thời lượng: khoảng " + a.mins + " phút" + (a.obj ? " · Mục tiêu thi: " + a.obj.join(", ") : "");
    if (a.type === "assign") return "Nộp bài làm trực tuyến";
    return "";
  }
  function classicStatus(a) {
    var d = isDone(a);
    if (a.type === "quiz") {
      var b = bestGrade(a.id);
      if (b === null) return '<span class="st st-todo">' + (activeAttempt(a.id) ? "Đang làm" : "Chưa làm") + "</span>";
      return '<span class="st ' + (d ? "st-ok" : "st-bad") + '">' + (d ? "Đạt" : "Chưa đạt") + " · " + pct(b) + "</span>";
    }
    if (a.type === "assign") return '<span class="st ' + (d ? "st-ok" : "st-todo") + '">' + (d ? "Đã nộp" : "Chưa nộp") + "</span>";
    return '<button class="btn btn-sm ' + (d ? "btn-done" : "btn-secondary") + '" data-toggle-done="' + a.id + '" aria-pressed="' + (d ? "true" : "false") + '">' + (d ? "✓ Đã xong" : "Đánh dấu đã xong") + "</button>";
  }
  function bannerSvg() {
    var P = [[520, 70], [585, 38], [650, 96], [720, 52], [790, 108], [860, 60], [600, 160], [680, 182], [760, 170], [840, 150], [540, 190], [905, 128], [710, 118]];
    var lines = "";
    P.forEach(function (p, i) {
      P.map(function (q, j) { return { j: j, d: Math.hypot(p[0] - q[0], p[1] - q[1]) }; }).filter(function (x) { return x.j > i; }).sort(function (a, b) { return a.d - b.d; }).slice(0, 2)
        .forEach(function (x) { lines += '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + P[x.j][0] + '" y2="' + P[x.j][1] + '"/>'; });
    });
    var dots = P.map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i % 3 === 0 ? 7 : 4.5) + '"' + (i % 4 === 1 ? ' class="hot"' : "") + "/>"; }).join("");
    return '<svg class="c-banner-art" viewBox="0 0 960 220" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><defs><linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#003a42"/><stop offset="1" stop-color="#005d69"/></linearGradient></defs>' +
      '<rect width="960" height="220" fill="url(#bg1)"/><g class="ln">' + lines + '</g><g class="dt">' + dots + "</g></svg>";
  }
  function viewCourse(focusSection) { if (isClassic()) viewCourseClassic(focusSection); else viewCourseModern(focusSection); }
  function viewCourseClassic(focus) {
    var b = C.banner;
    var h = crumbs([]) + '<h1 class="sr-only">' + esc(C.title) + "</h1>" +
      '<div class="c-banner">' + bannerSvg() + '<div class="c-banner-t"><span class="k">' + esc(b.kicker) + "</span><strong>" + esc(b.line1) + "<br><em>" + esc(b.line2) + '</em></strong><span class="tg">' + esc(b.tagline) + "</span></div></div>";
    C.sections.forEach(function (s) {
      h += '<section class="c-sec" id="sec-' + s.id + '"><h2 class="c-sec-h">' + esc(s.name) + "</h2>" +
        (s.sub ? '<p class="c-sec-sub">' + esc(s.sub) + "</p>" : "") + (s.summary ? "<p>" + esc(s.summary) + "</p>" : "") +
        (s.bullets ? '<ul class="c-bul">' + s.bullets.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "") + '<ul class="c-acts">';
      s.activities.forEach(function (a) {
        if (a.type === "label") { h += '<li class="c-label">' + esc(a.name) + "</li>"; return; }
        var req = reqText(a);
        h += '<li class="c-act">' + icon(a.type) + '<div class="c-act-m"><a href="#/' + a.id + '">' + esc(a.name) + "</a>" + (req ? '<div class="c-req">' + esc(req) + "</div>" : "") + '</div><div class="c-act-s">' + classicStatus(a) + "</div></li>";
      });
      h += "</ul></section>";
    });
    layout({}, h);
    if (focus != null) { var el = document.getElementById("sec-" + focus); if (el) el.scrollIntoView({ block: "start" }); }
  }
  function viewCourseModern(focusSection) {
    var tr = trackable(), done = tr.filter(isDone).length, p = Math.round(done / tr.length * 100);
    var quizzes = tr.filter(function (a) { return a.type === "quiz"; });
    var quizTried = quizzes.filter(function (a) { return bestGrade(a.id) !== null; }).length;
    var exams = C.sections[5].activities;
    var examPassed = exams.filter(isDone).length;
    var next = tr.filter(function (a) { return !isDone(a); })[0];
    var R = 52, CIRC = 2 * Math.PI * R;
    var h = '<section class="hero panel"><div class="hero-main"><div class="eyebrow">' + esc(C.banner.kicker) + "</div>" +
      "<h1>" + esc(C.title) + "</h1>" +
      "<p>4 buổi học, " + quizzes.length + " bài trắc nghiệm, 4 quiz luyện thi và một bài thi mô phỏng 45 câu. Mọi câu hỏi đều gắn mục tiêu thi để bạn biết mình cần ôn phần nào.</p>" +
      (next ? '<a class="btn btn-primary btn-lg" href="#/' + next.id + '">' + (done ? "Học tiếp: " : "Bắt đầu: ") + esc(next.name) + "</a>" : '<span class="badge done">✓ Bạn đã hoàn thành toàn bộ khóa học</span>') +
      '</div><div class="ring" role="img" aria-label="Hoàn thành ' + p + '%"><svg viewBox="0 0 120 120"><circle class="track" cx="60" cy="60" r="' + R + '" fill="none" stroke-width="10"/>' +
      '<circle class="val" cx="60" cy="60" r="' + R + '" fill="none" stroke-width="10" stroke-dasharray="' + CIRC.toFixed(1) + '" stroke-dashoffset="' + (CIRC * (1 - p / 100)).toFixed(1) + '"/></svg>' +
      '<div class="lbl"><div><b>' + p + "%</b><span>hoàn thành</span></div></div></div></section>" +
      '<div class="stats s3"><div class="stat"><div class="k">Hoạt động đã xong</div><div class="v">' + done + "<small> / " + tr.length + "</small></div></div>" +
      '<div class="stat"><div class="k">Bài trắc nghiệm đã làm</div><div class="v">' + quizTried + "<small> / " + quizzes.length + "</small></div></div>" +
      '<div class="stat"><div class="k">Luyện thi đã đạt</div><div class="v">' + examPassed + "<small> / " + exams.length + "</small></div></div></div>" +
      '<div class="toolbar"><button id="expandAll">Mở rộng tất cả</button><button id="collapseAll">Thu gọn tất cả</button></div>';
    C.sections.forEach(function (s) {
      var col = state.collapsed[s.id];
      var tracked = s.activities.filter(function (a) { return a.type !== "label"; });
      var sd = tracked.filter(isDone).length;
      h += '<section class="section panel' + (col ? " collapsed" : "") + '" id="sec-' + s.id + '">' +
        '<h2 class="section-title"><button class="section-head" data-sec="' + s.id + '" aria-expanded="' + (col ? "false" : "true") + '" aria-controls="secb-' + s.id + '">' +
        '<span class="chev" aria-hidden="true">' + UI.chev + '</span><span class="txt"><span class="kick">' + esc(s.sub || (s.id === 0 ? "Giới thiệu" : "Tài liệu thêm")) + '</span><span class="nm">' + esc(s.name) + "</span></span>" +
        '<span class="badge ' + (sd === tracked.length ? "done" : "todo") + '">' + sd + "/" + tracked.length + "</span></button></h2>" +
        '<div class="section-body" id="secb-' + s.id + '"><div class="section-inner"><div class="section-pad">' + (s.summary ? '<p class="section-summary">' + esc(s.summary) + "</p>" : "");
      s.activities.forEach(function (a) {
        if (a.type === "label") { h += '<div class="activity-label">' + esc(a.name.replace(/:$/, "")) + "</div>"; return; }
        var sub = reqText(a) || TYPE_LABEL[a.type];
        h += '<div class="activity">' + icon(a.type) + '<div class="meta"><a class="name" href="#/' + a.id + '">' + esc(a.name) + '</a><div class="type">' + esc(sub) + '</div></div><div class="side">' + completionBadge(a) + "</div></div>";
      });
      h += "</div></div></div></section>";
    });
    layout({}, h);
    app.querySelectorAll(".section-head").forEach(function (el) {
      el.onclick = function () {
        var id = el.getAttribute("data-sec"); state.collapsed[id] = !state.collapsed[id]; save();
        el.closest(".section").classList.toggle("collapsed", !!state.collapsed[id]); el.setAttribute("aria-expanded", state.collapsed[id] ? "false" : "true");
      };
    });
    document.getElementById("expandAll").onclick = function (e) { e.preventDefault(); state.collapsed = {}; save(); render(); };
    document.getElementById("collapseAll").onclick = function (e) { e.preventDefault(); C.sections.forEach(function (s) { state.collapsed[s.id] = true; }); save(); render(); };
    if (focusSection != null) {
      state.collapsed[focusSection] = false;
      var el = document.getElementById("sec-" + focusSection);
      if (el) { el.classList.remove("collapsed"); el.querySelector(".section-head").setAttribute("aria-expanded", "true"); el.scrollIntoView({ block: "start" }); window.scrollBy(0, -70); }
    }
  }

  /* ---------- Trang hoạt động ---------- */
  function viewMod(id) {
    var a = getAct(id); if (!a) return notFound();
    if (a.type === "quiz") return viewQuiz(a);
    var h = crumbs(baseCrumbs(a).concat([{ text: a.name }])) + modHead(a);
    if (a.type === "page" || a.type === "resource" || a.type === "video") {
      h += '<div class="content">' + (PAGES[a.page] || "") + "</div>" + navNext(a);
    } else if (a.type === "assign") {
      h += viewAssign(a);
    } else if (a.type === "forum") {
      h += viewForum();
    }
    layout({ currentAct: id }, h);
    if (a.type === "assign") bindAssign(a);
    if (a.type === "forum") bindForum();
  }
  function navNext(a) {
    if (!ACT_SECTION[a.id]) return "";
    var list = trackable();
    var i = list.indexOf(a), prev = list[i - 1], next = list[i + 1], cl = isClassic();
    var h = '<nav class="pager" aria-label="Hoạt động trước và sau">' +
      (prev ? '<a class="prev" href="#/' + prev.id + '"><span class="dir">' + (cl ? "◄ Trước" : "← Trước") + '</span><span class="ttl">' + esc(prev.name) + "</span></a>" : "<span></span>") +
      '<div class="jump"><label class="sr-only" for="jumpSel">Chuyển tới hoạt động</label><select id="jumpSel"><option value="">Chuyển tới...</option>' +
      C.sections.map(function (s) {
        return '<optgroup label="' + esc(s.name) + '">' + s.activities.filter(function (x) { return x.type !== "label"; }).map(function (x) { return '<option value="' + x.id + '">' + esc(x.name) + "</option>"; }).join("") + "</optgroup>";
      }).join("") + "</select></div>" +
      (next ? '<a class="next" href="#/' + next.id + '"><span class="dir">' + (cl ? "Tiếp ►" : "Tiếp theo →") + '</span><span class="ttl">' + esc(next.name) + "</span></a>" : "<span></span>") + "</nav>";
    return h;
  }
  function modHead(a) {
    var meta = [];
    if (a.mins) meta.push("Thời lượng: khoảng " + a.mins + " phút");
    if (a.obj) meta.push("Mục tiêu thi: " + a.obj.join(", "));
    var badge = a.type === "quiz" ? "" : completionBadge(a);
    if (isClassic()) {
      return '<div class="mod-head"><h1 class="mod-title">' + icon(a.type) + "<span>" + esc(a.name) + "</span></h1>" +
        (meta.length ? '<p class="mod-meta">' + esc(meta.join(" · ")) + "</p>" : "") + (a.type === "quiz" || a.type === "assign" ? "" : '<div class="mod-done">' + badge + "</div>") + "</div>";
    }
    return '<div class="mod-head">' + icon(a.type) + '<div><div class="eyebrow">' + (TYPE_LABEL[a.type] || "") + (meta.length ? " · " + esc(meta.join(" · ")) : "") + "</div><h1>" + esc(a.name) + "</h1>" + badge + "</div></div>";
  }

  function viewAssign(a) {
    var sub = state.submissions[a.id];
    var h = '<div class="content">' + (PAGES[a.page] || "") + "</div>";
    h += '<h3 style="margin-top:28px">Trạng thái bài nộp</h3><table class="generaltable review-summary">' +
      "<tr><th>Trạng thái</th><td>" + (sub ? '<span class="badge done">Đã nộp</span>' : "Chưa nộp bài") + "</td></tr>" +
      "<tr><th>Lần chỉnh sửa cuối</th><td>" + (sub ? fmtDate(sub.time) : "—") + "</td></tr></table>";
    h += '<div class="box soft"><label for="subText"><b>Bài làm trực tuyến</b> <span class="muted">(chỉ lưu trên trình duyệt này)</span></label>' +
      '<textarea id="subText" class="mt" placeholder="Nhập bài làm của bạn...">' + esc(sub ? sub.text : "") + "</textarea>" +
      '<div class="mt"><button class="btn btn-primary" id="subSave">' + (sub ? "Lưu thay đổi" : "Nộp bài") + "</button> " +
      (sub ? '<button class="btn btn-outline" id="subDel">Xóa bài nộp</button>' : "") + "</div></div>";
    return h + navNext(a);
  }
  function bindAssign(a) {
    document.getElementById("subSave").onclick = function () {
      var t = document.getElementById("subText").value.trim(); if (!t) { alert("Bài làm đang trống."); return; }
      state.submissions[a.id] = { text: t, time: Date.now() }; save(); render();
    };
    var del = document.getElementById("subDel"); if (del) del.onclick = function () { if (confirm("Xóa bài nộp này?")) { delete state.submissions[a.id]; save(); render(); } };
  }

  function viewForum() {
    var h = '<p>Nơi ghi lại câu hỏi và ghi chú thảo luận của bạn trong quá trình ôn tập (chỉ lưu trên trình duyệt này).</p>' +
      '<div class="box soft"><input type="text" id="fTitle" placeholder="Tiêu đề" style="width:100%;margin-bottom:8px"><textarea id="fBody" placeholder="Nội dung"></textarea>' +
      '<div class="mt"><button class="btn btn-primary" id="fPost">Đăng chủ đề</button></div></div>';
    if (!state.forum.length) h += empty("Chưa có chủ đề nào", "Đăng câu hỏi hoặc ghi chú đầu tiên ở khung phía trên.");
    state.forum.slice().reverse().forEach(function (p) {
      h += '<div class="post panel"><div class="who">' + esc(p.title) + '</div><div class="when">Học viên · ' + fmtDate(p.time) + '</div><div class="mt" style="margin-top:6px">' + nl2br(p.body) + '</div><div class="mt" style="margin-top:6px"><a href="#" data-del-post="' + p.id + '">Xóa</a></div></div>';
    });
    return h;
  }
  function bindForum() {
    document.getElementById("fPost").onclick = function () {
      var t = document.getElementById("fTitle").value.trim(), b = document.getElementById("fBody").value.trim();
      if (!t || !b) { alert("Nhập tiêu đề và nội dung."); return; }
      state.forum.push({ id: uid(), title: t, body: b, time: Date.now() }); save(); render();
    };
    app.querySelectorAll("[data-del-post]").forEach(function (el) {
      el.onclick = function (e) { e.preventDefault(); var id = el.getAttribute("data-del-post"); state.forum = state.forum.filter(function (p) { return p.id !== id; }); save(); render(); };
    });
  }

  /* ---------- Quiz: rút câu hỏi ---------- */
  function drawQuestions(a) {
    var qz = a.quiz, qs = allQuestions(), picked = [];
    if (qz.questions) return qz.questions.slice();
    if (qz.ids) { var m = {}; qs.forEach(function (q) { m[q.id] = q; }); return qz.ids.map(function (id) { return m[id]; }).filter(Boolean); }
    qz.pick.forEach(function (p) {
      var pool = shuffle(qs.filter(function (q) { return pickMatch(q, p) && picked.indexOf(q) < 0; }));
      picked = picked.concat(p.n === "all" ? pool : pool.slice(0, p.n));
    });
    return picked;
  }
  function quizCount(a) {
    var qz = a.quiz; if (qz.questions) return qz.questions.length; if (qz.ids) return qz.ids.length;
    var qs = allQuestions(), n = 0;
    qz.pick.forEach(function (p) { var c = qs.filter(function (q) { return pickMatch(q, p); }).length; n += p.n === "all" ? c : Math.min(p.n, c); });
    return n;
  }
  function isRandom(a) { return !!a.quiz.pick && a.quiz.pick.some(function (p) { return p.n !== "all"; }); }

  /* ---------- Quiz: trang giới thiệu ---------- */
  function viewQuiz(a) {
    var qz = a.quiz, att = quizAttempts(a.id), active = activeAttempt(a.id), best = bestGrade(a.id), n = quizCount(a);
    var fin = att.filter(function (x) { return x.state === "finished"; });
    var passOk = best !== null && (qz.pass ? best >= qz.pass / 10 - 1e-9 : true);
    var startBtn = active ? '<a class="btn btn-primary btn-lg" href="#/attempt/' + active.id + '/0">Tiếp tục lần làm bài cuối</a>' + (active.timeLimit ? '<span class="muted small">Đồng hồ vẫn đang chạy</span>' : "") :
      '<button class="btn btn-primary btn-lg btn-start" id="startBtn"' + (n ? "" : " disabled") + ">" + (best !== null ? "Làm lại bài trắc nghiệm" : "Bắt đầu làm bài") + "</button>";
    var h = crumbs(baseCrumbs(a).concat([{ text: a.name }])) + modHead(a);
    if (isClassic()) {
      h += '<div class="quizinfo">' + (a.desc ? "<p>" + esc(a.desc) + "</p>" : "") +
        "<p>Số câu hỏi: " + n + (isRandom(a) ? " (rút ngẫu nhiên từ ngân hàng câu hỏi)" : "") + "</p>" +
        (qz.timeLimit ? "<p>Giới hạn thời gian: " + qz.timeLimit + " phút</p>" : "") +
        "<p>Cách chấm điểm: Lần cao nhất</p>" + (qz.pass ? "<p>Mức đạt: " + qz.pass + "%</p>" : "") +
        (a.note ? '<p class="note">' + esc(a.note) + "</p>" : "") + "</div>";
      if (fin.length) {
        h += '<h3 class="center">Tóm tắt các lần làm bài trước</h3><div class="table-wrap"><table class="generaltable quizattemptsummary"><tr><th>Lần</th><th>Trạng thái</th><th>Điểm / 10,00</th><th>Xem lại</th></tr>';
        fin.forEach(function (x) { h += "<tr><td>" + x.n + "</td><td>Đã xong<br><small>Nộp lúc " + fmtDate(x.end) + "</small></td><td>" + fmtNum(x.grade) + " (" + pct(x.grade) + ')</td><td><a href="#/review/' + x.id + '">Xem lại</a></td></tr>'; });
        h += '</table></div><p class="c-best">Điểm cao nhất: <b>' + fmtNum(best) + " / 10,00</b> (" + pct(best) + ")" + (qz.pass ? " · " + (passOk ? '<span class="st st-ok">Đạt</span>' : '<span class="st st-bad">Chưa đạt ' + qz.pass + "%</span>") : "") + "</p>";
      }
      h += '<div class="quizstart">' + startBtn + "</div>";
    } else {
      h += '<div class="stats">' +
        '<div class="stat"><div class="k">Số câu hỏi</div><div class="v">' + n + "</div>" + (isRandom(a) ? '<div class="k">rút ngẫu nhiên</div>' : "") + "</div>" +
        '<div class="stat"><div class="k">Thời gian</div><div class="v">' + (qz.timeLimit ? qz.timeLimit + "<small> phút</small>" : "<small>Không giới hạn</small>") + "</div></div>" +
        '<div class="stat"><div class="k">Điểm đạt</div><div class="v">' + (qz.pass ? qz.pass + "<small>%</small>" : "<small>Không yêu cầu</small>") + "</div></div>" +
        '<div class="stat"><div class="k">Cách chấm điểm</div><div class="v"><small style="color:var(--ink);font-weight:600">Lần cao nhất</small></div></div></div>' +
        (a.desc || a.note ? '<p class="muted">' + esc([a.desc, a.note].filter(Boolean).join(". ")) + "</p>" : "");
      h += '<div class="cta">' + startBtn + "</div>";
      if (fin.length) {
        h += '<div class="best panel"><div><div class="eyebrow">Điểm cao nhất</div><div class="num">' + fmtScore(best) + '</div></div><div class="bar"><div class="meter' + (passOk ? " ok" : "") + '"><span style="width:' + best * 10 + '%"></span>' +
          (qz.pass ? '<i class="pass" style="left:' + qz.pass + '%"></i>' : "") + '</div><span class="muted">' + (qz.pass ? (passOk ? "Đã đạt yêu cầu " + qz.pass + "%" : "Cần thêm " + fmtNum(qz.pass / 10 - best) + " điểm để đạt " + qz.pass + "%") : fin.length + " lần làm bài") + "</span></div>" +
          (qz.pass ? '<span class="badge ' + (passOk ? "done" : "fail") + '">' + (passOk ? "✓ Đạt" : "Chưa đạt") + "</span>" : "") + "</div>";
        h += '<h3>Các lần làm bài</h3><div class="table-wrap"><table class="generaltable"><tr><th>Lần</th><th>Nộp lúc</th><th>Điểm</th><th>Điểm / 10</th><th></th></tr>';
        fin.slice().reverse().forEach(function (x) {
          h += "<tr><td>" + x.n + "</td><td>" + fmtDate(x.end) + "</td><td>" + fmtNum(x.marks) + " / " + fmtNum(x.maxMarks) + "</td><td><b>" + fmtNum(x.grade) + '</b></td><td><a href="#/review/' + x.id + '">Xem lại</a></td></tr>';
        });
        h += "</table></div>";
      }
    }
    h += navNext(a);
    layout({ currentAct: a.id }, h);
    var sb = document.getElementById("startBtn");
    if (sb) sb.onclick = function () {
      if (qz.timeLimit) {
        modal("Bắt đầu làm bài", "<p><b>Giới hạn thời gian</b></p><p>Bài làm có giới hạn " + fmtDur(qz.timeLimit * 60000) + ". Đồng hồ bắt đầu đếm ngược khi bạn bắt đầu, vẫn chạy khi bạn rời trang và không thể tạm dừng. Hết giờ, bài sẽ tự động được nộp.</p><p>Bạn có chắc muốn bắt đầu ngay?</p>",
          [{ text: "Hủy" }, { text: "Bắt đầu làm bài", primary: true, fn: function () { startAttempt(a); } }]);
      } else startAttempt(a);
    };
  }

  /* ---------- Quiz: tạo lần làm bài ---------- */
  function startAttempt(a) {
    var picked = drawQuestions(a);
    if (!picked.length) { modal("Không có câu hỏi", "<p>Không còn câu hỏi phù hợp để tạo bài.</p>", [{ text: "Đóng", primary: true }]); return; }
    var slots = picked.map(function (q) {
      var s = { q: JSON.parse(JSON.stringify(q)) };
      if (q.type === "single" || q.type === "multi") s.order = shuffle(range(q.options.length));
      if (q.type === "match") s.order = shuffle(range(q.pairs.length));
      return s;
    });
    var list = state.attempts[a.id] = state.attempts[a.id] || [];
    var at = { id: uid(), quizId: a.id, n: list.length + 1, start: Date.now(), end: null, state: "inprogress", slots: slots, resp: {}, flags: {}, timeLimit: a.quiz.timeLimit || 0 };
    if (!ACTS[a.id] && !a.imported) at.virt = { id: a.id, type: "quiz", name: a.name, quiz: { pass: a.quiz.pass || 0 }, back: a.back };
    list.push(at); save();
    location.hash = "#/attempt/" + at.id + "/0";
  }
  function findAttempt(id) {
    for (var k in state.attempts) { var l = state.attempts[k]; for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; }
    return null;
  }
  function deadline(at) { return at.timeLimit ? at.start + at.timeLimit * 60000 : 0; }
  function isAnswered(at, i) {
    var r = at.resp[i], q = at.slots[i].q; if (r === undefined || r === null) return false;
    if (q.type === "multi") return r.length > 0;
    if (q.type === "match") return Object.keys(r).some(function (k) { return r[k] !== "" && r[k] != null; });
    if (q.type === "short") return String(r).trim() !== "";
    return true;
  }

  /* ---------- Chấm điểm ---------- */
  function gradeSlot(slot, r) {
    var q = slot.q;
    if (r === undefined || r === null) return 0;
    if (q.type === "single") return r === q.answer ? 1 : 0;
    if (q.type === "tf") return r === q.answer ? 1 : 0;
    if (q.type === "multi") {
      if (q.weights) { var w = 0; r.forEach(function (i) { w += (q.weights[i] || 0) / 100; }); return Math.max(0, Math.min(1, w)); }
      var k = q.answer.length, sc = 0;
      r.forEach(function (i) { sc += q.answer.indexOf(i) >= 0 ? 1 / k : -1 / k; });
      return Math.max(0, Math.min(1, sc));
    }
    if (q.type === "match") { var ok = 0; q.pairs.forEach(function (p, i) { if (String(r[i]) === String(i)) ok++; }); return ok / q.pairs.length; }
    if (q.type === "short") {
      var v = String(r).trim();
      if (q.num) { var x = parseFloat(v.replace(",", ".")); if (isNaN(x)) return 0; return q.answer.some(function (a, i) { return Math.abs(x - parseFloat(a)) <= ((q.tol && q.tol[i]) || 0) + 1e-9; }) ? 1 : 0; }
      v = v.toLowerCase(); return q.answer.some(function (x) { return String(x).trim().toLowerCase() === v; }) ? 1 : 0;
    }
    return 0;
  }
  function finishAttempt(at, auto) {
    if (at.state === "finished") return;
    var dl = deadline(at);
    at.end = dl ? Math.min(Date.now(), dl) : Date.now();
    at.state = "finished";
    at.marksBy = at.slots.map(function (s, i) { return gradeSlot(s, at.resp[i]); });
    at.marks = at.marksBy.reduce(function (x, y) { return x + y; }, 0);
    at.maxMarks = at.slots.length;
    at.grade = at.maxMarks ? at.marks / at.maxMarks * 10 : 0;
    at.auto = !!auto;
    at.slots.forEach(function (s, i) {
      var id = s.q.id; if (!id || !s.q.obj) return;
      var p = state.qstats[id] || { n: 0 };
      state.qstats[id] = { n: p.n + 1, last: at.marksBy[i] >= 1 - 1e-9, t: at.end };
    });
    save();
    location.hash = "#/review/" + at.id;
  }

  /* ---------- Quiz: làm bài ---------- */
  function startTimer(at, onTick) {
    stopTimer(); var dl = deadline(at); if (!dl) return;
    function tick() {
      var left = dl - Date.now(); var el = document.getElementById("timer");
      if (el) { el.textContent = "Thời gian còn lại " + clock(left); el.classList.toggle("low", left < 60000); }
      if (left <= 0) { stopTimer(); finishAttempt(at, true); }
      if (onTick) onTick(left);
    }
    tick(); timerHandle = setInterval(tick, 1000);
  }
  function stopTimer() { if (timerHandle) { clearInterval(timerHandle); timerHandle = null; } }

  function qnavHtml(at, cur, mode) {
    var h = '<nav class="qnav panel" aria-label="Điều hướng bài trắc nghiệm"><h5>Điều hướng bài trắc nghiệm</h5>' + (mode === "attempt" && at.timeLimit ? '<div class="timer" id="timer" role="timer"></div>' : "") +
      (mode === "attempt" ? '<div class="legend"><span><i class="lg-ans"></i>Đã trả lời</span><span><i class="lg-flag"></i>Gắn cờ</span></div>' :
        '<div class="legend"><span><i class="lg-ok"></i>Đúng</span><span><i class="lg-part"></i>Một phần</span><span><i class="lg-bad"></i>Sai</span></div>') +
      '<div class="qnav-grid">';
    at.slots.forEach(function (s, i) {
      var cls = "qbtn";
      if (mode === "review") { var m = at.marksBy[i]; cls += m >= 1 - 1e-9 ? " correct" : m > 0 ? " partial" : " incorrect"; }
      else if (isAnswered(at, i)) cls += " answered";
      if (at.flags[i]) cls += " flagged";
      if (i === cur) cls += " current";
      var href = mode === "review" ? "#q" + i : "#/attempt/" + at.id + "/" + i;
      h += '<a class="' + cls + '" href="' + href + '" aria-label="Câu ' + (i + 1) + '"' + (i === cur ? ' aria-current="step"' : "") + '><span class="n">' + (i + 1) + '</span><span class="st"></span></a>';
    });
    h += "</div>";
    if (mode === "attempt") h += '<a class="btn btn-outline btn-sm qnav-end" href="#/summary/' + at.id + '">Hoàn thành bài làm…</a>';
    else h += '<a class="btn btn-outline btn-sm qnav-end" href="' + quizHome(actOf(at)) + '">Kết thúc xem lại</a>';
    return h + "</nav>";
  }

  /* HTML câu hỏi nhập từ Moodle XML: chỉ giữ thẻ định dạng cơ bản và ảnh nhúng */
  var SAFE_TAGS = /^(P|BR|B|STRONG|I|EM|U|SUB|SUP|UL|OL|LI|IMG|SPAN|DIV|TABLE|THEAD|TBODY|TR|TD|TH|CODE|PRE|H4|H5|H6|BLOCKQUOTE)$/;
  function sanitizeHtml(html) {
    var tpl = document.createElement("template"); tpl.innerHTML = html;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) return;
        if (c.nodeType !== 1 || !SAFE_TAGS.test(c.tagName)) {
          if (c.nodeType === 1 && !/^(SCRIPT|STYLE|IFRAME|OBJECT|EMBED)$/.test(c.tagName)) { walk(c); while (c.firstChild) node.insertBefore(c.firstChild, c); }
          node.removeChild(c); return;
        }
        Array.prototype.slice.call(c.attributes).forEach(function (at) {
          var keep = c.tagName === "IMG" && (at.name === "alt" || (at.name === "src" && /^(data:image\/|https?:)/i.test(at.value)));
          if (!keep) c.removeAttribute(at.name);
        });
        walk(c);
      });
    })(tpl.content);
    return tpl.innerHTML;
  }
  function qTextHtml(q) { return q.html ? '<div class="qhtml">' + sanitizeHtml(q.html) + "</div>" : nl2br(q.text); }

  function questionHtml(at, i, mode) {
    var s = at.slots[i], q = s.q, r = at.resp[i], rev = mode === "review", name = "q" + i;
    var mark = rev ? at.marksBy[i] : null;
    var stateCls = rev ? (mark >= 1 - 1e-9 ? "correct" : mark > 0 ? "partial" : "incorrect") : "";
    var stateTxt = rev ? (!isAnswered(at, i) ? "Không trả lời" : mark >= 1 - 1e-9 ? "Đúng" : mark > 0 ? "Đúng một phần" : "Sai") : (isAnswered(at, i) ? "Đã trả lời" : "Chưa trả lời");
    var h = '<div class="que panel ' + q.type + " " + stateCls + '" id="q' + i + '"><div class="info"><h4>Câu hỏi <span class="qno">' + (i + 1) + '</span><span class="muted of"> / ' + at.slots.length + '</span></h4><span class="st-txt">' + stateTxt + "</span>" +
      '<span class="grade">' + (rev ? "Đạt điểm " + fmtNum(mark) + " trên 1,00" : "Đạt điểm 1,00") + "</span>" +
      (rev ? "" : '<button class="flag' + (at.flags[i] ? " on" : "") + '" data-flag="' + i + '">' + (at.flags[i] ? "⚑ Bỏ đặt cờ" : "⚐ Đặt cờ") + "</button>") +
      (q.obj ? '<span class="qobj">Mục tiêu ' + esc(q.obj) + "</span>" : "") +
      '</div><div class="formulation"><div class="qtext">' + qTextHtml(q) + "</div>";
    var dis = rev ? " disabled" : "";
    if (q.type === "single" || q.type === "multi") {
      h += '<div class="prompt">' + (q.type === "single" ? "Chọn một:" : "Chọn một hoặc nhiều hơn:") + "</div>";
      s.order.forEach(function (oi, k) {
        var checked = q.type === "single" ? r === oi : (r || []).indexOf(oi) >= 0;
        var isRight = q.type === "single" ? q.answer === oi : q.answer.indexOf(oi) >= 0;
        var cls = rev && checked ? (isRight ? " r-correct" : " r-wrong") : rev && isRight ? " r-key" : "";
        h += '<label class="answer-opt' + cls + '"><input type="' + (q.type === "single" ? "radio" : "checkbox") + '" name="' + name + '" value="' + oi + '"' + (checked ? " checked" : "") + dis + '><span class="lbl">' +
          String.fromCharCode(97 + k) + ". " + esc(q.options[oi]) + (rev && checked ? (isRight ? '<span class="mark ok">✓</span>' : '<span class="mark bad">✗</span>') : "") + "</span></label>";
      });
      if (!rev && q.type === "single" && r !== undefined) h += '<button class="clear-link" data-clear="' + i + '">Xóa lựa chọn</button>';
    } else if (q.type === "tf") {
      h += '<div class="prompt">Chọn một:</div>';
      [[true, "Đúng"], [false, "Sai"]].forEach(function (o) {
        var checked = r === o[0], cls = rev && checked ? (o[0] === q.answer ? " r-correct" : " r-wrong") : "";
        h += '<label class="answer-opt' + cls + '"><input type="radio" name="' + name + '" value="' + o[0] + '"' + (checked ? " checked" : "") + dis + '><span class="lbl">' + o[1] +
          (rev && checked ? (o[0] === q.answer ? '<span class="mark ok">✓</span>' : '<span class="mark bad">✗</span>') : "") + "</span></label>";
      });
    } else if (q.type === "match") {
      q.pairs.forEach(function (p, li) {
        var sel = r && r[li] != null ? String(r[li]) : "";
        var cls = rev ? (sel === String(li) ? " r-correct" : " r-wrong") : "";
        h += '<div class="match-row' + cls + '"><div class="l">' + esc(p[0]) + '</div><select data-match="' + i + '" data-left="' + li + '"' + dis + ' aria-label="Ghép với: ' + esc(p[0]) + '"><option value="">Chọn...</option>';
        s.order.forEach(function (ri) { h += '<option value="' + ri + '"' + (sel === String(ri) ? " selected" : "") + ">" + esc(q.pairs[ri][1]) + "</option>"; });
        h += "</select>" + (rev ? (sel === String(li) ? '<span class="mark ok">✓</span>' : '<span class="mark bad">✗</span>') : "") + "</div>";
      });
    } else if (q.type === "short") {
      h += '<label class="short">Câu trả lời: <input type="text" data-short="' + i + '" value="' + esc(r || "") + '"' + dis + "></label>";
    }
    h += "</div></div>";
    if (rev) {
      var right = "";
      if (q.type === "single") right = esc(q.options[q.answer]);
      else if (q.type === "multi") right = q.answer.map(function (x) { return esc(q.options[x]); }).join("; ");
      else if (q.type === "tf") right = q.answer ? "Đúng" : "Sai";
      else if (q.type === "match") right = q.pairs.map(function (p) { return esc(p[0]) + " → " + esc(p[1]); }).join("; ");
      else if (q.type === "short") right = q.answer.map(esc).join(" / ");
      h = h.replace(/<\/div><\/div>$/, '<div class="outcome">' + (q.explain ? '<div class="fb">' + nl2br(q.explain) + "</div>" : "") +
        '<div class="rightanswer"><b>' + (q.type === "multi" ? "Các câu trả lời đúng là: " : "Câu trả lời đúng là: ") + "</b>" + right + "</div></div></div></div>");
    }
    return h;
  }

  function viewAttempt(atId, page) {
    var at = findAttempt(atId); if (!at) return notFound();
    if (at.state === "finished") { location.hash = "#/review/" + at.id; return; }
    if (deadline(at) && Date.now() >= deadline(at)) { finishAttempt(at, true); return; }
    var a = actOf(at), cl = isClassic();
    page = Math.max(0, Math.min(at.slots.length - 1, parseInt(page, 10) || 0));
    var last = page >= at.slots.length - 1;
    var h = crumbs(baseCrumbs(a).concat([{ text: a.name, href: quizHome(a) }, { text: "Lần làm bài " + at.n }])) +
      '<h1 class="att-title">' + esc(a.name) + "</h1>" +
      '<div class="attempt-wrap"><div class="attempt-main">' + questionHtml(at, page, "attempt") +
      '<div class="attempt-actions">' + (page > 0 ? '<a class="btn btn-outline" href="#/attempt/' + at.id + "/" + (page - 1) + '">' + (cl ? "Trang trước" : "← Câu trước") + "</a>" : "<span></span>") +
      (!last ? '<a class="btn btn-primary btn-next" href="#/attempt/' + at.id + "/" + (page + 1) + '">' + (cl ? "Trang tiếp" : "Câu tiếp →") + "</a>" : '<a class="btn btn-primary btn-next" href="#/summary/' + at.id + '">' + (cl ? "Hoàn thành bài làm..." : "Hoàn thành bài làm…") + "</a>") +
      "</div></div>" + qnavHtml(at, page, "attempt") + "</div>";
    layout({ currentAct: a.id }, h);
    bindAttemptInputs(at, page);
    startTimer(at);
  }
  function bindAttemptInputs(at, i) {
    var q = at.slots[i].q;
    function refreshNav() {
      var b = app.querySelectorAll(".qbtn")[i]; if (b) b.classList.toggle("answered", isAnswered(at, i));
      var info = app.querySelector(".que .st-txt"); if (info) info.textContent = isAnswered(at, i) ? "Đã trả lời" : "Chưa trả lời";
    }
    app.querySelectorAll('input[name="q' + i + '"]').forEach(function (inp) {
      inp.onchange = function () {
        if (q.type === "single") at.resp[i] = parseInt(inp.value, 10);
        else if (q.type === "tf") at.resp[i] = inp.value === "true";
        else if (q.type === "multi") at.resp[i] = Array.prototype.map.call(app.querySelectorAll('input[name="q' + i + '"]:checked'), function (x) { return parseInt(x.value, 10); });
        save(); refreshNav();
        if (q.type === "single" && !app.querySelector("[data-clear]")) render();
      };
    });
    app.querySelectorAll("select[data-match]").forEach(function (sel) {
      sel.onchange = function () { var r = at.resp[i] || {}; r[sel.getAttribute("data-left")] = sel.value === "" ? null : parseInt(sel.value, 10); at.resp[i] = r; save(); refreshNav(); };
    });
    var sh = app.querySelector("[data-short]"); if (sh) sh.oninput = function () { at.resp[i] = sh.value; save(); refreshNav(); };
    var cl = app.querySelector("[data-clear]"); if (cl) cl.onclick = function (e) { e.preventDefault(); delete at.resp[i]; save(); render(); };
    var fl = app.querySelector("[data-flag]"); if (fl) fl.onclick = function () { at.flags[i] = !at.flags[i]; save(); render(); };
  }

  function viewSummary(atId) {
    var at = findAttempt(atId); if (!at) return notFound();
    if (at.state === "finished") { location.hash = "#/review/" + at.id; return; }
    var a = actOf(at), unanswered = 0;
    at.slots.forEach(function (s, i) { if (!isAnswered(at, i)) unanswered++; });
    var h = crumbs(baseCrumbs(a).concat([{ text: a.name, href: quizHome(a) }, { text: "Tóm tắt lần làm bài" }]));
    if (isClassic()) {
      h += '<h1 class="att-title">' + esc(a.name) + '</h1><h2 class="center">Tóm tắt lần làm bài</h2><div class="table-wrap"><table class="generaltable quizsummaryofattempt"><tr><th>Câu hỏi</th><th>Trạng thái</th></tr>';
      at.slots.forEach(function (s, i) { var ans = isAnswered(at, i); h += '<tr><td><a href="#/attempt/' + at.id + "/" + i + '">' + (i + 1) + "</a>" + (at.flags[i] ? ' <span class="flagmark" aria-label="đã đặt cờ">⚑</span>' : "") + "</td><td>" + (ans ? "Đã trả lời" : "<b>Chưa trả lời</b>") + "</td></tr>"; });
      h += '</table></div><div class="quizstart"><a class="btn btn-secondary" href="#/attempt/' + at.id + '/0">Quay lại lần làm bài</a></div>' +
        (at.timeLimit ? '<p class="center" id="timer2"></p><p class="center muted">Lần làm bài này phải được nộp trước ' + new Date(deadline(at)).toLocaleTimeString("vi-VN") + ".</p>" : "") +
        '<div class="quizstart"><button class="btn btn-primary" id="submitAll">Nộp bài và kết thúc</button></div>';
    } else {
      h += '<div class="eyebrow">' + esc(a.name) + '</div><h1>Tóm tắt lần làm bài</h1><div class="sum-grid">';
      at.slots.forEach(function (s, i) {
        var ans = isAnswered(at, i);
        h += '<a class="sum-item' + (ans ? "" : " todo") + '" href="#/attempt/' + at.id + "/" + i + '"><b>Câu ' + (i + 1) + (at.flags[i] ? ' <span style="color:var(--bad)" aria-label="đã gắn cờ">⚑</span>' : "") + "</b><span>" + (ans ? "Đã trả lời" : "Chưa trả lời") + "</span></a>";
      });
      h += '</div><div class="cta">' + (unanswered ? '<span class="badge fail">Còn ' + unanswered + " câu chưa trả lời</span>" : '<span class="badge done">✓ Đã trả lời tất cả</span>') +
        (at.timeLimit ? '<span class="muted" id="timer2"></span><span class="muted small">Hạn nộp: ' + new Date(deadline(at)).toLocaleTimeString("vi-VN") + "</span>" : "") +
        '<div class="row" style="justify-content:center;margin-top:8px"><a class="btn btn-outline" href="#/attempt/' + at.id + '/0">Quay lại làm bài</a>' +
        '<button class="btn btn-primary btn-lg" id="submitAll">Nộp bài và kết thúc</button></div></div>';
    }
    layout({ currentAct: a.id }, h);
    startTimer(at, function (left) { var el = document.getElementById("timer2"); if (el) el.textContent = "Thời gian còn lại " + clock(left); });
    document.getElementById("submitAll").onclick = function () {
      modal("Xác nhận", "<p>Sau khi nộp bài, bạn sẽ không thể thay đổi câu trả lời cho lần làm bài này." + (unanswered ? " <b>Còn " + unanswered + " câu chưa trả lời.</b>" : "") + "</p>",
        [{ text: "Hủy" }, { text: "Nộp bài và kết thúc", primary: true, fn: function () { stopTimer(); finishAttempt(at, false); } }]);
    };
  }

  function viewReview(atId) {
    var at = findAttempt(atId); if (!at) return notFound();
    if (at.state !== "finished") { location.hash = "#/attempt/" + at.id + "/0"; return; }
    var a = actOf(at), qz = a.quiz;
    var passed = qz.pass ? at.grade >= qz.pass / 10 - 1e-9 : null;
    var h = crumbs(baseCrumbs(a).concat([{ text: a.name, href: quizHome(a) }, { text: "Xem lại lần làm bài " + at.n }]));
    if (isClassic()) {
      h += '<h1 class="att-title">' + esc(a.name) + '</h1><table class="generaltable quizreviewsummary">' +
        "<tr><th>Bắt đầu vào lúc</th><td>" + fmtDate(at.start) + "</td></tr><tr><th>Trạng thái</th><td>Đã xong" + (at.auto ? " (tự nộp khi hết giờ)" : "") + "</td></tr>" +
        "<tr><th>Kết thúc lúc</th><td>" + fmtDate(at.end) + "</td></tr><tr><th>Thời gian thực hiện</th><td>" + fmtDur(at.end - at.start) + "</td></tr>" +
        "<tr><th>Điểm</th><td>" + fmtNum(at.marks) + "/" + fmtNum(at.maxMarks) + "</td></tr>" +
        "<tr><th>Điểm</th><td><b>" + fmtNum(at.grade) + "</b> trên 10,00 (<b>" + pct(at.grade) + "</b>)</td></tr>" +
        (passed !== null ? "<tr><th>Kết quả</th><td>" + (passed ? '<span class="st st-ok">Đạt</span>' : '<span class="st st-bad">Chưa đạt</span>') + " (yêu cầu từ " + qz.pass + "%)</td></tr>" : "") +
        '</table><div class="attempt-wrap"><div class="attempt-main">';
    } else {
      h += '<div class="eyebrow">' + esc(a.name) + " · Lần " + at.n + "</div><h1>Kết quả lần làm bài</h1>" +
        '<section class="score-hero panel ' + (passed === false ? "fail" : "pass") + '"><div><div class="big">' + fmtScore(at.grade) + '</div></div><div class="rest">' +
        (passed !== null ? '<span class="badge ' + (passed ? "done" : "fail") + '">' + (passed ? "✓ Đạt yêu cầu ≥ " + qz.pass + "%" : "Chưa đạt " + qz.pass + "%") + "</span>" : '<span class="badge score">' + pct(at.grade) + "</span>") +
        "<p>" + (passed === false ? "Xem lại các câu sai bên dưới, ôn ghi chú rồi làm lại." : "Xem lại từng câu bên dưới để nắm chắc kiến thức.") + "</p></div></section>" +
        '<div class="stats"><div class="stat"><div class="k">Số câu đúng (điểm)</div><div class="v">' + fmtNum(at.marks) + "<small> / " + fmtNum(at.maxMarks) + "</small></div></div>" +
        '<div class="stat"><div class="k">Tỉ lệ</div><div class="v">' + Math.round(at.grade * 10) + "<small>%</small></div></div>" +
        '<div class="stat"><div class="k">Thời gian làm</div><div class="v"><small style="color:var(--ink);font-weight:600">' + fmtDur(at.end - at.start) + "</small></div></div>" +
        '<div class="stat"><div class="k">Nộp lúc</div><div class="v"><small style="color:var(--ink);font-weight:600">' + new Date(at.end).toLocaleString("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit" }) + (at.auto ? " · tự nộp khi hết giờ" : "") + "</small></div></div></div>" +
        '<div class="attempt-wrap"><div class="attempt-main">';
    }
    at.slots.forEach(function (s, i) { h += questionHtml(at, i, "review"); });
    h += '<div class="center"><a class="btn btn-primary" href="' + quizHome(a) + '">Kết thúc xem lại</a></div></div>' + qnavHtml(at, -1, "review") + "</div>";
    layout({ currentAct: a.id }, h);
    app.querySelectorAll('.qnav a[href^="#q"]').forEach(function (l) {
      l.onclick = function (e) { e.preventDefault(); var el = document.getElementById(l.getAttribute("href").slice(1)); if (el) { el.scrollIntoView({ block: "start" }); window.scrollBy(0, -70); } };
    });
  }

  /* ---------- Thống kê câu hỏi ---------- */
  function drillPool() { return allQuestions().filter(function (q) { return q.obj; }); }
  function objStats(qs) {
    var seen = 0, right = 0;
    qs.forEach(function (q) { var s = state.qstats[q.id]; if (s) { seen++; if (s.last) right++; } });
    return { total: qs.length, seen: seen, right: right, rate: seen ? right / seen : null };
  }
  function meter(rate, ok) { return '<div class="meter' + (ok ? " ok" : "") + '"><span style="width:' + Math.round((rate || 0) * 100) + '%"></span></div>'; }

  /* ---------- Luyện điểm yếu ---------- */
  function viewDrill() {
    var qs = drillPool(), st = objStats(qs);
    var wrong = qs.filter(function (q) { var s = state.qstats[q.id]; return s && !s.last; });
    var fresh = qs.filter(function (q) { return !state.qstats[q.id]; });
    var h = crumbs([{ text: "Luyện điểm yếu" }]) + '<h1 class="page-title">Luyện điểm yếu</h1>' +
      '<p class="lead">Mỗi lần nộp bài, hệ thống ghi lại kết quả lần trả lời gần nhất của từng câu. Ôn lại câu sai cho tới khi đúng, rồi làm tiếp câu mới. Bảng bên dưới cho thấy mục tiêu thi nào còn yếu.</p>' +
      '<div class="stats s3"><div class="stat"><div class="k">Đã làm</div><div class="v">' + st.seen + "<small> / " + st.total + " câu</small></div></div>" +
      '<div class="stat"><div class="k">Đang đúng</div><div class="v ok">' + st.right + "</div></div>" +
      '<div class="stat"><div class="k">Cần ôn lại</div><div class="v bad">' + wrong.length + "</div></div></div>" +
      '<div class="drill-actions"><button class="btn btn-primary" data-drill="wrong"' + (wrong.length ? "" : " disabled") + ">Ôn câu sai (tối đa 20)</button>" +
      '<button class="btn btn-secondary" data-drill="new"' + (fresh.length ? "" : " disabled") + ">Làm câu mới (tối đa 20)</button></div>" +
      '<h3>Theo mục tiêu thi</h3><div class="table-wrap"><table class="generaltable objtable"><tr><th>Mục tiêu</th><th>Số câu</th><th>Đã làm</th><th style="min-width:150px">Tỉ lệ đúng</th><th></th></tr>';
    Object.keys(DOMAINS).forEach(function (d) {
      h += '<tr><td colspan="5" class="group">Lĩnh vực ' + d + ". " + esc(DOMAINS[d]) + "</td></tr>";
      OBJS.filter(function (o) { return o.id.charAt(0) === d; }).forEach(function (o) {
        var s = objStats(qs.filter(function (q) { return q.obj === o.id; }));
        h += "<tr><td><b>" + o.id + "</b> " + esc(o.name) + "</td><td>" + s.total + "</td><td>" + s.seen + "</td><td>" +
          (s.rate === null ? '<span class="muted">—</span>' : '<div class="rate"><b>' + Math.round(s.rate * 100) + "%</b>" + meter(s.rate, s.rate >= 0.8) + "</div>") +
          '</td><td><button class="btn btn-sm btn-secondary" data-drill="obj:' + o.id + '"' + (s.total ? "" : " disabled") + ">Luyện</button></td></tr>";
      });
    });
    h += "</table></div>";
    layout({}, h);
    app.querySelectorAll("[data-drill]").forEach(function (b) {
      b.onclick = function () {
        var k = b.getAttribute("data-drill"), pool, label;
        if (k === "wrong") { pool = shuffle(wrong).slice(0, 20); label = "Ôn câu sai"; }
        else if (k === "new") { pool = shuffle(fresh).slice(0, 20); label = "Câu mới"; }
        else {
          var o = k.slice(4), list = qs.filter(function (q) { return q.obj === o; });
          var w = list.filter(function (q) { var s = state.qstats[q.id]; return s && !s.last; }), f = list.filter(function (q) { return !state.qstats[q.id]; }), r = list.filter(function (q) { var s = state.qstats[q.id]; return s && s.last; });
          pool = shuffle(w).concat(shuffle(f), shuffle(r)).slice(0, 10); label = "Mục tiêu " + o + " – " + objName(o);
        }
        startAttempt({ id: "drill", type: "quiz", name: "Luyện điểm yếu: " + label, quiz: { ids: pool.map(function (q) { return q.id; }), pass: 0 }, back: "#/drill" });
      };
    });
  }

  /* ---------- Kết quả của tôi ---------- */
  function gradesTable() {
    var h = '<div class="table-wrap"><table class="generaltable"><tr><th>Bài</th><th>Số lần làm</th><th style="min-width:160px">Cao nhất</th><th>Trạng thái</th></tr>';
    C.sections.forEach(function (s) {
      var qs = s.activities.filter(function (a) { return a.type === "quiz"; }); if (!qs.length) return;
      h += '<tr><td colspan="4" class="group">' + esc(s.name) + "</td></tr>";
      qs.forEach(function (a) {
        var b = bestGrade(a.id), n = finishedAttempts(a.id).length, d = isDone(a);
        h += '<tr><td><a href="#/' + a.id + '">' + esc(a.name) + "</a></td><td>" + n + "</td><td>" +
          (b === null ? '<span class="muted">—</span>' : '<div class="rate"><b>' + pct(b) + "</b>" + meter(b / 10, d) + "</div>") + "</td><td>" +
          (b === null ? '<span class="st st-todo">Chưa làm</span>' : d ? '<span class="st st-ok">Đạt</span>' : '<span class="st st-bad">Chưa đạt ' + a.quiz.pass + "%</span>") + "</td></tr>";
      });
    });
    return h + "</table></div>";
  }
  function viewResults() {
    var qs = drillPool(), all = objStats(qs);
    var h = crumbs([{ text: "Kết quả của tôi" }]) + '<h1 class="page-title">Kết quả của tôi</h1>' +
      '<p class="lead">Tỉ lệ theo mục tiêu thi được tính trên lần trả lời gần nhất của từng câu, gộp từ mọi bài bạn đã làm. Tiến độ chỉ lưu trên trình duyệt này.</p>' +
      '<div class="stats s3"><div class="stat"><div class="k">Câu đã làm</div><div class="v">' + all.seen + "<small> / " + all.total + "</small></div></div>" +
      '<div class="stat"><div class="k">Tỉ lệ đúng chung</div><div class="v">' + (all.rate === null ? "—" : Math.round(all.rate * 100) + "<small>%</small>") + "</div></div>" +
      '<div class="stat"><div class="k">Hoạt động đã xong</div><div class="v">' + trackable().filter(isDone).length + "<small> / " + trackable().length + "</small></div></div></div>" +
      '<h3>Theo mục tiêu thi</h3><div class="table-wrap"><table class="generaltable objtable"><tr><th>Mục tiêu</th><th>Đã làm</th><th>Đang đúng</th><th style="min-width:150px">Tỉ lệ đúng</th></tr>';
    Object.keys(DOMAINS).forEach(function (d) {
      var ds = objStats(qs.filter(function (q) { return q.obj.charAt(0) === d; }));
      h += '<tr><td class="group">Lĩnh vực ' + d + ". " + esc(DOMAINS[d]) + '</td><td class="group">' + ds.seen + "/" + ds.total + '</td><td class="group">' + ds.right + '</td><td class="group">' + (ds.rate === null ? "—" : Math.round(ds.rate * 100) + "%") + "</td></tr>";
      OBJS.filter(function (o) { return o.id.charAt(0) === d; }).forEach(function (o) {
        var s = objStats(qs.filter(function (q) { return q.obj === o.id; }));
        h += "<tr><td><b>" + o.id + "</b> " + esc(o.name) + "</td><td>" + s.seen + "/" + s.total + "</td><td>" + s.right + "</td><td>" +
          (s.rate === null ? '<span class="muted">—</span>' : '<div class="rate"><b>' + Math.round(s.rate * 100) + "%</b>" + meter(s.rate, s.rate >= 0.8) + "</div>") + "</td></tr>";
      });
    });
    h += '</table></div><p><a href="#/drill">Luyện những câu còn sai →</a></p><h3>Theo bài trắc nghiệm</h3>' + gradesTable();
    layout({}, h);
  }

  /* ---------- Nhập quiz ---------- */
  function viewImport() {
    var imps = state.imports || [];
    var h = crumbs([{ text: "Nhập quiz" }]) + '<h1 class="page-title">Nhập quiz từ Moodle</h1>' +
      '<p class="lead">Chọn tệp câu hỏi xuất từ ngân hàng câu hỏi Moodle (định dạng <b>Moodle XML</b>), hoặc tệp GIFT / JSON. Tệp được đọc ngay trên máy bạn, không gửi đi đâu. Mỗi lần nhập tạo một quiz làm được ngay.</p>' +
      '<p class="muted">Hỗ trợ: nhiều lựa chọn (một hoặc nhiều đáp án), đúng/sai, trả lời ngắn, câu hỏi số, ghép cặp. Ảnh nhúng trong tệp XML được giữ lại.</p>' +
      '<div class="box soft imp-form"><div class="imp-grid"><label>Tệp câu hỏi<input type="file" id="impFile" accept=".xml,.gift,.txt,.json"></label>' +
      '<label>Tên quiz<input type="text" id="impName" placeholder="Lấy theo tên tệp nếu để trống"></label>' +
      '<label>Mức đạt (%)<input type="number" id="impPass" min="0" max="100" value="70"></label></div>' +
      '<div class="mt"><button class="btn btn-primary" id="impGo">Nhập và tạo quiz</button> <span id="impMsg" role="status"></span></div></div>' +
      "<h3>Quiz đã nhập</h3>";
    if (!imps.length) h += empty("Chưa nhập quiz nào", "Quiz bạn nhập sẽ hiện ở đây.");
    else {
      h += '<div class="table-wrap"><table class="generaltable"><tr><th>Tên quiz</th><th>Số câu</th><th>Ngày nhập</th><th>Cao nhất</th><th></th></tr>';
      imps.forEach(function (im) {
        var b = bestGrade(im.id);
        h += '<tr><td><a href="#/' + im.id + '">' + esc(im.name) + '</a><br><small class="muted">' + esc(im.file) + "</small></td><td>" + im.questions.length + "</td><td>" + new Date(im.time).toLocaleDateString("vi-VN") + "</td><td>" + (b === null ? "—" : pct(b)) +
          '</td><td class="nowrap"><a class="btn btn-sm btn-primary" href="#/' + im.id + '">Làm bài</a> <button class="btn btn-sm btn-secondary" data-delimp="' + im.id + '">Xóa</button></td></tr>';
      });
      h += "</table></div>";
    }
    layout({}, h);
    var fileText = null, fileName = "";
    document.getElementById("impFile").onchange = function (e) {
      var f = e.target.files[0]; if (!f) return; fileName = f.name; var rd = new FileReader();
      rd.onload = function () { fileText = rd.result; var n = document.getElementById("impName"); if (!n.value) n.value = f.name.replace(/\.[^.]+$/, ""); };
      rd.readAsText(f);
    };
    document.getElementById("impGo").onclick = function () {
      var msg = document.getElementById("impMsg");
      function say(t, ok) { msg.textContent = t; msg.className = ok ? "ok" : "bad"; }
      if (!fileText) return say("Hãy chọn tệp câu hỏi trước.", false);
      var res;
      try { res = parseAny(fileText, fileName); } catch (err) { return say("Không đọc được tệp: " + err.message, false); }
      if (!res.ok.length) return say("Không tìm thấy câu hỏi được hỗ trợ trong tệp." + (res.skipped ? " Bỏ qua " + res.skipped + " câu." : ""), false);
      res.ok.forEach(function (q, i) { q.id = "x-" + uid() + i; });
      var name = document.getElementById("impName").value.trim() || fileName || "Quiz nhập";
      var p = Math.max(0, Math.min(100, parseInt(document.getElementById("impPass").value, 10) || 0));
      var im = { id: "imp-" + uid(), name: name, file: fileName, pass: p, time: Date.now(), questions: res.ok };
      state.imports.push(im);
      if (!save()) { state.imports.pop(); return say("Tệp quá lớn để lưu trên trình duyệt (thường do ảnh nhúng). Hãy chia nhỏ tệp.", false); }
      location.hash = "#/" + im.id;
    };
    app.querySelectorAll("[data-delimp]").forEach(function (b) {
      b.onclick = function () {
        var id = b.getAttribute("data-delimp");
        modal("Xóa quiz đã nhập", "<p>Xóa quiz này cùng các lần làm bài của nó?</p>", [{ text: "Hủy" }, { text: "Xóa", primary: true, fn: function () {
          state.imports = state.imports.filter(function (x) { return x.id !== id; }); delete state.attempts[id]; save(); render();
        } }]);
      };
    });
  }
  function parseAny(txt, name) {
    var t = txt.replace(/^\uFEFF/, "").trim();
    if (/\.xml$/i.test(name) || t.charAt(0) === "<") return parseMoodleXML(t);
    if (/\.json$/i.test(name) || t.charAt(0) === "[" || t.charAt(0) === "{") return parseJSON(t);
    return parseGIFT(t);
  }

  /* ---------- Bộ đọc Moodle XML ---------- */
  function parseMoodleXML(txt) {
    var doc = new DOMParser().parseFromString(txt, "application/xml");
    if (doc.getElementsByTagName("parsererror").length) throw new Error("tệp XML không hợp lệ");
    function kid(el, tag) { if (!el) return null; for (var i = 0; i < el.children.length; i++) if (el.children[i].tagName === tag) return el.children[i]; return null; }
    function kids(el, tag) { return Array.prototype.filter.call(el.children, function (c) { return c.tagName === tag; }); }
    function textOf(el) { var t = kid(el, "text"); return t ? t.textContent : ""; }
    function withFiles(el) {
      var html = textOf(el);
      kids(el, "file").forEach(function (f) {
        var nm = f.getAttribute("name") || "", ext = (nm.split(".").pop() || "png").toLowerCase();
        var mime = { jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", svg: "image/svg+xml", webp: "image/webp" }[ext] || "image/png";
        var uri = "data:" + mime + ";base64," + f.textContent.replace(/\s+/g, "");
        html = html.split("@@PLUGINFILE@@/" + encodeURI(nm)).join(uri).split("@@PLUGINFILE@@/" + nm).join(uri);
      });
      return html;
    }
    function plain(html) { return stripTags(String(html).replace(/<br\s*\/?>/gi, "\n").replace(/<\/p>/gi, "\n")).trim(); }
    var ok = [], skipped = 0;
    Array.prototype.forEach.call(doc.getElementsByTagName("question"), function (qn) {
      var type = qn.getAttribute("type");
      if (type === "category" || type === "description") return;
      var qt = kid(qn, "questiontext"), html = qt ? withFiles(qt) : "";
      var q = { text: plain(html) || "(Câu hỏi có hình)" };
      if (/<img/i.test(html) || /<(table|ul|ol|sub|sup)/i.test(html)) q.html = html;
      var gf = kid(qn, "generalfeedback"); if (gf && plain(textOf(gf))) q.explain = plain(textOf(gf));
      var ans = kids(qn, "answer").map(function (a) { return { t: plain(textOf(a)), f: parseFloat(a.getAttribute("fraction") || "0"), tol: kid(a, "tolerance") ? (parseFloat(kid(a, "tolerance").textContent) || 0) : 0 }; });
      if (type === "multichoice") {
        var single = (kid(qn, "single") ? kid(qn, "single").textContent.trim() : "true") !== "false";
        q.options = ans.map(function (a) { return a.t; });
        if (q.options.length < 2) { skipped++; return; }
        if (single) { var best = -1, bi = -1; ans.forEach(function (a, i) { if (a.f > best) { best = a.f; bi = i; } }); if (best <= 0) { skipped++; return; } q.type = "single"; q.answer = bi; }
        else { q.type = "multi"; q.answer = []; ans.forEach(function (a, i) { if (a.f > 0) q.answer.push(i); }); if (!q.answer.length) { skipped++; return; } q.weights = ans.map(function (a) { return a.f; }); }
      } else if (type === "truefalse") {
        var tr = ans.filter(function (a) { return a.f >= 100; })[0]; if (!tr) { skipped++; return; }
        q.type = "tf"; q.answer = /^(true|đúng|dung)$/i.test(tr.t);
      } else if (type === "shortanswer" || type === "numerical") {
        var good = ans.filter(function (a) { return a.f >= 100; }); if (!good.length) { skipped++; return; }
        q.type = "short"; q.answer = good.map(function (a) { return a.t; });
        if (type === "numerical") { q.num = true; q.tol = good.map(function (a) { return a.tol; }); }
      } else if (type === "matching") {
        var pairs = kids(qn, "subquestion").map(function (sq) { var a = kid(sq, "answer"); return [plain(textOf(sq)), a ? plain(textOf(a)) : ""]; }).filter(function (p) { return p[0] && p[1]; });
        if (pairs.length < 2) { skipped++; return; }
        q.type = "match"; q.pairs = pairs;
      } else { skipped++; return; }
      ok.push(q);
    });
    return { ok: ok, skipped: skipped };
  }

  /* ---------- Tìm kiếm ---------- */
  function viewSearch(q) {
    var nq = norm(q.trim()), res = [];
    if (nq) C.sections.forEach(function (s) {
      s.activities.forEach(function (a) {
        if (a.type === "label") return;
        var text = a.name + " — " + [a.desc, a.note, stripTags(PAGES[a.page] || "")].filter(Boolean).join(" ");
        var i = norm(text).indexOf(nq); if (i < 0) return;
        var st = Math.max(0, i - 70), en = Math.min(text.length, i + nq.length + 110);
        var snip = (st ? "…" : "") + esc(text.slice(st, i)) + "<mark>" + esc(text.slice(i, i + nq.length)) + "</mark>" + esc(text.slice(i + nq.length, en)) + (en < text.length ? "…" : "");
        res.push('<li class="sr-item">' + icon(a.type) + '<div><a href="#/' + a.id + '">' + esc(a.name) + '</a><div class="muted small">' + esc(s.name) + "</div><p>" + snip + "</p></div></li>");
      });
    });
    var h = crumbs([{ text: "Tìm kiếm" }]) + '<h1 class="page-title">Tìm trong khóa học</h1>' +
      '<form class="search-inline" id="sForm" role="search"><input type="search" id="sQ" value="' + esc(q) + '" placeholder="Nhập từ khóa, ví dụ: RAG, deepfake, prompt ngược" aria-label="Từ khóa"><button class="btn btn-primary" type="submit">Tìm</button></form>' +
      (nq ? "<p>" + res.length + " kết quả cho “" + esc(q) + "”</p>" + (res.length ? '<ul class="sr-list">' + res.join("") + "</ul>" : empty("Không tìm thấy", "Thử từ khóa ngắn hơn hoặc không dấu.")) : "");
    layout({}, h);
    document.getElementById("sForm").onsubmit = function (e) { e.preventDefault(); location.hash = "#/search/" + encodeURIComponent(document.getElementById("sQ").value.trim()); };
  }

  /* ---------- Ngân hàng câu hỏi ---------- */
  var TYPE_NAME = { single: "Một đáp án", multi: "Nhiều đáp án", tf: "Đúng/Sai", match: "Ghép cặp", short: "Điền ngắn" };
  function viewBank() {
    var qs = allQuestions();
    var h = crumbs([{ text: "Ngân hàng câu hỏi" }]) + '<h1 class="page-title">Ngân hàng câu hỏi</h1>' +
      '<p class="lead">Có <b>' + qs.length + "</b> câu hỏi (" + (state.custom || []).length + " câu do bạn thêm). Các bài trắc nghiệm rút câu theo danh mục hoặc mục tiêu thi. Câu bạn thêm vào danh mục của một buổi sẽ xuất hiện trong các bài trắc nghiệm của phần đó. Muốn tạo một quiz riêng từ tệp Moodle, dùng <a href=\"#/import\">Nhập quiz</a>.</p>";
    h += '<div class="box soft"><h3>Thêm câu hỏi vào ngân hàng</h3>' +
      '<p class="muted" style="margin-top:0">Dán nội dung GIFT hoặc JSON, hoặc chọn tệp. Hỗ trợ: một đáp án, nhiều đáp án, đúng/sai, ghép cặp, điền ngắn.</p>' +
      '<div class="imp-row"><label>Định dạng <select id="impFmt"><option value="gift">GIFT</option><option value="json">JSON</option></select></label>' +
      '<label>Đưa vào danh mục <select id="impCat">' + CATS.map(function (c) { return '<option value="' + c.id + '"' + (c.id === "custom" ? " selected" : "") + ">" + esc(c.name) + "</option>"; }).join("") + "</select></label>" +
      '<input type="file" id="impFileB" accept=".txt,.gift,.json"></div>' +
      '<textarea id="impText" placeholder="Ví dụ GIFT:\n::Câu 1:: Token là gì? {\n=Đơn vị văn bản nhỏ mà mô hình xử lý\n~Một loại tiền điện tử\n~Mật khẩu đăng nhập\n####Mô hình xử lý chuỗi token.\n}\n\nLLM luôn trả lời đúng. {F}"></textarea>' +
      '<div class="mt"><button class="btn btn-primary" id="impBtn">Nhập câu hỏi</button> <button class="btn btn-secondary" id="expBtn">Xuất câu hỏi đã thêm (JSON)</button> <span id="impMsg" role="status"></span></div></div>';
    h += '<div class="imp-row" style="margin:16px 0 8px"><h3 style="margin:0">Danh sách</h3><select id="bankFilter" aria-label="Lọc theo danh mục"><option value="">Tất cả danh mục</option>' +
      CATS.map(function (c) { var n = qs.filter(function (q) { return q.cat === c.id; }).length; return '<option value="' + c.id + '">' + esc(c.name) + " (" + n + ")</option>"; }).join("") + "</select></div><div id=\"bankList\"></div>";
    layout({}, h);
    var filter = document.getElementById("bankFilter");
    function list() {
      var f = filter.value, out = "";
      allQuestions().filter(function (q) { return !f || q.cat === f; }).forEach(function (q) {
        var custom = !!q.custom;
        out += '<details class="qrow"><summary><span class="badge">' + TYPE_NAME[q.type] + "</span>" + (q.obj ? '<span class="badge">' + q.obj + "</span>" : "") + '<span class="t">' + esc(q.text) + "</span>" + (custom ? '<span class="badge">Tự thêm</span>' : "") + "</summary><div class=\"detail\">" +
          '<p class="muted">' + esc(catName(q.cat)) + (q.obj ? " · Mục tiêu " + q.obj + " " + esc(objName(q.obj)) : "") + "</p><p>" + nl2br(q.text) + "</p>";
        if (q.options) out += "<ul>" + q.options.map(function (o, i) { var ok = q.type === "single" ? q.answer === i : q.answer.indexOf(i) >= 0; return "<li>" + (ok ? "<b>✓ " : "") + esc(o) + (ok ? "</b>" : "") + "</li>"; }).join("") + "</ul>";
        if (q.type === "tf") out += "<p>Đáp án: <b>" + (q.answer ? "Đúng" : "Sai") + "</b></p>";
        if (q.type === "match") out += "<ul>" + q.pairs.map(function (p) { return "<li>" + esc(p[0]) + " → " + esc(p[1]) + "</li>"; }).join("") + "</ul>";
        if (q.type === "short") out += "<p>Chấp nhận: <b>" + q.answer.map(esc).join(" / ") + "</b></p>";
        if (q.explain) out += '<p class="muted">' + nl2br(q.explain) + "</p>";
        if (custom) out += '<button class="btn btn-sm btn-secondary" data-delq="' + q.id + '">Xóa câu này</button>';
        out += "</div></details>";
      });
      document.getElementById("bankList").innerHTML = out || '<p class="muted">Không có câu hỏi.</p>';
      app.querySelectorAll("[data-delq]").forEach(function (b) {
        b.onclick = function () { var id = b.getAttribute("data-delq"); state.custom = state.custom.filter(function (q) { return q.id !== id; }); save(); list(); };
      });
    }
    filter.onchange = list; list();
    document.getElementById("impFileB").onchange = function (e) {
      var f = e.target.files[0]; if (!f) return; var rd = new FileReader();
      rd.onload = function () { document.getElementById("impText").value = rd.result; if (/\.json$/i.test(f.name)) document.getElementById("impFmt").value = "json"; };
      rd.readAsText(f);
    };
    document.getElementById("impBtn").onclick = function () {
      var txt = document.getElementById("impText").value, fmt = document.getElementById("impFmt").value, cat = document.getElementById("impCat").value, msg = document.getElementById("impMsg");
      var res;
      try { res = fmt === "json" ? parseJSON(txt) : parseGIFT(txt); } catch (err) { msg.textContent = "Lỗi: " + err.message; msg.className = "bad"; return; }
      var catObj = { "s1.1": "1.1", "s1.2": "1.2", "s1.3": "1.2", "s1.4": "1.3", "s2.1": "2.1", "s2.2": "3.3", "s2.3": "2.3", "s3.a": "3.1", "s3.b": "3.5", "s4.a": "4.3", "s4.b": "4.4" };
      res.ok.forEach(function (q) { q.id = "c-" + uid(); q.cat = q.cat && CATS.some(function (c) { return c.id === q.cat; }) ? q.cat : cat; if (!q.obj && catObj[q.cat]) q.obj = catObj[q.cat]; q.custom = true; state.custom.push(q); });
      save(); list();
      msg.className = res.ok.length ? "ok" : "bad";
      msg.textContent = "Đã thêm " + res.ok.length + " câu." + (res.skipped ? " Bỏ qua " + res.skipped + " câu không hỗ trợ hoặc sai định dạng." : "");
      if (res.ok.length) document.getElementById("impText").value = "";
    };
    document.getElementById("expBtn").onclick = function () {
      var data = (state.custom || []).map(function (q) { var c = JSON.parse(JSON.stringify(q)); delete c.custom; delete c.id; return c; });
      var blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "cau-hoi-tu-them.json"; document.body.appendChild(a); a.click(); a.remove();
    };
  }

  /* ---------- Bộ đọc JSON ---------- */
  function validQ(q) {
    if (!q || typeof q.text !== "string" || !q.text.trim()) return false;
    if (q.type === "single") return Array.isArray(q.options) && q.options.length >= 2 && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length;
    if (q.type === "multi") return Array.isArray(q.options) && Array.isArray(q.answer) && q.answer.length > 0 && q.answer.every(function (x) { return Number.isInteger(x) && x >= 0 && x < q.options.length; });
    if (q.type === "tf") return typeof q.answer === "boolean";
    if (q.type === "match") return Array.isArray(q.pairs) && q.pairs.length >= 2 && q.pairs.every(function (p) { return Array.isArray(p) && p.length === 2; });
    if (q.type === "short") return Array.isArray(q.answer) && q.answer.length > 0;
    return false;
  }
  function clean(q) {
    var o = { type: q.type, text: String(q.text) };
    if (q.options) o.options = q.options.map(String);
    if (q.pairs) o.pairs = q.pairs.map(function (p) { return [String(p[0]), String(p[1])]; });
    o.answer = q.type === "short" ? q.answer.map(String) : q.answer;
    if (q.explain) o.explain = String(q.explain);
    if (q.cat) o.cat = String(q.cat);
    if (q.obj && /^[1-4]\.[1-6]$/.test(String(q.obj))) o.obj = String(q.obj);
    return o;
  }
  function parseJSON(txt) {
    var d = JSON.parse(txt); if (!Array.isArray(d)) d = d && Array.isArray(d.questions) ? d.questions : [d];
    var ok = [], skipped = 0;
    d.forEach(function (q) { if (validQ(q)) ok.push(clean(q)); else skipped++; });
    return { ok: ok, skipped: skipped };
  }

  /* ---------- Bộ đọc GIFT (tập con thường dùng) ---------- */
  function parseGIFT(txt) {
    var PH = { "\\:": "\u0001", "\\=": "\u0002", "\\~": "\u0003", "\\#": "\u0004", "\\{": "\u0005", "\\}": "\u0006" };
    function enc(s) { return s.replace(/\\[:=~#{}]/g, function (m) { return PH[m]; }); }
    function dec(s) { return s.replace(/[\u0001-\u0006]/g, function (c) { return ":=~#{}".charAt(c.charCodeAt(0) - 1); }).replace(/\\n/g, "\n").trim(); }
    var lines = enc(txt.replace(/\r/g, "")).split("\n").filter(function (l) { return !/^\s*\/\//.test(l); });
    var blocks = lines.join("\n").split(/\n\s*\n/).map(function (b) { return b.trim(); }).filter(Boolean);
    var ok = [], skipped = 0;
    blocks.forEach(function (b) {
      if (/^\$CATEGORY:/i.test(b)) return;
      b = b.replace(/^::[^]*?::/, "").trim();
      var o = b.indexOf("{"), c = b.lastIndexOf("}");
      if (o < 0 || c < o) { skipped++; return; }
      var text = (b.slice(0, o) + " " + b.slice(c + 1)).replace(/^\[(html|moodle|plain|markdown)\]/i, "").trim();
      text = dec(text.replace(/<[^>]+>/g, ""));
      var body = b.slice(o + 1, c).trim(), explain = "";
      var gi = body.indexOf("####"); if (gi >= 0) { explain = dec(body.slice(gi + 4)); body = body.slice(0, gi).trim(); }
      if (!text) { skipped++; return; }
      var tf = body.match(/^(T|TRUE|F|FALSE)\s*(#.*)?$/i);
      if (tf) { ok.push({ type: "tf", text: text, answer: /^t/i.test(tf[1]), explain: explain }); return; }
      if (body.charAt(0) === "#") { skipped++; return; }
      var parts = body.split(/(?=[=~])/).map(function (p) { return p.trim(); }).filter(Boolean);
      if (!parts.length) { skipped++; return; }
      if (parts.every(function (p) { return p.charAt(0) === "=" && p.indexOf("->") >= 0; })) {
        var pairs = parts.map(function (p) { var s = p.slice(1).split("->"); return [dec(s[0]), dec(s.slice(1).join("->"))]; });
        if (pairs.length >= 2) ok.push({ type: "match", text: text, pairs: pairs, explain: explain }); else skipped++;
        return;
      }
      var opts = [], weights = [];
      parts.forEach(function (p) {
        var sign = p.charAt(0), rest = p.slice(1).trim(), w = sign === "=" ? 100 : 0;
        var m = rest.match(/^%(-?\d+(?:\.\d+)?)%/); if (m) { w = parseFloat(m[1]); rest = rest.slice(m[0].length); }
        var fb = rest.indexOf("#"); if (fb >= 0) rest = rest.slice(0, fb);
        opts.push(dec(rest)); weights.push(w);
      });
      var hasWrong = parts.some(function (p) { return p.charAt(0) === "~"; });
      if (!hasWrong) { ok.push({ type: "short", text: text, answer: opts, explain: explain }); return; }
      var pos = []; weights.forEach(function (w, i) { if (w > 0) pos.push(i); });
      if (!pos.length) { skipped++; return; }
      var full = weights.filter(function (w) { return w >= 100; }).length;
      if (pos.length === 1 && full === 1) ok.push({ type: "single", text: text, options: opts, answer: pos[0], explain: explain });
      else ok.push({ type: "multi", text: text, options: opts, answer: pos, explain: explain });
    });
    return { ok: ok, skipped: skipped };
  }

  /* ---------- Modal ---------- */
  function modal(title, body, buttons) {
    modalRoot.innerHTML = '<div class="modal-back"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mTitle"><header id="mTitle">' + esc(title) + '</header><div class="body">' + body + "</div><footer>" +
      buttons.map(function (b, i) { return '<button class="btn ' + (b.primary ? "btn-primary" : "btn-secondary") + '" data-mb="' + i + '">' + esc(b.text) + "</button>"; }).join("") + "</footer></div></div>";
    modalRoot.querySelectorAll("[data-mb]").forEach(function (el) {
      el.onclick = function () { var b = buttons[+el.getAttribute("data-mb")]; modalRoot.innerHTML = ""; if (b.fn) b.fn(); };
    });
    modalRoot.querySelector(".modal-back").onclick = function (e) { if (e.target === e.currentTarget) modalRoot.innerHTML = ""; };
    var prim = modalRoot.querySelector(".btn-primary"); if (prim) prim.focus();
  }

  function notFound() { layout({}, crumbs([{ text: "Không tìm thấy" }]) + '<h1 class="page-title">Không tìm thấy trang</h1><p><a href="#/">Về trang khóa học</a></p>'); }

  /* ---------- Router ---------- */
  function currentRoute() { return (location.hash.replace(/^#\/?/, "") || "course").split("/"); }
  function render() {
    stopTimer(); modalRoot.innerHTML = "";
    var r = currentRoute(), r0 = r[0];
    switch (r0) {
      case "course": viewCourse(r[1] != null ? r[1] : null); break;
      case "mod": viewMod(r[1]); break;
      case "attempt": viewAttempt(r[1], r[2]); break;
      case "summary": viewSummary(r[1]); break;
      case "review": viewReview(r[1]); break;
      case "drill": viewDrill(); break;
      case "results": case "grades": viewResults(); break;
      case "import": viewImport(); break;
      case "bank": viewBank(); break;
      case "search": viewSearch(decodeURIComponent(r.slice(1).join("/") || "")); break;
      default:
        if (/^s\d+$/.test(r0)) viewCourse(+r0.slice(1));
        else if (getAct(r0)) viewMod(r0);
        else notFound();
    }
    if (!/^s\d+$/.test(r0) && !(r0 === "course" && r[1] != null)) window.scrollTo(0, 0);
  }
  syncTheme();
  window.addEventListener("hashchange", function () { mobileDrawer = false; render(); var m = document.getElementById("main"); if (m) m.focus({ preventScroll: true }); });
  window.matchMedia("(max-width: 1023px)").addEventListener("change", applyDrawer);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && mobileDrawer) { mobileDrawer = false; applyDrawer(); } });
  render();
})();
