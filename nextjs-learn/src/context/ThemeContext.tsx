// ============================================================
// Context 上下文 - 跨组件共享数据
// ============================================================
// 💡 后端类比：
// Context ≈ 依赖注入(DI) / 全局配置
// 让深层嵌套的子组件可以直接访问数据，不需要一层层传 props
//
// 使用场景：主题切换、用户登录状态、语言设置等"全局"数据
// ⚠️ 注意：Context 是客户端组件的特性，需要 "use client"

"use client"; // 使用了 useState/useContext，必须是客户端组件

import {
  createContext,   // 创建上下文对象
  useContext,      // 在组件中使用上下文
  useState,        // 状态管理
  ReactNode,       // 类型：React 可渲染的内容
} from "react";

// ---- 第1步：定义上下文的数据类型 ----
interface ThemeContextType {
  theme: "light" | "dark";                 // 当前主题
  toggleTheme: () => void;                 // 切换主题的函数
}

// ---- 第2步：创建上下文 ----
// createContext 需要一个默认值（当组件不在 Provider 内时使用）
// 这里用 undefined 然后在 hook 中检查
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// ---- 第3步：创建 Provider 组件 ----
// Provider 包裹住需要访问上下文的组件树
export function ThemeProvider({ children }: { children: ReactNode }) {
  // 主题状态
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // 切换主题函数
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    // value 是提供给后代组件的数据
    // 所有被 ThemeProvider 包裹的组件都可以通过 useTheme() 访问这些数据
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// ---- 第4步：创建自定义 Hook ----
// 自定义 Hook = 以 use 开头的函数，封装了 useContext 的调用
// 这是 React 中推荐的模式，提供更好的类型安全和错误提示
export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);

  // 如果在 Provider 外面使用，抛出明确的错误
  if (context === undefined) {
    throw new Error("useTheme 必须在 ThemeProvider 内部使用");
  }

  return context;
}

// 使用示例：
//
// 1. 在根布局中包裹 Provider:
//    <ThemeProvider>
//      <App />
//    </ThemeProvider>
//
// 2. 在任何子组件中使用:
//    function MyComponent() {
//      const { theme, toggleTheme } = useTheme();
//      return <button onClick={toggleTheme}>{theme}</button>;
//    }
