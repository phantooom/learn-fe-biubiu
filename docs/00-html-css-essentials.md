# HTML & CSS 必备知识 (给后端工程师)

> 你不需要成为 CSS 专家。了解核心概念 + 会用 Tailwind CSS 就够上手了。
> 这份文档只讲"必须知道"的部分，不讲历史包袱。

---

## 一、HTML 核心

### 1. HTML 就是"带语义的标签树"

```html
<!--
  💡 后端类比：HTML ≈ JSON/XML，只不过是给浏览器解析的
  每个标签 = 一个节点，嵌套形成树结构（DOM Tree）
-->

<!DOCTYPE html>            <!-- 声明文档类型，告诉浏览器用 HTML5 标准解析 -->
<html lang="zh-CN">       <!-- 根节点，lang 用于无障碍和 SEO -->
<head>
  <!-- head 里放 元数据，用户看不到但浏览器/搜索引擎需要 -->
  <meta charset="UTF-8" />                              <!-- 字符编码 -->
  <meta name="viewport" content="width=device-width, initial-scale=1.0" /> <!-- 移动端适配 -->
  <title>页面标题</title>                                 <!-- 浏览器标签页标题 -->
  <meta name="description" content="页面描述，SEO 用" />   <!-- 搜索引擎展示的描述 -->
  <link rel="stylesheet" href="/styles.css" />            <!-- 引入 CSS -->
</head>
<body>
  <!-- body 里放用户可见的内容 -->
</body>
</html>
```

### 2. 语义化标签（你必须知道的）

```html
<!--
  ❌ 老写法：什么都用 div
  <div class="header">
    <div class="nav">...</div>
  </div>
  <div class="main">...</div>
  <div class="footer">...</div>

  ✅ 语义化：用正确的标签表达含义
  搜索引擎和屏幕阅读器能理解页面结构
-->

<!-- 页面级结构标签 -->
<header>页头（Logo、导航）</header>
<nav>导航栏</nav>
<main>主要内容（每页只有一个）</main>
<aside>侧边栏</aside>
<footer>页脚</footer>
<section>一个独立的内容区块</section>
<article>一篇独立的文章/帖子</article>

<!-- 文本标签 -->
<h1>一级标题</h1>          <!-- h1~h6，一个页面只用一个 h1 -->
<h2>二级标题</h2>
<p>段落</p>
<span>行内文本</span>       <!-- 不换行的小段文字 -->
<strong>加粗强调</strong>    <!-- 语义上的"重要" -->
<em>斜体强调</em>            <!-- 语义上的"强调" -->
<a href="/about">链接</a>

<!-- 列表 -->
<ul>                        <!-- 无序列表（bullet points） -->
  <li>项目1</li>
  <li>项目2</li>
</ul>
<ol>                        <!-- 有序列表（1, 2, 3...） -->
  <li>第一步</li>
  <li>第二步</li>
</ol>

<!-- 容器 -->
<div>块级容器（换行）</div>   <!-- 没有语义，纯粹的布局容器 -->
<span>行内容器（不换行）</span>

<!-- 表格 -->
<table>
  <thead>
    <tr><th>姓名</th><th>邮箱</th></tr>   <!-- th = 表头单元格 -->
  </thead>
  <tbody>
    <tr><td>张三</td><td>a@b.com</td></tr> <!-- td = 普通单元格 -->
  </tbody>
</table>

<!-- 图片 -->
<img src="/photo.jpg" alt="照片描述（无障碍 + SEO）" />
<!-- alt 必须有！屏幕阅读器会读它，图片加载失败时也会显示它 -->

<!-- 表单（和后端最相关的部分） -->
<form action="/api/login" method="POST">
  <label for="email">邮箱</label>         <!-- label 的 for 关联 input 的 id -->
  <input id="email" name="email" type="email" required />

  <label for="pwd">密码</label>
  <input id="pwd" name="pwd" type="password" required />

  <button type="submit">登录</button>      <!-- type="submit" 触发表单提交 -->
  <button type="button">普通按钮</button>   <!-- type="button" 不触发提交 -->
</form>
```

### 3. 常用 input 类型

