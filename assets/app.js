/* LMS Ôn tập — ứng dụng một trang, chạy hoàn toàn trên trình duyệt (dữ liệu lưu trong localStorage). */
(function () {
  "use strict";
  var C = window.COURSE, PAGES = window.PAGES, BANK0 = window.QUESTION_BANK, CATS = window.CATEGORIES;
  var LS_KEY = "mocklms.genai.v1";
  var app = document.getElementById("app");
  var modalRoot = document.getElementById("modal-root");
  var timerHandle = null;

  /* ---------- Lưu trữ ---------- */
  function defaults() { return { completion: {}, attempts: {}, submissions: {}, forum: [], custom: [], drawer: true, collapsed: {} }; }
  function load() {
    try { var s = JSON.parse(localStorage.getItem(LS_KEY) || "{}"); var d = defaults(); for (var k in d) if (s[k] === undefined) s[k] = d[k]; return s; }
    catch (e) { return defaults(); }
  }
  var state = load();
  function save() { try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) { } }

  /* ---------- Tiện ích ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function nl2br(s) { return esc(s).replace(/\n/g, "<br>"); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function range(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function fmtDate(t) { if (!t) return "—"; var d = new Date(t); return d.toLocaleString("vi-VN", { weekday: "long", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }); }
  function fmtDur(ms) { var s = Math.max(0, Math.round(ms / 1000)); var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), ss = s % 60; var out = []; if (h) out.push(h + " giờ"); if (m) out.push(m + " phút"); if (ss || !out.length) out.push(ss + " giây"); return out.join(" "); }
  function fmtNum(x, d) { return Number(x).toFixed(d == null ? 2 : d).replace(".", ","); }
  function clock(ms) { var s = Math.max(0, Math.ceil(ms / 1000)); var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), ss = s % 60; return (h ? h + ":" : "") + String(m).padStart(2, "0") + ":" + String(ss).padStart(2, "0"); }

  /* ---------- Chỉ mục khóa học ---------- */
  var ACTS = {}, ACT_SECTION = {};
  C.sections.forEach(function (sec) { sec.activities.forEach(function (a) { ACTS[a.id] = a; ACT_SECTION[a.id] = sec; }); });
  function allQuestions() { return BANK0.concat(state.custom || []); }
  function catName(id) { for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i].name; return id; }
  function inCat(q, cat) { return q.cat === cat || q.cat.indexOf(cat + ".") === 0; }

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
    stack: svg('<path d="M12 2l10 5-10 5L2 7z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>'),
    chev: svg('<path d="M6 9l6 6 6-6"/>'),
    info: svg('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>'),
    inbox: svg('<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>')
  };
  var mobileDrawer = false;
  function isMobile() { return window.matchMedia("(max-width: 1023px)").matches; }
  function applyDrawer() { document.body.classList.toggle("drawer-open", isMobile() ? mobileDrawer : !!state.drawer); }
  function toggleDrawer() { if (isMobile()) mobileDrawer = !mobileDrawer; else { state.drawer = !state.drawer; save(); } applyDrawer(); }
  function empty(title, text) { return '<div class="empty">' + UI.inbox + "<b>" + esc(title) + "</b>" + (text || "") + "</div>"; }
  function fmtScore(g) { return fmtNum(g) + '<small> / 10</small>'; }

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
  function layout(opts, inner) {
    var r0 = currentRoute()[0];
    var where = r0 === "grades" ? "grades" : r0 === "bank" ? "bank" : "course";
    function cur(k) { return where === k ? ' aria-current="page"' : ""; }
    var nav = '<a class="skip" href="#main">Chuyển tới nội dung chính</a><header class="navbar">' +
      '<button class="icon-btn" id="drawerBtn" aria-label="Mục lục khóa học" aria-controls="drawer">' + UI.menu + "</button>" +
      '<a class="brand" href="#/course"><span class="brand-mark" aria-hidden="true">LMS</span><span>LMS Ôn tập</span></a>' +
      '<nav class="navlinks" aria-label="Điều hướng chính"><a href="#/course"' + cur("course") + '>Khóa học</a>' +
      '<a href="#/grades"' + cur("grades") + '>Điểm</a>' +
      '<a href="#/bank"' + cur("bank") + '>Ngân hàng câu hỏi</a></nav>' +
      '<div class="nav-right"><span class="who">Học viên</span><span class="avatar" aria-hidden="true">HV</span></div></header>';
    var drawer = '<aside class="drawer" id="drawer" aria-label="Mục lục khóa học">' + courseIndex(opts.currentAct) + '</aside><div class="drawer-backdrop" id="drawerBack"></div>';
    var tabbar = '<nav class="tabbar" aria-label="Điều hướng"><a href="#/course"' + cur("course") + ">" + UI.home + "Khóa học</a>" +
      '<button id="tabIndex">' + UI.list + "Mục lục</button>" +
      '<a href="#/grades"' + cur("grades") + ">" + UI.chart + "Điểm</a>" +
      '<a href="#/bank"' + cur("bank") + ">" + UI.stack + "Câu hỏi</a></nav>";
    var footer = '<div class="footer">Bản mô phỏng giao diện LMS để tự ôn tập, không phải hệ thống chính thức. Ghi chú, bài tập và câu hỏi được biên soạn lại theo chủ đề của khóa học.</div>';
    app.innerHTML = nav + '<div class="page">' + drawer + '<div class="main-wrap"><main class="main" id="main" tabindex="-1">' + inner + footer + "</main></div></div>" + tabbar;
    applyDrawer();
    document.getElementById("drawerBtn").onclick = toggleDrawer;
    document.getElementById("tabIndex").onclick = toggleDrawer;
    document.getElementById("drawerBack").onclick = function () { mobileDrawer = false; applyDrawer(); };
    var curItem = app.querySelector(".ci-item.current"); if (curItem) curItem.scrollIntoView({ block: "nearest" });
    bindCommon();
  }
  function courseIndex(cur) {
    var h = "<h5>Mục lục khóa học</h5>";
    C.sections.forEach(function (s) {
      h += '<div class="ci-section"><a href="#/course/' + s.id + '">' + esc(s.name) + "</a>";
      s.activities.forEach(function (a) {
        if (a.type === "label") return;
        var d = isDone(a);
        h += '<a class="ci-item' + (cur === a.id ? " current" : "") + '" href="#/mod/' + a.id + '"><span class="ci-dot' + (d ? " done" : "") + '"></span><span>' + esc(a.name) + "</span></a>";
      });
      h += "</div>";
    });
    return h;
  }
  function crumbs(items) {
    var h = '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="#/course">' + esc(C.title) + "</a>";
    items.forEach(function (it) { h += '<span class="sep" aria-hidden="true">/</span>' + (it.href ? '<a href="' + it.href + '">' + esc(it.text) + "</a>" : '<span aria-current="page">' + esc(it.text) + "</span>"); });
    return h + "</nav>";
  }
  function bindCommon() {
    app.querySelectorAll("[data-toggle-done]").forEach(function (b) {
      b.onclick = function (e) { e.preventDefault(); var id = b.getAttribute("data-toggle-done"); state.completion[id] = !state.completion[id]; save(); render(); };
    });
  }

  /* ---------- Trang khóa học ---------- */
  function viewCourse(focusSection) {
    var tr = trackable(), done = tr.filter(isDone).length, pct = Math.round(done / tr.length * 100);
    var quizzes = tr.filter(function (a) { return a.type === "quiz"; });
    var quizTried = quizzes.filter(function (a) { return bestGrade(a.id) !== null; }).length;
    var exams = quizzes.filter(function (a) { return a.quiz.pass; });
    var examPassed = exams.filter(isDone).length;
    var next = tr.filter(function (a) { return a.type !== "forum" && !isDone(a); })[0];
    var R = 52, CIRC = 2 * Math.PI * R;
    var h = '<section class="hero panel"><div class="hero-main"><div class="eyebrow">' + esc(C.category) + " · Khóa học</div>" +
      "<h1>" + esc(C.title) + "</h1>" +
      "<p>4 buổi học, 14 bài trắc nghiệm và 4 bài luyện thi. Đạt từ 90% ở cả 4 Quiz luyện thi để hoàn thành khóa.</p>" +
      (next ? '<a class="btn btn-primary btn-lg" href="#/mod/' + next.id + '">' + (done ? "Học tiếp: " : "Bắt đầu: ") + esc(next.name) + "</a>" : '<span class="badge done">✓ Bạn đã hoàn thành toàn bộ khóa học</span>') +
      '</div><div class="ring" role="img" aria-label="Hoàn thành ' + pct + '%"><svg viewBox="0 0 120 120"><circle class="track" cx="60" cy="60" r="' + R + '" fill="none" stroke-width="10"/>' +
      '<circle class="val" cx="60" cy="60" r="' + R + '" fill="none" stroke-width="10" stroke-dasharray="' + CIRC.toFixed(1) + '" stroke-dashoffset="' + (CIRC * (1 - pct / 100)).toFixed(1) + '"/></svg>' +
      '<div class="lbl"><div><b>' + pct + "%</b><span>hoàn thành</span></div></div></div></section>" +
      '<div class="stats s3"><div class="stat"><div class="k">Hoạt động đã xong</div><div class="v">' + done + "<small> / " + tr.length + "</small></div></div>" +
      '<div class="stat"><div class="k">Bài trắc nghiệm đã làm</div><div class="v">' + quizTried + "<small> / " + quizzes.length + "</small></div></div>" +
      '<div class="stat"><div class="k">Quiz luyện thi đạt</div><div class="v">' + examPassed + "<small> / " + exams.length + "</small></div></div></div>" +
      '<div class="toolbar"><button id="expandAll">Mở rộng tất cả</button><button id="collapseAll">Thu gọn tất cả</button></div>';
    var KICK = { 0: "Giới thiệu", 5: "Luyện thi", 6: "Tài liệu thêm" };
    C.sections.forEach(function (s) {
      var col = state.collapsed[s.id];
      var tracked = s.activities.filter(function (a) { return a.type !== "label"; });
      var sd = tracked.filter(isDone).length;
      h += '<section class="section panel' + (col ? " collapsed" : "") + '" id="sec-' + s.id + '">' +
        '<h2 class="section-title"><button class="section-head" data-sec="' + s.id + '" aria-expanded="' + (col ? "false" : "true") + '" aria-controls="secb-' + s.id + '">' +
        '<span class="chev" aria-hidden="true">' + UI.chev + '</span><span class="txt"><span class="kick">' + (KICK[s.id] || "Buổi " + s.id) + '</span><span class="nm">' + esc(s.name) + "</span></span>" +
        '<span class="badge ' + (sd === tracked.length ? "done" : "todo") + '">' + sd + "/" + tracked.length + "</span></button></h2>" +
        '<div class="section-body" id="secb-' + s.id + '"><div class="section-inner"><div class="section-pad">' + (s.summary ? '<p class="section-summary">' + esc(s.summary) + "</p>" : "");
      s.activities.forEach(function (a) {
        if (a.type === "label") { h += '<div class="activity-label">' + esc(a.name.replace(/:$/, "")) + "</div>"; return; }
        var sub = TYPE_LABEL[a.type];
        if (a.type === "quiz") sub += a.quiz.timeLimit ? " · " + a.quiz.timeLimit + " phút" : "";
        h += '<div class="activity">' + icon(a.type) + '<div class="meta"><a class="name" href="#/mod/' + a.id + '">' + esc(a.name) + '</a><div class="type">' + sub + '</div></div><div class="side">' + completionBadge(a) + "</div></div>";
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
      if (el) { el.classList.remove("collapsed"); el.scrollIntoView({ block: "start" }); window.scrollBy(0, -70); }
    }
  }

  /* ---------- Trang hoạt động ---------- */
  function viewMod(id) {
    var a = ACTS[id]; if (!a) return notFound();
    if (a.type === "quiz") return viewQuiz(a);
    var sec = ACT_SECTION[id];
    var h = crumbs([{ text: sec.name, href: "#/course/" + sec.id }, { text: a.name }]) +
      modHead(a);
    if (a.type === "video") {
      h += '<div class="notice">' + UI.info + "<span>Video bài giảng chỉ xem được trên LMS chính thức. Dưới đây là ghi chú ôn tập cho phần này.</span></div>";
      h += '<div class="content">' + (PAGES[a.page] || "") + "</div>";
      h += navNext(a);
    } else if (a.type === "page" || a.type === "resource") {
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
    var list = []; C.sections.forEach(function (s) { s.activities.forEach(function (x) { if (x.type !== "label") list.push(x); }); });
    var i = list.indexOf(a), prev = list[i - 1], next = list[i + 1];
    return '<nav class="pager" aria-label="Hoạt động trước và sau">' + (prev ? '<a href="#/mod/' + prev.id + '"><span class="dir">← Trước</span><span class="ttl">' + esc(prev.name) + "</span></a>" : "") +
      (next ? '<a class="next" href="#/mod/' + next.id + '"><span class="dir">Tiếp theo →</span><span class="ttl">' + esc(next.name) + "</span></a>" : "") + "</nav>";
  }
  function modHead(a) {
    return '<div class="mod-head">' + icon(a.type) + '<div><div class="eyebrow">' + TYPE_LABEL[a.type] + "</div><h1>" + esc(a.name) + "</h1>" + completionBadge(a) + "</div></div>";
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

  /* ---------- Quiz: trang giới thiệu ---------- */
  function quizPool(a) {
    var qs = allQuestions(), n = 0;
    a.quiz.pick.forEach(function (p) { var c = qs.filter(function (q) { return inCat(q, p.cat); }).length; n += p.n === "all" ? c : Math.min(p.n, c); });
    return n;
  }
  function viewQuiz(a) {
    var sec = ACT_SECTION[a.id], qz = a.quiz, att = quizAttempts(a.id), active = activeAttempt(a.id), best = bestGrade(a.id);
    var h = crumbs([{ text: sec.name, href: "#/course/" + sec.id }, { text: a.name }]) +
      modHead(a);
    var random = qz.pick.some(function (p) { return p.n !== "all"; });
    h += '<div class="stats">' +
      '<div class="stat"><div class="k">Số câu hỏi</div><div class="v">' + quizPool(a) + "</div>" + (random ? '<div class="k">rút ngẫu nhiên</div>' : "") + "</div>" +
      '<div class="stat"><div class="k">Thời gian</div><div class="v">' + (qz.timeLimit ? qz.timeLimit + "<small> phút</small>" : "<small>Không giới hạn</small>") + "</div></div>" +
      '<div class="stat"><div class="k">Điểm đạt</div><div class="v">' + (qz.pass ? qz.pass + "<small>%</small>" : "<small>Không yêu cầu</small>") + "</div></div>" +
      '<div class="stat"><div class="k">Cách chấm điểm</div><div class="v"><small style="color:var(--ink);font-weight:600">Lần cao nhất</small></div></div></div>';
    h += '<div class="cta">' + (active ? '<a class="btn btn-primary btn-lg" href="#/attempt/' + active.id + '/0">Tiếp tục lần làm bài cuối</a>' + (active.timeLimit ? '<span class="muted" style="font-size:.85rem">Đồng hồ vẫn đang chạy</span>' : "") :
      '<button class="btn btn-primary btn-lg" id="startBtn"' + (quizPool(a) ? "" : " disabled") + ">" + (best !== null ? "Làm lại bài trắc nghiệm" : "Bắt đầu làm bài") + "</button>") + "</div>";
    var fin = att.filter(function (x) { return x.state === "finished"; });
    if (fin.length) {
      var passOk = qz.pass ? best >= qz.pass / 10 - 1e-9 : true;
      h += '<div class="best panel"><div><div class="eyebrow">Điểm cao nhất</div><div class="num">' + fmtScore(best) + '</div></div><div class="bar"><div class="meter' + (passOk ? " ok" : "") + '"><span style="width:' + best * 10 + '%"></span>' +
        (qz.pass ? '<i class="pass" style="left:' + qz.pass + '%"></i>' : "") + '</div><span class="muted">' + (qz.pass ? (passOk ? "Đã đạt yêu cầu " + qz.pass + "%" : "Cần thêm " + fmtNum(qz.pass / 10 - best) + " điểm để đạt " + qz.pass + "%") : fin.length + " lần làm bài") + "</span></div>" +
        (qz.pass ? '<span class="badge ' + (passOk ? "done" : "fail") + '">' + (passOk ? "✓ Đạt" : "Chưa đạt") + "</span>" : "") + "</div>";
      h += '<h3>Các lần làm bài</h3><div class="table-wrap"><table class="generaltable"><tr><th>Lần</th><th>Nộp lúc</th><th>Điểm</th><th>Điểm / 10</th><th></th></tr>';
      fin.slice().reverse().forEach(function (x) {
        h += "<tr><td>" + x.n + "</td><td>" + fmtDate(x.end) + "</td><td>" + fmtNum(x.marks) + " / " + fmtNum(x.maxMarks) + "</td><td><b>" + fmtNum(x.grade) + '</b></td><td><a href="#/review/' + x.id + '">Xem lại</a></td></tr>';
      });
      h += "</table></div>";
    }
    h += navNext(a);
    layout({ currentAct: a.id }, h);
    var sb = document.getElementById("startBtn");
    if (sb) sb.onclick = function () {
      if (qz.timeLimit) {
        modal("Bắt đầu làm bài", "<p><b>Giới hạn thời gian</b></p><p>Bài làm có giới hạn " + fmtDur(qz.timeLimit * 60000) + ". Đồng hồ bắt đầu đếm ngược khi bạn bắt đầu và không thể tạm dừng. Hết giờ, bài sẽ tự động được nộp.</p><p>Bạn có chắc muốn bắt đầu ngay?</p>",
          [{ text: "Hủy" }, { text: "Bắt đầu làm bài", primary: true, fn: function () { startAttempt(a); } }]);
      } else startAttempt(a);
    };
  }

  /* ---------- Quiz: tạo lần làm bài ---------- */
  function startAttempt(a) {
    var qs = allQuestions(), picked = [];
    a.quiz.pick.forEach(function (p) {
      var pool = shuffle(qs.filter(function (q) { return inCat(q, p.cat) && picked.indexOf(q) < 0; }));
      picked = picked.concat(p.n === "all" ? pool : pool.slice(0, p.n));
    });
    var slots = picked.map(function (q) {
      var s = { q: JSON.parse(JSON.stringify(q)) };
      if (q.type === "single" || q.type === "multi") s.order = shuffle(range(q.options.length));
      if (q.type === "match") s.order = shuffle(range(q.pairs.length));
      return s;
    });
    var list = state.attempts[a.id] = state.attempts[a.id] || [];
    var at = { id: uid(), quizId: a.id, n: list.length + 1, start: Date.now(), end: null, state: "inprogress", slots: slots, resp: {}, flags: {}, timeLimit: a.quiz.timeLimit || 0 };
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
      var k = q.answer.length, sc = 0;
      r.forEach(function (i) { sc += q.answer.indexOf(i) >= 0 ? 1 / k : -1 / k; });
      return Math.max(0, Math.min(1, sc));
    }
    if (q.type === "match") { var ok = 0; q.pairs.forEach(function (p, i) { if (String(r[i]) === String(i)) ok++; }); return ok / q.pairs.length; }
    if (q.type === "short") { var v = String(r).trim().toLowerCase(); return q.answer.some(function (x) { return String(x).trim().toLowerCase() === v; }) ? 1 : 0; }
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
      (mode === "attempt" ? '<div class="legend"><span><i style="background:var(--ink-3)"></i>Đã trả lời</span><span><i style="background:var(--bad)"></i>Gắn cờ</span></div>' :
        '<div class="legend"><span><i style="background:var(--ok)"></i>Đúng</span><span><i style="background:var(--warn)"></i>Một phần</span><span><i style="background:var(--bad)"></i>Sai</span></div>') +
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
    if (mode === "attempt") h += '<a class="btn btn-outline btn-sm" style="width:100%" href="#/summary/' + at.id + '">Hoàn thành bài làm…</a>';
    else h += '<a class="btn btn-outline btn-sm" style="width:100%" href="#/mod/' + at.quizId + '">Kết thúc xem lại</a>';
    return h + "</nav>";
  }

  function questionHtml(at, i, mode) {
    var s = at.slots[i], q = s.q, r = at.resp[i], rev = mode === "review", name = "q" + i;
    var mark = rev ? at.marksBy[i] : null;
    var stateCls = rev ? (mark >= 1 - 1e-9 ? "correct" : mark > 0 ? "partial" : "incorrect") : "";
    var stateTxt = rev ? (!isAnswered(at, i) ? "Không trả lời" : mark >= 1 - 1e-9 ? "Đúng" : mark > 0 ? "Đúng một phần" : "Sai") : (isAnswered(at, i) ? "Đã trả lời" : "Chưa trả lời");
    var h = '<div class="que panel ' + stateCls + '" id="q' + i + '"><div class="info"><h4>Câu <span class="qno">' + (i + 1) + '</span><span class="muted" style="font-weight:500"> / ' + at.slots.length + '</span></h4><span class="st-txt">' + stateTxt + "</span>" +
      "<span>" + (rev ? "Đạt " + fmtNum(mark) + " / 1,00 điểm" : "1,00 điểm") + "</span>" +
      (rev ? "" : '<button class="flag' + (at.flags[i] ? " on" : "") + '" data-flag="' + i + '">' + (at.flags[i] ? "⚑ Bỏ gắn cờ" : "⚐ Gắn cờ câu hỏi") + "</button>") +
      '</div><div class="formulation"><div class="qtext">' + nl2br(q.text) + "</div>";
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
        h += '<div class="match-row' + cls + '"><div class="l">' + esc(p[0]) + '</div><select data-match="' + i + '" data-left="' + li + '"' + dis + '><option value="">Chọn...</option>';
        s.order.forEach(function (ri) { h += '<option value="' + ri + '"' + (sel === String(ri) ? " selected" : "") + ">" + esc(q.pairs[ri][1]) + "</option>"; });
        h += "</select>" + (rev ? (sel === String(li) ? '<span class="mark ok">✓</span>' : '<span class="mark bad">✗</span>') : "") + "</div>";
      });
    } else if (q.type === "short") {
      h += '<label>Câu trả lời: <input type="text" data-short="' + i + '" value="' + esc(r || "") + '"' + dis + "></label>";
    }
    h += "</div></div>";
    if (rev) {
      var right = "";
      if (q.type === "single") right = esc(q.options[q.answer]);
      else if (q.type === "multi") right = q.answer.map(function (x) { return esc(q.options[x]); }).join("; ");
      else if (q.type === "tf") right = q.answer ? "Đúng" : "Sai";
      else if (q.type === "match") right = q.pairs.map(function (p) { return esc(p[0]) + " → " + esc(p[1]); }).join("; ");
      else if (q.type === "short") right = q.answer.map(esc).join(" / ");
      h = h.replace(/<\/div><\/div>$/, '<div class="outcome">' + (q.explain ? "<div>" + nl2br(q.explain) + "</div>" : "") +
        '<div style="margin-top:6px"><b>' + (q.type === "multi" ? "Các câu trả lời đúng là: " : "Câu trả lời đúng là: ") + "</b>" + right + "</div></div></div></div>");
    }
    return h;
  }

  function viewAttempt(atId, page) {
    var at = findAttempt(atId); if (!at) return notFound();
    if (at.state === "finished") { location.hash = "#/review/" + at.id; return; }
    var a = ACTS[at.quizId], sec = ACT_SECTION[a.id];
    page = Math.max(0, Math.min(at.slots.length - 1, parseInt(page, 10) || 0));
    var h = crumbs([{ text: sec.name, href: "#/course/" + sec.id }, { text: a.name, href: "#/mod/" + a.id }, { text: "Lần làm bài " + at.n }]) +
      "<h1>" + esc(a.name) + "</h1>" +
      '<div class="attempt-wrap"><div class="attempt-main">' + questionHtml(at, page, "attempt") +
      '<div class="attempt-actions">' + (page > 0 ? '<a class="btn btn-outline" href="#/attempt/' + at.id + "/" + (page - 1) + '">← Câu trước</a>' : "<span></span>") +
      (page < at.slots.length - 1 ? '<a class="btn btn-primary" href="#/attempt/' + at.id + "/" + (page + 1) + '">Câu tiếp →</a>' : '<a class="btn btn-primary" href="#/summary/' + at.id + '">Hoàn thành bài làm…</a>') +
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
    var a = ACTS[at.quizId], sec = ACT_SECTION[a.id];
    var h = crumbs([{ text: sec.name, href: "#/course/" + sec.id }, { text: a.name, href: "#/mod/" + a.id }, { text: "Tóm tắt lần làm bài" }]) +
      '<div class="eyebrow">' + esc(a.name) + "</div><h1>Tóm tắt lần làm bài</h1>" +
      '<div class="sum-grid">';
    var unanswered = 0;
    at.slots.forEach(function (s, i) {
      var ans = isAnswered(at, i); if (!ans) unanswered++;
      h += '<a class="sum-item' + (ans ? "" : " todo") + '" href="#/attempt/' + at.id + "/" + i + '"><b>Câu ' + (i + 1) + (at.flags[i] ? ' <span style="color:var(--bad)" aria-label="đã gắn cờ">⚑</span>' : "") + "</b><span>" + (ans ? "Đã trả lời" : "Chưa trả lời") + "</span></a>";
    });
    h += "</div>";
    h += '<div class="cta">' + (unanswered ? '<span class="badge fail">Còn ' + unanswered + " câu chưa trả lời</span>" : '<span class="badge done">✓ Đã trả lời tất cả</span>') +
      (at.timeLimit ? '<span class="muted" id="timer2"></span><span class="muted" style="font-size:.85rem">Hạn nộp: ' + new Date(deadline(at)).toLocaleTimeString("vi-VN") + "</span>" : "") +
      '<div class="row" style="justify-content:center;margin-top:8px"><a class="btn btn-outline" href="#/attempt/' + at.id + '/0">Quay lại làm bài</a>' +
      '<button class="btn btn-primary btn-lg" id="submitAll">Nộp bài và kết thúc</button></div></div>';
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
    var a = ACTS[at.quizId], sec = ACT_SECTION[a.id], qz = a.quiz;
    var passed = qz.pass ? at.grade >= qz.pass / 10 - 1e-9 : null;
    var h = crumbs([{ text: sec.name, href: "#/course/" + sec.id }, { text: a.name, href: "#/mod/" + a.id }, { text: "Xem lại lần làm bài " + at.n }]) +
      '<div class="eyebrow">' + esc(a.name) + " · Lần " + at.n + "</div><h1>Kết quả lần làm bài</h1>" +
      '<section class="score-hero panel ' + (passed === false ? "fail" : "pass") + '"><div><div class="big">' + fmtScore(at.grade) + '</div></div><div class="rest">' +
      (passed !== null ? '<span class="badge ' + (passed ? "done" : "fail") + '">' + (passed ? "✓ Đạt yêu cầu ≥ " + qz.pass + "%" : "Chưa đạt " + qz.pass + "%") + "</span>" : '<span class="badge score">' + Math.round(at.grade * 10) + "%</span>") +
      "<p>" + (passed === false ? "Xem lại các câu sai bên dưới, ôn ghi chú rồi làm lại." : "Xem lại từng câu bên dưới để nắm chắc kiến thức.") + "</p></div></section>" +
      '<div class="stats"><div class="stat"><div class="k">Số câu đúng (điểm)</div><div class="v">' + fmtNum(at.marks) + "<small> / " + fmtNum(at.maxMarks) + "</small></div></div>" +
      '<div class="stat"><div class="k">Tỉ lệ</div><div class="v">' + Math.round(at.grade * 10) + "<small>%</small></div></div>" +
      '<div class="stat"><div class="k">Thời gian làm</div><div class="v"><small style="color:var(--ink);font-weight:600">' + fmtDur(at.end - at.start) + "</small></div></div>" +
      '<div class="stat"><div class="k">Nộp lúc</div><div class="v"><small style="color:var(--ink);font-weight:600">' + new Date(at.end).toLocaleString("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit" }) + (at.auto ? " · tự nộp khi hết giờ" : "") + "</small></div></div></div>" +
      '<div class="attempt-wrap"><div class="attempt-main">';
    at.slots.forEach(function (s, i) { h += questionHtml(at, i, "review"); });
    h += '<div class="center"><a class="btn btn-primary" href="#/mod/' + a.id + '">Kết thúc xem lại</a></div></div>' + qnavHtml(at, -1, "review") + "</div>";
    layout({ currentAct: a.id }, h);
    app.querySelectorAll('.qnav a[href^="#q"]').forEach(function (l) {
      l.onclick = function (e) { e.preventDefault(); var el = document.getElementById(l.getAttribute("href").slice(1)); if (el) { el.scrollIntoView({ block: "start" }); window.scrollBy(0, -70); } };
    });
  }

  /* ---------- Điểm ---------- */
  function viewGrades() {
    var all = trackable().filter(function (a) { return a.type === "quiz"; });
    var graded = all.filter(function (a) { return bestGrade(a.id) !== null; });
    var avg = graded.length ? graded.reduce(function (s, a) { return s + bestGrade(a.id); }, 0) / graded.length : null;
    var h = crumbs([{ text: "Điểm" }]) + '<div class="eyebrow">Bảng điểm</div><h1>Điểm của tôi</h1>' +
      '<div class="stats s3"><div class="stat"><div class="k">Bài đã làm</div><div class="v">' + graded.length + "<small> / " + all.length + "</small></div></div>" +
      '<div class="stat"><div class="k">Điểm trung bình (lần cao nhất)</div><div class="v">' + (avg === null ? "—" : fmtNum(avg) + "<small> / 10</small>") + "</div></div>" +
      '<div class="stat"><div class="k">Quiz luyện thi đạt</div><div class="v">' + all.filter(function (a) { return a.quiz.pass && isDone(a); }).length + "<small> / " + all.filter(function (a) { return a.quiz.pass; }).length + "</small></div></div></div>";
    if (!graded.length) h += '<div class="box">' + empty("Chưa có điểm nào", 'Làm bài trắc nghiệm đầu tiên để thấy điểm ở đây. <a href="#/mod/q1-1">Bắt đầu với Trắc nghiệm 1.1</a>') + "</div>";
    h += '<div class="table-wrap"><table class="generaltable"><tr><th>Bài</th><th>Số lần</th><th style="min-width:160px">Điểm cao nhất</th><th>Trạng thái</th></tr>';
    C.sections.forEach(function (s) {
      var qs = s.activities.filter(function (a) { return a.type === "quiz"; }); if (!qs.length) return;
      h += '<tr><td colspan="4" class="group">' + esc(s.name) + "</td></tr>";
      qs.forEach(function (a) {
        var b = bestGrade(a.id), n = finishedAttempts(a.id).length, d = isDone(a);
        h += '<tr><td><a href="#/mod/' + a.id + '">' + esc(a.name) + "</a></td><td>" + n + "</td><td>" +
          (b === null ? '<span class="muted">—</span>' : '<div class="row" style="flex-wrap:nowrap"><b style="min-width:42px">' + fmtNum(b) + '</b><div class="meter' + (d ? " ok" : "") + '" style="flex:1;min-width:60px"><span style="width:' + b * 10 + '%"></span></div></div>') + "</td><td>" +
          (b === null ? '<span class="badge todo">Chưa làm</span>' : d ? '<span class="badge done">✓ Đạt</span>' : '<span class="badge fail">Chưa đạt ' + a.quiz.pass + "%</span>") + "</td></tr>";
      });
    });
    h += "</table></div>";
    layout({}, h);
  }

  /* ---------- Ngân hàng câu hỏi ---------- */
  var TYPE_NAME = { single: "Một đáp án", multi: "Nhiều đáp án", tf: "Đúng/Sai", match: "Ghép cặp", short: "Điền ngắn" };
  function viewBank() {
    var qs = allQuestions();
    var h = crumbs([{ text: "Ngân hàng câu hỏi" }]) + '<div class="eyebrow">Quản lý câu hỏi</div><h1>Ngân hàng câu hỏi</h1>' +
      '<p class="muted" style="max-width:70ch">Có <b>' + qs.length + "</b> câu hỏi (" + (state.custom || []).length + " câu do bạn thêm). Các bài trắc nghiệm rút câu hỏi theo danh mục, nên câu bạn thêm vào danh mục nào sẽ xuất hiện trong các bài của danh mục đó.</p>";
    h += '<div class="box soft"><h3>Thêm câu hỏi</h3>' +
      '<p class="muted" style="margin-top:0">Dán nội dung JSON hoặc GIFT (định dạng xuất/nhập câu hỏi của Moodle), hoặc chọn tệp. Hỗ trợ: một đáp án, nhiều đáp án, đúng/sai, ghép cặp, điền ngắn.</p>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:8px"><label>Định dạng <select id="impFmt"><option value="gift">GIFT</option><option value="json">JSON</option></select></label>' +
      '<label>Đưa vào danh mục <select id="impCat">' + CATS.map(function (c) { return '<option value="' + c.id + '"' + (c.id === "custom" ? " selected" : "") + ">" + esc(c.name) + "</option>"; }).join("") + "</select></label>" +
      '<input type="file" id="impFile" accept=".txt,.gift,.json"></div>' +
      '<textarea id="impText" placeholder="Ví dụ GIFT:\n::Câu 1:: Token là gì? {\n=Đơn vị văn bản nhỏ mà mô hình xử lý\n~Một loại tiền điện tử\n~Mật khẩu đăng nhập\n####Mô hình xử lý chuỗi token.\n}\n\nLLM luôn trả lời đúng. {F}"></textarea>' +
      '<div class="mt"><button class="btn btn-primary" id="impBtn">Nhập câu hỏi</button> <button class="btn btn-outline" id="expBtn">Xuất câu hỏi đã thêm (JSON)</button> <span id="impMsg" class="muted"></span></div></div>';
    h += '<div style="display:flex;gap:10px;align-items:center;margin:16px 0 8px"><h3 style="margin:0">Danh sách</h3><select id="bankFilter"><option value="">Tất cả danh mục</option>' +
      CATS.map(function (c) { var n = qs.filter(function (q) { return q.cat === c.id; }).length; return '<option value="' + c.id + '">' + esc(c.name) + " (" + n + ")</option>"; }).join("") + "</select></div><div id=\"bankList\"></div>";
    h += '<div class="box mt"><h3>Dữ liệu</h3><p class="muted" style="margin-top:0">Tiến độ, lần làm bài và bài nộp chỉ lưu trên trình duyệt này.</p><button class="btn btn-danger" id="resetBtn">Xóa toàn bộ tiến độ và lần làm bài</button></div>';
    layout({}, h);
    var filter = document.getElementById("bankFilter");
    function list() {
      var f = filter.value, out = "";
      allQuestions().filter(function (q) { return !f || q.cat === f; }).forEach(function (q) {
        var custom = !!q.custom;
        out += '<details class="qrow"><summary><span class="badge">' + TYPE_NAME[q.type] + '</span><span class="t">' + esc(q.text) + "</span>" + (custom ? '<span class="badge">Tự thêm</span>' : "") + "</summary><div class=\"detail\">" +
          '<p class="muted">' + esc(catName(q.cat)) + "</p><p>" + nl2br(q.text) + "</p>";
        if (q.options) out += "<ul>" + q.options.map(function (o, i) { var ok = q.type === "single" ? q.answer === i : q.answer.indexOf(i) >= 0; return "<li>" + (ok ? "<b>✓ " : "") + esc(o) + (ok ? "</b>" : "") + "</li>"; }).join("") + "</ul>";
        if (q.type === "tf") out += "<p>Đáp án: <b>" + (q.answer ? "Đúng" : "Sai") + "</b></p>";
        if (q.type === "match") out += "<ul>" + q.pairs.map(function (p) { return "<li>" + esc(p[0]) + " → " + esc(p[1]) + "</li>"; }).join("") + "</ul>";
        if (q.type === "short") out += "<p>Chấp nhận: <b>" + q.answer.map(esc).join(" / ") + "</b></p>";
        if (q.explain) out += '<p class="muted">' + nl2br(q.explain) + "</p>";
        if (custom) out += '<button class="btn btn-sm btn-outline" data-delq="' + q.id + '">Xóa câu này</button>';
        out += "</div></details>";
      });
      document.getElementById("bankList").innerHTML = out || '<p class="muted">Không có câu hỏi.</p>';
      app.querySelectorAll("[data-delq]").forEach(function (b) {
        b.onclick = function () { var id = b.getAttribute("data-delq"); state.custom = state.custom.filter(function (q) { return q.id !== id; }); save(); list(); };
      });
    }
    filter.onchange = list; list();
    document.getElementById("impFile").onchange = function (e) {
      var f = e.target.files[0]; if (!f) return; var rd = new FileReader();
      rd.onload = function () { document.getElementById("impText").value = rd.result; if (/\.json$/i.test(f.name)) document.getElementById("impFmt").value = "json"; };
      rd.readAsText(f);
    };
    document.getElementById("impBtn").onclick = function () {
      var txt = document.getElementById("impText").value, fmt = document.getElementById("impFmt").value, cat = document.getElementById("impCat").value, msg = document.getElementById("impMsg");
      var res;
      try { res = fmt === "json" ? parseJSON(txt) : parseGIFT(txt); } catch (err) { msg.textContent = "Lỗi: " + err.message; msg.style.color = "var(--bad)"; return; }
      res.ok.forEach(function (q) { q.id = "c-" + uid(); q.cat = q.cat && CATS.some(function (c) { return c.id === q.cat; }) ? q.cat : cat; q.custom = true; state.custom.push(q); });
      save(); list();
      msg.style.color = res.ok.length ? "var(--ok)" : "var(--bad)";
      msg.textContent = "Đã thêm " + res.ok.length + " câu." + (res.skipped ? " Bỏ qua " + res.skipped + " câu không hỗ trợ hoặc sai định dạng." : "");
      if (res.ok.length) document.getElementById("impText").value = "";
    };
    document.getElementById("expBtn").onclick = function () {
      var data = (state.custom || []).map(function (q) { var c = JSON.parse(JSON.stringify(q)); delete c.custom; delete c.id; return c; });
      var blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "cau-hoi-tu-them.json"; document.body.appendChild(a); a.click(); a.remove();
    };
    document.getElementById("resetBtn").onclick = function () {
      modal("Xóa tiến độ", "<p>Xóa toàn bộ lần làm bài, đánh dấu hoàn thành, bài nộp và bài đăng diễn đàn? Câu hỏi bạn đã thêm vẫn được giữ lại. Không thể hoàn tác.</p>",
        [{ text: "Hủy" }, { text: "Xóa", primary: true, fn: function () { var keep = state.custom; state = defaults(); state.custom = keep; save(); render(); } }]);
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
    modalRoot.innerHTML = '<div class="modal-back"><div class="modal" role="dialog" aria-modal="true"><header>' + esc(title) + '</header><div class="body">' + body + "</div><footer>" +
      buttons.map(function (b, i) { return '<button class="btn ' + (b.primary ? "btn-primary" : "btn-secondary") + '" data-mb="' + i + '">' + esc(b.text) + "</button>"; }).join("") + "</footer></div></div>";
    modalRoot.querySelectorAll("[data-mb]").forEach(function (el) {
      el.onclick = function () { var b = buttons[+el.getAttribute("data-mb")]; modalRoot.innerHTML = ""; if (b.fn) b.fn(); };
    });
    modalRoot.querySelector(".modal-back").onclick = function (e) { if (e.target === e.currentTarget) modalRoot.innerHTML = ""; };
  }

  function notFound() { layout({}, '<h2>Không tìm thấy trang</h2><p><a href="#/course">Về trang khóa học</a></p>'); }

  /* ---------- Router ---------- */
  function currentRoute() { return (location.hash.replace(/^#\/?/, "") || "course").split("/"); }
  function render() {
    stopTimer(); modalRoot.innerHTML = "";
    var r = currentRoute();
    switch (r[0]) {
      case "course": viewCourse(r[1] != null ? r[1] : null); break;
      case "mod": viewMod(r[1]); break;
      case "attempt": viewAttempt(r[1], r[2]); break;
      case "summary": viewSummary(r[1]); break;
      case "review": viewReview(r[1]); break;
      case "grades": viewGrades(); break;
      case "bank": viewBank(); break;
      default: notFound();
    }
    if (r[0] !== "course" || r[1] == null) window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", function () { mobileDrawer = false; render(); var m = document.getElementById("main"); if (m) m.focus({ preventScroll: true }); });
  window.matchMedia("(max-width: 1023px)").addEventListener("change", applyDrawer);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && mobileDrawer) { mobileDrawer = false; applyDrawer(); } });
  render();
})();
