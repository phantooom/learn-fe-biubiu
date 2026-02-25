// ============================================================
// 首页 - 路由: /
// ============================================================
// 💡 app/page.tsx 对应根路由 /
// 这是一个服务端组件（没有 "use client"），在服务器上渲染
// 适合：展示静态内容、不需要用户交互的页面

// 导入 Link 组件用于页面导航
import Link from "next/link";
// 导入可复用的 Card 组件
import Card from "@/components/ui/Card";

// 学习模块数据
// 把数据定义在组件外面，避免每次渲染都创建新数组
const learningModules = [
  {
    title: "useState - 状态管理",
    description: "学习 React 最核心的 Hook，管理组件内部状态",
    href: "/demo/counter",
    color: "bg-blue-50 border-blue-200",
  },
  {
    title: "表单处理",
    description: "学习受控组件、表单验证、提交处理",
    href: "/demo/form",
    color: "bg-green-50 border-green-200",
  },
  {
    title: "数据获取",
    description: "学习客户端和服务端的数据请求方式",
    href: "/demo/fetch-data",
    color: "bg-purple-50 border-purple-200",
  },
  {
    title: "Context 上下文",
    description: "学习跨组件共享数据（全局状态管理）",
    href: "/demo/context",
    color: "bg-orange-50 border-orange-200",
  },
  {
    title: "博客示例",
    description: "完整的博客页面，展示路由、动态路由、数据展示",
    href: "/blog",
    color: "bg-pink-50 border-pink-200",
  },
  {
    title: "控制台示例",
    description: "展示嵌套布局、导航、受保护路由",
    href: "/dashboard",
    color: "bg-yellow-50 border-yellow-200",
  },
];

// 页面组件（默认导出）
// Next.js 规定每个路由的 page.tsx 必须默认导出一个组件
export default function HomePage() {
  return (
    // max-w-7xl mx-auto: 内容居中，最大宽度限制
    // py-12 px-4: 上下内边距 3rem，左右内边距 1rem
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      {/* ---- 标题区域 ---- */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Next.js 学习项目
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          专为后端工程师设计的前端快速上手指南。
          <br />
          每一行代码都有详细的中文注释。
        </p>
      </div>

      {/* ---- 学习路径卡片网格 ---- */}
      {/*
        grid: CSS Grid 网格布局（类似表格但更灵活）
        grid-cols-1: 默认1列
        md:grid-cols-2: 中等屏幕2列
        lg:grid-cols-3: 大屏幕3列
        gap-6: 网格间距 1.5rem
      */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* 遍历学习模块数据，渲染卡片 */}
        {learningModules.map((module) => (
          // Link 包裹卡片，让整个卡片可点击跳转
          <Link key={module.href} href={module.href}>
            <Card className={`border-2 ${module.color} hover:shadow-lg transition-shadow cursor-pointer h-full`}>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                {module.title}
              </h2>
              <p className="text-gray-600">{module.description}</p>
            </Card>
          </Link>
        ))}
      </div>

      {/* ---- 技术栈说明 ---- */}
      <div className="mt-16">
        <Card title="技术栈">
          {/*
            grid 布局展示技术栈
            grid-cols-2 md:grid-cols-4: 小屏2列，中屏4列
          */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {/* 数组的 .map() 渲染列表 */}
            {[
              { name: "Next.js 16", desc: "React 全栈框架" },
              { name: "React 19", desc: "UI 组件库" },
              { name: "TypeScript 5", desc: "类型安全" },
              { name: "Tailwind CSS 4", desc: "原子化 CSS" },
            ].map((tech) => (
              <div key={tech.name} className="p-4">
                <p className="font-semibold text-gray-900">{tech.name}</p>
                <p className="text-sm text-gray-500">{tech.desc}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