```html
<!-- 浏览器会根据 type 自动提供不同的 UI 和验证 -->
<input type="text" />          <!-- 普通文本 -->
<input type="email" />         <!-- 邮箱（自动验证格式） -->
<input type="password" />      <!-- 密码（自动遮掩） -->
<input type="number" />        <!-- 数字（自带加减按钮） -->
<input type="tel" />           <!-- 电话（移动端弹出数字键盘） -->
<input type="url" />           <!-- URL -->
<input type="date" />          <!-- 日期选择器 -->
<input type="file" />          <!-- 文件上传 -->
<input type="checkbox" />      <!-- 复选框 -->
<input type="radio" />         <!-- 单选按钮 -->
<input type="range" />         <!-- 滑块 -->
<input type="search" />        <!-- 搜索框（带清除按钮） -->
<input type="hidden" />        <!-- 隐藏字段（传递数据用） -->
<textarea></textarea>          <!-- 多行文本 -->
<select>                       <!-- 下拉选择 -->
  <option value="a">选项A</option>
  <option value="b">选项B</option>
</select>

<!-- 常用属性 -->
<input
  placeholder="提示文字"       <!-- 灰色占位符 -->
  required                     <!-- 必填 -->
  disabled                     <!-- 禁用 -->
  readonly                     <!-- 只读 -->
  maxlength="100"              <!-- 最大长度 -->
  min="0" max="100"            <!-- 数字范围 -->
  pattern="[A-Za-z]+"          <!-- 正则验证 -->
  autofocus                    <!-- 自动聚焦 -->
/>
```

### 4. 块级元素 vs 行内元素

```
块级元素（Block）：独占一行，宽度默认 100%
→ div, p, h1~h6, ul, ol, li, form, header, nav, main, section, article, footer, table

行内元素（Inline）：和其他元素同一行，宽度由内容决定
→ span, a, strong, em, img, input, button, label

💡 在现代 CSS（Tailwind）中，你可以随时用 class 切换：
  block / inline / inline-block / flex / grid
所以这个区分知道就好，实际写代码不用死记。
```

---

## 二、CSS 核心概念

### 1. 盒模型 (Box Model) — 最重要的概念

```
  ┌─────────────────────────────── margin（外边距：元素与外部的距离）
  │  ┌──────────────────────────── border（边框）
  │  │  ┌───────────────────────── padding（内边距：内容与边框的距离）
  │  │  │  ┌────────────────────── content（实际内容区域）
  │  │  │  │                    │
  │  │  │  │    Hello World     │
  │  │  │  │                    │
  │  │  │  └────────────────────┘
  │  │  └───────────────────────┘
  │  └──────────────────────────┘
  └─────────────────────────────┘

/* 默认行为（content-box）：width 只算 content */
/* 推荐行为（border-box）：width 包含 content + padding + border */
/* Tailwind 默认已经设置了 border-box，不用管 */
```

Tailwind 中的盒模型：
```html
<div class="
  m-4          /* margin: 1rem（四边外边距） */
  mt-2         /* margin-top: 0.5rem */
  p-6          /* padding: 1.5rem（四边内边距） */
  px-4         /* padding-left + padding-right: 1rem */
  py-2         /* padding-top + padding-bottom: 0.5rem */
  border       /* border: 1px solid */
  border-gray-200  /* border-color */
  rounded-lg   /* border-radius（圆角） */
">
```

### 2. Flexbox — 一维布局（最常用）

```
💡 Flexbox 解决的问题：让子元素在一条线上灵活排列
   后端类比：类似"在一行里分配空间"的算法

主轴 (Main Axis) →→→→→→→→→→
┌──────────────────────────────┐
│  [子1]    [子2]    [子3]      │  ← 交叉轴 (Cross Axis)
│                              │
└──────────────────────────────┘
```

```html
<!-- Tailwind 中的 Flexbox -->

<!-- 基础横向排列 -->
<div class="flex">
  <div>左</div>
  <div>中</div>
  <div>右</div>
</div>

<!-- 常用组合 -->
<div class="flex justify-between items-center">
  <!-- justify-between: 主轴两端对齐（左右分散） -->
  <!-- items-center: 交叉轴居中（垂直居中） -->
  <span>左边内容</span>
  <span>右边内容</span>
</div>

<!-- 完全居中（最常用的居中方案） -->
<div class="flex justify-center items-center h-screen">
  <div>我在屏幕正中间</div>
</div>

<!-- 纵向排列 -->
<div class="flex flex-col gap-4">
  <!-- flex-col: 纵向排列 -->
  <!-- gap-4: 子元素间距 1rem -->
  <div>上</div>
  <div>中</div>
  <div>下</div>
</div>

<!-- 自适应宽度 -->
<div class="flex">
  <div class="w-64 shrink-0">固定宽度侧边栏</div>  <!-- shrink-0: 不被压缩 -->
  <div class="flex-1">自适应占满剩余空间</div>       <!-- flex-1: 占剩余空间 -->
</div>

<!-- 换行 -->
<div class="flex flex-wrap gap-2">
  <!-- flex-wrap: 放不下自动换行 -->
  <span class="px-3 py-1 bg-blue-100 rounded">标签1</span>
  <span class="px-3 py-1 bg-blue-100 rounded">标签2</span>
  <!-- ... 更多标签 -->
</div>
```

