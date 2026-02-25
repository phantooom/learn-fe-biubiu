// ============================================================
// 计数器演示页面 - 路由: /demo/counter
// ============================================================
// 💡 知识点：
// 1. "use client" - 客户端组件声明
// 2. useState - 状态管理 Hook
// 3. 事件处理 - onClick
// 4. 条件渲染和样式动态切换

// ⚠️ "use client" 必须放在文件最顶部
// 它告诉 Next.js 这个组件需要在浏览器中运行
// 因为我们需要 useState 和 onClick（这些只在浏览器中有效）
"use client";

// 从 react 导入 useState Hook
import { useState } from "react";
// 导入类型（import type 只导入类型信息，不导入运行时代码）
import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

// ⚠️ 注意：客户端组件不能导出 metadata
// metadata 只能在服务端组件中使用
// 如果需要动态标题，可以使用 <title> 标签或拆分组件

export default function CounterPage() {
  // ============================================================
  // useState 详解
  // ============================================================
  // useState(初始值) 返回一个数组：[当前值, 设置函数]
  // 每次调用设置函数，React 会重新渲染组件（重新执行这个函数）
  //
  // 💡 后端类比：
  // useState ≈ 一个"带通知的变量"
  // 值变了 → 自动触发视图更新（不需要手动操作 DOM）

  // 基础计数器状态
  const [count, setCount] = useState<number>(0);
  // <number> 是类型注解，告诉 TS 这个状态是数字类型
  // 实际上 TS 可以从初始值 0 自动推断，这里显式写是为了教学

  // 步长状态（演示多个 state）
  const [step, setStep] = useState(1);

  // 历史记录状态（演示数组状态）
  const [history, setHistory] = useState<number[]>([0]);
  // number[] 表示数字数组

  // ============================================================
  // 事件处理函数
  // ============================================================
  // 函数命名惯例：handleXxx 或 onXxx

  // 增加计数
  const handleIncrement = () => {
    // 方式1：直接设置新值
    // setCount(count + step);

    // 方式2（推荐）：函数式更新，基于前一个值计算新值
    // prev 是当前最新的值，避免了闭包陈旧值的问题
    setCount((prev) => prev + step);

    // 同时更新历史记录
    // 注意：不能直接 history.push(...)，必须创建新数组
    // React 通过引用比较来判断是否需要重新渲染
    // push 不会创建新引用，React 检测不到变化
    setHistory((prev) => [...prev, count + step]);
  };

  // 减少计数
  const handleDecrement = () => {
    setCount((prev) => prev - step);
    setHistory((prev) => [...prev, count - step]);
  };

  // 重置
  const handleReset = () => {
    setCount(0);
    setStep(1);
    setHistory([0]);
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        useState 演示 - 计数器
      </h1>
      <p className="text-gray-600 mb-8">
        学习 React 最核心的状态管理 Hook
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* ---- 计数器主体 ---- */}
        <Card title="计数器">
          {/* 数字显示 */}
          <div className="text-center mb-6">
            <span
              className={`text-6xl font-bold transition-colors ${
                // 三元表达式：根据 count 值动态切换颜色
                count > 0
                  ? "text-green-600"
                  : count < 0
                    ? "text-red-600"
                    : "text-gray-900"
              }`}
            >
              {count}
            </span>
          </div>

          {/* 步长设置 */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              步长: {step}
            </label>
            {/* input range 滑块 */}
            <input
              type="range"
              min="1"
              max="10"
              value={step}
              // onChange 事件：每次滑块变化时触发
              // e 是事件对象，e.target.value 是输入框的当前值
              // Number() 将字符串转为数字
              onChange={(e) => setStep(Number(e.target.value))}
              className="w-full"
            />
          </div>

          {/* 操作按钮 */}
          {/* flex: 横向排列 | gap-3: 按钮间距 */}
          <div className="flex gap-3 justify-center">
            <Button variant="primary" onClick={handleDecrement}>
              -{step}
            </Button>
            <Button variant="secondary" onClick={handleReset}>
              重置
            </Button>
            <Button variant="primary" onClick={handleIncrement}>
              +{step}
            </Button>
          </div>
        </Card>

        {/* ---- 历史记录 ---- */}
        <Card title="操作历史">
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {/* 展示数组状态 */}
            {/* .slice().reverse() 反转数组（最新的在上面） */}
            {/* .slice() 先复制，避免修改原数组 */}
            {history
              .slice()
              .reverse()
              .map((value, index) => (
                <div
                  key={index}
                  className={`px-3 py-2 rounded text-sm ${
                    index === 0
                      ? "bg-blue-50 text-blue-700 font-medium"
                      : "bg-gray-50 text-gray-600"
                  }`}
                >
                  {/* 第一个是当前值，其他是历史值 */}
                  {index === 0 ? `当前值: ${value}` : `历史: ${value}`}
                </div>
              ))}
          </div>
          <p className="text-xs text-gray-400 mt-4">
            共 {history.length} 条记录
          </p>
        </Card>
      </div>

      {/* ---- 代码说明 ---- */}
      <Card title="核心代码解释" className="mt-6">
        <div className="space-y-3 text-sm text-gray-700">
          <p>
            <code className="bg-gray-100 px-2 py-1 rounded">
              const [count, setCount] = useState(0)
            </code>
            <br />
            声明一个状态变量 count，初始值为 0。setCount 用于更新它。
          </p>
          <p>
            <code className="bg-gray-100 px-2 py-1 rounded">
              setCount(prev =&gt; prev + 1)
            </code>
            <br />
            函数式更新：基于前一个值计算新值。推荐用这种方式避免闭包问题。
          </p>
          <p>
            <code className="bg-gray-100 px-2 py-1 rounded">
              setHistory(prev =&gt; [...prev, newValue])
            </code>
            <br />
            数组状态更新：展开旧数组 + 新元素，创建新数组。不要用 push！
          </p>
        </div>
      </Card>
    </div>
  );
}
