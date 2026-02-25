// ============================================================
// 中间件 (Middleware)
// ============================================================
// 💡 后端类比：和 Express 中间件 / Spring 拦截器 / Go Gin 中间件完全一样
// 在请求到达路由处理器之前执行
//
// 使用场景：
// - 认证检查（未登录重定向到登录页）
// - 日志记录
// - 请求头修改
// - 国际化（根据语言重定向）
// - A/B 测试
//
// ⚠️ 重要：middleware.ts 必须放在 src/ 目录下（与 app/ 同级）

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // 获取请求路径
  const { pathname } = request.nextUrl;

  // ---- 示例1：日志记录 ----
  console.log(`[Middleware] ${request.method} ${pathname}`);

  // ---- 示例2：简单的认证检查 ----
  // 检查是否有 token cookie（实际项目中会验证 JWT 等）
  // 这里只是演示中间件的工作方式，不做实际验证
  const token = request.cookies.get("auth-token")?.value;

  // 如果访问 /dashboard 且没有 token
  // 注意：这里注释掉了，因为学习项目不需要真正的认证
  // 取消注释可以测试重定向功能
  /*
  if (pathname.startsWith("/dashboard") && !token) {
    // 重定向到登录页（如果有的话）
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }
  */

  // ---- 示例3：添加自定义响应头 ----
  const response = NextResponse.next(); // 继续处理请求

  // 添加自定义头（可以在浏览器 DevTools 的 Network 面板中查看）
  response.headers.set("x-middleware-executed", "true");
  response.headers.set("x-request-path", pathname);

  return response;
}

// ---- 配置中间件匹配规则 ----
// matcher 指定哪些路径需要经过中间件
// 类似后端路由的 URL 模式匹配
export const config = {
  matcher: [
    // 匹配所有路径，但排除静态资源和 API
    // (?!...) 是正则的否定前瞻
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
