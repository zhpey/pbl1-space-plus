import { cosmosMark } from './cosmos.js';
import { renderStarMap } from './worlds.js';
import { renderOdysseyHeader } from './odyssey.js';
import { isSpaceAudioEnabled } from './ambient.js';
import { findArticle, renderArticle } from './library.js';
import { planets, routes, constellations, mysteries, photos, chapters } from './data.js';
import {
  renderAtlasControls,
  renderOrbitControls,
  renderPhotoViewer,
  visiblePhotos,
  renderDiscoveryLink,
} from './discovery.js';
import { assetRoot, photoRoot, planetTextureAsset } from './assets.js';
import { renderView as view1 } from '../陈冠伟/view.js';
import { renderView as view2 } from '../邹海鹏/view.js';
import { renderView as view3 } from '../朱雷/view.js';
import { renderView as view4 } from '../滕紫涵/view.js';
import { renderView as view5, renderStoryView } from '../訾舒然/view.js';
const arrow = '<span aria-hidden="true">↗</span>';
const tab = (action, id, label, selected) =>
  `<button class="tab ${selected ? 'active' : ''}" data-action="${action}" data-value="${id}" aria-pressed="${selected}">${label}</button>`;
export function renderHeader(s) {
  if (s.route === 'universe') return renderOdysseyHeader(s);
  const audio = isSpaceAudioEnabled();
  return `<header class="topbar"><a class="brand" href="#universe" aria-label="太空加首页">${cosmosMark}<span><span class="brand-title">太空<sup>+</sup></span><span class="brand-en">SPACE PLUS</span></span></a><nav class="header-nav" aria-label="快捷导航">${[
    ['universe', '星空地图'],
    ['explore', '探索宇宙'],
    ['observatory', '星光档案'],
    ['story', '一段太空故事'],
  ]
    .map(([id, label]) => `<a href="#${id}" class="${s.route === id ? 'active' : ''}">${label}</a>`)
    .join(
      ''
    )}</nav>
      <div class="header-right"><button
          class="space-audio"
          data-space-audio
          aria-pressed="${audio}"
          aria-label="${audio ? '关闭' : '开启'}星际氛围音乐"
        ><i aria-hidden="true"><b></b><b></b><b></b><b></b></i><span>${audio ? '声音已开启' : '开启声音'}</span></button><button
          class="circle-button"
          data-action="pause"
          aria-label="${s.paused ? '恢复' : '暂停'}动画"
          aria-pressed="${s.paused}"
        >${s.paused ? '▷' : 'Ⅱ'}</button><button class="circle-button" data-action="guide" aria-label="探索操作指南">?</button><button
          class="circle-button interface-menu-button"
          data-interface-menu
          aria-label="打开探索目录"
        ><span class="interface-menu-glyph" aria-hidden="true"></span></button></div>
    </header>`;
}
export function renderSidebar(s) {
  if (s.route === 'universe') return '';
  return `<nav class="side-nav" aria-label="宇宙探索目录">${routes.map((r, i) => `<a href="#${r.id}" class="${s.route === r.id ? 'active' : ''}" ${s.route === r.id ? 'aria-current="page"' : ''}><span class="nav-icon" aria-hidden="true">${String(i).padStart(2, '0')}</span><span>${r.name}</span></a>`).join('')}<span class="side-caption">A LITTLE CURIOSITY. A WHOLE UNIVERSE.</span></nav>`;
}
export function renderDock(s) {
  if (!['explore', 'solar'].includes(s.route)) return '';
  return `<section class="planet-dock" aria-label="八大行星选择">
      <div class="dock-label"><b>选择你的下一站</b>THE SOLAR SYSTEM</div>
      <div class="planet-list">${planets.map((p, i) => `<button class="planet-button ${s.planet === p.id && s.route === 'explore' ? 'active' : ''}" data-action="planet" data-value="${p.id}" data-planet="${p.id}" aria-pressed="${s.planet === p.id && s.route === 'explore'}"><span class="planet-thumbnail" style="--planet-color:${p.color};background-image:url('${planetTextureAsset(p.texture)}')"></span><span>${p.name}</span><small>0${i + 1} / ${p.en}</small></button>`).join('')}</div>
    </section>`;
}
export function renderFooter(s) {
  if (s.route === 'universe') return '';
  return `<footer class="bottom-bar"><span><span class="footer-dot">●</span>给好奇心一个宇宙 / SPACE PLUS</span><span>3D 艺术化示意 · 非真实比例 ${s.vue ? ' / VUE EDITION' : ''}</span><button data-action="sources">素材与科学来源 ↗</button></footer>`;
}
export function renderControls(s) {
  if (s.route === 'universe') return '';
  return `<div class="controls ${['atlas', 'observatory'].includes(s.route) ? 'hidden' : ''}" aria-label="三维视角控制"><button data-action="zoom-in" aria-label="拉近视角">+</button><button data-action="zoom-out" aria-label="拉远视角">−</button><button data-action="reset" aria-label="重置视角">↺</button></div>`;
}
const views = {
  universe: renderStarMap,
  explore: view1,
  solar: view2,
  atlas: view3,
  unknown: view4,
  observatory: view5,
  story: renderStoryView,
};
export function renderContent(s) {
  return views[s.route](s);
}
export function renderDialog(s) {
  if (!s.dialog) return '';
  let title = '',
    en = '',
    body = '';
  const { type, id } = s.dialog;
  if (type === 'article') {
    const a = findArticle(id);
    if (!a) return '';
    title = a.title;
    en = 'SPACE PLUS / SCIENCE READING';
    body = renderArticle(a);
  } else if (type === 'planet') {
    const p = planets.find((x) => x.id === id);
    title = p.name;
    en = p.en + ' / PLANET ARCHIVE';
    body = `<p>${p.detail}</p>
      <div class="dialog-fact">
        <p>${p.fact}</p>
      </div>
      <div class="dialog-grid">${[
      ['平均半径', p.radius + ' km'],
      ['平均日心距离', p.distance + ' AU'],
      ['公转周期', p.year],
      ['恒星自转周期', p.day],
      ['参考温度', p.temp],
      ['行星分类', p.type],
    ]
      .map(([label, value]) => `<div><small>${label}</small>${value}</div>`)
      .join(
        ''
      )}</div>
      <p class="credit">数据为便于阅读的近似值。1 AU 约等于 1.496 亿千米。<button class="local-source-link" data-action="article" data-value="planet-earth">阅读行星观测手册 →</button></p>`;
  } else if (type === 'photo') {
    const p = photos.find((x) => x.id === id);
    title = p.title;
    en = p.en;
    body = `${renderPhotoViewer(s, p)}<p>${p.desc}</p>
      <div class="dialog-grid">
        <div><small>观测设备</small>${p.instrument}</div>
        <div><small>参考距离</small>${p.distance}</div>
      </div>
      <p class="credit">Credit: ${p.credit}</p>
      <p><button class="local-source-link" data-action="article" data-value="image-reading">影像波段、颜色与科学解读 →</button></p>`;
  } else if (type === 'mystery') {
    const m = mysteries.find((x) => x.id === id);
    title = m.name;
    en = m.en;
    body = `<p><span class="status-chip">${m.status}</span></p>
      <p>${m.detail}</p>
      <div class="dialog-fact">
        <p>${m.fact}</p>
      </div>
      <p class="credit"><button
          class="local-source-link"
          data-action="article"
          data-value="theory-blackhole"
        >阅读宇宙科学专题 →</button></p>`;
  } else if (type === 'guide') {
    title = '准备好出发了吗？';
    en = 'A SMALL GUIDE TO A BIG UNIVERSE';
    body = `<p>从星空地图点击五颗主题星球，进入各自的内容世界；点击左上角标志可随时返回星空。支持鼠标、触屏和键盘操作。</p>
      <div class="guide-grid">
        <div>↔ 旋转星球<small>在宇宙画布的空白区域拖动；触屏横向拖动旋转，纵向滑动页面。</small></div>
        <div>＋ 拉近一点<small>所有页面均可用普通滚轮浏览；使用 Ctrl + 滚轮或 + / − 按钮调整距离；↺ 恢复默认视角。</small></div>
        <div>◉ 选择目的地<small>底部八大行星进入各自档案；侧边导航切换各探索章节。</small></div>
        <div>Ⅱ 慢下来<small>顶部按钮暂停动画。画布获得焦点后，方向键旋转，+ / − 缩放，空格暂停。</small></div>
      </div>
      <p class="science-note">模型尺寸、轨道与速度经过艺术化处理。行星有真实纹理；黑洞与白洞是视觉示意。尊重系统的减少动态效果设置。</p>`;
  } else if (type === 'sun') {
    title = '太阳：我们的恒星';
    en = 'THE SUN / A G-TYPE MAIN-SEQUENCE STAR';
    body =
      '<p>太阳是一颗约 46 亿岁的恒星，主要由氢和氦构成。它在核心进行核聚变，将氢转变为氦，释放维系太阳系的光和热。</p><div class="dialog-grid"><div><small>平均半径</small>约 696,000 km</div><div><small>表面温度</small>约 5,500°C</div><div><small>核心温度</small>约 1,500 万°C</div></div><p class="science-note">不要用肉眼或普通望远镜直接观察太阳，需要专用太阳滤镜及正确的观测方法。</p>';
  } else if (type === 'zodiac') {
    title = '星座、黄道与想象';
    en = 'ASTRONOMY & THE STORIES WE TELL';
    body =
      '<p>天文学把整个天空划分为 88 个星座区域。十二星座通常指传统占星划分的十二个黄道区间，两种划分并不完全相同；从现代星座边界看，太阳的视运动还会经过蛇夫座。</p><p>星座图案是地球视角下的投影。恒星的实际距离与运动各不相同，连线是人类帮助记忆天空的方式。</p><div class="dialog-fact"><p>可以欣赏星座神话与文化，但用出生星座推断人格或命运缺乏可靠的科学依据。</p></div>';
  } else {
    title = '致谢宇宙，也致谢探索者';
    en = 'SOURCES & CREDITS';
    body = `<p>视觉布局参考 <a href="https://www.cosmicbroth.com/" target="_blank" rel="noopener noreferrer">Cosmic Broth</a> 的沉浸式宇宙探索。本站界面、代码、故事与交互重新设计。</p>
      <p>行星资料：<a
          href="https://science.nasa.gov/solar-system/"
          target="_blank"
          rel="noopener noreferrer"
        >NASA Solar System</a>。宇宙理论：<a
          href="https://science.nasa.gov/universe/"
          target="_blank"
          rel="noopener noreferrer"
        >NASA Universe</a>。星座划分：<a
          href="https://iauarchive.eso.org/public/themes/constellations/"
          target="_blank"
          rel="noopener noreferrer"
        >国际天文学联合会</a>。</p>
      <p>行星纹理来自 <a
          href="https://github.com/jeromeetienne/threex.planets"
          target="_blank"
          rel="noopener noreferrer"
        >threex.planets</a> 素材目录，其原始来源为 <a href="https://planetpixelemporium.com/" target="_blank" rel="noopener noreferrer">Planet Pixel Emporium</a>；用于非商业课程展示。哈勃影像的完整署名见各图档案。</p>
      <p>三维渲染使用 Three.js（MIT）；Vue 版本使用 Vue 3（MIT）。运行所需依赖与影像均保存在项目内。</p>
      <p class="science-note">这是一段以科普与想象为目的的宇宙旅程。三维场景并非准确天体比例、实时星历或物理仿真。星际来信为原创虚构故事。</p>`;
  }
  if (type === 'sources')
    body = `<div class="source-directory"><p>图文专题可以直接在站内阅读，照片与正文均保存在项目内。</p>${[
      ['planet-earth', '行星观察'],
      ['solar-scale', '太阳系尺度'],
      ['atlas-clusters', '星座知识'],
      ['theory-blackhole', '宇宙理论'],
      ['image-reading', '影像解读'],
    ]
      .map(
        ([id, label]) =>
          `<button class="local-source-link" data-action="article" data-value="${id}">${label} →</button>`
      )
      .join(
        ''
      )}</div><details class="external-citations"><summary>原始资料、参考设计与许可证</summary>${body}</details>`;
  return `<section
      class="dialog ${type === 'photo' ? 'photo-dialog' : type === 'article' ? 'article-dialog' : ''}"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dialog-title"
      tabindex="-1"
    ><button class="dialog-close" data-action="close" aria-label="关闭弹窗">×</button><span class="eyebrow">SPACE PLUS / FIELD NOTES</span><h2 id="dialog-title">${title}</h2>
      <div class="dialog-en">${en}</div>${body}</section>`;
}
