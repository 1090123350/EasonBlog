---
title: 博客使用手册：从进入到日常写作的完整指南
date: 2026-12-24 21:30:00
permalink: /pages/usage-guide
categories:
  - 教程
tags:
  - VitePress
  - Teek
  - GitHub
  - 使用指南
description: 网站入口、目录结构、技术栈一览，以及日常写文章、发布、进阶玩法的完整操作手册。
---

## 一、怎么进入这个博客

::: tip 三个常用入口，建议收藏
:::

**1. 博客网站（读者视角）**

```
https://1090123350.github.io/EasonBlog/
```

任何人在任何设备打开这个地址都能看。手机上也没问题，主题是响应式的。

**2. 代码仓库（源码视角）**

```
https://github.com/1090123350/EasonBlog
```

两个分支各司其职：

- `main` 分支：**源代码**，你在这里写文章、改配置
- `gh-pages` 分支：构建产物（自动生成，不用手动管）

**3. 在线编辑器（写作视角）**

在仓库页面按键盘上的 **`.` 键**（或者把网址里的 `github.com` 改成 `github.dev`），会打开浏览器版 VS Code —— 这就是你的写作后台，换任何电脑都不用装环境。

## 二、每个文件是干什么的

```
EasonBlog/
├─ docs/                    ← 你的所有内容都在这里
│  ├─ index.md              ← 首页：Banner 描述、文章列表的配置
│  ├─ @pages/               ← Teek 主题的功能页面（特殊目录，别改名）
│  │  ├─ about.md           ← 「关于我」页面
│  │  ├─ archives.md        ← 归档页（按年份列出所有文章）
│  │  ├─ categories.md      ← 分类页
│  │  └─ tags.md            ← 标签页
│  └─ posts/                ← ✍️ 你的文章全部放这里，一篇一个 .md 文件
├─ docs/.vitepress/
│  ├─ config.mts            ← ⚙️ 全站配置：标题、导航栏、作者、链接都在这
│  └─ theme/index.ts        ← 主题入口（一般不用动）
├─ .github/workflows/
│  └─ deploy.yml            ← 🚀 自动部署脚本：push 到 main 就自动构建发布
├─ package.json             ← 项目依赖清单
└─ .gitignore               ← 告诉 git 哪些文件不用上传
```

**日常 99% 的操作只发生在两个地方**：`docs/posts/`（写文章）和 `config.mts`（改配置）。

## 三、搭建用到了哪些技术

