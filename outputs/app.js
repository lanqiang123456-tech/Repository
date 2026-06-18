 /**
  * 鏁板绛旈娓告垙 鈥?浜や簰閫昏緫
  * 鏀寔鐭ヨ瘑鐐规爣绛俱€佺粌涔犳ā寮忋€佸急鐐圭粺璁?  */
 
 (function () {
   "use strict";
 
   /* ---- DOM 寮曠敤 ---- */
   var qsEl      = document.getElementById("questions");
   var submitBtn = document.getElementById("submitBtn");
   var resetBtn  = document.getElementById("resetBtn");
   var scoreText = document.getElementById("scoreText");
   var scoreCmt  = document.getElementById("scoreComment");
   var subtitle  = document.getElementById("subtitle");
  var userBarEl = document.getElementById("userBar");

  /* ---- 用户选择器 ---- */
  var curUser = getCurrentUser();
  var userOpts = "";
  users.forEach(function (u) {
    userOpts += '<button class="user-btn' + (u.id === curUser.id ? ' user-active' : '') + '" data-uid="' + u.id + '">' + u.name + '</button>';
  });
  userBarEl.innerHTML = '<span class="user-label">👤</span>' + userOpts;

  userBarEl.addEventListener("click", function (e) {
    var btn = e.target.closest(".user-btn");
    if (!btn || btn.classList.contains("user-active")) return;
    setCurrentUserId(parseInt(btn.getAttribute("data-uid")));
    location.reload();
  });

 
   /* ---- URL 鍙傛暟锛氬垽鏂槸鍚︿负涓撻」缁冧範妯″紡 ---- */
     var urlSubject = new URLSearchParams(window.location.search).get("subject");
  if (urlSubject) setCurrentSubject(urlSubject);
  var curSubject = getCurrentSubject();
  var curSubjectMeta = subjects.filter(function(s) { return s.id === curSubject; })[0] || subjects[0];
var practiceTag = new URLSearchParams(window.location.search).get("tag");
 
   /* ---- 鏍规嵁 tag 绛涢€夐鐩?---- */
   var activeQuestions = practiceTag ? getQuestions(curSubject).filter(function (q) { return q.tag === practiceTag; })
     : questions;
 
   var totalScore = activeQuestions.length * 10;
 
   /* ---- 鏇存柊椤甸潰鏍囬 ---- */
   document.title = practiceTag
     ? practiceTag + " 涓撻」缁冧範 - 鏁板绛旈娓告垙"
     : "鏁板绛旈娓告垙";
 
   if (practiceTag) {
     var titleEl = document.querySelector("h1");
     if (titleEl) titleEl.textContent = "\uD83C\uDFAF " + practiceTag + " \u4E13\u9879\u7EC3\u4E60";
   }
   if (subtitle) {
     subtitle.textContent = "\u5171 " + activeQuestions.length + " \u9053\u9898\uFF0C\u6BCF\u9898 10 \u5206";
   }
 
   /* ---- 娓叉煋棰樼洰 ---- */
   var inputs = [];   // { inp, tag, div, question }
 
   activeQuestions.forEach(function (item, i) {
     var div = document.createElement("div");
     div.className = "question";
     div.id = "q-" + i;
 
     var label = document.createElement("div");
     label.className = "q-label";
     label.innerHTML = "<span>" + (i + 1) + ".</span>" + item.q
       + ' <span class="tag-badge tag-' + item.tag + '">' + item.tag + '</span>';
 
     var row = document.createElement("div");
     row.className = "q-row";
 
     var inp = document.createElement("input");
     inp.type = "number";
     inp.placeholder = "\u8F93\u5165\u7B54\u6848";
     inp.autocomplete = "off";
     inp.dataset.idx = i;
 
     var tagEl = document.createElement("span");
     tagEl.className = "result-tag";
 
     row.appendChild(inp);
     row.appendChild(tagEl);
     div.appendChild(label);
     div.appendChild(row);
     qsEl.appendChild(div);
 
     inputs.push({ inp: inp, tag: tagEl, div: div, question: item });
   });
 
   /* ---- 鎻愪氦 ---- */
   function submit() {
     var score = 0;
     var wrongList = [];
     var errTags = [];
 
     inputs.forEach(function (item) {
       var val = parseFloat(item.inp.value);
       var isOk = val === item.question.answer;
 
       if (isOk) {
         score += 10;
         item.tag.textContent = "\u2713";
         item.tag.className = "result-tag ok";
         item.div.className = "question correct";
       } else {
         item.tag.textContent = "\u2717";
         item.tag.className = "result-tag fail";
         item.div.className = "question wrong";
         wrongList.push({
           q: item.question.q,
           tag: item.question.tag,
           userAnswer: isNaN(val) ? "\uFF08\u672A\u4F5C\u7B54\uFF09" : val,
           correctAnswer: item.question.answer,
         });
         errTags.push(item.question.tag);
       }
       item.inp.disabled = true;
     });
 
     saveWrongAnswers(wrongList);
     saveTagStats(errTags);
 
     scoreText.textContent = score + " / " + totalScore + " \u5206";
 
     var pct = score / totalScore;
     var c = "";
     if (pct === 1)       c = "\uD83C\uDF89 \u5168\u90E8\u7B54\u5BF9\uFF01\u592A\u68D2\u4E86\uFF01";
     else if (pct >= 0.8) c = "\uD83C\uDFC6 \u975E\u5E38\u5389\u5BB3\uFF01";
     else if (pct >= 0.6) c = "\uD83D\uDC4D \u4E0D\u9519\uFF0C\u7EE7\u7EED\u52A0\u6CB9\uFF01";
     else if (pct >= 0.4) c = "\uD83D\uDCAA \u518D\u7EC3\u7EC3\u4F1A\u66F4\u597D\uFF01";
     else                 c = "\uD83D\uDCDA \u591A\u7EC3\u4E60\u4E00\u4E0B\u54E6\uFF5E";
     scoreCmt.textContent = c;
 
     submitBtn.disabled = true;
   }
 
   /* ---- 淇濆瓨閿欓鍒?localStorage ---- */
   function saveWrongAnswers(list) {
     if (list.length === 0) return;
     var stored = [];
     try {
       var raw = localStorage.getItem(storageKey("mathWrongAnswers"));
       if (raw) stored = JSON.parse(raw);
     } catch (e) { /* ignore */ }
     stored = stored.concat(list);
     localStorage.setItem(storageKey("mathWrongAnswers"), JSON.stringify(stored));
   }
 
   /* ---- 淇濆瓨鐭ヨ瘑鐐归敊璇粺璁″埌 localStorage ---- */
   function saveTagStats(errTags) {
     if (errTags.length === 0) return;
     var stats = {};
     try {
       var raw = localStorage.getItem(storageKey("mathTagStats"));
       if (raw) stats = JSON.parse(raw);
     } catch (e) { /* ignore */ }
 
     // 纭繚鎵€鏈夊凡鐭?tag 閮芥湁鍒濆鍊?
// 纭繚鎵€鏈夊凡鐭?tag 閮芥湁鍒濆鍊?
     getQuestions(curSubject).forEach(function (q) {
       if (stats[q.tag] === undefined) stats[q.tag] = 0;
     });
 
     errTags.forEach(function (tag) {
       stats[tag] = (stats[tag] || 0) + 1;
     });
 
     localStorage.setItem(storageKey("mathTagStats"), JSON.stringify(stats));
   }
 
   /* ---- 閲嶇疆 ---- */
   function reset() {
     inputs.forEach(function (item) {
       item.inp.value = "";
       item.inp.disabled = false;
       item.tag.textContent = "";
       item.tag.className = "result-tag";
       item.div.className = "question";
     });
     scoreText.textContent = "--";
     scoreCmt.textContent = "";
     submitBtn.disabled = false;
     if (inputs.length > 0) inputs[0].inp.focus();
   }
 
   /* ---- 浜嬩欢缁戝畾 ---- */
   submitBtn.addEventListener("click", submit);
   resetBtn.addEventListener("click", reset);
   document.addEventListener("keydown", function (e) {
     if (e.key === "Enter" && !submitBtn.disabled) submit();
   });
 
   /* ---- 鍚姩鑱氱劍 ---- */
   if (inputs.length > 0) inputs[0].inp.focus();
 })();


