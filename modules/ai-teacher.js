 /**
  * AI 教师 - DeepSeek API 版
  * 支持流式输出，使用 fetch
  */
 
 (function (root) {
   "use strict";
 
   var API_KEY = "sk-7923f4cd2c61441cb2339f6477a619bd";
   var API_URL = "https://api.deepseek.com/chat/completions";
   var MODEL   = "deepseek-chat";
 
   var SYSTEM_PROMPT =
     "\u4F60\u662F\u4E00\u4E2A\u5C0F\u5B66\u6570\u5B66\u8001\u5E08\uFF0C\u8BF7\u7528\u5C0F\u5B66\u751F\u80FD\u61C2\u7684\u8BED\u8A00\uFF0C" +
     "\u5206\u6790\u4E0B\u9762\u8FD9\u9053\u9898\u7684\u9519\u8BEF\u3002" +
     "\u8BF7\u6309\u4EE5\u4E0B\u683C\u5F0F\u8F93\u51FA\uFF08\u7528\u4E2D\u6587\uFF09\uFF1A" +
     "\n\n\u2776 \u4E3A\u4EC0\u4E48\u9519\uFF1A\u2026\u2026" +
     "\n\n\u2777 \u6B63\u786E\u89E3\u6CD5\uFF1A\u2026\u2026" +
     "\n\n\u2778 \u8BB0\u5FC6\u6280\u5DE7\uFF1A\u2026\u2026" +
     "\n\n\u2779 \u7C7B\u4F3C\u9898\uFF1A\n 1. \u2026\u2026\n 2. \u2026\u2026\n 3. \u2026\u2026" +
     "\n\n\u8BF7\u4E0D\u8981\u7528\u7B49\u7EA7\uFF0C\u7528\u5C0F\u670B\u53CB\u80FD\u61C2\u7684\u8BDD\u8BF4\u660E\u3002";
 
   function buildMessages(question, studentAnswer, correctAnswer) {
     return [
       { role: "system", content: SYSTEM_PROMPT },
       { role: "user", content:
         "\u9898\u76EE\uFF1A" + question +
         "\n\u5B66\u751F\u7B54\u6848\uFF1A" + studentAnswer +
         "\n\u6B63\u786E\u7B54\u6848\uFF1A" + correctAnswer
       }
     ];
   }
 
   /**
    * \u6D41\u5F0F\u5206\u6790\uFF1A\u901A\u8FC7 callbacks \u63A5\u6536\u6D41\u5F0F\u8F93\u51FA
    * @param {string}  question        - \u9898\u76EE
    * @param {string}  studentAnswer   - \u5B66\u751F\u7B54\u6848
    * @param {string}  correctAnswer   - \u6B63\u786E\u7B54\u6848
    * @param {object}  callbacks
    * @param {function} callbacks.onChunk  - \u6BCF\u6B21\u6536\u5230\u65B0\u5185\u5BB9\u65F6\u8C03\u7528\uFF0C\u53C2\u6570\u4E3A\u5DF2\u7D2F\u8BA1\u5168\u6587
    * @param {function} callbacks.onDone   - \u5B8C\u6210\u65F6\u8C03\u7528\uFF0C\u53C2\u6570\u4E3A\u5B8C\u6574\u5185\u5BB9
    * @param {function} callbacks.onError  - \u51FA\u9519\u65F6\u8C03\u7528\uFF0C\u53C2\u6570\u4E3A Error \u5BF9\u8C61
    * @returns {AbortController} \u7528\u4E8E\u53D6\u6D88\u8BF7\u6C42\u7684 AbortController
    */
   function analyze(question, studentAnswer, correctAnswer, callbacks) {
     callbacks = callbacks || {};
     var onChunk = callbacks.onChunk || function () {};
     var onDone  = callbacks.onDone  || function () {};
     var onError = callbacks.onError || function () {};
 
     var controller = new AbortController();
 
     fetch(API_URL, {
       method: "POST",
       headers: {
         "Content-Type": "application/json",
         "Authorization": "Bearer " + API_KEY
       },
       body: JSON.stringify({
         model: MODEL,
         messages: buildMessages(question, studentAnswer, correctAnswer),
         stream: true,
         max_tokens: 1024,
         temperature: 0.7
       }),
       signal: controller.signal
     }).then(function (response) {
       if (!response.ok) {
         return response.text().then(function (body) {
           throw new Error("API \u8BF7\u6C42\u5931\u8D25\uFF08" + response.status + "\uFF09: " + body);
         });
       }
 
       var reader = response.body.getReader();
       var decoder = new TextDecoder("utf-8");
       var buffer = "";
       var fullText = "";
 
       function readNext() {
         reader.read().then(function (result) {
           if (result.done) {
             /* process any remaining buffer */
             if (buffer.trim()) processLine(buffer);
             onDone(fullText);
             return;
           }
 
           buffer += decoder.decode(result.value, { stream: true });
           var lines = buffer.split("\n");
           /* Keep the last partial line in buffer */
           buffer = lines.pop() || "";
 
           for (var i = 0; i < lines.length; i++) {
             var line = lines[i].trim();
             if (!line) continue;
             processLine(line);
           }
 
           readNext();
         }).catch(function (err) {
           if (err.name === "AbortError") return;
           onError(err);
         });
       }
 
       function processLine(line) {
         /* SSE format: data: {...} */
         if (!line.startsWith("data:")) return;
         var payload = line.slice(5).trim();
         if (payload === "[DONE]") return;
 
         try {
           var json = JSON.parse(payload);
           var delta = json.choices && json.choices[0] && json.choices[0].delta;
           if (delta && delta.content) {
             fullText += delta.content;
             onChunk(fullText);
           }
         } catch (e) {
           /* skip malformed JSON */
         }
       }
 
       readNext();
     }).catch(function (err) {
       if (err.name === "AbortError") return;
       onError(err);
     });
 
     return controller;
   }
 
   /**
    * \u7B80\u5355\u8C03\u7528\uFF1A\u975E\u6D41\u5F0F\uFF0C\u8FD4\u56DE Promise
    */
   function analyzeSimple(question, studentAnswer, correctAnswer) {
     return new Promise(function (resolve, reject) {
       var full = "";
       analyze(question, studentAnswer, correctAnswer, {
         onChunk: function () {},
         onDone: function (text) { resolve(text); },
         onError: function (err) { reject(err); }
       });
     });
   }
 
   root.aiTeacher = {
     analyze: analyze,
     analyzeSimple: analyzeSimple
   };
 
 })(typeof window !== "undefined" ? window : globalThis);
