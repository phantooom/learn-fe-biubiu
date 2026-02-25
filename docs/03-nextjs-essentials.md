# Next.js 核心知识速查 (给后端工程师)

> Next.js 是 React 的全栈框架
> 💡 后端类比：Next.js ≈ Spring Boot / Gin / Django（但同时包含前后端）

## 1. 项目结构 (App Router)

```
my-app/
├── app/                    # 核心目录，所有路由都在这里
│   ├── layout.tsx          # 根布局（类似 base template）
│   ├── page.tsx            # 首页 /
│   ├── globals.css         # 全局样式
│   ├── about/
│   │   └── page.tsx        # /about 页面
│   ├── blog/
│   │   ├── page.tsx        # /blog 列表页
│   │   └── [slug]/
│   │       └── page.tsx    # /blog/xxx 动态路由（类似 /blog/:slug）
│   ├── api/
│   │   └── users/
│   │       └── route.ts    # API 路由 /api/users（类似后端 Controller）
│   └── dashboard/
│       ├── layout.tsx      # dashboard 专属布局
│       └── page.tsx        # /dashboard
├── components/             # 可复用组件
├── lib/                    # 工具函数、配置
├── public/                 # 静态文件（图片等）
├── next.config.ts          # Next.js 配置
├── tailwind.config.ts      # Tailwind CSS 配置
├── tsconfig.json           # TypeScript 配置
└── package.json            # 依赖管理（类似 go.mod / pom.xml）
```

## 2. 路由系统（文件即路由）

```
💡 后端类比：
Spring Boot 用 @RequestMapping("/users")
Go Gin 用 r.GET("/users", handler)
Next.js 用文件夹结构自动映射路由

文件路径                          → URL
app/page.tsx                     → /
app/about/page.tsx               → /about
app/blog/page.tsx                → /blog
app/blog/[slug]/page.tsx         → /blog/任意值（动态路由）
app/shop/[...slug]/page.tsx      → /shop/a/b/c（捕获所有）
app/(marketing)/about/page.tsx   → /about（分组，不影响 URL）
```

## 3. 页面 vs 布局 vs 模板

```tsx
// page.tsx - 页面（路由的主要内容）
// 每个路由必须有一个 page.tsx 才能被访问
export default function HomePage() {
  return <h1>首页</h1>;
}

// layout.tsx - 布局（类似 base template / 母版页）
// 切换页面时布局不会重新渲染，状态保持
export default function RootLayout({
  children, // children 就是当前页面的内容
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>
        <nav>导航栏（所有页面共享）</nav>
        <main>{children}</main>
        <footer>页脚（所有页面共享）</footer>
      </body>
    </html>
  );
}

// loading.tsx - 加载状态（自动显示）
export default function Loading() {
  return <div>加载中...</div>;
}

// error.tsx - 错误处理（自动捕获）
"use client"; // 错误组件必须是客户端组件
export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div>
      <h2>出错了：{error.message}</h2>
      <button onClick={reset}>重试</button>
    </div>
  );
}

// not-found.tsx - 404 页面
export default function NotFound() {
  return <h1>页面不存在</h1>;
}
```

## 4. 服务端组件 vs 客户端组件（最重要的概念）

```tsx
// ===== 服务端组件（默认） =====
// 在服务器上运行，类似传统后端模板渲染
// ✅ 可以直接访问数据库、文件系统、环境变量
// ✅ 不会发送 JS 到浏览器，更快
// ❌ 不能用 useState、useEffect、事件处理

// app/users/page.tsx（服务端组件）
async function UsersPage() {
  // 直接在组件里查数据库！（后端工程师应该很熟悉）
  const users = await db.query("SELECT * FROM users");
  // 或者调 API
  const res = await fetch("https://api.example.com/users");
  const users = await res.json();

  return (
    <ul>
      {users.map(user => <li key={user.id}>{user.name}</li>)}
    </ul>
  );
}

// ===== 客户端组件 =====
// 在浏览器上运行，需要交互时使用
// 文件顶部加 "use client" 声明
// ✅ 可以用 useState、useEffect、事件处理
// ❌ 不能直接访问数据库等服务端资源

"use client"; // 这一行声明这是客户端组件

import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      点击了 {count} 次
    </button>
  );
}

// 💡 决策树：
// 需要 useState/useEffect/onClick? → "use client"
// 只是展示数据，不需要交互?        → 默认服务端组件
// 经验法则：尽量用服务端组件，只在需要交互时才用客户端组件
```

## 5. 数据获取

```tsx
// 方式1：服务端组件直接 fetch（推荐）
async function PostsPage() {
  const res = await fetch("https://api.example.com/posts", {
    cache: "no-store",     // 不缓存，每次都请求（类似后端实时查询）
    // cache: "force-cache" // 缓存（适合不常变的数据）
    // next: { revalidate: 60 } // 60秒后重新验证（ISR）
  });
  const posts = await res.json();
  return <PostList posts={posts} />;
}

// 方式2：客户端 fetch（需要交互或实时更新时）
"use client";
import { useState, useEffect } from "react";

function SearchResults() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!query) return;
    fetch(`/api/search?q=${query}`)
      .then(res => res.json())
      .then(data => setResults(data));
  }, [query]);

  return (
    <div>
      <input value={query} onChange={e => setQuery(e.target.value)} />
      {results.map(r => <div key={r.id}>{r.title}</div>)}
    </div>
  );
}
```

