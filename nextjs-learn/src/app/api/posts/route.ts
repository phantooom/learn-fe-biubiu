// ============================================================
// API 路由: /api/posts
// ============================================================
// 文章列表 API，支持标签过滤

import { NextRequest, NextResponse } from "next/server";
import { getPosts, getPostsByTag } from "@/lib/data";

// ---- GET /api/posts ----
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const tag = searchParams.get("tag");

  // 根据是否有 tag 参数决定返回全部还是过滤后的文章
  const posts = tag ? getPostsByTag(tag) : getPosts();

  return NextResponse.json({
    data: posts,
    total: posts.length,
  });
}
