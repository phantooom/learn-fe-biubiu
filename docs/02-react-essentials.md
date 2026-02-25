# React 核心知识速查 (给后端工程师)

> React 的核心思想：**UI = f(state)**
> 类比后端：模板引擎 + 响应式数据绑定。状态变了，UI 自动更新。

## 1. 组件 = 函数

```tsx
// React 组件就是一个返回 JSX（类似 HTML）的函数
// 类比：后端的模板函数，输入数据，输出 HTML

// 最简单的组件
function Hello() {
  return <h1>你好世界</h1>;
}

// 带参数的组件（props = 输入参数）
function Greeting({ name }: { name: string }) {
  return <h1>你好，{name}</h1>;
}

// 使用组件（像 HTML 标签一样使用）
function App() {
  return (
    <div>
      <Greeting name="张三" />
      <Greeting name="李四" />
    </div>
  );
}

// 💡 后端类比：
// 组件 ≈ 可复用的模板片段
// Props ≈ 函数参数 / 模板变量
// 组件名必须大写开头
```

## 2. JSX 语法

```tsx
// JSX = JavaScript + XML，在 JS 里写 HTML
// 编译后会变成普通的 JS 函数调用

function Example() {
  const name = "张三";
  const isAdmin = true;
  const items = ["苹果", "香蕉", "橙子"];

  return (
    // 最外层只能有一个根元素，或用 <> </> (Fragment) 包裹
    <div>
      {/* 这是 JSX 注释 */}

      {/* 1. 插入变量用 {} */}
      <p>姓名：{name}</p>
      <p>计算：{1 + 2}</p>

      {/* 2. 条件渲染 */}
      {isAdmin && <span>管理员标记</span>}
      {isAdmin ? <AdminPanel /> : <UserPanel />}

      {/* 3. 列表渲染 - 必须有唯一的 key */}
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      {/* 4. class 要写成 className（因为 class 是 JS 关键字） */}
      <div className="container">内容</div>

      {/* 5. style 要写成对象，属性名用驼峰 */}
      <div style={{ backgroundColor: "red", fontSize: "16px" }}>
        红色文字
      </div>

      {/* 6. 事件处理用 onXxx，传函数引用（不要加括号调用） */}
      <button onClick={() => alert("点击了")}>点我</button>
    </div>
  );
}
```

## 3. useState - 状态管理

```tsx
import { useState } from "react";

// 💡 后端类比：useState 就像是一个"带通知的变量"
// 改变它时，React 会自动重新渲染组件（重新调用这个函数）

function Counter() {
  // useState 返回 [当前值, 设置函数]
  // 参数是初始值
  const [count, setCount] = useState(0);
  const [name, setName] = useState("张三");

  return (
    <div>
      <p>计数：{count}</p>
      {/* 直接设置新值 */}
      <button onClick={() => setCount(count + 1)}>+1</button>
      {/* 基于前一个值更新（推荐，避免竞态） */}
      <button onClick={() => setCount(prev => prev + 1)}>+1(安全)</button>

      {/* 输入框双向绑定 */}
      <input value={name} onChange={(e) => setName(e.target.value)} />
    </div>
  );
}

// ⚠️ 重要规则：
// 1. 不要直接修改状态，必须用 set 函数
//    ❌ count = count + 1
//    ✅ setCount(count + 1)
//
// 2. 对象/数组状态要创建新的引用
//    ❌ user.name = "李四"; setUser(user);
//    ✅ setUser({ ...user, name: "李四" });
//
// 3. set 函数是异步的，不会立即生效
//    setCount(1);
//    console.log(count); // 还是旧值！
```

## 4. useEffect - 副作用处理

```tsx
import { useState, useEffect } from "react";

// 💡 后端类比：
// useEffect ≈ 生命周期钩子 / 初始化函数 / 观察者模式
// 用于：调 API、设置定时器、操作 DOM 等"副作用"

function UserProfile({ userId }: { userId: string }) {
  const [user, setUser] = useState(null);

  // 1. 组件挂载时执行（类似 init / constructor）
  useEffect(() => {
    console.log("组件挂载了");

    // 返回清理函数（类似 destroy / dispose）
    return () => {
      console.log("组件卸载了");
    };
  }, []); // 空数组 = 只在挂载时执行一次

  // 2. 依赖变化时执行（类似 watch / observer）
  useEffect(() => {
    // userId 变化时重新获取数据
    async function fetchUser() {
      const res = await fetch(`/api/users/${userId}`);
      const data = await res.json();
      setUser(data);
    }
    fetchUser();
  }, [userId]); // userId 变了才重新执行

  // 3. 每次渲染都执行（很少用）
  useEffect(() => {
    console.log("每次渲染都执行");
  }); // 没有依赖数组

  if (!user) return <div>加载中...</div>;
  return <div>{user.name}</div>;
}

// ⚠️ 常见陷阱：
// 1. 忘记依赖数组 → 无限循环
// 2. 依赖数组缺少变量 → 闭包陈旧值
// 3. 在 useEffect 里直接写 async → 不行，要包一层
```

