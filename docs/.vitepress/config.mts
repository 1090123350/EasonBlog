import { defineConfig } from "vitepress";
import { defineTeekConfig, createRewrites } from "vitepress-theme-teek/config";

const teekConfig = defineTeekConfig({
  author: {
    name: "Eason",
    link: "/about",
  },
  blogger: {
    name: "Eason",
    motto: "代码解决问题，沉淀提升认知。",
  },
  footerInfo: `Copyright © ${new Date().getFullYear()} Eason | Powered by VitePress & Teek`,
});

export default defineConfig({
  extends: teekConfig,
  rewrites: createRewrites({ path: "docs" }),
  base: "/EasonBlog/",
  lang: "zh-CN",
  title: "📚Eason's Blog",
  description: "记录编程踩坑、后端开发、AI 落地实践与个人心得",
  lastUpdated: true,
  themeConfig: {
    nav: [
      { text: "首页", link: "/" },
      { text: "归档", link: "/archives" },
      { text: "分类", link: "/categories" },
      { text: "标签", link: "/tags" },
      { text: "关于", link: "/about" },
    ],
    socialLinks: [
      { icon: "github", link: "https://github.com/your-username" },
    ],
    outline: { level: [2, 3], label: "目录" },
  },
  markdown: {
    lineNumbers: true,
  },
});
