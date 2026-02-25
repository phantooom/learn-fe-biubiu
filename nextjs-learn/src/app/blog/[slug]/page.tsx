// ============================================================
// 博客详情页 - 动态路由: /blog/[slug]
// ============================================================
// 💡 知识点：
// 1. 动态路由 [slug] - URL 中的变量部分
// 2. 动态 metadata - 根据内容生成 SEO 信息
// 3. notFound() - 返回 404 页面
// 4. generateStaticParams - 静态生成（SSG）

// notFound: 用于返回 404 页面
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Card from "@/components/ui/Card";
import { getPostBySlug, getPosts } from "@/lib/data";
import { formatDate } from "@/lib/utils";

// ---- 动态路由参数类型 ----
// [slug] 文件夹名中的 slug 会作为 params 传入
// 在 Next.js 15 中 params 是 Promise 类型
interface PageProps {
  params: Promise<{ slug: string }>;
}

// ---- 动态 metadata ----
// generateMetadata 函数：Next.js 会在渲染前调用它获取 SEO 信息
// 💡 后端类比：类似中间件在响应前设置 header
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: "文章未找到" };
  }

  return {
    title: post.title,           // 页面标题
    description: post.excerpt,   // 页面描述（SEO 用）
  };
}

// ---- 静态生成参数 ----
// generateStaticParams: 告诉 Next.js 在构建时预生成哪些页面
// 💡 后端类比：预热缓存
// 返回所有可能的 slug 值，Next.js 会为每个值生成静态 HTML
export async function generateStaticParams() {
  const posts = getPosts();
  return posts.map((post) => ({
    slug: post.slug, // 返回 { slug: "xxx" } 数组
  }));
}

// ---- 页面组件 ----
export default async function BlogPostPage({ params }: PageProps) {
  // 从 URL 中获取 slug 参数
  // /blog/nextjs-getting-started → slug = "nextjs-getting-started"
  const { slug } = await params;

  // 根据 slug 查找文章
  const post = getPostBySlug(slug);

  // 文章不存在时返回 404
  // notFound() 会触发最近的 not-found.tsx 页面
  if (!post) {
    notFound(); // 这个函数会终止当前渲染，显示 404
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      {/* 返回链接 */}
      <Link
        href="/blog"
        className="text-blue-600 hover:text-blue-800 mb-6 inline-block"
      >
        &larr; 返回博客列表
      </Link>

      <article>
        {/* 文章标题 */}
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {post.title}
        </h1>

        {/* 文章元信息 */}
        <div className="flex items-center gap-4 text-gray-500 mb-8">
          <span>作者: {post.author}</span>
          <span>|</span>
          <span>{formatDate(post.publishedAt)}</span>
          <span>|</span>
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

        {/* 文章内容 */}
        <Card>
          {/* whitespace-pre-wrap: 保留换行和空格 */}
          <div className="prose max-w-none whitespace-pre-wrap text-gray-700 leading-relaxed">
            {post.content}
          </div>
        </Card>
      </article>
    </div>
  );
}
