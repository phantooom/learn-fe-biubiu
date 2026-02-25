// ============================================================
// 关于页面 - 路由: /about
// ============================================================
// 💡 知识点：
// 1. metadata 导出 - 每个页面可以自定义 SEO 信息
// 2. 服务端组件 - 纯展示页面，不需要 "use client"

// 导入 Metadata 类型
import type { Metadata } from "next";
import Card from "@/components/ui/Card";

// 页面级 metadata - Next.js 会自动设置到 <head> 中
// 会使用根布局中的 template: "%s | Next.js 学习" → "关于 | Next.js 学习"
export const metadata: Metadata = {
  title: "关于",
  description: "关于这个 Next.js 学习项目",
};

// 学习路径数据
const learningPath = [
  {
    week: "第1周",
    title: "基础掌握",
    items: [
      "JavaScript ES6+ 核心语法",
      "React 组件、Props、State",
      "React Hooks (useState, useEffect)",
      "Next.js 路由和页面",
      "Tailwind CSS 基础",
    ],
  },
  {
    week: "第2周",
    title: "实战应用",
    items: [
      "表单处理和数据验证",
      "API 路由和数据获取",
      "Context 和状态管理",
      "中间件和认证",
      "完成练习项目",
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        关于这个项目
      </h1>

      {/* 项目介绍 */}
      <Card className="mb-8">
        {/* prose 是 Tailwind Typography 插件的类，自动美化文章排版 */}
        <div className="space-y-4">
          <p className="text-gray-700 leading-relaxed">
            这个项目专门为有后端开发经验、需要快速上手前端的工程师设计。
            每一行代码都包含详细的中文注释，用后端的概念来类比前端知识。
          </p>
          <p className="text-gray-700 leading-relaxed">
            项目涵盖了 Next.js 开发中最常用的知识点，按照由浅入深的顺序组织。
            你可以跟着代码一起学习，也可以直接修改代码来实验。
          </p>
        </div>
      </Card>

      {/* 学习路径 */}
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        推荐学习路径
      </h2>

      <div className="space-y-6">
        {learningPath.map((phase) => (
          <Card key={phase.week} title={`${phase.week} - ${phase.title}`}>
            {/* ul 列表 */}
            <ul className="space-y-2">
              {phase.items.map((item) => (
                <li key={item} className="flex items-start">
                  {/* 列表前面的勾号 */}
                  <span className="text-green-500 mr-2 mt-0.5">&#10003;</span>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
}
