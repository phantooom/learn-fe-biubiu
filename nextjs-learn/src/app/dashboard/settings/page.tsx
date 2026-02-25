// ============================================================
// 设置页面 - 路由: /dashboard/settings
// ============================================================
// 💡 知识点：
// 1. 嵌套布局中的子页面
// 2. 客户端交互（表单 + 通知提示）
// 3. 简单的 Toast 通知实现

"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function SettingsPage() {
  // 设置表单状态
  const [settings, setSettings] = useState({
    siteName: "我的网站",
    siteDescription: "一个学习 Next.js 的网站",
    postsPerPage: 10,
    enableComments: true,
    enableAnalytics: false,
  });

  // Toast 通知状态
  const [toast, setToast] = useState<string | null>(null);

  // 更新设置
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const newValue =
      type === "checkbox"
        ? (e.target as HTMLInputElement).checked
        : type === "number"
          ? Number(value)
          : value;

    setSettings((prev) => ({ ...prev, [name]: newValue }));
  };

  // 保存设置
  const handleSave = () => {
    // 实际项目中这里会调用 API
    console.log("保存设置:", settings);

    // 显示成功通知
    setToast("设置已保存！");

    // 3秒后自动隐藏通知
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">设置</h1>

      {/* Toast 通知 */}
      {toast && (
        <div className="fixed top-20 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-bounce">
          {toast}
        </div>
      )}

      <div className="space-y-6 max-w-2xl">
        {/* 基本设置 */}
        <Card title="基本设置">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                网站名称
              </label>
              <input
                name="siteName"
                type="text"
                value={settings.siteName}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                网站描述
              </label>
              <textarea
                name="siteDescription"
                value={settings.siteDescription}
                onChange={handleChange}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                每页文章数
              </label>
              <input
                name="postsPerPage"
                type="number"
                min="1"
                max="50"
                value={settings.postsPerPage}
                onChange={handleChange}
                className="w-32 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </Card>

        {/* 功能开关 */}
        <Card title="功能开关">
          <div className="space-y-4">
            {/* 开关项 - 复用模式 */}
            {[
              {
                name: "enableComments",
                label: "启用评论",
                description: "允许用户在文章下方评论",
                checked: settings.enableComments,
              },
              {
                name: "enableAnalytics",
                label: "启用分析",
                description: "收集匿名使用数据以改善体验",
                checked: settings.enableAnalytics,
              },
            ].map((toggle) => (
              <div
                key={toggle.name}
                className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0"
              >
                <div>
                  <p className="font-medium text-gray-900">{toggle.label}</p>
                  <p className="text-sm text-gray-500">{toggle.description}</p>
                </div>
                {/* 自定义开关样式 */}
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    name={toggle.name}
                    checked={toggle.checked}
                    onChange={handleChange}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600" />
                </label>
              </div>
            ))}
          </div>
        </Card>

        {/* 保存按钮 */}
        <div className="flex justify-end">
          <Button onClick={handleSave}>保存设置</Button>
        </div>

        {/* 当前设置预览 */}
        <Card title="当前设置 (JSON)">
          <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm overflow-auto">
            {JSON.stringify(settings, null, 2)}
          </pre>
        </Card>
      </div>
    </div>
  );
}
