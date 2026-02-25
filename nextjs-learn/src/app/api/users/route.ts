// ============================================================
// API 路由: /api/users
// ============================================================
// 💡 后端类比：这就是 Controller / Handler
// 和 Express.js / Gin / Spring Boot 的路由处理器一模一样
// 根据 HTTP 方法（GET/POST/PUT/DELETE）导出对应的函数
//
// Next.js API 路由特点：
// - 文件路径 = URL 路径
// - 导出的函数名 = HTTP 方法
// - 只在服务端运行，不会暴露到浏览器

// NextRequest: 增强版的 Request 对象（支持 cookies、URL 解析等）
// NextResponse: 增强版的 Response 对象（支持 JSON 响应、重定向等）
import { NextRequest, NextResponse } from "next/server";
// 导入数据层函数
import { getUsers, createUser } from "@/lib/data";

// ---- GET /api/users ----
// 获取用户列表（支持分页和搜索）
export async function GET(request: NextRequest) {
  // 从 URL 获取查询参数
  // /api/users?page=1&search=张 → page = "1", search = "张"
  const searchParams = request.nextUrl.searchParams;
  const page = Number(searchParams.get("page") || "1");
  const pageSize = Number(searchParams.get("pageSize") || "10");
  const search = searchParams.get("search") || "";

  // 获取所有用户
  let users = getUsers();

  // 搜索过滤
  if (search) {
    users = users.filter(
      (u) =>
        u.name.includes(search) ||
        u.email.includes(search)
    );
  }

  // 分页计算
  const total = users.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const paginatedUsers = users.slice(start, start + pageSize);

  // 返回 JSON 响应
  // NextResponse.json() 自动设置 Content-Type: application/json
  return NextResponse.json({
    data: paginatedUsers,
    total,
    page,
    pageSize,
    totalPages,
  });
}

// ---- POST /api/users ----
// 创建新用户
export async function POST(request: NextRequest) {
  try {
    // 解析请求体 JSON
    // 💡 和后端的 ctx.BindJSON() / @RequestBody 一样
    const body = await request.json();

    // 数据验证
    if (!body.name || !body.email) {
      return NextResponse.json(
        { error: "name 和 email 为必填字段" },
        { status: 400 } // 返回 400 Bad Request
      );
    }

    // 简单的邮箱格式验证
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: "邮箱格式不正确" },
        { status: 400 }
      );
    }

    // 创建用户
    const newUser = createUser({
      name: body.name,
      email: body.email,
      role: body.role || "user",
    });

    // 返回创建成功响应
    return NextResponse.json(newUser, { status: 201 });
  } catch {
    // 请求体解析失败等异常
    return NextResponse.json(
      { error: "请求格式错误" },
      { status: 400 }
    );
  }
}
