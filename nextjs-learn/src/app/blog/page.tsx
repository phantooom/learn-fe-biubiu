// ============================================================
// 博客列表页 - 路由: /blog
// ============================================================
// 💡 知识点：
// 1. 服务端组件异步数据获取
// 2. 列表渲染和 Link 导航
// 3. metadata 设置
// 4. 格式化工具函数的使用

import type { Metadata } from "next";
import Link from "next/link";
import Card from "@/components/ui/Card";
import { getPosts } from "@/lib/data";
import { formatDate } from "@/lib/utils";

// 页面 metadata
export const metadata: Metadata = {
  title: "博客",
  description: "Next.js 学习博客文章列表",
};

// 服务端组件 - 直接调用数据层获取文章列表
export default async function BlogPage() {
  const posts = getPosts();

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">博客</h1>
      <p className="text-gray-600 mb-8">
        展示动态路由和服务端数据获取
      </p>

      {/* 文章列表 */}
      <div className="space-y-6">
        {posts.map((post) => (
          // 每篇文章链接到动态路由 /blog/[slug]
          <Link key={post.id} href={`/blog/${post.slug}`}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer mb-4">
              <div>
                {/* 文章标题 */}
                <h2 className="text-xl font-semibold text-gray-900 mb-2 hover:text-blue-600">
                  {post.title}
                </h2>

                {/* 文章摘要 */}
                <p className="text-gray-600 mb-3">{post.excerpt}</p>

                {/* 文章元信息 */}
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center gap-4">
                    <span>作者: {post.author}</span>
                    <span>{formatDate(post.publishedAt)}</span>
                  </div>

                  {/* 标签列表 */}
                  <div className="flex gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-blue-50 text-blue-600 rounded-full text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