## 5. 常用 Hooks 速查

```tsx
import {
  useState,      // 状态
  useEffect,     // 副作用
  useRef,        // 引用（类似指针，不触发重渲染）
  useMemo,       // 缓存计算结果（类似 memoize）
  useCallback,   // 缓存函数引用
  useContext,    // 跨组件共享数据（类似依赖注入）
} from "react";

// useRef - 保存一个不触发重渲染的可变值
function Timer() {
  const intervalRef = useRef<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // 访问 DOM 元素
  const focusInput = () => inputRef.current?.focus();

  return <input ref={inputRef} />;
}

// useMemo - 缓存昂贵计算（类似后端的缓存）
function ExpensiveList({ items, filter }: Props) {
  const filtered = useMemo(
    () => items.filter(item => item.name.includes(filter)),
    [items, filter] // 只有 items 或 filter 变了才重新计算
  );
  return <ul>{filtered.map(i => <li key={i.id}>{i.name}</li>)}</ul>;
}

// useCallback - 缓存函数（避免子组件不必要的重渲染）
function Parent() {
  const [count, setCount] = useState(0);
  const handleClick = useCallback(() => {
    setCount(prev => prev + 1);
  }, []); // 函数引用不会变

  return <Child onClick={handleClick} />;
}
```

## 6. Props 和组件通信

```tsx
// 父 → 子：通过 Props（最常见）
function Parent() {
  const [name, setName] = useState("张三");
  return <Child name={name} onNameChange={setName} />;
}

function Child({ name, onNameChange }: {
  name: string;
  onNameChange: (name: string) => void;
}) {
  return (
    <input
      value={name}
      onChange={(e) => onNameChange(e.target.value)}
    />
  );
}

// 子 → 父：通过回调函数（上面的 onNameChange）

// children - 特殊 prop，组件的子元素
function Card({ title, children }: {
  title: string;
  children: React.ReactNode; // 任何可渲染的内容
}) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <div>{children}</div>
    </div>
  );
}

// 使用
<Card title="用户信息">
  <p>这些内容会出现在 children 的位置</p>
  <UserProfile />
</Card>
```

## 7. 表单处理

```tsx
function LoginForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // 通用的 onChange 处理（类似后端的表单绑定）
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // 阻止默认的页面刷新
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    // 处理响应...
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
      />
      <input
        name="password"
        type="password"
        value={formData.password}
        onChange={handleChange}
      />
      <button type="submit">登录</button>
    </form>
  );
}
```

## 8. 条件渲染和列表渲染模式

```tsx
function Dashboard({ user, notifications }: Props) {
  return (
    <div>
      {/* 模式1：加载状态 */}
      {!user ? (
        <div>加载中...</div>
      ) : (
        <div>欢迎 {user.name}</div>
      )}

      {/* 模式2：空状态 */}
      {notifications.length === 0 ? (
        <div>暂无通知</div>
      ) : (
        <ul>
          {notifications.map(n => (
            <li key={n.id}>{n.message}</li>
          ))}
        </ul>
      )}

      {/* 模式3：提前返回（类似后端的 guard clause） */}
    </div>
  );
}

// 提前返回模式（推荐）
function UserCard({ user }: { user: User | null }) {
  if (!user) return <div>用户不存在</div>;
  if (user.banned) return <div>用户已封禁</div>;

  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </div>
  );
}
```

## React 思维模型总结

```
后端思维                    React 思维
─────────                   ──────────
请求 → 处理 → 响应           事件 → 更新状态 → UI自动更新
数据库存数据                 useState 存数据
API 返回 JSON               组件返回 JSX
模板引擎渲染                 React 负责渲染
手动更新页面                 状态变了自动更新（声明式）
```

**核心原则：**
1. **单向数据流**：数据从父组件流向子组件
2. **不可变更新**：不直接修改状态，创建新的
3. **声明式**：描述"要什么样的 UI"，而不是"怎么操作 DOM"
4. **组件化**：把 UI 拆成独立的、可复用的小块
