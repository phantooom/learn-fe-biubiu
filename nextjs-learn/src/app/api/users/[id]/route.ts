// ============================================================
// API 路由: /api/users/[id]
// ============================================================
// 💡 知识点：
// 1. 动态 API 路由 - [id] 是 URL 参数
// 2. 不同 HTTP 方法的处理
// 3. 错误处理和状态码
//
// /api/users/1 → id = "1"
// /api/users/2 → id = "2"

import { NextRequest, NextResponse } from "next/server";
import { getUserById, updateUser, deleteUser } from "@/lib/data";

// 路由参数类型
interface RouteParams {
  params: Promise<{ id: string }>;
}

// ---- GET /api/users/:id ----
// 获取单个用户
export async function GET(request: NextRequest, { params }: RouteParams) {
  // 在 Next.js 15 中，params 是 Promise，需要 await
  const { id } = await params;

  // 将字符串 id 转为数字
  const userId = Number(id);

  // NaN 检查
  if (isNaN(userId)) {
    return NextResponse.json(
      { error: "无效的用户 ID" },
      { status: 400 }
    );
  }

  // 查找用户
  const user = getUserById(userId);

  // 用户不存在返回 404
  if (!user) {
    return NextResponse.json(
      { error: "用户不存在" },
      { status: 404 }
    );
  }

  return NextResponse.json(user);
}

// ---- PUT /api/users/:id ----
// 更新用户（全量更新）
export async function PUT(request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  const userId = Number(id);

  if (isNaN(userId)) {
    return NextResponse.json(
      { error: "无效的用户 ID" },
      { status: 400 }
    );
  }

  try {
    const body = await request.json();

    // 更新用户
    const updated = updateUser(userId, body);

    if (!updated) {
      return NextResponse.json(
        { error: "用户不存在" },
        { status: 404 }
      );
    }

    return NextResponse.json(updated);
  } catch {
    return NextResponse.json(
      { error: "请求格式错误" },
      { status: 400 }
    );
  }
}

// ---- DELETE /api/users/:id ----
// 删除用户
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  const userId = Number(id);

  if (isNaN(userId)) {
    return NextResponse.json(
      { error: "无效的用户 ID" },
      { status: 400 }
    );
  }

  // 删除用户
  const success = deleteUser(userId);

  if (!success) {
    return NextResponse.json(
      { error: "用户不存在" },
      { status: 404 }
    );
  }

  // 204 No Content - 删除成功但不返回内容
  // 也可以返回成功消息
  return NextResponse.json(
    { message: `用户 ${id} 已删除` },
    { status: 200 }
  );
}