## 6. API 路由（后端工程师最熟悉的部分）

```tsx
// app/api/users/route.ts
// 这就是后端 API！和写 Express/Gin handler 一样

import { NextRequest, NextResponse } from "next/server";

// GET /api/users
export async function GET(request: NextRequest) {
  // 获取查询参数
  const searchParams = request.nextUrl.searchParams;
  const page = searchParams.get("page") || "1";

  // 查数据库或调用其他服务
  const users = [
    { id: 1, name: "张三" },
    { id: 2, name: "李四" },
  ];

  return NextResponse.json(users);
}

// POST /api/users
export async function POST(request: NextRequest) {
  const body = await request.json();

  // 数据验证
  if (!body.name) {
    return NextResponse.json(
      { error: "name is required" },
      { status: 400 }
    );
  }

  // 创建用户...
  return NextResponse.json(
    { id: 3, ...body },
    { status: 201 }
  );
}

// 动态路由 API
// app/api/users/[id]/route.ts
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  // 根据 id 查用户...
  return NextResponse.json({ id, name: "张三" });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  return NextResponse.json({ id, ...body });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  return NextResponse.json({ message: `用户 ${id} 已删除` });
}
```

## 7. 动态路由和参数

```tsx
// app/blog/[slug]/page.tsx
// URL: /blog/my-first-post → slug = "my-first-post"

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPost({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPost(slug);

  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </article>
  );
}

// app/shop/[...slug]/page.tsx
// 捕获所有路由
// /shop/clothes/tops/t-shirts → slug = ["clothes", "tops", "t-shirts"]
```

## 8. 导航和链接

```tsx
// 方式1：Link 组件（声明式，推荐）
import Link from "next/link";

function Nav() {
  return (
    <nav>
      <Link href="/">首页</Link>
      <Link href="/about">关于</Link>
      <Link href={`/blog/${post.slug}`}>文章详情</Link>
    </nav>
  );
}

// 方式2：编程式导航（在事件处理中）
"use client";
import { useRouter } from "next/navigation";

function LoginButton() {
  const router = useRouter();

  const handleLogin = async () => {
    await login();
    router.push("/dashboard"); // 跳转
    router.replace("/login");  // 替换（不能返回）
    router.refresh();          // 刷新当前页数据
  };

  return <button onClick={handleLogin}>登录</button>;
}

// 获取当前路径信息
"use client";
import { usePathname, useSearchParams } from "next/navigation";

function Breadcrumb() {
  const pathname = usePathname();         // "/blog/hello"
  const searchParams = useSearchParams(); // ?page=2 → searchParams.get("page")
  return <div>当前路径：{pathname}</div>;
}
```

## 9. 中间件

```tsx
// middleware.ts（放在项目根目录）
// 类似后端的拦截器 / 中间件

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // 获取 token
  const token = request.cookies.get("token")?.value;

  // 未登录重定向到登录页
  if (!token && request.nextUrl.pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // 继续处理
  return NextResponse.next();
}

// 配置哪些路由需要中间件（类似路由守卫配置）
export const config = {
  matcher: ["/dashboard/:path*", "/api/admin/:path*"],
};
```

## 10. Server Actions（新特性，简化表单处理）

```tsx
// Server Actions = 在服务端执行的函数，可以直接从客户端调用
// 类似 RPC，前端直接调用后端函数

// app/actions.ts
"use server"; // 声明这个文件里的函数都是 Server Action

export async function createUser(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;

  // 直接操作数据库
  await db.insert({ name, email });

  // 重新验证缓存
  revalidatePath("/users");
}

// app/users/page.tsx（服务端组件中使用）
import { createUser } from "./actions";

export default function UsersPage() {
  return (
    <form action={createUser}>
      <input name="name" placeholder="姓名" />
      <input name="email" placeholder="邮箱" />
      <button type="submit">创建</button>
    </form>
  );
}
```

## Next.js 核心概念对照表

| 后端概念 | Next.js 对应 |
|---------|-------------|
| Controller | `app/api/*/route.ts` |
| View/Template | `app/*/page.tsx` |
| Layout/Master Template | `app/*/layout.tsx` |
| Middleware/Filter | `middleware.ts` |
| Static Files | `public/` 目录 |
| Router Config | 文件夹结构自动映射 |
| Path Params | `[param]` 文件夹名 |
| Query Params | `searchParams` |
| RPC/Service Call | Server Actions |
| 404 Handler | `not-found.tsx` |
| Error Handler | `error.tsx` |
| Env Config | `.env.local` |
