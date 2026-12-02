import { odysseyAsset } from './odyssey-data.js';
const IMAGE_KEY = 'space-plus-image-light';
const lightStages = [
  {
    name: '探测',
    tag: '01 / PHOTON COUNTS',
    title: '探测器先记录光子。',
    text: '原始探测帧是明暗数据。红外光超出了人眼的可见范围，传感器替我们接住它。',
    caption: '光子计数概念示意 · 非实际探测数据',
  },
  {
    name: '分波段',
    tag: '02 / FILTERS',
    title: '不同滤镜，留下不同线索。',
    text: '每个滤镜让一段波长通过。比较多个波段，研究者可以分辨尘埃、气体与恒星。',
    caption: '滤镜通带概念示意 · 曲线不代表具体仪器响应',
  },
  {
    name: '合成',
    tag: '03 / COLOUR MAPPING',
    title: '把不可见的光，译成颜色。',
    text: '将不同红外波段映射到可见颜色，构成可阅读的影像。这不是肉眼站在现场所见的颜色。',
    caption: '韦伯 NIRCam · NGC 3324 · NASA / ESA / CSA / STScI',
  },
];
let lightStage = 2;
const missions = [
  {
    year: '1969',
    name: '阿波罗 11 号',
    place: '月球 · 首次载人登月',
    note: '人类第一次把脚印留在另一个世界。月球岩石也随任务返回地球。',
    x: 105,
    y: 155,
    url: 'https://www.nasa.gov/mission/apollo-11/',
    article: 'silent-moon',
  },
  {
    year: '1977',
    name: '旅行者 1 号',
    place: '从巨行星，到星际空间',
    note: '1977 年发射，2012 年穿过日球层顶。它的旅程仍在提醒我们，太阳系远比行星轨道更辽阔。',
    x: 375,
    y: 55,
    url: 'https://science.nasa.gov/mission/voyager/voyager-1/',
    article: 'beyond-neptune',
  },
  {
    year: '1997',
    name: '卡西尼号',
    place: '环绕土星的十三年',
    note: '1997 年发射，2004 年进入土星轨道。2017 年任务结束，留下土星环、卫星与冰下海洋的线索。',
    x: 265,
    y: 120,
    url: 'https://science.nasa.gov/mission/cassini/',
    article: 'saturn-rings',
  },
  {
    year: '2006',
    name: '新视野号',
    place: '2015 年 · 飞掠冥王星',
    note: '经过九年多的航行，冥王星从模糊光点变成有山脉、冰原与地质故事的世界。',
    x: 335,
    y: 85,
    url: 'https://science.nasa.gov/mission/new-horizons/',
    article: 'beyond-neptune',
  },
  {
    year: '2021',
    name: '韦伯空间望远镜',
    place: '日地 L2 附近 · 红外观测',
    note: '2021 年发射。它在日地 L2 点附近运行，利用红外光研究早期星系、恒星形成和系外行星大气。',
    x: 145,
    y: 145,
    url: 'https://science.nasa.gov/mission/webb/',
    article: 'stellar-nursery',
  },
];
let missionIndex = 1;
export const signalTargets = [
  { name: '月球', km: 384400, note: '地月平均距离' },
  { name: '太阳', km: 149597870.7, note: '1 天文单位' },
  { name: '火星', km: 225000000, note: '约数示例 · 地火距离随轨道变化' },
  { name: '海王星轨道', km: 4500000000, note: '约 30 天文单位 · 从太阳出发' },
];
let signalIndex = 0;
let pendingSection = null;
const fieldGuides = {
  explore: [
    '01 / PLANETARY FIELDWORK',
    '世界，不只有表面。',
    '读行星，也读它的大气、海洋和地质。',
    'exp-signal',
    '测一次行星通信延迟',
  ],
  solar: [
    '02 / SOLAR EXPEDITION',
    '把距离，变成等待。',
    '从太阳到地球的光，已经走过约八分钟。',
    'exp-signal',
    '打开光行时仪器',
  ],
  atlas: [
    '03 / SKY FIELDWORK',
    '连线之外，仍有纵深。',
    '星座是地球视角的投影，恒星未必彼此相邻。',
    'exp-missions',
    '回看人类探索足迹',
  ],
  unknown: [
    '04 / COSMIC QUESTIONS',
    '先问证据，再问答案。',
    '区分观测事实、科学模型与尚待验证的假说。',
    'exp-light-lab',
    '看看观测影像如何形成',
  ],
  observatory: [
    '05 / READING THE INVISIBLE',
    '每一种颜色，都有来处。',
    '红外波段的映射，让不可见的光成为可读的影像。',
    'exp-light-lab',
    '亲手切换影像形成阶段',
  ],
  story: [
    '06 / LETTERS FROM AFAR',
    '等一封信，穿过星空。',
    '故事可以想象，光速给通信留下真实的等待。',
    'exp-signal',
    '测量这封信的旅程',
  ],
};
export function renderFieldGuide(route) {
  const g = fieldGuides[route];
  if (!g) return '';
  return `<aside class="exp-field-guide"><svg viewBox="0 0 110 80" fill="none" aria-hidden="true">
        <ellipse
          cx="55"
          cy="40"
          rx="46"
          ry="17"
          transform="rotate(-28 55 40)"
          stroke="#a4c5df55"
        />
        <circle cx="55" cy="40" r="23" stroke="#a4c5df77"/>
        <path d="M55 8V18M55 62V72M23 40H33M77 40H87" stroke="#a4c5df66"/>
        <circle cx="91" cy="18" r="3" fill="#d2b58b"/></svg><div><span class="od-eyebrow">${g[0]}</span><h2>${g[1]}</h2>
        <p>${g[2]}</p>
      </div><button data-exp-section="${g[3]}">${g[4]} ↗</button></aside>`;
}
export function lightDelay(km) {
  return km / 299792.458;
}
function delayText(seconds) {
  if (seconds < 60) return seconds.toFixed(2) + ' 秒';
  if (seconds < 3600) return Math.floor(seconds / 60) + ' 分 ' + Math.round(seconds % 60) + ' 秒';
  const hours = Math.floor(seconds / 3600),
    minutes = Math.floor((seconds % 3600) / 60),
    rest = Math.round(seconds % 60);
  return `${hours} 小时 ${minutes} 分${rest ? ' ' + rest + ' 秒' : ''}`;
}
function signalReading() {
  const t = signalTargets[signalIndex],
    s = lightDelay(t.km);
  return `<div><small>单程光行时</small><b>${delayText(s)}</b></div><div><small>往返信号延迟</small><b>${delayText(s * 2)}</b></div><p>${t.km.toLocaleString('zh-CN')} km · ${t.note}<br>以真空光速计算；不含设备处理时间。</p>`;
}
export function renderSignalDesk() {
  return `<section id="exp-signal" class="od-section exp-signal">
      <div class="exp-signal-title"><span class="od-eyebrow">INSTRUMENT 02 / THE SPEED OF A MESSAGE</span><h2>对宇宙说一句“你好”。</h2>
        <p>即使以光速，也需要等待。</p>
        <nav aria-label="选择信号距离">${signalTargets.map((t, i) => `<button data-exp-signal="${i}" aria-pressed="${i === signalIndex}">${t.name}</button>`).join('')}</nav>
      </div>
      <div class="exp-signal-screen">
        <div class="exp-signal-path" aria-hidden="true"><span>发信端</span><i><b></b></i><span data-exp-signal-end>${signalTargets[signalIndex].name}</span></div>
        <div data-exp-signal-reading aria-live="polite">${signalReading()}</div><small class="exp-signal-foot">光点仅表示传输方向，动画时间与空间长度均经过压缩。</small></div>
    </section>`;
}
function missionReading() {
  const m = missions[missionIndex];
  return `<span class="od-eyebrow">LAUNCHED ${m.year} / ${m.place}</span><h3>${m.name}</h3><p>${m.note}</p><a href="${m.url}" target="_blank" rel="noopener noreferrer">NASA 任务档案 ↗</a>`;
}
export function renderMissionTrail() {
  const m = missions[missionIndex];
  return `<section id="exp-missions" class="od-section exp-missions">
      <header class="od-section-heading">
        <div><span class="od-eyebrow">HUMAN FOOTPRINTS / 1969—2021</span><h2>远方，是一步步抵达的。</h2>
        </div>
        <p>五次真实探索，各自打开一扇门。<br>选择发射年份，回看这段旅程。</p>
      </header>
      <nav class="exp-year-rail" aria-label="选择航天任务">${missions.map((m, i) => `<button data-exp-mission="${i}" aria-pressed="${i === missionIndex}"><b>${m.year}</b><span>${m.name}</span><i></i></button>`).join('')}</nav>
      <div class="exp-mission-detail"><svg viewBox="0 0 450 240" role="img" aria-label="任务方向示意，距离不按比例">
          <defs>
            <radialGradient id="exp-sun">
              <stop stop-color="#ffedc8"/>
              <stop offset="1" stop-color="#dd936b"/></radialGradient></defs>${[40, 80, 125, 175].map((r) => `<ellipse cx="70" cy="174" rx="${r * 1.8}" ry="${r * 0.65}" fill="none" stroke="#a7bdd31c" transform="rotate(-20 70 174)"/>`).join('')}<circle cx="70" cy="174" r="12" fill="url(#exp-sun)"/>
          <circle cx="105" cy="155" r="4" fill="#9bc5e8"/>
          <path
            data-exp-trajectory
            d="M105 155Q190 35 ${m.x} ${m.y}"
            fill="none"
            stroke="#cfba98"
            stroke-dasharray="4 5"
          />
          <g data-exp-probe transform="translate(${m.x} ${m.y})">
            <circle r="5" fill="#d1e5f4"/>
            <circle r="13" fill="none" stroke="#d1e5f455"/></g>
          <text x="24" y="225" fill="#8ca0b9" font-size="8">任务方向示意 · 非轨道计算 / 非等比例</text></svg><div class="exp-instrument-copy" data-exp-mission-reading aria-live="polite">${missionReading()}</div>
      </div>
    </section>`;
}
function lightReading() {
  const s = lightStages[lightStage];
  return `<span class="od-eyebrow">${s.tag}</span><h3>${s.title}</h3><p>${s.text}</p>`;
}
export function renderLightLab() {
  return `<section id="exp-light-lab" class="od-section exp-lab">
      <header class="od-section-heading">
        <div><span class="od-eyebrow">INSTRUMENT 01 / READING LIGHT</span><h2>星空，如何成为一张照片。</h2>
        </div>
        <p>亲手切换一次影像形成的过程。<br>颜色，也是认识宇宙的一种语言。</p>
      </header>
      <div class="exp-lab-layout">
        <figure class="exp-light-figure" data-exp-light-stage="${lightStage}"><img src="${odysseyAsset('cosmic-cliffs.jpg')}" alt="韦伯望远镜的宇宙悬崖近红外合成影像" loading="lazy" width="1800" height="1042"><svg class="exp-detector" viewBox="0 0 480 280" role="img" aria-label="明暗探测数据示意">
            <defs>
              <radialGradient id="exp-count">
                <stop stop-color="#e6eaf3"/>
                <stop offset="1" stop-color="#151c29"/></radialGradient>
              <pattern id="exp-pixels" width="12" height="12" patternUnits="userSpaceOnUse">
                <path d="M0 0H12V12H0Z" fill="none" stroke="#050a1266"/></pattern></defs>
            <rect width="480" height="280" fill="#0a101b"/>
            <ellipse
              cx="235"
              cy="150"
              rx="180"
              ry="75"
              fill="url(#exp-count)"
              transform="rotate(-19 235 150)"
            />
            <rect width="480" height="280" fill="url(#exp-pixels)"/>${[
    [100, 62],
    [325, 55],
    [340, 196],
    [150, 218],
    [240, 120],
  ]
    .map(
      ([x, y]) =>
        `<circle cx="${x}" cy="${y}" r="3" fill="#fff"/><path d="M${x - 10} ${y}h20m-10-10v20" stroke="#fff8"/>`
    )
    .join(
      ''
    )}</svg><svg class="exp-bands" viewBox="0 0 480 280" role="img" aria-label="三个红外滤镜通带概念曲线">
            <path d="M45 220H445M45 220V40" stroke="#b5c7db66" fill="none"/>${[
    [100, '#9cb8ef'],
    [240, '#aad4c3'],
    [370, '#e8b68b'],
  ]
    .map(
      ([x, c]) =>
        `<path d="M${x - 45} 219C${x - 22} 219 ${x - 33} 70 ${x} 70S${x + 22} 219 ${x + 45} 219" fill="${c}22" stroke="${c}" stroke-width="2"/>`
    )
    .join(
      ''
    )}<text x="45" y="249" fill="#a8b9cd" font-size="11">短波 ← 波长 → 长波 · 非等比例</text></svg><figcaption data-exp-light-caption>${lightStages[lightStage].caption}</figcaption>
        </figure>
        <div class="exp-instrument-copy">
          <nav aria-label="影像形成阶段">${lightStages.map((s, i) => `<button data-exp-stage="${i}" aria-pressed="${i === lightStage}"><small>0${i + 1}</small>${s.name}</button>`).join('')}</nav>
          <div data-exp-light-reading aria-live="polite">${lightReading()}</div><a
            href="https://esawebb.org/about/general/image-processing/"
            target="_blank"
            rel="noopener noreferrer"
          >阅读 ESA/Webb 影像处理说明 ↗</a></div>
      </div>
    </section>`;
}
let imageLight = 0.86;
try {
  const value = Number(localStorage.getItem(IMAGE_KEY));
  if (value >= 0.6 && value <= 1.1) imageLight = value;
} catch {}
export function renderImageControls() {
  return `<details class="interface-view-settings">
      <summary><span>影像观看设置</span><small>亮度可按屏幕调整</small><i aria-hidden="true">＋</i></summary>
      <div class="exp-image-controls"><label for="exp-image-light">影像亮度 <output data-exp-light-value>${Math.round(imageLight * 100)}%</output></label><input
          id="exp-image-light"
          data-exp-light
          type="range"
          min="60"
          max="110"
          step="1"
          value="${Math.round(imageLight * 100)}"
          aria-label="天文照片显示亮度"
        ><button
          type="button"
          data-exp-light-reset
          aria-label="&#24674;&#22797;&#40664;&#35748;&#24433;&#20687;&#20142;&#24230;"
        >还原</button><small>仅调整展示，不改变原始影像</small></div>
    </details>`;
}

