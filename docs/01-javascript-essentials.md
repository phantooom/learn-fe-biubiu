# JavaScript 核心知识速查 (给后端工程师)

> 你有后端经验，所以我会用后端的概念来类比，帮你快速建立映射。

## 1. 变量声明

```javascript
// ❌ var - 不要用，有作用域问题（类似于全局变量泄漏）
var old = "别用这个";

// ✅ const - 默认用这个，不可重新赋值（类似 Java 的 final）
const name = "张三";
// name = "李四"; // 报错！

// ✅ let - 需要重新赋值时才用（类似普通变量）
let count = 0;
count = 1; // 可以

// 💡 后端类比：
// const ≈ Go 里没有直接等价，但类似声明后不修改的变量
// let ≈ 普通变量
// 经验法则：能用 const 就用 const，需要改变才用 let
```

## 2. 数据类型

```javascript
// 基本类型（值类型，类似后端的基本类型）
const str = "hello";          // 字符串
const num = 42;               // 数字（没有 int/float 之分，都是 number）
const bool = true;            // 布尔
const nothing = null;         // 空值
const notDefined = undefined; // 未定义（null 和 undefined 都表示"没有"）
const big = 9007199254740991n;// BigInt 大数

// 引用类型
const arr = [1, 2, 3];                      // 数组（类似 List/Slice）
const obj = { name: "张三", age: 25 };       // 对象（类似 Map/Dict/Struct）

// ⚠️ 重要：const 修饰的对象/数组，内容可以改，引用不能改
const user = { name: "张三" };
user.name = "李四";    // ✅ 可以改属性
// user = {};          // ❌ 不能重新赋值
```

## 3. 模板字符串

```javascript
// 用反引号 ` 包裹，${} 内嵌表达式
// 类似其他语言的 f-string / 字符串插值
const name = "张三";
const greeting = `你好，${name}，今年 ${2025 - 1990} 岁`;
// 支持多行，不需要 \n
const multiLine = `
  第一行
  第二行
`;
```

## 4. 解构赋值（这个前端用得非常多）

```javascript
// 对象解构 - 从对象中提取属性，类似 Go 的多返回值拆包
const user = { name: "张三", age: 25, city: "北京" };
const { name, age } = user;  // name = "张三", age = 25

// 重命名
const { name: userName } = user; // userName = "张三"

// 默认值
const { name, role = "user" } = user; // role 不存在，用默认值 "user"

// 数组解构
const [first, second] = [1, 2, 3]; // first = 1, second = 2
const [a, , c] = [1, 2, 3];       // 跳过第二个，a = 1, c = 3

// 💡 React 中最常见的用法：
const [count, setCount] = useState(0); // useState 返回 [值, 设置函数]
```

## 5. 展开运算符 (...)

```javascript
// 数组展开（类似 Python 的 *list）
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5]; // [1, 2, 3, 4, 5]

// 对象展开（类似合并 Map）
const base = { name: "张三", age: 25 };
const updated = { ...base, age: 26 }; // { name: "张三", age: 26 }
// 后面的属性会覆盖前面的

// 剩余参数（类似 Python 的 *args）
const { name, ...rest } = { name: "张三", age: 25, city: "北京" };
// name = "张三", rest = { age: 25, city: "北京" }

// 💡 React 中常用于：
// 1. 不可变更新状态
// 2. 传递 props
// 3. 合并配置
```

## 6. 箭头函数

```javascript
// 传统函数
function add(a, b) {
  return a + b;
}

// 箭头函数（类似 Lambda 表达式）
const add = (a, b) => {
  return a + b;
};

// 简写：只有一个表达式时可以省略 {} 和 return
const add = (a, b) => a + b;

// 只有一个参数时可以省略括号
const double = x => x * 2;

// 返回对象字面量时需要加括号（否则 {} 会被当成函数体）
const makeUser = (name) => ({ name, role: "user" });

// 💡 React 中箭头函数无处不在：
// 组件定义、事件处理、回调函数都用它
```

## 7. 数组方法（前端最常用的）

```javascript
const users = [
  { name: "张三", age: 25 },
  { name: "李四", age: 30 },
  { name: "王五", age: 20 },
];

// map - 映射/转换（类似 Java Stream.map / Python 列表推导式）
// React 中渲染列表必用
const names = users.map(user => user.name);
// ["张三", "李四", "王五"]

// filter - 过滤
const adults = users.filter(user => user.age >= 25);
// [{ name: "张三", age: 25 }, { name: "李四", age: 30 }]

// find - 找到第一个匹配的
const zhang = users.find(user => user.name === "张三");
// { name: "张三", age: 25 }

