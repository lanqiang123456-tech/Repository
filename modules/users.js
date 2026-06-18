 /**
  * 用户数据 + 数据隔离工具（支持多用户 + 多学科）
  */
 const users = [
   { id: 1, name: "\u8001\u5927", grade: "\u9AD8\u4E09" },
   { id: 2, name: "\u8001\u4E8C", grade: "\u9AD8\u4E00" },
   { id: 3, name: "\u8001\u4E09", grade: "\u516B\u5E74\u7EA7" },
  { id: 4, name: "\u8001\u56DB", grade: "\u542F\u8499" },
 ];
 
 function getCurrentUserId() {
   try {
     var id = parseInt(localStorage.getItem("currentUserId"));
     return id > 0 ? id : 1;
   } catch (e) { return 1; }
 }
 
 function setCurrentUserId(id) {
   localStorage.setItem("currentUserId", String(id));
 }
 
 function getCurrentUser() {
   var id = getCurrentUserId();
   return users.filter(function (u) { return u.id === id; })[0] || users[0];
 }
 
 function getCurrentSubject() {
   try {
     return localStorage.getItem("currentSubject") || "\u6570\u5B66";
   } catch (e) { return "\u6570\u5B66"; }
 }
 
 function setCurrentSubject(s) {
   localStorage.setItem("currentSubject", s);
 }
 
 /** 返回按学科+用户隔离的 localStorage key */
 function storageKey(base) {
   return base + "_" + getCurrentSubject() + "_" + getCurrentUserId();
 }
