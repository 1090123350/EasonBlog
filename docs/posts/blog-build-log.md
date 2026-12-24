---
title: 我的博客是怎么搭起来的：VitePress + Teek + GitHub Pages 全记录
date: 2026-12-24 16:00:00
permalink: /pages/blog-build-log
categories:
  - 教程
tags:
  - VitePress
  - GitHub Pages
  - Teek
  - 建站
description: 从零到上线的完整建站记录：技术选型、本地搭建、踩坑与纯云端工作流。
---

## 为什么搭这个博客

学过的东西不沉淀下来很快就会忘。与其用现成的笔记软件，不如搭一个自己的博客 —— 能讲清楚，才算真的懂了。而且整个过程本身就是一个很好的练手项目。

## 技术选型

| 组件 | 选择 | 理由 |
| --- | --- | --- |
| 静态站点生成器 | VitePress | Vue 官方出品，构建快，Markdown 即文章 |
| 博客主题 | vitepress-theme-teek | 开箱即用的博客风格：文章列表、归档、分类、标签全都有 |
| 托管 | GitHub Pages | 免费，push 即部署 |
| 编辑器 | github.dev | 浏览器里写文章，换电脑不用配环境 |

总成本：**0 元**。

## 搭建过程

### 1. 初始化项目

```bash
npm init -y
npm i -D vitepress vitepress-theme-teek vue
```

项目结构：

```
docs/
├─ index.md          # 首页（Banner + 文章列表）
├─ @pages/           # 主题特殊页面
│  ├─ about.md       # 关于我
│  ├─ archives.md    # 归档
│  ├─ categories.md  # 分类
│  └─ tags.md        # 标签
└─ posts/            # 文章目录
```

`@pages` 这个目录名来自 Teek 主题的约定 —— 它不会对 `@pages` 下的文档做自动处理，适合放关于页、归档页这类功能页面。归档页的核心 frontmatter 只需要几行：

```yaml
---
title: 归档
permalink: /archives
archivesPage: true
layout: page
article: false
sidebar: false
---
```

### 2. 配置主题

`.vitepress/config.mts` 里用主题提供的 `defineTeekConfig` 配置作者、格言、页脚等：

```ts
import { defineConfig } from "vitepress";
import { defineTeekConfig } from "vitepress-theme-teek/config";

const teekConfig = defineTeekConfig({
  author: { name: "Eason", link: "/@pages/about" },
  blogger: { name: "Eason", motto: "代码解决问题，沉淀提升认知。" },
});

export default defineConfig({
  extends: teekConfig,
  base: "/EasonBlog/",  // 仓库名不是 <user>.github.io 时必须配置
  title: "📚Eason's Blog",
});
```

最容易忽略的就是 `base`：如果仓库名不是 `<用户名>.github.io`，部署地址会带仓库路径，`base` 不配置的话网站会白屏。

### 3. 部署到 GitHub Pages

在 GitHub 建一个空仓库，然后：

```bash
git init -b main
git add -A
git commit -m "init"
git remote add origin https://github.com/<用户名>/<仓库名>.git
git push -u origin main
```

GitHub Pages 的部署方式有两种：

1. **GitHub Actions 自动构建**（推荐）：仓库里放一个 workflow，push 到 main 自动构建发布。Settings → Pages → Source 选 "GitHub Actions"
2. **从分支部署**：本地构建出静态文件，推到 `gh-pages` 分支。Settings → Pages → Source 选 "Deploy from a branch"，分支选 `gh-pages`

## 踩的坑

### 坑一：GitHub Actions 被账号风控锁定

第一次触发 workflow 就失败了，错误信息是：

> The job was not started because your account is locked due to a billing issue.

排查了一圈，配置没有任何问题 —— 是 GitHub 对新账号的风控误伤。解决途径是检查账单设置或联系 [GitHub Support](https://support.github.com/request)。解锁之前先用「从分支部署」作为过渡方案，博客照样能上线。

### 坑二：dev 模式验证不了内容

VitePress dev 模式返回的是 SPA 壳子，用 `curl` 抓 HTML 看不到正文，`<title>` 也是空的。要验证内容得跑 `npm run docs:build` 看生产构建产物。

## 现在的工作流

```bash
npm run docs:dev     # 本地预览
npm run docs:build   # 构建生产版本到 docs/.vitepress/dist
```

文章就是 `docs/posts/` 下的一篇篇 Markdown，写完推上去就发布。

## 一点感想

搭博客本身不难，难的（也是有意思的）是遇到问题时把每一步为什么这么做想清楚 —— 比如 `base` 为什么必须配、两种部署方式差别在哪。之后把日常踩坑都记录在这里，就当是这个博客存在的意义。

<!-- more -->

*本文写于 2026-12-24，博客上线当天。*
