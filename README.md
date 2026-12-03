# 太空+ SPACE PLUS

Web 前端开发技术 PBL1《宇宙探索》的 3D 展示版，含深空旅程、行星漫游、太阳系、星座图谱、宇宙理论、影像与故事。

[打开 GitHub Pages 在线版](https://zhpey.github.io/pbl1-space-plus/)

## 在本地浏览

从 GitHub 仓库选择 **Code → Download ZIP** 并解压。若已安装 Python 3，在项目根目录运行以下命令，然后打开 <http://127.0.0.1:8011/>。

```sh
python -m http.server 8011 --bind 127.0.0.1
```

也可以在 VS Code 中打开项目文件夹，用 Live Server 预览 `index.html`。项目已包含生成好的页面和资源，预览无需安装 npm 依赖。JavaScript 模块和 3D 资源需通过本地 HTTP 服务加载。

轻量预览可在首页或成员页的地址末尾添加 `?view=fast`，例如 `http://127.0.0.1:8011/?view=fast`。

## 深度专题

首页「生命与异世界」通往外星生命档案、三境星原创远征和三项模拟观测实验。也可以直接打开 [专题页](space-plus/index.html)。

[从宇宙起源到未来](space-plus/journey.html) 提供宇宙时间轴、地球观测和未来任务规划的互动章节。

首页「档案终端」和「影像与故事」栏目可进入[观测档案](media-archive/)。新增深空、太阳系两组高清图集，可按图集、主题或关键词筛选。影像详情提供出处、署名和适用的高清图或 TIFF 下载。创生之柱与超深场可并排查看不同观测。

五个栏目都提供独立的读图任务，包含观测提示、相关专题和可放大的档案图。任务与已有专题可以往返浏览。

五个栏目共有 138 篇专题。首页的「宇宙的五个篇章」和各栏目开头都有入口。专题可按关键词和主题筛选，每篇附练习解析、资料来源和直达链接。各栏的「数据探究」入口提供 6 个案例及对应数据表，其中一篇可通过滑块调整参数并查看计算结果。

组员可在自己的目录更新 `lessons.js`。来源集中在 `js/lesson-sources.js`，共用阅读界面与样式分别在 `js/lesson-reader.js` 和 `styles/components/lesson-reader.css`。

## 小组协作

仓库所有者在 **Settings → Collaborators → Add people** 邀请组员。组员接受邀请后，可克隆仓库，各自在分支中修改自己的栏目，再通过 Pull Request 合并。

五个成员目录存放各栏目的内容、交互、样式和配图。共享逻辑在 `js/`，共享素材在 `assets/`。修改源文件后，用 Node.js 22.12 或较新的版本重新构建，再在本地检查页面。

```sh
npm ci
npm run build
```

GitHub Pages 版包含网站源文件、构建产物、383 条影像档案和 8 段视频。通用影像提供适合网页放大浏览的 WebP，大部分 TIFF 原图可从影像详情跳转到官方档案下载。本地验收项目保留完整的高清原始素材。

素材来源及使用条款见 [素材与科学资料来源](assets/SOURCES.md)，Three.js 许可证见 [LICENSE](vendor/three/LICENSE)。

## 样式目录

源 CSS 已按用途整理到 `styles/`，目录分类、构建顺序和维护方式见 [样式目录说明](styles/README.md)。
