// ============================================================
// 404 页面
// ============================================================
// 💡 Next.js 特殊文件：not-found.tsx
// 当访问不存在的路由，或在代码中调用 notFound() 时显示
// 每个路由目录都可以有自己的 not-found.tsx

import Link from "next/link";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-300 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">
          页面未找到
        </h2>
        <p className="text-gray-600 mb-6">
          你访问的页面不存在或已被移除
        </p>
        <Link href="/">
          <Button>返回首页</Button>
        </Link>
      </div>
    </div>
  );
}
