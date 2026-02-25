// ============================================================
// 工具函数 - 类似后端的 utils 包
// ============================================================

// 格式化日期（将 ISO 字符串转为可读格式）
export function formatDate(dateStr: string): string {
  // Date 是 JS 内置的日期对象
  const date = new Date(dateStr);
  // toLocaleDateString 根据地区格式化日期
  return date.toLocaleDateString("zh-CN", {
    year: "numeric",   // "2024"
    month: "long",     // "6月"
    day: "numeric",    // "1"
  });
}

// 截断文本（超过指定长度显示省略号）
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + "...";
}

// 生成 CSS 类名（条件合并类名）
// 用法：cn("base", condition && "active", "always")
// 过滤掉 falsy 值（false, undefined, null, ""）
export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

// 延迟函数（模拟网络请求）
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// 将对象转为 URL 查询参数
// { page: 1, search: "test" } → "page=1&search=test"
export function toQueryString(params: Record<string, string | number | boolean>): string {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    searchParams.set(key, String(value));
  });
  return searchParams.toString();
}
