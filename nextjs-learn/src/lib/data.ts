// ============================================================
// 模拟数据 - 类似后端的数据库层
// ============================================================
// 💡 实际项目中这里会连接数据库（Prisma, Drizzle 等 ORM）
// 这里用内存数据模拟，方便学习

import { User, Post } from "@/types";
// @/ 是路径别名，指向 src/ 目录（在 tsconfig.json 中配置）
// 等价于 "../../types" 但更简洁

// ---- 模拟用户数据 ----
// 使用 let 是因为我们需要修改这个数组（模拟增删改查）
let users: User[] = [
  {
    id: 1,
    name: "张三",
    email: "zhangsan@example.com",
    role: "admin",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan",
    createdAt: "2024-01-15T08:00:00Z",
  },
  {
    id: 2,
    name: "李四",
    email: "lisi@example.com",
    role: "user",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=lisi",
    createdAt: "2024-02-20T10:30:00Z",
  },
  {
    id: 3,
    name: "王五",
    email: "wangwu@example.com",
    role: "user",
    createdAt: "2024-03-10T14:15:00Z",
  },
];

// ---- 模拟博客数据 ----
const posts: Post[] = [
  {
    id: 1,
    slug: "nextjs-getting-started",
    title: "Next.js 入门指南",
    content: `
# Next.js 入门指南

Next.js 是一个基于 React 的全栈框架，它提供了：

1. **文件系统路由** - 文件夹结构就是路由结构
2. **服务端渲染 (SSR)** - 页面在服务器端生成
3. **API 路由** - 直接写后端接口
4. **自动代码分割** - 只加载当前页面需要的代码

## 为什么选择 Next.js？

对于后端工程师来说，Next.js 是最友好的前端框架，因为它的模式和后端开发非常相似。
    `,
    excerpt: "了解 Next.js 的核心特性和为什么它适合后端工程师",
    author: "张三",
    tags: ["Next.js", "React", "入门"],
    publishedAt: "2024-06-01T09:00:00Z",
  },
  {
    id: 2,
    slug: "react-hooks-guide",
    title: "React Hooks 完全指南",
    content: `
# React Hooks 完全指南

Hooks 是 React 16.8 引入的特性，让你在函数组件中使用状态和其他 React 特性。

## useState
用于管理组件内部状态。

## useEffect
用于处理副作用（API 调用、订阅等）。

## useRef
用于保存可变引用。
    `,
    excerpt: "深入理解 React 最核心的 Hooks",
    author: "李四",
    tags: ["React", "Hooks", "进阶"],
    publishedAt: "2024-06-15T10:00:00Z",
  },
  {
    id: 3,
    slug: "typescript-for-backend",
    title: "后端工程师的 TypeScript 速成",
    content: `
# 后端工程师的 TypeScript 速成

如果你有 Java、Go、C# 等强类型语言经验，TypeScript 对你来说会非常自然。

## 核心概念
- 接口 (interface) ≈ Go struct / Java interface
- 泛型 (generics) ≈ Java/Go 泛型
- 联合类型 ≈ 更强大的枚举

## 类型推断
TypeScript 可以自动推断类型，不需要处处标注。
    `,
    excerpt: "有后端经验？TypeScript 对你来说很简单",
    author: "张三",
    tags: ["TypeScript", "入门"],
    publishedAt: "2024-07-01T11:00:00Z",
  },
];

// ============================================================
// 数据访问函数 - 类似后端的 Repository/DAO 层
// ============================================================

// ---- 用户 CRUD ----

// 获取所有用户
export function getUsers(): User[] {
  return users;
}

// 根据 ID 获取用户，返回 User 或 undefined
export function getUserById(id: number): User | undefined {
  return users.find((u) => u.id === id);
}

// 创建用户
export function createUser(input: Omit<User, "id" | "createdAt">): User {
  const newUser: User = {
    ...input,  // 展开输入的字段
    id: Math.max(...users.map((u) => u.id), 0) + 1, // 自增 ID
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);
  return newUser;
}

// 更新用户
export function updateUser(
  id: number,
  input: Partial<Omit<User, "id" | "createdAt">>
): User | undefined {
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return undefined;

  // 展开运算符合并：原数据 + 新数据（新数据覆盖旧数据）
  users[index] = { ...users[index], ...input };
  return users[index];
}

// 删除用户
export function deleteUser(id: number): boolean {
  const initialLength = users.length;
  users = users.filter((u) => u.id !== id); // 过滤掉指定 ID 的用户
  return users.length < initialLength; // 长度变了说明删除成功
}

// ---- 文章查询 ----

// 获取所有文章
export function getPosts(): Post[] {
  return posts;
}

// 根据 slug 获取文章
export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

// 根据标签搜索文章
export function getPostsByTag(tag: string): Post[] {
  return posts.filter((p) => p.tags.includes(tag));
}

// 模拟网络延迟（用于演示加载状态）
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
