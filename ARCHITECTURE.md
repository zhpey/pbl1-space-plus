# 项目架构

```mermaid
flowchart TD
  A[六个静态入口页] --> B[tools/build-public-space.cjs]
  B --> C[templates/entry-page.html]
  B --> D[styles/ Sass 编译、整理、压缩]
  B --> E[js/main.js Rolldown 打包]
  B --> F[sitemap.xml 与 robots.txt]
  C --> G[首页及五个栏目 index.html]
  D --> H[带内容哈希的 public-site CSS]
  E --> I[带内容哈希的模块 JS]
  I --> J[js/shared 与 js 公共组件]
  I --> K[五个成员目录的数据、栏目交互与视图]
  K --> L[assets/ 图像、字体、模型与来源]
  J --> L
```

- `js/main.js` 是网站应用入口，`js/controller.js` 管理路由、状态、对话框和交互，`js/universe.js` 延迟加载三维场景。
- `js/shared/` 放跨栏目通用浏览器工具；成员目录保留各自的数据、内容、交互、页面样式和配图。
- `styles/base/`、`components/`、`pages/`、`themes/` 分别维护基础、组件、页面和视觉主题；`tools/build-public-space.cjs` 中的 `cssFiles` 列表是级联顺序的唯一来源。
- 这是静态 GitHub Pages 项目，没有后端服务或运行时 API。课程资料通过本地 JS 数据模块提供。
- 新增图片前核对画面、说明、来源和许可；不要因文件名相似就替换现有图片。