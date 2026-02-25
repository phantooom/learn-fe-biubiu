// ============================================================
// 全局加载页面
// ============================================================
// 💡 Next.js 特殊文件：loading.tsx
// 当页面正在加载时（比如服务端组件正在获取数据），自动显示此组件
// 使用了 React 的 Suspense 机制
// 每个路由目录都可以有自己的 loading.tsx

export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <div className="text-center">
        {/* 旋转加载动画 */}
        <div className="w-12 h-12 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-500">加载中...</p>
      </div>
    </div>
  );
}