**Flex 速查表：**
```
父容器属性：
  flex-row (默认)     → 横向排列
  flex-col            → 纵向排列
  flex-wrap           → 换行
  justify-start/center/end/between/around/evenly → 主轴对齐
  items-start/center/end/stretch/baseline        → 交叉轴对齐
  gap-{n}             → 子元素间距

子元素属性：
  flex-1       → 占满剩余空间
  flex-none    → 不伸缩，保持原始尺寸
  shrink-0     → 不被压缩
  grow         → 可伸展
  order-{n}    → 排列顺序
  self-center  → 单独设置自己的交叉轴对齐
```

### 3. Grid — 二维布局（卡片网格最好用）

```
💡 Grid 解决的问题：二维表格式布局（行 + 列）
   Flex 是一维的（一行或一列），Grid 是二维的（行列同时控制）

┌────────┬────────┬────────┐
│  卡片1  │  卡片2  │  卡片3  │
├────────┼────────┼────────┤
│  卡片4  │  卡片5  │  卡片6  │
└────────┴────────┴────────┘
```

```html
<!-- Tailwind 中的 Grid -->

<!-- 基础三列网格 -->
<div class="grid grid-cols-3 gap-6">
  <div>卡片1</div>
  <div>卡片2</div>
  <div>卡片3</div>
  <div>卡片4</div>  <!-- 自动换行到第二行 -->
</div>

<!-- 响应式网格（最最最常用的模式） -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <!--
    手机：1列
    平板（md: 768px+）：2列
    桌面（lg: 1024px+）：3列
  -->
  <div>卡片1</div>
  <div>卡片2</div>
  <div>卡片3</div>
</div>

<!-- 自适应列宽（不用指定列数） -->
<div class="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-6">
  <!-- 每列最小 250px，自动计算能放几列 -->
</div>
```

### 4. 响应式设计（移动优先）

```
💡 核心原则：Mobile First（移动优先）
   默认写移动端样式，然后用 sm/md/lg/xl/2xl 覆盖大屏样式

断点（Tailwind 默认）：
  无前缀  → 所有尺寸（移动端基准）
  sm:    → ≥640px   (大手机/小平板)
  md:    → ≥768px   (平板)
  lg:    → ≥1024px  (小桌面)
  xl:    → ≥1280px  (桌面)
  2xl:   → ≥1536px  (大桌面)
```

```html
<!-- 响应式文字大小 -->
<h1 class="text-2xl md:text-3xl lg:text-4xl">
  手机小字 → 平板中字 → 桌面大字
</h1>

<!-- 响应式间距 -->
<div class="px-4 md:px-8 lg:px-16">
  手机小边距 → 大屏大边距
</div>

<!-- 响应式显示/隐藏 -->
<div class="hidden md:block">平板以上才显示</div>
<div class="md:hidden">仅手机显示</div>

<!-- 响应式布局切换 -->
<div class="flex flex-col md:flex-row gap-4">
  <!-- 手机纵向堆叠，平板以上横向排列 -->
  <div class="md:w-1/3">侧边栏</div>
  <div class="md:w-2/3">主内容</div>
</div>
```

### 5. 定位 (Position)

```html
<!-- 相对定位：相对于自己原来的位置偏移 -->
<div class="relative top-2 left-4">
  我偏移了，但原来的空间还占着
</div>

<!-- 绝对定位：相对于最近的 relative 祖先定位 -->
<div class="relative">                    <!-- 参照物 -->
  <div class="absolute top-0 right-0">   <!-- 右上角 -->
    角标
  </div>
</div>

<!-- 固定定位：相对于浏览器窗口，滚动不动 -->
<div class="fixed top-0 left-0 w-full z-50">
  固定在顶部的导航栏
</div>

<!-- 粘性定位：滚动到指定位置后"粘住" -->
<div class="sticky top-0">
  滚过去就粘在顶部
</div>
```

