# 练习项目2: 用户管理仪表盘

## 目标
构建一个功能完整的用户管理仪表盘，验证你对以下进阶知识点的掌握：

- Next.js App Router 和嵌套布局
- 服务端组件 vs 客户端组件的合理拆分
- 动态路由和页面参数
- URL 搜索参数（Search Params）
- 分页实现
- 表单的完整 CRUD 流程
- Context 跨组件状态共享
- 自定义 Hook
- 中间件
- loading.tsx / error.tsx / not-found.tsx 特殊文件

## 功能需求

### 页面结构
```
/users                    # 用户列表页（搜索 + 分页 + 表格）
/users/new                # 新建用户页（表单）
/users/[id]               # 用户详情页
/users/[id]/edit          # 编辑用户页（表单，预填数据）
```

### 核心功能

1. **用户列表页** `/users`
   - 表格展示用户（ID、姓名、邮箱、角色、注册时间）
   - 搜索框：输入关键词实时过滤（防抖搜索）
   - 分页：每页5条，支持翻页
   - 搜索和分页参数通过 URL 传递（?search=xxx&page=2）
   - 点击用户名跳转到详情页
   - 每行有"编辑"和"删除"按钮

2. **新建用户页** `/users/new`
   - 表单字段：姓名、邮箱、角色（下拉选择）
   - 完整的表单验证
   - 提交成功后跳转到用户列表

3. **用户详情页** `/users/[id]`
   - 展示用户完整信息
   - "编辑"按钮跳转到编辑页
   - "删除"按钮（确认后删除并跳转回列表）
   - 用户不存在时显示 404

4. **编辑用户页** `/users/[id]/edit`
   - 表单预填现有数据
   - 提交更新后跳转到详情页

### 进阶功能（可选）
5. 角色筛选下拉框
6. 批量删除
7. 导出用户列表（CSV）
8. 暗色模式切换（使用 Context）

## 技术要求

### 需要创建的文件
```
src/
├── app/
│   └── users/
│       ├── layout.tsx            # 用户管理布局（可选面包屑）
│       ├── page.tsx              # 用户列表页
│       ├── loading.tsx           # 加载状态
│       ├── error.tsx             # 错误状态
│       ├── new/
│       │   └── page.tsx          # 新建用户
│       └── [id]/
│           ├── page.tsx          # 用户详情
│           ├── not-found.tsx     # 用户不存在
│           └── edit/
│               └── page.tsx      # 编辑用户
├── components/
│   └── users/
│       ├── UserTable.tsx         # 用户表格（客户端组件）
│       ├── UserForm.tsx          # 用户表单（新建/编辑复用）
│       ├── SearchBar.tsx         # 搜索栏（带防抖）
│       ├── Pagination.tsx        # 分页组件
│       └── DeleteButton.tsx      # 删除确认按钮
├── hooks/
│   └── useDebounce.ts            # 防抖 Hook
└── types/
    └── user.ts                   # 类型定义（可复用已有的）
```

### 防抖 Hook 提示
```typescript
// hooks/useDebounce.ts
// 防抖：用户停止输入一段时间后才触发搜索
// 避免每输入一个字符就发一次请求

import { useState, useEffect } from "react";

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer); // 清理上一个定时器
  }, [value, delay]);

  return debouncedValue;
}
```

### URL 搜索参数提示
```typescript
// 读取 URL 参数
import { useSearchParams, useRouter } from "next/navigation";

function UserList() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const page = Number(searchParams.get("page") || "1");
  const search = searchParams.get("search") || "";

  // 更新 URL 参数（不刷新页面）
  const updateParams = (newParams: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(newParams).forEach(([key, value]) => {
      if (value) params.set(key, value);
      else params.delete(key);
    });
    router.push(`/users?${params.toString()}`);
  };
}
```

## 验收标准

- [ ] 用户列表正确展示，支持分页（每页5条）
- [ ] 搜索功能正常，有防抖（300ms）
- [ ] 搜索词和页码反映在 URL 中（刷新页面后状态保持）
- [ ] 新建用户表单验证通过后成功创建
- [ ] 用户详情页正确展示用户信息
- [ ] 编辑用户表单预填数据，更新成功
- [ ] 删除用户有确认弹窗，删除后跳转回列表
- [ ] 用户不存在时显示 404
- [ ] 有合适的 loading 状态
- [ ] 所有代码使用 TypeScript
- [ ] 组件拆分合理，有适当的复用

## 提示

1. 先实现列表页的基本展示
2. 然后加上分页
3. 再加上搜索
4. 最后实现新建/编辑/删除/详情
5. UserForm 组件应该被新建和编辑页复用（通过 props 传入初始值和提交回调）

## 参考学习

- Dashboard 示例（/dashboard）→ 嵌套布局和表格
- 博客详情（/blog/[slug]）→ 动态路由
- 表单演示（/demo/form）→ 表单验证
- API 路由示例（/api/users/[id]）→ CRUD 接口
