// ============================================================
// 卡片组件 - 展示 children 模式
// ============================================================
// 💡 children 是 React 中最重要的组合模式
// 类比后端：类似模板引擎的 block/slot，在固定结构中填充内容

// 定义 Props 类型
interface CardProps {
  title?: string;                     // 可选的标题
  children: React.ReactNode;          // 卡片内容（ReactNode 表示任何可渲染内容）
  className?: string;                 // 额外的 CSS 类名
  footer?: React.ReactNode;          // 可选的底部内容
}

export default function Card({
  title,
  children,
  className = "",
  footer,
}: CardProps) {
  return (
    <div
      className={`bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden ${className}`}
    >
      {/* 条件渲染：有 title 才显示标题区域 */}
      {title && (
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        </div>
      )}

      {/* 内容区域 - children 会在这里渲染 */}
      <div className="p-6">{children}</div>

      {/* 条件渲染：有 footer 才显示底部 */}
      {footer && (
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
          {footer}
        </div>
      )}
    </div>
  );
}

// 使用示例（在其他文件中）：
//
// <Card title="用户信息" footer={<Button>保存</Button>}>
//   <p>这是卡片的内容</p>
//   <p>可以放任何东西</p>
// </Card>
