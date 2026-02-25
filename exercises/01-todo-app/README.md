# 练习项目1: Todo 应用

## 目标
通过构建一个完整的 Todo 应用，验证你对以下知识点的掌握：

- React 组件和 Props
- useState 状态管理
- 表单处理（受控组件）
- 列表渲染和条件渲染
- 事件处理
- API 路由（CRUD）
- 客户端数据获取（fetch + useEffect）
- TypeScript 类型定义

## 功能需求

### 核心功能
1. **显示 Todo 列表** - 从 API 获取并展示所有 Todo
2. **添加 Todo** - 通过表单输入标题，提交后创建新的 Todo
3. **切换完成状态** - 点击 Todo 可以标记为已完成/未完成
4. **删除 Todo** - 每条 Todo 有删除按钮
5. **筛选 Todo** - 可以按"全部/已完成/未完成"筛选显示

### 进阶功能（可选）
6. 编辑 Todo 标题（双击进入编辑模式）
7. 显示完成数量统计
8. 清除所有已完成的 Todo
9. 拖拽排序

## 技术要求

### 数据类型定义
```typescript
// src/types/todo.ts
interface Todo {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
}

type FilterType = "all" | "active" | "completed";
```

### 需要创建的文件
```
src/
├── app/
│   ├── todos/
│   │   └── page.tsx          # Todo 页面（客户端组件）
│   └── api/
│       └── todos/
│           ├── route.ts      # GET(列表) + POST(创建)
│           └── [id]/
│               └── route.ts  # PUT(更新) + DELETE(删除)
├── components/
│   └── todo/
│       ├── TodoList.tsx      # Todo 列表组件
│       ├── TodoItem.tsx      # 单条 Todo 组件
│       ├── TodoForm.tsx      # 添加 Todo 的表单
│       └── TodoFilter.tsx    # 筛选按钮组
└── types/
    └── todo.ts               # 类型定义
```

### API 接口设计
```
GET    /api/todos          # 获取所有 Todo
POST   /api/todos          # 创建 Todo    { title: string }
PUT    /api/todos/:id      # 更新 Todo    { title?: string, completed?: boolean }
DELETE /api/todos/:id      # 删除 Todo
```

## 验收标准

- [ ] 页面加载时从 API 获取 Todo 列表
- [ ] 可以输入标题并添加新 Todo（空标题不能提交）
- [ ] 可以点击 Todo 切换完成/未完成状态
- [ ] 可以删除 Todo
- [ ] 可以按状态筛选 Todo
- [ ] 有加载状态显示（骨架屏或 spinner）
- [ ] 所有代码使用 TypeScript，无 any 类型
- [ ] 组件拆分合理（至少 3 个子组件）

## 提示

1. 先写 API 路由（后端部分），用 Postman 或浏览器测试
2. 再写类型定义
3. 然后从最简单的列表展示开始，逐步添加功能
4. 最后优化样式和用户体验

## 参考学习

- 计数器演示（/demo/counter）→ useState 用法
- 表单演示（/demo/form）→ 表单处理
- 数据获取演示（/demo/fetch-data）→ API 调用
- API 路由示例（/api/users）→ CRUD 接口
