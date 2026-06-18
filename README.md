 # Family AI Learning 🏫
 
 家庭AI学习教练 —— 为多个孩子定制的智能学习网页应用。纯前端，无需后端，打开即用。
 
 支持 **4 个孩子**（高三 / 高一 / 八年级 / 启蒙），各自拥有独立的错题本、知识点分析和学习进度追踪。
 
 ---
 
 ## 功能列表
 
 ### 👶 多用户管理
 - 4 个孩子独立账号（老大·高三 / 老二·高一 / 老三·八年级 / 老四·启蒙）
 - 每个孩子的学习数据完全隔离（localStorage 按 userId 分片）
 - 一键切换孩子，数据自动切换
 
 ### 📚 分科学习
 | 孩子 | 学科 |
 |------|------|
 | 老大（高三） | 高考数学、英语🔜、冲刺训练🔜 |
 | 老二（高一） | 数学、英语🔜、物理🔜 |
 | 老三（八年级） | 数学补基础、英语🔜 |
 | 老四（启蒙） | 数字认学、图形识别、英语启蒙 |
 
 ### 🧮 数学闯关
 - 三级题库：五年级（400题）/ 六年级（400题）/ 七年级（400题）
 - 知识点分类：数与运算、代数、几何、函数、分数、方程、比倒、百分数、小数 等
 - 难度分级：1-5 级
 - 支持 URL 参数直接指定年级：`?grade=5`
 
 ### 🧠 动态出题（弱点驱动）
 - 自动统计错误知识点权重（加法/减法/乘法/除法/分数/方程）
 - 下次出题时，**70% 概率从最弱知识点出题**
 - 随着学习推进，出题重点自动调整
 
 ### 📝 错题本
 - 自动记录答错的题目（题目 + 用户答案 + 正确答案 + 时间戳）
 - 按时间倒序排列，最新错题排最前
 - 一键清空所有错题记录
 
 ### 📊 知识点弱点分析
 - 6 大知识点权重可视化（进度条 + 错误计数）
 - 自动标出最弱知识点
 - "去做题练习"一键跳转到最弱知识点专项练习
 
 ### 🤖 AI 讲题（DeepSeek API）
 - 接入 DeepSeek 大模型，流式输出
 - 输入题目 + 学生答案 + 正确答案 → 输出：
   - 错误原因分析
   - 正确解法步骤
   - 记忆技巧口诀
   - 类似题目推荐
 - 支持流式回调（`onChunk`）和 Promise 两种调用方式
 
 ### 🎓 启蒙模块
 - **数字 1-10**：随机动物 emoji 数数，三选一
 - **图形识别**：圆形/三角形/正方形，CSS 绘制 + 三选一
 - **英语启蒙**：24 个单词（动物/水果/颜色/自然），看图选词
 - 答对撒花彩纸动画，答错抖动提示
 
 ### 👪 家长后台
 - 4 个孩子学习概况总览
 - 今日学习时间 / 正确率 / 薄弱知识点
 - 最近 7 天正确率趋势图（CSS 柱状图）
 - 总体统计数据（总做题数、总正确率、总学习时间）
 
 ---
 
 ## 目录结构
 
 ```
 family-ai-learning/
 │
 ├── index.html                    ← 首页
 ├── child-select.html             ← 孩子选择
 │
 ├── modules/
 │   ├── preschool-number.html     ← 启蒙 · 数字
 │   ├── preschool-shape.html      ← 启蒙 · 图形
 │   ├── preschool-english.html    ← 启蒙 · 英语
 │   │
 │   ├── math-game.html            ← 数学闯关
 │   ├── math-question-bank.js     ← 旧题库（105题）
 │   ├── grade5-math.json          ← 五年级题库 400题
 │   ├── grade6-math.json          ← 六年级题库 400题
 │   ├── grade7-math.json          ← 七年级题库 400题
 │   │
 │   ├── wrong-book.html           ← 错题本
 │   ├── weakness-analysis.html    ← 知识点分析
 │   ├── ai-teacher.js             ← AI 讲题（DeepSeek API）
 │   ├── parent-dashboard.html     ← 家长后台
 │   └── users.js                  ← 用户数据
 │
 ├── outputs/                      ← 旧版文件（兼容保留）
 │   ├── app.js
 │   ├── style.css
 │   └── users.js
 │
 └── README.md                     ← 本文件
 ```
 
 ---
 
 ## 运行方法
 
 ### 方式一：直接打开（最简单）
 
 双击 `index.html`，浏览器打开即可使用。
 
 > 注意：数据存储在浏览器的 localStorage 中，换浏览器或清除缓存会丢失数据。
 
 ### 方式二：本地服务器（推荐，支持手机/平板访问）
 
 在项目目录下打开终端：
 
 ```bash
 # 使用 npx（Node.js 自带）
 npx serve
 
 # 或使用 Python
 python -m http.server 3000
 
 # 或使用 VS Code Live Server 插件
 ```
 
 终端会显示一个局域网地址（如 `http://192.168.1.101:3000`），同一 Wi-Fi 下的设备打开即可访问，数据各自独立存储在每台设备的浏览器中。
 
 ### 方式三：部署到公网
 
 #### Vercel（推荐，免费）
 
 1. 安装 Vercel CLI：`npm i -g vercel`
 2. 在项目目录运行：`vercel --prod`
 3. 按提示登录，完成部署
 
 或直接将项目文件夹拖拽到 [vercel.com](https://vercel.com) 网页控制台。
 
 #### GitHub Pages
 
 1. 创建 GitHub 仓库，将项目文件推送
 2. 进入仓库 Settings → Pages
 3. 选择 main 分支，根目录，保存
 4. 几分钟后访问 `https://你的用户名.github.io/仓库名/`
 
 #### Netlify
 
 1. 注册 [netlify.com](https://netlify.com)
 2. 拖拽项目文件夹到部署区域
 3. 自动获得一个 `xxx.netlify.app` 域名
 
 ---
 
 ## 数据存储
 
 所有数据存储在浏览器的 **localStorage** 中，按用户和学科隔离：
 
 | Key 格式 | 用途 |
 |----------|------|
 | `currentUserId` | 当前选中的用户 |
 | `wrongAnswers_mathGame_{userId}` | 错题记录 |
 | `weakness_{userId}` | 知识点权重 |
 | `dailyStats_{userId}` | 每日学习统计 |
 
 数据不会上传到任何服务器，清除浏览器缓存会丢失数据。
 
 ---
 
 ## AI 讲题功能
 
 如需使用 AI 讲题，项目已预置 DeepSeek API Key。ai-teacher.js 提供两种调用方式：
 
 ```js
 // 流式输出（推荐）
 aiTeacher.analyze("3.5+2.7=?", "6", "6.2", {
   onChunk: text => console.log(text),
   onDone:  text => console.log("完成", text),
   onError: err  => console.error(err)
 });
 
 // 简单调用
 const result = await aiTeacher.analyzeSimple("3.5+2.7=?", "6", "6.2");
 ```
 
 ---
 
 ## 技术栈
 
 - 纯 **HTML + CSS + JavaScript**（零依赖）
 - **localStorage** 数据持久化
 - **Fetch API** + **SSE 流式解析**（AI 讲题）
 - **DeepSeek API** 大模型接口
 - 全部代码约 **300KB**，20+ 文件
 - 无后端、无数据库、无框架
 
 ---
 
 ## License
 
 MIT
