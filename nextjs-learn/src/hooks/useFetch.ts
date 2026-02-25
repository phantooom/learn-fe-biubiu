// ============================================================
// 自定义 Hook: useFetch - 数据请求 Hook
// ============================================================
// 💡 后端类比：这是一个通用的 HTTP 客户端封装
// 封装了加载状态、错误处理、数据类型等常见逻辑
//
// 实际大型项目中会使用 SWR 或 React Query 这样的库
// 但理解原理很重要，这个 Hook 展示了核心思路

"use client";

import { useState, useEffect, useCallback } from "react";

// 请求状态的类型定义
interface FetchState<T> {
  data: T | null;          // 响应数据（初始为 null）
  isLoading: boolean;      // 是否正在加载
  error: string | null;    // 错误信息（初始为 null）
}

// Hook 的返回类型：包含状态和一个重新请求的函数
interface UseFetchReturn<T> extends FetchState<T> {
  refetch: () => void;     // 手动重新请求
}

export function useFetch<T>(url: string): UseFetchReturn<T> {
  // 使用一个 state 对象管理所有请求状态（而不是三个独立的 useState）
  const [state, setState] = useState<FetchState<T>>({
    data: null,
    isLoading: true,   // 初始就是加载中
    error: null,
  });

  // useCallback 缓存函数引用，避免 useEffect 中的无限循环
  // 依赖数组中的 url 变化时，函数引用才会更新
  const fetchData = useCallback(async () => {
    // 更新为加载状态
    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      const response = await fetch(url);

      // 检查 HTTP 状态码
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();

      // 请求成功，更新数据
      setState({ data, isLoading: false, error: null });
    } catch (err) {
      // 请求失败，记录错误
      setState({
        data: null,
        isLoading: false,
        error: err instanceof Error ? err.message : "未知错误",
      });
    }
  }, [url]); // url 变了才会重新创建 fetchData 函数

  // 组件挂载时 和 url 变化时 自动请求数据
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // 返回状态和重新请求函数
  // 展开 state 对象，让调用者可以直接解构 { data, isLoading, error }
  return { ...state, refetch: fetchData };
}

// 使用示例：
//
// function UserList() {
//   const { data: users, isLoading, error, refetch } = useFetch<User[]>("/api/users");
//
//   if (isLoading) return <div>加载中...</div>;
//   if (error) return <div>错误: {error}</div>;
//   if (!users) return null;
//
//   return (
//     <div>
//       <button onClick={refetch}>刷新</button>
//       {users.map(u => <p key={u.id}>{u.name}</p>)}
//     </div>
//   );
// }
