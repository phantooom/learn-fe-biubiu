// ============================================================
// Dashboard 嵌套布局 - 路由: /dashboard/*
// ============================================================
// 💡 知识点：
// 1. 嵌套布局 - dashboard 下所有页面共享此布局
// 2. 布局不会在页面切换时重新渲染（状态保持）
// 3. 类似后端的 "区域布局" / "分区模板"
//
// 路由结构:
// app/layout.tsx        → 根布局（导航栏、页脚）
//   app/dashboard/layout.tsx → Dashboard 布局（侧边栏）
//     app/dashboard/page.tsx  → Dashboard 首页
//     app/dashboard/settings/page.tsx → 设置页

import Link from "next/link";

// Dashboard 侧边栏导航项
const sidebarItems = [
  { label: "概览", href: "/dashboard" },
  { label: "设置", href: "/dashboard/settings" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // flex: 横向排列（侧边栏 + 主内容区）
    <div className="flex min-h-[calc(100vh-8rem)]">
      {/* ---- 侧边栏 ---- */}
      {/* w-64: 固定宽度 | shrink-0: 不被压缩 */}
      <aside className="w-64 bg-gray-50 border-r border-gray-200 p-6 shrink-0">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">
          控制台
        </h2>

        <nav className="space-y-2">
          {sidebarItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-200 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      {/* ---- 主内容区 ---- */}
      {/* flex-1: 占据剩余空间 */}
      <div className="flex-1 p-8">
        {children}
      </div>
    </div>
  );
}
