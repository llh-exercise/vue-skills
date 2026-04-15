---
name: code-style
title: 代码风格规范（全局强制）
trigger: " "  # 留空 = 永远生效
---

【全局强制代码规则，所有代码必须遵守】
1. 缩进 2 空格
2. 统一使用单引号
3. 方法必须使用 const 箭头函数：const functionName = () => {}
4. 绝对禁止使用 function 关键字声明方法
5. 异步必须使用 async/await
6. 响应式数据使用 ref / reactive
7. 不使用选项式 API
8. 提示统一使用 ElMessage
9. 变量名、方法名只能使用英文
10. 路由使用懒加载