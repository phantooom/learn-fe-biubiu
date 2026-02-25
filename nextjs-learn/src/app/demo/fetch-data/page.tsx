// ============================================================
// 数据获取演示页面 - 路由: /demo/fetch-data
// ============================================================
// 💡 知识点：
// 1. 服务端数据获取 vs 客户端数据获取
// 2. 加载状态处理
// 3. 错误处理
// 4. 自定义 Hook (useFetch) 的使用
// 5. 条件渲染的多种模式

// 这个文件本身是服务端组件（没有 "use client"）
// 但它引入了客户端组件作为子组件
// 这是 Next.js 推荐的模式：服务端组件获取数据，客户端组件处理交互

import Card from "@/components/ui/Card";
import { getUsers } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import type { User } from "@/types";
// 导入客户端组件（下面定义）
import ClientFetchDemo from "./ClientFetchDemo";

// ---- 服务端数据获取 ----
// 💡 后端类比：这就是在 Controller 里直接调用 Service/Repository
// 在服务端组件中可以直接写 async/await，数据在服务器上获取完成后才发送 HTML

export default async function FetchDataPage() {
  // 直接调用数据层函数（服务端执行，不会暴露到浏览器）
  const users: User[] = getUsers();

  return (
    <div className="max-w-6xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        数据获取演示
      </h1>
      <p className="text-gray-600 mb-8">
        对比服务端获取和客户端获取两种方式
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ---- 方式1：服务端获取（推荐大部分场景） ---- */}
        <Card title="方式1: 服务端获取 (Server Component)">
          <div className="space-y-3">
            <div className="bg-blue-50 p-3 rounded-lg text-sm text-blue-700 mb-4">
              <p className="font-medium">特点：</p>
              <ul className="list-disc ml-4 mt-1 space-y-1">
                <li>数据在服务器上获取，直接返回 HTML</li>
                <li>不需要加载状态（用户看到页面时数据已经有了）</li>
                <li>可以直接访问数据库、文件系统</li>
                <li>不会暴露 API 密钥到浏览器</li>
                <li>SEO 友好（搜索引擎能看到完整内容）</li>
              </ul>
            </div>

            {/* 展示服务端获取的数据 */}
            <div className="space-y-3">
              {users.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-gray-900">{user.name}</p>
                    <p className="text-sm text-gray-500">{user.email}</p>
                  </div>
                  <div className="text-right">
                    {/* 使用工具函数格式化日期 */}
                    <span
                      className={`inline-block px-2 py-1 text-xs rounded-full ${
                        user.role === "admin"
                          ? "bg-purple-100 text-purple-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {user.role}
                    </span>
                    <p className="text-xs text-gray-400 mt-1">
                      {formatDate(user.createdAt)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* ---- 方式2：客户端获取 ---- */}
        {/* ClientFetchDemo 是客户端组件，有 "use client" */}
        <ClientFetchDemo />
      </div>
    </div>
  );
}
