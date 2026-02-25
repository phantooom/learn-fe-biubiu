// ============================================================
// Dashboard 首页 - 路由: /dashboard
// ============================================================
// 💡 知识点：
// 1. 嵌套在 dashboard/layout.tsx 内（自动获得侧边栏）
// 2. 服务端组件获取数据并展示统计卡片
// 3. 网格布局展示数据

import type { Metadata } from "next";
import Card from "@/components/ui/Card";
import { getUsers, getPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "控制台",
};

export default async function DashboardPage() {
  // 服务端直接获取数据
  const users = getUsers();
  const posts = getPosts();

  // 统计数据
  const stats = [
    {
      label: "总用户数",
      value: users.length,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "管理员",
      value: users.filter((u) => u.role === "admin").length,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      label: "文章数",
      value: posts.length,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      label: "标签数",
      // Set 自动去重，spread 转为数组
      // flatMap: 先 map 再展平（类似 Java 的 flatMap）
      value: new Set(posts.flatMap((p) => p.tags)).size,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        控制台概览
      </h1>

      {/* 统计卡片网格 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <div className={`rounded-lg ${stat.bg} p-4`}>
              <p className="text-sm text-gray-600">{stat.label}</p>
              <p className={`text-3xl font-bold ${stat.color}`}>
                {stat.value}
              </p>
            </div>
          </Card>
        ))}
      </div>

      {/* 最近用户列表 */}
      <Card title="用户列表">
        {/* 表格 - HTML 原生 table 标签 */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="pb-3 text-sm font-medium text-gray-500">ID</th>
                <th className="pb-3 text-sm font-medium text-gray-500">姓名</th>
                <th className="pb-3 text-sm font-medium text-gray-500">邮箱</th>
                <th className="pb-3 text-sm font-medium text-gray-500">角色</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b border-gray-100">
                  <td className="py-3 text-gray-900">{user.id}</td>
                  <td className="py-3 text-gray-900 font-medium">
                    {user.name}
                  </td>
                  <td className="py-3 text-gray-500">{user.email}</td>
                  <td className="py-3">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        user.role === "admin"
                          ? "bg-purple-100 text-purple-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
