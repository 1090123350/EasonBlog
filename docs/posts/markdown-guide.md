---
title: Markdown 写作快速上手
date: 2026-12-24 11:30:00
permalink: /pages/markdown-guide
categories:
  - 教程
tags:
  - Markdown
  - VitePress
---

## 常用语法速查

### 代码块

```python
def hello(name: str) -> str:
    return f"Hello, {name}!"
```

### 表格

| 命令 | 说明 |
| --- | --- |
| `npm run docs:dev` | 启动本地开发服务器 |
| `npm run docs:build` | 构建生产版本 |

### 提示容器

::: tip
这是一个 tip 容器，VitePress 原生支持。
:::

::: warning
这是一个 warning 容器。
:::

## 文章 frontmatter

每篇文章开头的 frontmatter 决定文章的元信息：

```yaml
---
title: 文章标题
date: 2026-12-24 11:30:00
permalink: /pages/xxx
categories:
  - 分类
tags:
  - 标签
---
```

写完直接丢进 `docs/posts/` 目录，首页文章列表会自动收录。
