// ============================================================
// 页脚组件 - 服务端组件
// ============================================================
// 纯展示组件，没有交互逻辑

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      {/* mt-auto: margin-top 自动，配合父级 flex 布局可以让 footer 始终在底部 */}
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="text-center text-gray-500 text-sm">
          {/* 模板字符串在 JSX 中的使用 */}
          <p>Next.js 学习项目 - {new Date().getFullYear()}</p>
          <p className="mt-2">
            用于快速上手前端开发的学习资源
          </p>
        </div>
      </div>
    </footer>
  );
}
