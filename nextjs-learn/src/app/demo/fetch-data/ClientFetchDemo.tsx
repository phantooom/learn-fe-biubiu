// ============================================================
// 客户端数据获取演示 - 客户端组件
// ============================================================
// 💡 知识点：
// 1. 客户端 fetch + useEffect
// 2. 加载/错误/成功三种状态
// 3. 自定义 Hook 的使用

"use client";

import { useState, useEffect } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import type { User } from "@/types";

export default function ClientFetchDemo() {
  // ---- 手动管理请求状态 ----
  const [users, setUsers] = useState<User[]>([]); // 数据
  const [isLoading, setIsLoading] = useState(true); // 加载中
  const [error, setError] = useState<string | null>(null); // 错误信息

  // ---- 数据获取函数 ----
  const fetchUsers = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // fetch 是浏览器内置的 HTTP 客户端
      // 💡 后端类比：类似 HttpClient / requests.get()
      const response = await fetch("/api/users");

      // 检查响应状态
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      // 解析 JSON 响应体
      const data: User[] = await response.json();
      setUsers(data);
    } catch (err) {
      // 类型守卫：判断 err 是否是 Error 实例
      setError(err instanceof Error ? err.message : "请求失败");
    } finally {
      setIsLoading(false);
    }
  };

  // ---- useEffect: 组件挂载时获取数据 ----
  // 第二个参数 [] 表示只在挂载时执行一次
  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <Card title="方式2: 客户端获取 (Client Component)">
      <div className="space-y-3">
        <div className="bg-orange-50 p-3 rounded-lg text-sm text-orange-700 mb-4">
          <p className="font-medium">特点：</p>
          <ul className="list-disc ml-4 mt-1 space-y-1">
            <li>数据在浏览器中获取（需要加载状态）</li>
            <li>适合需要用户交互才触发的数据请求</li>
            <li>可以实现搜索、筛选等实时交互</li>
            <li>页面先显示骨架，数据后到达</li>
          </ul>
        </div>

        {/* 刷新按钮 */}
        <Button
          variant="secondary"
          size="sm"
          onClick={fetchUsers}
          isLoading={isLoading}
        >
          刷新数据
        </Button>

        {/* ---- 三种状态的条件渲染 ---- */}
        {/* 这是前端最常见的模式：loading / error / success */}

        {/* 状态1：加载中 */}
        {isLoading && (
          <div className="space-y-3">
            {/* 骨架屏：加载时显示的占位元素 */}
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-16 bg-gray-100 rounded-lg animate-pulse"
                // animate-pulse: Tailwind 的脉冲动画
              />
            ))}
          </div>
        )}

        {/* 状态2：错误 */}
        {error && (
          <div className="bg-red-50 text-red-700 p-3 rounded-lg">
            <p className="font-medium">请求失败</p>
            <p className="text-sm">{error}</p>
            <Button
              variant="danger"
              size="sm"
              onClick={fetchUsers}
              className="mt-2"
            >
              重试
            </Button>
          </div>
        )}

        {/* 状态3：成功 */}
        {!isLoading && !error && (
          <div className="space-y-3">
            {/* 空数据处理 */}
            {users.length === 0 ? (
              <p className="text-gray-500 text-center py-4">暂无数据</p>
            ) : (
              users.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-gray-900">{user.name}</p>
                    <p className="text-sm text-gray-500">{user.email}</p>
                  </div>
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      user.role === "admin"
                        ? "bg-purple-100 text-purple-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {user.role}
                  </span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </Card>
  );
}
