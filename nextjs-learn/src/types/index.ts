// ============================================================
// 类型定义文件
// ============================================================
// 💡 后端类比：类似 Go 的 struct 定义 / Java 的 DTO/Entity
// 集中管理所有类型，方便复用和维护
// TypeScript 的类型系统是前端最强大的工具之一

// ---- 用户相关类型 ----

// interface 定义对象的形状（类似 Go struct / Java interface）
export interface User {
  id: number;           // 用户 ID
  name: string;         // 用户名
  email: string;        // 邮箱
  role: "admin" | "user" | "editor";  // 联合类型：只能是这几个值之一
  avatar?: string;      // ? 表示可选字段（可以没有这个字段）
  createdAt: string;    // 创建时间
}

// 创建用户时的输入类型（不需要 id 和 createdAt，由服务端生成）
// Omit<T, K> 是 TypeScript 内置工具类型，从 T 中排除 K 字段
export type CreateUserInput = Omit<User, "id" | "createdAt">;

// 更新用户时的输入类型（所有字段都是可选的）
// Partial<T> 把所有字段变为可选
export type UpdateUserInput = Partial<CreateUserInput>;

// ---- 博客文章相关类型 ----

export interface Post {
  id: number;
  slug: string;         // URL 友好的标识符，如 "my-first-post"
  title: string;
  content: string;
  excerpt: string;      // 摘要
  author: string;
  tags: string[];       // 字符串数组
  publishedAt: string;
}

// ---- 通用 API 响应类型 ----

// 泛型接口（和后端的泛型概念一样）
// T 是数据类型的占位符，使用时传入具体类型
export interface ApiResponse<T> {
  data: T;              // 实际数据，类型由 T 决定
  message: string;      // 响应消息
  success: boolean;     // 是否成功
}

// 分页响应
export interface PaginatedResponse<T> {
  data: T[];            // 数据列表
  total: number;        // 总数
  page: number;         // 当前页
  pageSize: number;     // 每页数量
  totalPages: number;   // 总页数
}

// ---- 表单相关类型 ----

// 联系表单数据
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// ---- 导航相关类型 ----

export interface NavItem {
  label: string;        // 显示文本
  href: string;         // 链接地址
  icon?: string;        // 可选的图标
}