// some / every - 是否存在 / 是否全部满足
const hasYoung = users.some(user => user.age < 25);  // true
const allAdult = users.every(user => user.age >= 18); // true

// reduce - 聚合（类似 SQL 的聚合函数）
const totalAge = users.reduce((sum, user) => sum + user.age, 0);
// 75

// 链式调用
const result = users
  .filter(u => u.age >= 25)
  .map(u => u.name)
  .join("、");
// "张三、李四"
```

## 8. Promise 和 async/await

```javascript
// Promise 就是异步操作的容器（类似 Future/Goroutine 的结果）
// 前端的网络请求、定时器等都是异步的

// fetch 返回一个 Promise
fetch("/api/users")
  .then(response => response.json())  // 成功时执行
  .then(data => console.log(data))
  .catch(error => console.error(error)); // 失败时执行

// ✅ 推荐用 async/await（和后端的 async/await 完全一样）
async function getUsers() {
  try {
    const response = await fetch("/api/users");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("请求失败:", error);
  }
}

// 💡 后端类比：
// async function ≈ Go 的 goroutine（但语法更像 C#/Python 的 async）
// await ≈ 等待异步结果
// try/catch ≈ 错误处理
```

## 9. 模块系统 (ES Modules)

```javascript
// 导出（类似 Go 的大写导出 / Java 的 public）

// 命名导出 - 可以导出多个
export const API_URL = "https://api.example.com";
export function fetchUsers() { /* ... */ }

// 默认导出 - 每个文件只能有一个
export default function MainComponent() { /* ... */ }

// 导入
import MainComponent from "./MainComponent";        // 导入默认导出
import { API_URL, fetchUsers } from "./config";      // 导入命名导出
import { fetchUsers as getUsers } from "./config";   // 重命名
import * as config from "./config";                   // 导入所有

// 💡 React/Next.js 中：
// 组件通常用默认导出
// 工具函数、常量用命名导出
```

## 10. 可选链和空值合并

```javascript
// 可选链 ?.（类似 Kotlin 的 ?. / Swift 的 ?）
// 安全访问可能为 null/undefined 的属性
const user = { address: { city: "北京" } };
const city = user?.address?.city;    // "北京"
const zip = user?.address?.zipCode;  // undefined（不会报错）

// 空值合并 ??（只在 null/undefined 时使用默认值）
const name = null ?? "匿名";        // "匿名"
const count = 0 ?? 10;              // 0（0 不是 null/undefined）

// 对比 ||（falsy 值都会触发默认值）
const count2 = 0 || 10;             // 10（0 是 falsy）

// 💡 在 React 中经常用来安全地访问 API 返回的数据
```

## 11. 短路求值（条件渲染要用）

```javascript
// && 短路：左边为真才执行右边
// React 中用于条件渲染
const isAdmin = true;
isAdmin && console.log("是管理员"); // 会执行

// || 短路：左边为假才执行右边
const name = "" || "默认名字"; // "默认名字"

// 三元运算符（类似后端的三元）
const role = isAdmin ? "管理员" : "普通用户";

// 💡 React 中的条件渲染：
// {isLoggedIn && <UserPanel />}       // 条件显示
// {isAdmin ? <Admin /> : <User />}    // 二选一
```

## 12. TypeScript 基础（Next.js 默认支持）

```typescript
// 类型注解（类似 Java 的类型声明 / Go 的类型）
let name: string = "张三";
let age: number = 25;
let isActive: boolean = true;

// 接口（类似 Go 的 struct / Java 的 interface）
interface User {
  id: number;
  name: string;
  email?: string;  // ? 表示可选字段
  role: "admin" | "user"; // 联合类型，只能是这两个值之一
}

// 函数类型
function greet(name: string): string {
  return `你好 ${name}`;
}

// 泛型（和 Java/Go 的泛型概念一样）
function firstItem<T>(arr: T[]): T | undefined {
  return arr[0];
}

// 类型别名
type ID = string | number;
type UserList = User[];

// 💡 前端的 TypeScript 和后端的强类型语言思路一样
// 主要目的：类型安全 + IDE 提示
```

## 速查对照表

| 后端概念 | JavaScript/前端 |
|---------|----------------|
| struct/class | object / interface (TS) |
| List/Array/Slice | Array |
| Map/Dict | Object / Map |
| null | null / undefined |
| Lambda | 箭头函数 `() => {}` |
| Stream.map | `array.map()` |
| async/await | 同名，概念一致 |
| package/module | ES Modules (import/export) |
| 泛型 | TypeScript 泛型 `<T>` |
| JSON 序列化 | `JSON.stringify()` / `JSON.parse()` |
