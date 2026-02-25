// ============================================================
// 按钮组件 - 可复用的 UI 组件
// ============================================================
// 💡 这是学习组件设计的好例子：
// 1. 通过 Props 控制外观和行为（类似后端的策略模式）
// 2. 使用 TypeScript 确保类型安全
// 3. 组件复用 - 一处定义，到处使用

// React.ButtonHTMLAttributes 包含了原生 <button> 的所有属性
// 我们在此基础上扩展自定义属性
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  // variant: 按钮样式变体，使用联合类型限制可选值
  variant?: "primary" | "secondary" | "danger" | "ghost";
  // size: 按钮尺寸
  size?: "sm" | "md" | "lg";
  // isLoading: 加载状态
  isLoading?: boolean;
}

// 样式映射表（根据 variant 和 size 决定使用哪些 Tailwind 类名）
// Record<K, V> 是 TypeScript 工具类型，表示键为 K 类型，值为 V 类型的对象
const variantStyles: Record<string, string> = {
  primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
  secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-500",
  danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
  ghost: "bg-transparent text-gray-600 hover:bg-gray-100 focus:ring-gray-500",
};

const sizeStyles: Record<string, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg",
};

// 组件函数
// 使用解构从 props 中提取需要的属性
// ...rest 收集剩余的所有属性（会直接传给 <button>）
export default function Button({
  variant = "primary",   // 默认值为 "primary"
  size = "md",
  isLoading = false,
  className = "",        // 允许外部传入额外的 class
  children,              // 按钮内容（<Button>这里的内容</Button>）
  disabled,
  ...rest               // 剩余属性（如 onClick, type 等）
}: ButtonProps) {
  return (
    <button
      className={`
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        rounded-lg font-medium
        focus:outline-none focus:ring-2 focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        transition-colors duration-200
        inline-flex items-center justify-center
        ${className}
      `}
      // disabled: 当 isLoading 或外部传入 disabled 时禁用
      disabled={isLoading || disabled}
      // ...rest: 展开剩余属性到 button 元素上
      {...rest}
    >
      {/* 条件渲染：isLoading 为 true 时显示加载动画 */}
      {isLoading && (
        // SVG 加载动画（旋转的圆圈）
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12" cy="12" r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      )}
      {children}
    </button>
  );
}
