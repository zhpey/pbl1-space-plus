# 星座图谱

负责栏目：肉眼观星、星座辨认和观测指引。入口路径：`/朱雷/`，主路由为 `#atlas/orion`。

## 文件与数据

- `data.js`：导出 `constellations` 星座数据和 `observingTips` 观测提示。
- `star-finder.js`：星座查找与定位交互；`articles.js`、`fieldnotes.js`、`topics.js`、`lessons.js` 维护专题和练习。
- `interaction.js`、`view.js`、`world.js`、`tools.js`：交互、栏目视图、场景和工具。
- `images/`：星图 SVG、观测图像及来源说明。

星座记录沿用 `data.js` 的名称、方位和图谱字段；添加星图时同时提供文本方位/观测说明，避免只靠颜色或连线表达。