| 技术 | 角色 | 一句话介绍 |
| --- | --- | --- |
| [VitePress](https://vitepress.vuejs.org/) | 静态站点生成器 | Vue 官方出品，把 Markdown 变成网页，构建速度极快 |
| [Vue.js](https://cn.vuejs.org/) | 底层框架 | VitePress 基于 Vue 3，页面交互全靠它 |
| [vitepress-theme-teek](https://vp.teek.top/) | 博客主题 | 提供博客风格的首页、文章列表、归档、分类、标签、深色模式等 |
| [GitHub Actions](https://docs.github.com/zh/actions) | 持续集成/部署 | 监测到代码推送，自动跑构建并把产物发布上线 |
| [GitHub Pages](https://pages.github.com/) | 静态网站托管 | 免费存放构建产物并对外提供访问 |
| [Markdown](https://markdown.com.cn/) | 写作格式 | 所有文章都是 `.md` 文件，用纯文本就能排版 |
| Node.js + npm | 构建工具链 | 本地跑构建、装依赖用 |

整条发布流水线：**Markdown 源文件 → VitePress 构建 → 静态 HTML → GitHub Pages 托管 → 全球可访问**，全程零成本。

## 四、日常怎么用（最重要的一节）

### 4.1 写一篇文章

进入 github.dev，在 `docs/posts/` 上右键 → New File，命名为 `my-first-note.md`（**用英文小写和连字符**，别用中文和空格），文件开头写好 frontmatter：

```yaml
---
title: 文章标题（显示在列表和页面顶部的名字）
date: 2026-12-24 21:30:00
permalink: /pages/my-first-note
categories:
  - 分类名（比如：随笔 / 教程 / 踩坑记录）
tags:
  - 标签1
  - 标签2
---
```

::: warning permalink 的命名规则
必须是 `/pages/xxx` 格式且全站唯一，建议直接用文件名。写好后**不要轻易改**，改了等于换了网址，别人收藏的旧链接会失效。
:::

然后正文随便写，常用语法：

```markdown
## 二级标题（会自动生成目录）

**加粗**、*斜体*、`行内代码`

- 列表项
- 列表项

[链接文字](https://example.com)

> 引用一段话

::: tip
绿色提示框，支持 tip / warning / danger / info / details
:::

<!-- more -->   ← 这个注释之前的内容会作为摘要显示在首页列表
```

### 4.2 发布文章

写完后左下角点 **Source Control**（源代码管理）图标 → 填一句提交信息（比如 `post: 我的第一篇笔记`）→ 点 **Commit & Push**。

然后就没有然后了 —— **GitHub Actions 会自动构建并在一分钟内发布**，刷新博客就能看到新文章出现在首页列表里。

### 4.3 想先本地预览再发布？（可选）

如果不想盲写，两种预览方式：

1. **GitHub Codespaces**：仓库页面 → Code → Codespaces → Create codespace。这是一个云端的完整开发环境（每月免费额度对个人博客绰绰有余），在里面跑：

   ```bash
   npm install          # 第一次才需要
   npm run docs:dev     # 启动预览服务器
   ```

   按提示打开预览端口，就是实时热更新的本地预览效果。

2. **任何装了 Node.js 的电脑**：clone 仓库后同样跑上面两条命令。

### 4.4 修改网站信息

| 想改什么 | 去哪改 |
| --- | --- |
| 站点标题、导航栏 | `config.mts` 里的 `title` 和 `themeConfig.nav` |
| 作者名、格言 | `config.mts` 里的 `blogger` |
| 首页 Banner 描述 | `docs/index.md` 的 `description` |
| 关于我页面内容 | `docs/@pages/about.md` |
| 页脚版权 | `config.mts` 里的 `footerInfo` |

改完同样 Commit & Push，自动发布。

## 五、进阶玩法（想折腾的时候看）

- **加图片**：把图片放到 `docs/public/img/` 目录（没有就新建 `public` 文件夹），文章里用 `![描述](/EasonBlog/img/xxx.png)` 引用，注意带上 base 路径 `/EasonBlog/`
- **置顶文章**：frontmatter 加 `top: true`（配合 `sticky: 数字` 排序）
- **文章封面图**：frontmatter 加 `coverImg: /EasonBlog/img/xxx.png`
- **统计访问量**：Teek 支持接入不蒜子或 Vineho，参考[主题文档](https://vp.teek.top/)
- **评论系统**：推荐 [Giscus](https://giscus.app/)（基于 GitHub Discussions，免费无广告），接入方式以后可以单独写一篇
- **自定义域名**：买个域名（几十块/年）后，在 Pages 设置里绑定 Custom domain，同时把 `config.mts` 的 `base` 改成 `/`，就能用 `https://你的域名` 访问
- **看有多少人看**：仓库 Insights → Traffic 能看到访问量和来源

## 六、常见问题自查

| 现象 | 大概率原因 |
| --- | --- |
| 推送后网站没更新 | 去 Actions 页面看构建是否失败；或等 1 分钟缓存刷新 |
| 文章没出现在首页列表 | 检查 frontmatter 格式（冒号后要有空格）、文件是否在 `docs/posts/` 里 |
| 图片显示不出来 | 引用路径没带 `/EasonBlog/` 前缀，或文件不在 `public` 目录 |
| permalink 冲突报错 | 两篇文章用了相同的 permalink，改掉一个 |
| 想撤销某次修改 | github.dev 里 Timeline / Commit 历史可以 revert；实在不行喊 AI 帮忙 |

::: tip 最后一条建议
这个博客最大的价值在于坚持更新。技术细节忘了就翻这篇文章，或者翻你自己的博客（它本来就该记录这些）。

代码解决问题，沉淀提升认知。✍️
:::

<!-- more -->

*本文可作为长期使用手册，配置变更后我会同步更新它。*
