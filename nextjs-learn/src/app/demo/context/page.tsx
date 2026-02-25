// ============================================================
// Context 演示页面 - 路由: /demo/context
// ============================================================
// 💡 知识点：
// 1. useContext - 跨组件共享状态
// 2. useRef - DOM 引用和不触发重渲染的可变值
// 3. useLocalStorage - 自定义 Hook
// 4. 组件拆分和组合

"use client";

import { useState, useRef, useEffect } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { useTheme } from "@/context/ThemeContext";
import { useLocalStorage } from "@/hooks/useLocalStorage";

export default function ContextPage() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        Context 与高级 Hooks 演示
      </h1>
      <p className="text-gray-600 mb-8">
        学习跨组件状态共享和常用 Hooks
      </p>

      <div className="space-y-6">
        {/* 每个演示是一个独立的组件 */}
        <ThemeDemo />
        <RefDemo />
        <LocalStorageDemo />
      </div>
    </div>
  );
}

// ============================================================
// 演示1: useContext - 主题切换
// ============================================================
function ThemeDemo() {
  // useTheme() 是我们在 ThemeContext.tsx 中定义的自定义 Hook
  // 它内部调用了 useContext，获取 ThemeProvider 提供的数据
  const { theme, toggleTheme } = useTheme();

  return (
    <Card title="useContext - 主题切换">
      <div className="space-y-4">
        <p className="text-sm text-gray-600">
          Context 让深层子组件可以直接访问共享数据，不需要通过 props 逐层传递。
          <br />
          类似后端的依赖注入 (DI)。
        </p>

        {/* 根据主题显示不同样式 */}
        <div
          className={`p-6 rounded-lg text-center transition-colors ${
            theme === "dark"
              ? "bg-gray-900 text-white"
              : "bg-white text-gray-900 border border-gray-200"
          }`}
        >
          <p className="text-lg font-medium mb-2">
            当前主题: {theme === "dark" ? "暗色" : "亮色"}
          </p>
          <Button onClick={toggleTheme}>
            切换到{theme === "dark" ? "亮色" : "暗色"}主题
          </Button>
        </div>

        <div className="bg-gray-50 p-3 rounded-lg text-sm text-gray-600">
          <p className="font-medium mb-1">工作原理：</p>
          <ol className="list-decimal ml-4 space-y-1">
            <li>ThemeProvider 在根布局中包裹整个应用</li>
            <li>Provider 内部用 useState 管理主题状态</li>
            <li>任何子组件通过 useTheme() 获取主题和切换函数</li>
            <li>切换时 Provider 重新渲染，所有使用了 useTheme 的组件也更新</li>
          </ol>
        </div>
      </div>
    </Card>
  );
}

// ============================================================
// 演示2: useRef - DOM 引用和可变值
// ============================================================
function RefDemo() {
  // useRef 的两个用途：

  // 用途1：引用 DOM 元素（类似 document.getElementById）
  const inputRef = useRef<HTMLInputElement>(null);
  // <HTMLInputElement> 是类型注解，指定引用的 DOM 元素类型

  // 用途2：保存不触发重渲染的可变值
  const renderCountRef = useRef(0);
  // 每次组件渲染时增加计数
  renderCountRef.current += 1;

  // 秒表功能：用 useRef 保存 interval ID
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // 聚焦输入框
  const focusInput = () => {
    // .current 是 ref 的当前值（DOM 元素或可变值）
    // ?. 可选链：如果 inputRef.current 为 null 则不执行
    inputRef.current?.focus();
  };

  // 秒表控制
  const startTimer = () => {
    setIsRunning(true);
    // setInterval: 每隔指定时间执行一次
    intervalRef.current = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
  };

  const stopTimer = () => {
    setIsRunning(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current); // 清除定时器
      intervalRef.current = null;
    }
  };

  const resetTimer = () => {
    stopTimer();
    setSeconds(0);
  };

  // 组件卸载时清理定时器（防止内存泄漏）
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return (
    <Card title="useRef - DOM 引用和可变值">
      <div className="space-y-6">
        {/* DOM 引用演示 */}
        <div>
          <p className="text-sm text-gray-600 mb-3">
            用途1: 直接操作 DOM 元素（类似 document.getElementById）
          </p>
          <div className="flex gap-2">
            <input
              ref={inputRef} // 将 ref 绑定到 DOM 元素
              type="text"
              placeholder="点击按钮聚焦到这里"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Button onClick={focusInput} variant="secondary">
              聚焦
            </Button>
          </div>
        </div>

        {/* 秒表演示 */}
        <div>
          <p className="text-sm text-gray-600 mb-3">
            用途2: 保存定时器 ID（不触发重渲染的可变值）
          </p>
          <div className="text-center">
            <p className="text-4xl font-mono font-bold text-gray-900 mb-4">
              {/* padStart: 不足2位时前面补0 */}
              {String(Math.floor(seconds / 60)).padStart(2, "0")}:
              {String(seconds % 60).padStart(2, "0")}
            </p>
            <div className="flex gap-2 justify-center">
              {!isRunning ? (
                <Button onClick={startTimer}>开始</Button>
              ) : (
                <Button onClick={stopTimer} variant="danger">
                  暂停
                </Button>
              )}
              <Button onClick={resetTimer} variant="secondary">
                重置
              </Button>
            </div>
          </div>
        </div>

        {/* 渲染计数 */}
        <p className="text-sm text-gray-400 text-center">
          此组件已渲染 {renderCountRef.current} 次
          （修改 ref 不会触发额外渲染）
        </p>
      </div>
    </Card>
  );
}

// ============================================================
// 演示3: useLocalStorage - 自定义 Hook
// ============================================================
function LocalStorageDemo() {
  // 使用自定义 Hook（在 hooks/useLocalStorage.ts 中定义）
  // 用法和 useState 一样，但数据会持久化到 localStorage
  const [name, setName] = useLocalStorage("demo-name", "");
  const [fontSize, setFontSize] = useLocalStorage("demo-font-size", 16);

  return (
    <Card title="自定义 Hook - useLocalStorage">
      <div className="space-y-4">
        <p className="text-sm text-gray-600">
          自定义 Hook 封装了可复用的有状态逻辑。
          <br />
          useLocalStorage 在 useState 的基础上添加了持久化功能。
          <strong>刷新页面后数据仍然保留！</strong>
        </p>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            你的名字（会保存到 localStorage）
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="输入名字，刷新页面后仍在"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            字体大小: {fontSize}px
          </label>
          <input
            type="range"
            min="12"
            max="32"
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            className="w-full"
          />
        </div>

        {/* 实时预览 */}
        <div
          className="p-4 bg-gray-50 rounded-lg"
          // style 属性接受一个对象，属性名用驼峰
          style={{ fontSize: `${fontSize}px` }}
        >
          {name ? `你好，${name}！` : "请输入名字"}
        </div>
      </div>
    </Card>
  );
}
