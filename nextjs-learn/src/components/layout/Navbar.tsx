// ============================================================
// 导航栏组件 - 服务端组件（默认）
// ============================================================
// 💡 这是一个纯展示组件，不需要交互（没有 useState/onClick）
// 所以保持为服务端组件，不需要 "use client"

// Link 是 Next.js 的导航组件（类似 <a> 标签但更高效）
// 它会预加载目标页面，让页面跳转更快
import Link from "next/link";

// 导入类型用于定义导航项
import type { NavItem } from "@/types";

// 定义导航项数据
const navItems: NavItem[] = [
  { label: "首页", href: "/" },
  { label: "关于", href: "/about" },
  { label: "博客", href: "/blog" },
  { label: "控制台", href: "/dashboard" },
  { label: "演示", href: "/demo/counter" },
];

// 组件是一个函数，返回 JSX（类 HTML 结构）
// 组件名必须大写开头
export default function Navbar() {
  return (
    // nav 是 HTML5 语义化标签，表示导航区域
    // className 就是 HTML 的 class（因为 class 是 JS 关键字所以改名了）
    // 下面的 className 用的是 Tailwind CSS 的工具类
    // Tailwind 的理念：用预定义的 class 直接在 HTML 中写样式，不用单独写 CSS
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      {/* max-w-7xl: 最大宽度 | mx-auto: 水平居中 | px-4: 左右内边距 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* flex: 弹性布局 | justify-between: 两端对齐 | items-center: 垂直居中 | h-16: 高度 */}
        <div className="flex justify-between items-center h-16">
          {/* Logo 区域 */}
          <Link href="/" className="text-xl font-bold text-blue-600">
            Next.js 学习
          </Link>

          {/* 导航链接 */}
          {/* flex: 横向排列 | space-x-8: 子元素间距 */}
          <div className="flex space-x-8">
            {/* .map() 遍历数组渲染列表 - React 中最常用的模式 */}
            {/* 每个列表项必须有唯一的 key，帮助 React 高效更新 DOM */}
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-gray-600 hover:text-blue-600 transition-colors duration-200"
                // hover:xxx 是 Tailwind 的伪类写法，鼠标悬停时的样式
                // transition-colors: 颜色变化有过渡动画
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
