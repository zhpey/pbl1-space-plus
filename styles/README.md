# 样式目录

共享样式按功能放在以下目录；五位组员各自的 `style.css` 仍保留在对应成员目录中：

- `base/`：全站基础规则、设计变量、通用界面与成员布局入口。
- `components/`：阅读、资料库、观测、发现、互动等可复用功能样式。
- `pages/`：独立页面及页面级样式，包括 `sunrise.css`、首屏预览和快速预览。
- `themes/`：宇宙视觉主题、星图、飞船、专题画面与科幻特效。

## Sass 变量与 mixin

`base/_tokens.scss` 集中维护颜色和断点；`base/_mixins.scss` 提供焦点轮廓、移动端断点和减少动态效果的 mixin；`base/_design-system.scss` 统一转发这套 API。共享界面样式 `base/interface.scss` 已使用这些变量与 mixin。

在 Sass 文件中通过 `@use './design-system' as ds;` 引入，例如：

```scss
@use './design-system' as ds;

.card:focus-visible {
  @include ds.focus-ring;
}

@include ds.mobile {
  .card-grid { grid-template-columns: 1fr; }
}
```

## 构建与加载顺序

主站样式的级联顺序以 `tools/build-public-space.cjs` 中的 `cssFiles` 清单为准，不要按目录或文件名排序后自动拼接。构建时先用 Sass 编译清单中的 `.scss` 入口，再展开 CSS `@import`、重写资源路径、清除未使用选择器并压缩；首屏预览样式会压缩后内联，主站样式则由页面异步加载。最终主站 CSS 输出为根目录带哈希的 `public-site-*.css`。

独立页面由对应 HTML 引用自己的样式；五位组员的 `style.css` 通过 `base/layouts.css` 导入。修改样式后，在项目根目录运行 `npm run build`，再检查生成页面、CSS 引用和资源路径。