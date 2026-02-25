// ============================================================
// 根布局 (Root Layout)
// ============================================================
// 💡 后端类比：类似 HTML base template / master page
// 这个文件定义了整个网站的"外壳"，所有页面都会被嵌套在这里
// 它只在应用初始化时渲染一次，页面切换不会重新渲染布局

// 导入 Next.js 提供的类型（用于 SEO 元数据）
import type { Metadata } from "next";
// 导入全局 CSS（Tailwind + 自定义样式）
import "./globals.css";
// 导入布局组件
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
// 导入 Context Provider（全局状态提供者）
import { ThemeProvider } from "@/context/ThemeContext";

// metadata 导出 - Next.js 会自动将其转为 HTML <head> 标签
// 类似后端设置响应头的 title、description 等
export const metadata: Metadata = {
  title: {
    default: "Next.js 学习项目",          // 默认标题
    template: "%s | Next.js 学习",        // 子页面标题模板
  },
  description: "为后端工程师打造的 Next.js 快速学习项目",
};

// 根布局组件
// children 参数是当前路由对应的页面组件
// Readonly<> 是 TypeScript 工具类型，让所有属性变为只读
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode; // ReactNode = 任何可渲染内容（字符串、JSX、数组等）
}>) {
  return (
    // html 标签 - Next.js 要求根布局必须包含 html 和 body
    <html lang="zh-CN">
      {/*
        body 的 className 解释：
        - min-h-screen: 最小高度为屏幕高度（确保页脚不浮空）
        - flex flex-col: 弹性布局，纵向排列
        - antialiased: 字体抗锯齿，让文字更清晰
      */}
      <body className="min-h-screen flex flex-col antialiased">
        {/* ThemeProvider 包裹整个应用，让所有子组件都能使用主题 Context */}
        <ThemeProvider>
          {/* 导航栏 - 所有页面共享 */}
          <Navbar />

          {/* 主内容区域 - children 就是当前页面的内容 */}
          {/* flex-1: 占据剩余空间（让 footer 始终在底部） */}
          <main className="flex-1">
            {children}
          </main>

          {/* 页脚 - 所有页面共享 */}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