### 6. 常用样式模式速查

```html
<!-- 文本溢出省略号（单行） -->
<p class="truncate">很长很长很长的文字会被截断并显示省略号...</p>

<!-- 文本溢出省略号（多行） -->
<p class="line-clamp-2">最多显示两行，超出的部分省略...</p>

<!-- 圆形头像 -->
<img class="w-10 h-10 rounded-full object-cover" src="..." alt="头像" />

<!-- 阴影卡片 -->
<div class="bg-white rounded-xl shadow-md p-6">卡片内容</div>

<!-- 分割线 -->
<hr class="border-gray-200 my-4" />

<!-- 遮罩层（弹窗背景） -->
<div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
  <div class="bg-white rounded-xl p-6">弹窗内容</div>
</div>

<!-- 渐变背景 -->
<div class="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-8">
  渐变背景
</div>

<!-- 悬停效果 -->
<button class="hover:bg-blue-700 active:bg-blue-800 transition-colors">
  悬停变色
</button>

<!-- 过渡动画 -->
<div class="transition-all duration-300 hover:scale-105 hover:shadow-lg">
  悬停放大 + 阴影
</div>

<!-- 骨架屏（加载占位） -->
<div class="h-4 bg-gray-200 rounded animate-pulse"></div>

<!-- 滚动容器 -->
<div class="h-64 overflow-y-auto">长内容在这里滚动</div>

<!-- 隐藏滚动条但保留滚动功能 -->
<div class="overflow-y-auto scrollbar-hide">...</div>
```

### 7. CSS 变量（自定义属性）

```html
<!--
  💡 后端类比：CSS 变量 ≈ 配置常量 / 环境变量
  定义一次，到处复用，修改一处全局生效
  暗色模式就是靠切换 CSS 变量实现的
-->

<style>
  :root {
    --color-primary: #3b82f6;      /* 主色 */
    --color-background: #ffffff;   /* 背景色 */
    --radius: 0.5rem;              /* 圆角 */
  }

  /* 暗色模式：覆盖变量值 */
  .dark {
    --color-primary: #60a5fa;
    --color-background: #0a0a0a;
  }

  .btn {
    background: var(--color-primary);  /* 使用变量 */
    border-radius: var(--radius);
  }
</style>
```

---

## 三、你会在 React/Next.js 中遇到的 CSS 方案

| 方案 | 说明 | 项目中使用 |
|------|------|-----------|
| **Tailwind CSS** | 原子化 class，直接在 HTML 写样式 | ✅ 主要方案 |
| **CSS Modules** | 文件级别的 CSS 隔离 (`xxx.module.css`) | 了解即可 |
| **CSS-in-JS** | 在 JS 中写 CSS（styled-components 等） | 了解即可 |
| **全局 CSS** | 传统的全局样式表 | 极少使用 |

**结论：学 Tailwind 就够了。** 它是 2024-2026 年的绝对主流方案。

---

## 四、Tailwind CSS 实用速查

### 间距系统（最常用）
```
数字 → 实际尺寸（1 = 0.25rem = 4px）
0    → 0px
0.5  → 2px
1    → 4px
2    → 8px
3    → 12px
4    → 16px   ← 常用
6    → 24px   ← 常用
8    → 32px   ← 常用
12   → 48px
16   → 64px
20   → 80px
24   → 96px

前缀：
p-   padding    m-   margin      gap-  间距
px-  左右       mx-  左右
py-  上下       my-  上下
pt-  上         mt-  上
pr-  右         mr-  右
pb-  下         mb-  下
pl-  左         ml-  左
```

### 颜色系统
```
颜色名-深度
gray-50 / gray-100 / gray-200 ... gray-900   （50最浅，900最深）

常用颜色：
gray   - 灰色系（文字、边框、背景）
blue   - 蓝色系（主色、链接）
red    - 红色系（错误、危险）
green  - 绿色系（成功）
yellow - 黄色系（警告）
purple - 紫色系（标签）

使用：
text-gray-600     文字颜色
bg-blue-500       背景颜色
border-red-300    边框颜色
ring-blue-500     焦点环颜色
```

### 宽高
```
w-full    100%        h-full     100%
w-screen  100vw       h-screen   100vh
w-auto    自适应       h-auto     自适应
w-1/2     50%         w-1/3      33.3%
w-64      16rem       h-16       4rem
max-w-7xl 最大宽度     min-h-screen 最小全屏高
```
