# 开发与协作规范

## 本地开发

1. 安装 Node.js 22.12 或更高版本，并运行 `npm ci`。
2. 开发时运行 `npm run build:dev`；运行 `npm run dev` 后打开 `http://127.0.0.1:8011/`。
3. 发布前运行 `npm run build:prod`，检查首页、五个栏目入口、轨道日出页、键盘操作、窄屏布局和减少动态效果模式。
4. `npm run clean` 只清理没有被 HTML 引用的根目录哈希 CSS。它不会删除图片、源 CSS 或 JS。

## 代码与内容

- 共用功能放在 `js/shared/` 或 `styles/base/`、`styles/components/`；成员独有内容留在对应成员目录。
- 修改 CSS 时保持 `tools/build-public-space.cjs` 中的级联顺序，并用 Sass 的 token/mixin，而不是新增散落的重复常量。
- 交互控件优先使用原生 `<button>`、`<a>`、`<input>`、`<select>`；为自定义控件提供可见焦点、键盘操作、名称和状态。
- 动画须尊重 `prefers-reduced-motion`。三维画面必须有文字说明，并维持 WebGL 失败时的静态降级。
- 内容图片默认懒加载和异步解码。新增 WebP/AVIF 或 `srcset` 时，先核对每个候选文件确为同一画面、同一裁切，并保留可用回退源。
- 不提交 API 密钥、个人数据、临时截图或无关的大型构建缓存。该项目目前没有后端 API。

## 提交约定

提交信息使用简短、可搜索的类别前缀，例如：`feat: add orbit lesson`、`fix: improve keyboard focus`、`docs: explain member data`、`build: split development output`。一个提交尽量只做一类可独立检查的改动。