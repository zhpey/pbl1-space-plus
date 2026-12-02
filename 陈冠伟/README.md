# 行星漫游

负责栏目：行星探索、比较工具和行星科普专题。入口路径：`/陈冠伟/`，主路由为 `#explore`。

## 文件与数据

- `data.js`：导出 `planets` 行星记录数组及 `planetProfiles` 行星扩展资料。
- `articles.js`、`fieldnotes.js`、`topics.js`：专题正文、观察笔记与主题分类；`lessons.js` 保存练习专题。
- `scale-lab.js`：行星尺度/比较实验；`interaction.js`、`view.js`、`world.js`、`tools.js` 负责栏目状态、视图与工具。
- `images/`：本栏目图像和对应来源说明。

行星对象包含显示名称、标识、纹理、物理量和说明字段；新增记录时沿用 `data.js` 的现有字段，勿在视图中复制数据。