export function setupExpedition() {
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-exp-section]');
    if (!b) return;
    pendingSection = b.dataset.expSection;
    location.hash = 'universe';
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-exp-signal]');
    if (!b) return;
    signalIndex = Number(b.dataset.expSignal);
    document.querySelector('[data-exp-signal-reading]').innerHTML = signalReading();
    document.querySelector('[data-exp-signal-end]').textContent = signalTargets[signalIndex].name;
    document
      .querySelectorAll('[data-exp-signal]')
      .forEach((n) => n.setAttribute('aria-pressed', String(n === b)));
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-exp-mission]');
    if (!b) return;
    missionIndex = Number(b.dataset.expMission);
    const m = missions[missionIndex];
    document.querySelector('[data-exp-mission-reading]').innerHTML = missionReading();
    document
      .querySelector('[data-exp-probe]')
      .setAttribute('transform', `translate(${m.x} ${m.y})`);
    document
      .querySelector('[data-exp-trajectory]')
      .setAttribute('d', `M105 155Q190 35 ${m.x} ${m.y}`);
    document
      .querySelectorAll('[data-exp-mission]')
      .forEach((n) => n.setAttribute('aria-pressed', String(n === b)));
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-exp-stage]');
    if (!b) return;
    lightStage = Number(b.dataset.expStage);
    document.querySelector('.exp-light-figure').dataset.expLightStage = String(lightStage);
    document.querySelector('[data-exp-light-reading]').innerHTML = lightReading();
    document.querySelector('[data-exp-light-caption]').textContent =
      lightStages[lightStage].caption;
    document
      .querySelectorAll('[data-exp-stage]')
      .forEach((n) => n.setAttribute('aria-pressed', String(n === b)));
  });
  const reflectLight = () => {
    document.documentElement.style.setProperty('--exp-image-light', String(imageLight));
    document
      .querySelectorAll('[data-exp-light]')
      .forEach((e) => (e.value = Math.round(imageLight * 100)));
    document
      .querySelectorAll('[data-exp-light-value]')
      .forEach((e) => (e.textContent = Math.round(imageLight * 100) + '%'));
  };
  function saveLight() {
    try {
      localStorage.setItem(IMAGE_KEY, String(imageLight));
    } catch {}
    reflectLight();
  }
  document.addEventListener('input', (e) => {
    if (e.target.matches('[data-exp-light]')) {
      imageLight = Number(e.target.value) / 100;
      saveLight();
    }
  });
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-exp-light-reset]')) {
      imageLight = 0.86;
      saveLight();
    }
  });
  return {
    afterRender() {
      document.body.dataset.expedition = 'true';
      reflectLight();
      if (pendingSection && document.body.dataset.route === 'universe') {
        const id = pendingSection;
        pendingSection = null;
        requestAnimationFrame(() =>
          document.getElementById(id)?.scrollIntoView({ block: 'start', behavior: 'instant' })
        );
      }
    },
  };
}
