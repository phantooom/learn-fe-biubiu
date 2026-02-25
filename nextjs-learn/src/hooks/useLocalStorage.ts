// ============================================================
// 自定义 Hook: useLocalStorage
// ============================================================
// 💡 后端类比：
// 自定义 Hook ≈ 可复用的工具函数（但内部可以使用 React 的 useState 等）
// localStorage ≈ 浏览器端的 SQLite / 文件缓存（键值对存储，持久化）
//
// 为什么需要自定义 Hook？
// - 复用有状态的逻辑（不仅仅是函数，还包含状态管理）
// - 多个组件需要同样的 localStorage 读写逻辑时，提取成 Hook
//
// Hook 规则：
// 1. 名字必须以 use 开头
// 2. 只能在组件或其他 Hook 中调用（不能在普通函数中调用）
// 3. 不能在条件语句或循环中调用

"use client"; // 使用了 useState/useEffect，必须是客户端代码

import { useState, useEffect } from "react";

// 泛型函数：T 是存储值的类型，调用时由使用者决定
// 这和后端的泛型概念完全一样
export function useLocalStorage<T>(
  key: string,       // localStorage 的键名
  initialValue: T    // 初始值（localStorage 没数据时用这个）
): [T, (value: T | ((prev: T) => T)) => void] {
  // 返回类型是一个元组 [值, 设置函数]，和 useState 的返回值格式一致

  // useState 的初始值可以是一个函数（惰性初始化）
  // 函数只在组件首次渲染时执行，避免每次渲染都读 localStorage
  const [storedValue, setStoredValue] = useState<T>(initialValue);

  // 组件挂载后从 localStorage 读取数据
  // 为什么不在 useState 初始化时读？因为服务端渲染时没有 localStorage
  useEffect(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item) {
        setStoredValue(JSON.parse(item));
      }
    } catch (error) {
      console.warn(`读取 localStorage key="${key}" 失败:`, error);
    }
  }, [key]);

  // 自定义的 setValue 函数：同时更新 state 和 localStorage
  const setValue = (value: T | ((prev: T) => T)) => {
    try {
      // 支持函数式更新（和 useState 的 set 函数行为一致）
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;

      setStoredValue(valueToStore);

      // 同步到 localStorage
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.warn(`写入 localStorage key="${key}" 失败:`, error);
    }
  };

  return [storedValue, setValue];
}

// 使用示例：
//
// function Settings() {
//   // 类型自动推断为 string
//   const [theme, setTheme] = useLocalStorage("theme", "light");
//   // 类型自动推断为 number
//   const [fontSize, setFontSize] = useLocalStorage("fontSize", 14);
//
//   return (
//     <div>
//       <button onClick={() => setTheme("dark")}>暗色主题</button>
//       <button onClick={() => setFontSize(prev => prev + 1)}>增大字体</button>
//     </div>
//   );
// }
