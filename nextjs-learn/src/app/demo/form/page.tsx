// ============================================================
// 表单演示页面 - 路由: /demo/form
// ============================================================
// 💡 知识点：
// 1. 受控组件 - input 的 value 由 state 控制
// 2. 表单事件处理 - onChange, onSubmit
// 3. 表单验证 - 手动验证逻辑
// 4. 异步提交 - 模拟 API 调用
// 5. 复杂对象状态管理

"use client";

// useState: 状态管理
// FormEvent: 表单事件类型
// ChangeEvent: 输入变化事件类型
import { useState, type FormEvent, type ChangeEvent } from "react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

// ---- 类型定义 ----

// 表单数据类型
interface FormData {
  name: string;
  email: string;
  role: "admin" | "user" | "editor";
  message: string;
  agreeToTerms: boolean;
}

// 表单错误类型
// Partial<T> 让所有字段变为可选（不是每个字段都有错误）
type FormErrors = Partial<Record<keyof FormData, string>>;
// keyof FormData = "name" | "email" | "role" | "message" | "agreeToTerms"
// Record<K, V> = { [key in K]: V }
// 所以 FormErrors = { name?: string; email?: string; ... }

export default function FormPage() {
  // ---- 表单状态 ----
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    role: "user",
    message: "",
    agreeToTerms: false,
  });

  // 表单错误状态（空对象表示没有错误）
  const [errors, setErrors] = useState<FormErrors>({});

  // 提交状态
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 提交结果
  const [submitResult, setSubmitResult] = useState<string | null>(null);

  // ============================================================
  // 通用 onChange 处理器
  // ============================================================
  // 一个函数处理所有输入框的变化，而不是每个输入框写一个
  // 💡 后端类比：类似 form binding / model binding

  const handleChange = (
    // 联合类型：可以是 input、select 或 textarea 的事件
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;

    // checkbox 需要特殊处理：取 checked 而不是 value
    // 类型断言 (as HTMLInputElement) 告诉 TS 这一定是 input 元素
    const newValue =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : value;

    // 更新表单数据
    // [name] 是计算属性名：用变量作为对象的 key
    // 例如 name = "email"，则 { [name]: value } = { email: "xxx" }
    setFormData((prev) => ({
      ...prev,        // 保留其他字段
      [name]: newValue, // 只更新当前字段
    }));

    // 用户修改后清除该字段的错误提示
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined, // 清除错误
      }));
    }
  };

  // ============================================================
  // 表单验证
  // ============================================================
  const validate = (): FormErrors => {
    const newErrors: FormErrors = {};

    // 名称验证
    if (!formData.name.trim()) {
      newErrors.name = "请输入姓名";
    } else if (formData.name.length < 2) {
      newErrors.name = "姓名至少2个字符";
    }

    // 邮箱验证（正则表达式）
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "请输入邮箱";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "邮箱格式不正确";
    }

    // 消息验证
    if (!formData.message.trim()) {
      newErrors.message = "请输入消息内容";
    }

    // 协议勾选验证
    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = "请同意使用条款";
    }

    return newErrors;
  };

  // ============================================================
  // 表单提交
  // ============================================================
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    // ⚠️ 重要：阻止表单的默认提交行为（默认会刷新页面）
    e.preventDefault();

    // 1. 验证
    const validationErrors = validate();
    setErrors(validationErrors);

    // Object.keys 获取对象的所有 key
    // 如果有错误，停止提交
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // 2. 提交
    setIsSubmitting(true);
    setSubmitResult(null);

    try {
      // 模拟 API 调用（实际项目中替换为真实的 fetch）
      const response = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("提交失败");
      }

      const result = await response.json();
      setSubmitResult(`提交成功！用户 ID: ${result.id}`);

      // 重置表单
      setFormData({
        name: "",
        email: "",
        role: "user",
        message: "",
        agreeToTerms: false,
      });
    } catch (error) {
      setSubmitResult(
        `提交失败: ${error instanceof Error ? error.message : "未知错误"}`
      );
    } finally {
      // finally 无论成功失败都会执行（和后端的 try-catch-finally 一样）
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">表单处理演示</h1>
      <p className="text-gray-600 mb-8">
        学习受控组件、表单验证、异步提交
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* ---- 表单 ---- */}
        <Card title="联系表单">
          {/* onSubmit 处理表单提交 */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* 姓名输入框 */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                姓名 *
              </label>
              {/*
                受控组件：
                - value 由 state 控制（显示什么由 state 决定）
                - onChange 更新 state（用户输入触发状态更新）
                这就是 React 的"单向数据流"
              */}
              <input
                id="name"
                name="name"        // name 属性用于 handleChange 中识别字段
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="请输入姓名"
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                  // 有错误时显示红色边框
                  errors.name
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:ring-blue-500"
                }`}
              />
              {/* 错误提示 - 有错误时才显示 */}
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            {/* 邮箱输入框 */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                邮箱 *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="请输入邮箱"
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                  errors.email
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:ring-blue-500"
                }`}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            {/* 下拉选择框 */}
            <div>
              <label
                htmlFor="role"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                角色
              </label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="user">普通用户</option>
                <option value="editor">编辑</option>
                <option value="admin">管理员</option>
              </select>
            </div>

            {/* 多行文本框 */}
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                消息 *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="请输入消息内容"
                rows={4}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 resize-none ${
                  errors.message
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:ring-blue-500"
                }`}
              />
              {errors.message && (
                <p className="text-red-500 text-sm mt-1">{errors.message}</p>
              )}
            </div>

            {/* 复选框 */}
            <div className="flex items-start">
              <input
                id="agreeToTerms"
                name="agreeToTerms"
                type="checkbox"
                checked={formData.agreeToTerms}
                onChange={handleChange}
                className="mt-1 mr-2"
              />
              <label htmlFor="agreeToTerms" className="text-sm text-gray-700">
                我同意使用条款和隐私政策
              </label>
            </div>
            {errors.agreeToTerms && (
              <p className="text-red-500 text-sm">{errors.agreeToTerms}</p>
            )}

            {/* 提交按钮 */}
            <Button
              type="submit"
              isLoading={isSubmitting}
              className="w-full"
            >
              提交
            </Button>

            {/* 提交结果 */}
            {submitResult && (
              <div
                className={`p-3 rounded-lg text-sm ${
                  submitResult.includes("成功")
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {submitResult}
              </div>
            )}
          </form>
        </Card>

        {/* ---- 实时预览 ---- */}
        <Card title="表单数据实时预览">
          <div className="space-y-3">
            <p className="text-sm text-gray-500 mb-4">
              下面实时展示表单状态，帮助你理解"受控组件"的概念：
              state 就是 UI 的唯一数据来源。
            </p>

            {/* 用 JSON 格式展示表单数据 */}
            <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm overflow-auto">
              {/* JSON.stringify 第三个参数 2 表示缩进2个空格 */}
              {JSON.stringify(formData, null, 2)}
            </pre>

            {/* 展示错误状态 */}
            {Object.keys(errors).length > 0 && (
              <>
                <p className="text-sm font-medium text-red-600 mt-4">
                  验证错误:
                </p>
                <pre className="bg-red-50 text-red-700 p-4 rounded-lg text-sm overflow-auto">
                  {JSON.stringify(errors, null, 2)}
                </pre>
              </>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
