 const mathQuestions = [
   // ===== 五年级 =====
   // 小数加减
   { id:1,  question:"3.5\uFF0B2.7=?",           answer:"6.2",  topic:"\u5C0F\u6570\u52A0\u51CF", difficulty:1 },
   { id:2,  question:"5.2\u22121.8=?",           answer:"3.4",  topic:"\u5C0F\u6570\u52A0\u51CF", difficulty:1 },
   { id:3,  question:"10.6\uFF0B4.7=?",          answer:"15.3", topic:"\u5C0F\u6570\u52A0\u51CF", difficulty:1 },
   { id:4,  question:"8.3\u22123.9=?",           answer:"4.4",  topic:"\u5C0F\u6570\u52A0\u51CF", difficulty:2 },
   { id:5,  question:"7.25\uFF0B2.85=?",         answer:"10.1", topic:"\u5C0F\u6570\u52A0\u51CF", difficulty:2 },
   // 小数乘除
   { id:6,  question:"2.5\u00D74=?",             answer:"10",   topic:"\u5C0F\u6570\u4E58\u9664", difficulty:1 },
   { id:7,  question:"0.25\u00D70.4=?",          answer:"0.1",  topic:"\u5C0F\u6570\u4E58\u9664", difficulty:2 },
   { id:8,  question:"7.2\u00F70.8=?",           answer:"9",    topic:"\u5C0F\u6570\u4E58\u9664", difficulty:2 },
   { id:9,  question:"1.5\u00D70.6=?",           answer:"0.9",  topic:"\u5C0F\u6570\u4E58\u9664", difficulty:2 },
   { id:10, question:"4.8\u00F71.2=?",           answer:"4",    topic:"\u5C0F\u6570\u4E58\u9664", difficulty:1 },
   { id:11, question:"0.8\u00D71.5=?",           answer:"1.2",  topic:"\u5C0F\u6570\u4E58\u9664", difficulty:2 },
   { id:12, question:"3.6\u00F70.9=?",           answer:"4",    topic:"\u5C0F\u6570\u4E58\u9664", difficulty:1 },
   // 分数运算
   { id:13, question:"1/3\uFF0B1/6=?",           answer:"1/2",  topic:"\u5206\u6570\u52A0\u51CF", difficulty:2 },
   { id:14, question:"3/4\u22121/2=?",           answer:"1/4",  topic:"\u5206\u6570\u52A0\u51CF", difficulty:2 },
   { id:15, question:"1/5\uFF0B2/5=?",           answer:"3/5",  topic:"\u5206\u6570\u52A0\u51CF", difficulty:1 },
   { id:16, question:"5/6\u22121/3=?",           answer:"1/2",  topic:"\u5206\u6570\u52A0\u51CF", difficulty:2 },
   { id:17, question:"2/3\u00D73/4=?",           answer:"1/2",  topic:"\u5206\u6570\u4E58\u9664", difficulty:2 },
   { id:18, question:"3/5\u00F72/3=?",           answer:"9/10", topic:"\u5206\u6570\u4E58\u9664", difficulty:3 },
   { id:19, question:"1/2\u00D74/5=?",           answer:"2/5",  topic:"\u5206\u6570\u4E58\u9664", difficulty:2 },
   { id:20, question:"2/3\u00F74/9=?",           answer:"3/2",  topic:"\u5206\u6570\u4E58\u9664", difficulty:3 },
   { id:21, question:"1/4\uFF0B1/2=?",           answer:"3/4",  topic:"\u5206\u6570\u52A0\u51CF", difficulty:1 },
   { id:22, question:"7/8\u22123/8=?",           answer:"1/2",  topic:"\u5206\u6570\u52A0\u51CF", difficulty:1 },
   // 简易方程
   { id:23, question:"x\uFF0B5=12\uFF0Cx=?",     answer:"7",    topic:"\u7B80\u6613\u65B9\u7A0B", difficulty:1 },
   { id:24, question:"2x=18\uFF0Cx=?",            answer:"9",    topic:"\u7B80\u6613\u65B9\u7A0B", difficulty:1 },
   { id:25, question:"x\u22123=8\uFF0Cx=?",       answer:"11",   topic:"\u7B80\u6613\u65B9\u7A0B", difficulty:1 },
   { id:26, question:"x\u00F74=5\uFF0Cx=?",       answer:"20",   topic:"\u7B80\u6613\u65B9\u7A0B", difficulty:1 },
   { id:27, question:"3x\uFF0B1=10\uFF0Cx=?",     answer:"3",    topic:"\u7B80\u6613\u65B9\u7A0B", difficulty:2 },
   { id:28, question:"2x\u22126=4\uFF0Cx=?",      answer:"5",    topic:"\u7B80\u6613\u65B9\u7A0B", difficulty:2 },
   // 多边形面积
   { id:29, question:"\u4E09\u89D2\u5F62\u5E956\u9AD84\uFF0C\u9762\u79EF=?",     answer:"12",   topic:"\u591A\u8FB9\u5F62\u9762\u79EF", difficulty:1 },
   { id:30, question:"\u957F\u65B9\u5F62\u957F8\u5BBD5\uFF0C\u9762\u79EF=?",     answer:"40",   topic:"\u591A\u8FB9\u5F62\u9762\u79EF", difficulty:1 },
   { id:31, question:"\u5E73\u884C\u56DB\u8FB9\u5F62\u5E957\u9AD83\uFF0C\u9762\u79EF=?", answer:"21", topic:"\u591A\u8FB9\u5F62\u9762\u79EF", difficulty:1 },
   { id:32, question:"\u68AF\u5F62\u4E0A\u5E952\u4E0B\u5E956\u9AD84\uFF0C\u9762\u79EF=?", answer:"16", topic:"\u591A\u8FB9\u5F62\u9762\u79EF", difficulty:2 },
   { id:33, question:"\u6B63\u65B9\u5F62\u8FB9\u957F6cm\uFF0C\u5468\u957F=?",   answer:"24",   topic:"\u591A\u8FB9\u5F62\u9762\u79EF", difficulty:1 },
   { id:34, question:"\u957F\u65B9\u5F62\u957F8\u5BBD3\uFF0C\u5468\u957F=?",     answer:"22",   topic:"\u591A\u8FB9\u5F62\u9762\u79EF", difficulty:1 },
   // 因数倍数
   { id:35, question:"12\u548C18\u7684\u6700\u5927\u516C\u56E0\u6570\u662F?",     answer:"6",    topic:"\u56E0\u6570\u4E0E\u500D\u6570", difficulty:2 },
   { id:36, question:"6\u548C8\u7684\u6700\u5C0F\u516C\u500D\u6570\u662F?",       answer:"24",   topic:"\u56E0\u6570\u4E0E\u500D\u6570", difficulty:2 },
   { id:37, question:"15\u7684\u6240\u6709\u56E0\u6570\u4E4B\u548C\u662F?",       answer:"24",   topic:"\u56E0\u6570\u4E0E\u500D\u6570", difficulty:3 },
   // 体积容积
   { id:38, question:"\u6B63\u65B9\u4F53\u68F1\u957F2cm\uFF0C\u4F53\u79EF=?",   answer:"8",    topic:"\u4F53\u79EF\u4E0E\u5BB9\u79EF", difficulty:2 },
   { id:39, question:"\u957F\u65B9\u4F53\u95784\u5BBD3\u9AD82\uFF0C\u4F53\u79EF=?", answer:"24", topic:"\u4F53\u79EF\u4E0E\u5BB9\u79EF", difficulty:2 },
   { id:40, question:"1\u00B3\u7C73=?\u00B3\u5206\u7C73",                        answer:"1000", topic:"\u4F53\u79EF\u4E0E\u5BB9\u79EF", difficulty:2 },
 
   // ===== 六年级 =====
   // 分数混合运算
   { id:41, question:"1/2\uFF0B1/3=?",               answer:"5/6",  topic:"\u5206\u6570\u6DF7\u5408\u8FD0\u7B97", difficulty:2 },
   { id:42, question:"2/3\u22121/4=?",               answer:"5/12", topic:"\u5206\u6570\u6DF7\u5408\u8FD0\u7B97", difficulty:2 },
   { id:43, question:"3/4\u00D72/5\u00F73/10=?",     answer:"1",    topic:"\u5206\u6570\u6DF7\u5408\u8FD0\u7B97", difficulty:3 },
   { id:44, question:"(1/2\uFF0B1/4)\u00D72/3=?",    answer:"1/2",  topic:"\u5206\u6570\u6DF7\u5408\u8FD0\u7B97", difficulty:3 },
   { id:45, question:"5/6\u22121/2\uFF0B1/3=?",       answer:"2/3",  topic:"\u5206\u6570\u6DF7\u5408\u8FD0\u7B97", difficulty:3 },
   { id:46, question:"2\u00D71/3\u00F71/2=?",         answer:"4/3",  topic:"\u5206\u6570\u6DF7\u5408\u8FD0\u7B97", difficulty:2 },
   // 百分数
   { id:47, question:"50\u768430%\u662F\u591A\u5C11?",         answer:"15",   topic:"\u767E\u5206\u6570", difficulty:1 },
   { id:48, question:"80\u768425%\u662F\u591A\u5C11?",         answer:"20",   topic:"\u767E\u5206\u6570", difficulty:1 },
   { id:49, question:"\u4E00\u4EF6120\u5143\uFF0C\u6253\u516B\u6298\u540E\u4EF7\u683C\u662F?", answer:"96", topic:"\u767E\u5206\u6570", difficulty:2 },
   { id:50, question:"200\u768415%\u662F\u591A\u5C11?",        answer:"30",   topic:"\u767E\u5206\u6570", difficulty:1 },
   { id:51, question:"\u4E00\u73ED40\u4EBA\uFF0C\u8FBE\u6807\u738780%\uFF0C\u8FBE\u6807\u4EBA\u6570\u662F?", answer:"32", topic:"\u767E\u5206\u6570", difficulty:2 },
   { id:52, question:"\u5546\u54C1\u539F\u4EF780\u5143\uFF0C\u6DA8\u4EF710%\u540E\u4EF7\u683C\u662F?", answer:"88", topic:"\u767E\u5206\u6570", difficulty:2 },
   // 圆与扇形
   { id:53, question:"\u5706\u5468\u7387\u03C0\u7EA6\u7B49\u4E8E\uFF1F\uFF08\u586B\u5C0F\u6570\uFF09", answer:"3.14", topic:"\u5706\u4E0E\u6247\u5F62", difficulty:1 },
   { id:54, question:"\u5706\u534A\u5F843cm\uFF0C\u9762\u79EF=?\uFF08\u7528\u03C0\u8868\u793A\uFF09", answer:"9\u03C0", topic:"\u5706\u4E0E\u6247\u5F62", difficulty:2 },
   { id:55, question:"\u5706\u76F4\u5F844cm\uFF0C\u534A\u5F84=?",                    answer:"2",    topic:"\u5706\u4E0E\u6247\u5F62", difficulty:1 },
   { id:56, question:"\u5706\u534A\u5F845cm\uFF0C\u5468\u957F=?\uFF08\u7528\u03C0\u8868\u793A\uFF09", answer:"10\u03C0", topic:"\u5706\u4E0E\u6247\u5F62", difficulty:2 },
   { id:57, question:"\u534A\u5F844cm\u7684\u5706\uFF0C\u9762\u79EF\u662F\u591A\u5C11\u03C0\uFF1F", answer:"16\u03C0", topic:"\u5706\u4E0E\u6247\u5F62", difficulty:2 },
   // 比例
   { id:58, question:"3:5=6:x\uFF0Cx=?",                      answer:"10",   topic:"\u6BD4\u4F8B", difficulty:2 },
   { id:59, question:"2:3=x:9\uFF0Cx=?",                      answer:"6",    topic:"\u6BD4\u4F8B", difficulty:2 },
   { id:60, question:"\u7B80\u5316\u6BD412:18=?",              answer:"2:3",  topic:"\u6BD4\u4F8B", difficulty:1 },
   { id:61, question:"\u7532\u4E59\u901F\u5EA6\u6BD44:5\uFF0C\u4E59\u901F\u5EA640km/h\uFF0C\u7532=?", answer:"32", topic:"\u6BD4\u4F8B", difficulty:2 },
   { id:62, question:"\u7B80\u5316\u6BD424:36=?",              answer:"2:3",  topic:"\u6BD4\u4F8B", difficulty:1 },
   // 负数
   { id:63, question:"\u22123\uFF0B5=?",                      answer:"2",    topic:"\u8D1F\u6570", difficulty:2 },
   { id:64, question:"\u22124\u22122=?",                       answer:"\u22126", topic:"\u8D1F\u6570", difficulty:2 },
   { id:65, question:"\u22127\uFF0B7=?",                      answer:"0",    topic:"\u8D1F\u6570", difficulty:1 },
   { id:66, question:"\u22125\u2212(\u22123)=?",              answer:"\u22122", topic:"\u8D1F\u6570", difficulty:3 },
   // 圆柱与圆锥
   { id:67, question:"\u5706\u67F1\u5E95\u9762\u534A\u5F843cm\uFF0C\u9AD85cm\uFF0C\u4F53\u79EF=?\u03C0", answer:"45\u03C0", topic:"\u5706\u67F1\u4E0E\u5706\u9525", difficulty:3 },
   { id:68, question:"\u5706\u9525\u5E95\u9762\u534A\u5F843cm\uFF0C\u9AD84cm\uFF0C\u4F53\u79EF=?\u03C0", answer:"12\u03C0", topic:"\u5706\u67F1\u4E0E\u5706\u9525", difficulty:3 },
   { id:69, question:"\u5706\u67F1\u5E95\u9762\u534A\u5F842cm\uFF0C\u4F53\u79EF20\u03C0\uFF0C\u9AD8=?", answer:"5", topic:"\u5706\u67F1\u4E0E\u5706\u9525", difficulty:3 },
   { id:70, question:"\u5706\u67F1\u4F53\u79EF\u662F\u5B83\u7B49\u5E95\u7B49\u9AD8\u5706\u9525\u4F53\u79EF\u7684\u51E0\u500D\uFF1F", answer:"3", topic:"\u5706\u67F1\u4E0E\u5706\u9525", difficulty:2 },
   { id:71, question:"\u5706\u67F1\u5E95\u9762\u76F4\u5F844cm\uFF0C\u9AD85cm\uFF0C\u4F53\u79EF=?\u03C0", answer:"20\u03C0", topic:"\u5706\u67F1\u4E0E\u5706\u9525", difficulty:3 },
 
   // ===== 七年级 =====
   // 有理数运算
   { id:72, question:"(\u22123)\uFF0B(\u22125)=?",               answer:"\u22128", topic:"\u6709\u7406\u6570\u8FD0\u7B97", difficulty:1 },
   { id:73, question:"(\u22127)\u2212(\u22123)=?",               answer:"\u22124", topic:"\u6709\u7406\u6570\u8FD0\u7B97", difficulty:2 },
   { id:74, question:"(\u22122)\u00D7(\u22136)=?",               answer:"12",   topic:"\u6709\u7406\u6570\u8FD0\u7B97", difficulty:1 },
   { id:75, question:"(\u221212)\u00F74=?",                      answer:"\u22123", topic:"\u6709\u7406\u6570\u8FD0\u7B97", difficulty:1 },
   { id:76, question:"(\u22122)\u00B3=?",                        answer:"\u22128", topic:"\u6709\u7406\u6570\u8FD0\u7B97", difficulty:2 },
   { id:77, question:"(\u22121)\u2075\u2070=?",                  answer:"1",    topic:"\u6709\u7406\u6570\u8FD0\u7B97", difficulty:2 },
   { id:78, question:"\u22122\u00B2\uFF0B3\u00D7(\u22121)=?",    answer:"\u22127", topic:"\u6709\u7406\u6570\u8FD0\u7B97", difficulty:3 },
   { id:79, question:"\u22125\uFF0B8\u00F7(\u22122)=?",          answer:"\u22129", topic:"\u6709\u7406\u6570\u8FD0\u7B97", difficulty:3 },
   // 整式加减
   { id:80, question:"3x\uFF0B2x=?",                            answer:"5x",   topic:"\u6574\u5F0F\u52A0\u51CF", difficulty:1 },
   { id:81, question:"5a\u22123a=?",                             answer:"2a",   topic:"\u6574\u5F0F\u52A0\u51CF", difficulty:1 },
   { id:82, question:"2a\uFF0B3b\uFF0Ba\u2212b=?",              answer:"3a\uFF0B2b", topic:"\u6574\u5F0F\u52A0\u51CF", difficulty:2 },
   { id:83, question:"4x\u00B2\uFF0B2x\u00B2=?",                answer:"6x\u00B2", topic:"\u6574\u5F0F\u52A0\u51CF", difficulty:1 },
   { id:84, question:"3(x\uFF0B2)\u22122x=?",                   answer:"x\uFF0B6", topic:"\u6574\u5F0F\u52A0\u51CF", difficulty:2 },
   { id:85, question:"2(a\u2212b)\uFF0B3(a\uFF0Bb)=?",          answer:"5a\uFF0Bb", topic:"\u6574\u5F0F\u52A0\u51CF", difficulty:3 },
   // 一元一次方程
   { id:86, question:"2x\uFF0B3=11\uFF0Cx=?",                   answer:"4",    topic:"\u4E00\u5143\u4E00\u6B21\u65B9\u7A0B", difficulty:1 },
   { id:87, question:"3x\u22127=8\uFF0Cx=?",                    answer:"5",    topic:"\u4E00\u5143\u4E00\u6B21\u65B9\u7A0B", difficulty:1 },
   { id:88, question:"5x\uFF0B2=3x\uFF0B10\uFF0Cx=?",           answer:"4",    topic:"\u4E00\u5143\u4E00\u6B21\u65B9\u7A0B", difficulty:2 },
   { id:89, question:"4(x\u22122)=12\uFF0Cx=?",                 answer:"5",    topic:"\u4E00\u5143\u4E00\u6B21\u65B9\u7A0B", difficulty:2 },
   { id:90, question:"2x/3=8\uFF0Cx=?",                         answer:"12",   topic:"\u4E00\u5143\u4E00\u6B21\u65B9\u7A0B", difficulty:2 },
   { id:91, question:"7x\u22123=4x\uFF0B9\uFF0Cx=?",            answer:"4",    topic:"\u4E00\u5143\u4E00\u6B21\u65B9\u7A0B", difficulty:2 },
   { id:92, question:"3(x\u22121)\u22122=7\uFF0Cx=?",           answer:"4",    topic:"\u4E00\u5143\u4E00\u6B21\u65B9\u7A0B", difficulty:2 },
   // 二元一次方程组
   { id:93, question:"\u007Bx\uFF0By=5, x\u2212y=1\u007D x=?",   answer:"3",    topic:"\u4E8C\u5143\u4E00\u6B21\u65B9\u7A0B\u7EC4", difficulty:3 },
   { id:94, question:"\u007Bx\uFF0By=7, x\u2212y=3\u007D y=?",   answer:"2",    topic:"\u4E8C\u5143\u4E00\u6B21\u65B9\u7A0B\u7EC4", difficulty:3 },
   { id:95, question:"\u007B2x\uFF0By=10, x=3\u007D y=?",        answer:"4",    topic:"\u4E8C\u5143\u4E00\u6B21\u65B9\u7A0B\u7EC4", difficulty:2 },
   { id:96, question:"\u007Bx\uFF0By=10, x=2y\u007D x=?",        answer:"20/3", topic:"\u4E8C\u5143\u4E00\u6B21\u65B9\u7A0B\u7EC4", difficulty:3 },
   // 不等式
   { id:97, question:"x\uFF0B3>7\uFF0Cx>?",                    answer:"4",    topic:"\u4E00\u5143\u4E00\u6B21\u4E0D\u7B49\u5F0F", difficulty:2 },
   { id:98, question:"2x\u22121<9\uFF0Cx<?",                   answer:"5",    topic:"\u4E00\u5143\u4E00\u6B21\u4E0D\u7B49\u5F0F", difficulty:2 },
   { id:99, question:"\u22123x<9\uFF0Cx>?",                    answer:"\u22123", topic:"\u4E00\u5143\u4E00\u6B21\u4E0D\u7B49\u5F0F", difficulty:3 },
   { id:100,question:"x/2\u22654\uFF0Cx\u2265?",               answer:"8",    topic:"\u4E00\u5143\u4E00\u6B21\u4E0D\u7B49\u5F0F", difficulty:2 },
   // 几何初步
   { id:101,question:"\u89D2\u5EA6\u8865\u89D260\u00B0\uFF0C\u53E6\u4E00\u4E2A\u89D2=?", answer:"120", topic:"\u51E0\u4F55\u521D\u6B65", difficulty:1 },
   { id:102,question:"\u4E24\u6761\u76F4\u7EBF\u76F8\u4EA4\u6709\u51E0\u4E2A\u4EA4\u70B9\uFF1F", answer:"1", topic:"\u51E0\u4F55\u521D\u6B65", difficulty:1 },
   { id:103,question:"\u4E09\u89D2\u5F62\u4E09\u4E2A\u5185\u89D2\u548C=?\u00B0",        answer:"180",  topic:"\u51E0\u4F55\u521D\u6B65", difficulty:1 },
   { id:104,question:"\u76F4\u89D2=?\u00B0",                   answer:"90",   topic:"\u51E0\u4F55\u521D\u6B65", difficulty:1 },
   { id:105,question:"\u5E73\u89D2=?\u00B0",                   answer:"180",  topic:"\u51E0\u4F55\u521D\u6B65", difficulty:1 },
 ];
 
 if (typeof module !== "undefined" && module.exports) {
   module.exports = mathQuestions;
 }
