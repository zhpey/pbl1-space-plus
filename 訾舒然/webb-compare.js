import { odysseyAsset } from '../js/odyssey-data.js';

const frames = [
  {
    image: 'cosmic-cliffs.jpg',
    width: 2000,
    height: 1158,
    alt: '暖色气体和尘埃构成起伏边缘，背景有蓝白色亮星',
    caption: 'NIRCam 近红外合成',
    source: 'https://esawebb.org/images/weic2205a/',
  },
  {
    alt: '同一星形成区域的尘埃边缘，可见不同颜色的星点',
    caption: 'NIRCam 与 MIRI 合成',
    source: 'https://esawebb.org/images/weic2205b/',
  },
];
const detailImages = ['cliffs-detail-nircam.webp', 'cliffs-detail-composite.webp'];
const cues = [
  {
    label: '尘埃脊线',
    x: 37,
    y: 35,
    description: '沿着圆环里的波浪形脊线看，恒星发出的辐射把云边塑成了这些起伏。',
  },
  {
    label: '云边亮结',
    x: 56,
    y: 68,
    description:
      '看看圆环里哪一段更亮，再顺着细丝找下去。加入中红外数据后，同一处尘埃边缘呈现出不同的层次。',
  },
  {
    label: '一颗亮星',
    x: 35,
    y: 23,
    description: '这颗星在两幅图里的位置相同。它周围不同的颜色来自红外滤镜的可见色映射。',
  },
];

let selectedCue = 0;
let view = 'original';
let split = 50;

function renderFrames() {
  const credits = frames.map(
    (frame) => `<a href="${frame.source}" target="_blank" rel="noopener">${frame.caption} ↗</a>`
  );
  if (view === 'original') {
    const frame = frames[0];
    return `<figure class="webb-panorama">
      <img src="${odysseyAsset(frame.image)}" alt="${frame.alt}" width="${frame.width}" height="${frame.height}" loading="lazy" decoding="async">
      <figcaption>
        <strong>宇宙悬崖</strong><span>船底座 · NGC 3324</span>
      </figcaption>
    </figure>
      <div class="webb-credits"><span>查看原图</span>${credits.join('')}</div>`;
  }
  const images = frames.map(
    (frame, i) =>
      `<img ${view === 'split' && i === 0 ? 'class="webb-overlay-top"' : ''} src="${odysseyAsset(detailImages[i])}" alt="${frame.caption}：${frame.alt}" width="1176" height="380" loading="lazy" decoding="async">`
  );
  const marker = '<span class="webb-marker" aria-hidden="true"></span>';
  if (view === 'split') {
    return `<figure class="webb-overlay">
      <div class="webb-frame" data-detail="true">${images[1]}${images[0]}<span class="webb-divider" aria-hidden="true"></span>${marker}</div>
      <figcaption>${credits[0]}${credits[1]}</figcaption>
    </figure>
      <label class="webb-slider">拖动分界线比较<input
        type="range"
        min="0"
        max="100"
        value="${split}"
        data-webb-split
        aria-label="分界线左侧近红外画面比例"
        aria-valuetext="${split}% 近红外"></label>`;
  }
  return images
    .map(
      (image, i) =>
        `<figure><div class="webb-frame" data-detail="true">${image}${marker}</div><figcaption>${credits[i]}</figcaption></figure>`
    )
    .join('');
}

const markerStyle = () =>
  `--webb-x:${cues[selectedCue].x}%;--webb-y:${cues[selectedCue].y}%;--webb-split:${split}%`;
const reading = () =>
  view === 'original'
    ? '明亮的脊线勾勒出气体和尘埃的边缘。选择一个细节，放大看星光照亮了哪里。'
    : cues[selectedCue].description;

export function renderWebbCompare() {
  return `<section class="pbl-instrument webb-comparison" id="webb-compare" aria-labelledby="webb-title">
    <header><div><span class="instrument-kicker">韦伯望远镜 · 影像特展</span><h2 id="webb-title">星光雕刻的悬崖</h2></div></header>
    <div class="webb-options webb-modes" role="group" aria-label="比较方式">
      ${[
        ['original', '星云全景'],
        ['aligned', '并排看细节'],
        ['split', '滑动对比'],
      ]
        .map(
          ([id, label]) =>
            `<button type="button" data-webb-view="${id}" aria-pressed="${view === id}" aria-controls="webb-frames">${label}</button>`
        )
        .join('')}
    </div>
    <div class="webb-frames" id="webb-frames" data-webb-mode="${view}" style="${markerStyle()}">${renderFrames()}</div>
    <div class="webb-options" role="group" aria-label="观察同一区域">${cues.map(({ label }, i) => `<button type="button" data-webb-cue="${i}" aria-pressed="${i === selectedCue}">${label}</button>`).join('')}</div>
    <p data-webb-reading aria-live="polite">${reading()}</p>
    <footer>影像署名 NASA / ESA / CSA / STScI。两幅图的颜色来自红外波段映射。对齐局部使用共同星点配准。</footer>
  </section>`;
}

export function bindWebbCompare() {
  function setView(section, next) {
    view = next;
    section
      .querySelectorAll('[data-webb-view]')
      .forEach((button) =>
        button.setAttribute('aria-pressed', String(button.dataset.webbView === view))
      );
    const gallery = section.querySelector('.webb-frames');
    gallery.dataset.webbMode = view;
    gallery.innerHTML = renderFrames();
  }
  document.addEventListener('input', (event) => {
    if (!event.target.matches('[data-webb-split]')) return;
    const slider = event.target;
    split = slider.valueAsNumber;
    slider.setAttribute('aria-valuetext', `${split}% 近红外`);
    slider.closest('.webb-frames').style.setProperty('--webb-split', `${split}%`);
  });
  document.addEventListener('click', (event) => {
    const section = event.target.closest('.webb-comparison');
    if (!section) return;
    const mode = event.target.closest('[data-webb-view]');
    const button = event.target.closest('[data-webb-cue]');
    if (!mode && !button) return;
    const gallery = section.querySelector('.webb-frames');
    if (mode && mode.dataset.webbView !== view) setView(section, mode.dataset.webbView);
    if (button) {
      selectedCue = Number(button.dataset.webbCue);
      if (view === 'original') setView(section, 'aligned');
      section
        .querySelectorAll('[data-webb-cue]')
        .forEach((option) => option.setAttribute('aria-pressed', String(option === button)));
    }
    gallery.style.cssText = markerStyle();
    section.querySelector('[data-webb-reading]').textContent = reading();
  });
}
