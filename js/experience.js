import { voyageChapters, scaleStops, readingTrails } from './experience-data.js';
import { waveBands, missionArchives } from './research-data.js';
import { assetRoot } from './assets.js';

const storageKey = 'space-plus-voyage-v1';
const openedQuestions = new Set();
let stamps = new Set(),
  storageAvailable = true;
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (Array.isArray(saved))
    stamps = new Set(saved.filter((id) => voyageChapters.some((c) => c.id === id)));
} catch {
  storageAvailable = false;
}
let selectedScale = 2,
  selectedArchive = 'change6',
  selectedBand = 'infrared';
const picture = (file) => `${assetRoot}research/${file}`;
const articleButton = (id, label) =>
  `<button data-action="article" data-value="${id}">${label}<span aria-hidden="true"> ↗</span></button>`;
function stampButton(c) {
  const done = stamps.has(c.id);
  return `<button class="voyage-discovery-button ${done ? 'is-stamped' : ''}" data-expedition="stamp" data-stamp="${c.id}" aria-pressed="${done}">${done ? '✓ 已记录发现' : '＋ 记录这一站'}</button>`;
}
function passport() {
  return `<div class="passport-summary"><span class="eyebrow">YOUR DISCOVERY LOG</span><h3>把好奇，留在旅途里。</h3>
      <p>展开每一站的提问，记下一次发现。${storageAvailable ? '记录仅保存在当前浏览器。' : '当前无法写入浏览器存储，记录仅保留在本次访问中。'}</p>
      <div class="passport-count"><strong>${stamps.size}<small> / 5</small></strong><span>站发现已记录</span></div>
      <ol>${voyageChapters.map((c) => `<li class="${stamps.has(c.id) ? 'is-stamped' : ''}"><button data-expedition="jump" data-target="chapter-${c.id}" aria-label="前往第${c.no}站：${c.world}"><span>${stamps.has(c.id) ? '✓' : c.no}</span>${c.world}</button></li>`).join('')}</ol>
      <p class="passport-status" role="status">${!storageAvailable ? '本次发现已记录；关闭页面后可能无法保留。' : stamps.size === 5 ? '五站相遇完成，接下来选择一条阅读路线继续出发。' : '不必一次走完，下一次回来，记录还在。'}</p>
    </div>`;
}
function lightTime(km) {
  const seconds = km / 299792.458;
  if (seconds < 60) return `${seconds.toFixed(2)} 秒`;
  if (seconds < 3600) return `${(seconds / 60).toFixed(2)} 分钟`;
  if (seconds < 86400) return `${(seconds / 3600).toFixed(2)} 小时`;
  if (seconds < 31557600) return `${(seconds / 86400).toFixed(1)} 天`;
  return `${(seconds / 31557600).toLocaleString('zh-CN', { maximumFractionDigits: 2 })} 年`;
}
function scaleResult() {
  const s = scaleStops[selectedScale];
  return `<span class="scale-kind">${s.kind}</span><h3>${s.name}</h3><strong class="scale-distance">${s.unit}</strong><div class="scale-comparisons"><div><small>光走过这段长度</small><b>${lightTime(s.km)}</b></div><div><small>相当于地球直径</small><b>${(s.km / 12742).toLocaleString('zh-CN', { maximumFractionDigits: 1 })} 倍</b></div></div><p>${s.note}</p>`;
}
function archiveView() {
  const m = missionArchives.find((m) => m.id === selectedArchive);
  return `<figure><img src="${picture(m.image)}" alt="${m.alt}" loading="lazy" width="1200" height="800"><figcaption>${m.type}<br><small>${m.credit}</small></figcaption></figure><div class="archive-copy"><span class="eyebrow">${m.en}</span><h3>${m.lead}</h3><p class="archive-date">${m.date}</p><p>${m.body}</p><ol>${m.steps.map(([title, body]) => `<li><b>${title}</b><span>${body}</span></li>`).join('')}</ol><details data-experience-question="archive-${m.id}" ${openedQuestions.has(`archive-${m.id}`) ? 'open' : ''}><summary>${m.question}</summary><p>${m.answer}</p></details><a class="experience-source" href="${m.url}" target="_blank" rel="noopener noreferrer">阅读国家航天局原始发布 ↗</a></div>`;
}
function bandView() {
  const b = waveBands.find((b) => b.id === selectedBand);
  return `<figure><img src="${picture(b.image)}" alt="${b.alt}" loading="lazy" width="1200" height="900"><figcaption>${b.instrument}<span>${b.bands}</span></figcaption></figure><div class="band-copy"><span class="eyebrow">PILLARS OF CREATION</span><h3>${b.question}</h3><p>${b.body}</p><div class="band-explanation"><span>读懂颜色</span><p>${b.color}</p></div><small>${b.date}</small><p class="band-credit">${b.credit}</p><a class="experience-source" href="${b.url}" target="_blank" rel="noopener noreferrer">查看观测与图像说明 ↗</a></div>`;
}

export function renderSpaceExperience() {
  return `
  <section
      id="voyage"
      class="voyage-story"
      data-voyage
      tabindex="-1"
      aria-labelledby="voyage-title"
    >
    <header class="experience-heading">
        <div><span class="eyebrow">A JOURNEY IN FIVE QUESTIONS</span><h2 id="voyage-title">五站之间，重新认识宇宙。</h2>
        </div>
        <p>向下滚动，让星球带路。<br>从生命的家园，到光里的秘密。</p>
      </header>
    <div class="voyage-layout">
        <aside class="voyage-visual" aria-hidden="true">
          <div class="voyage-viewport" data-voyage-visual>
            <div class="voyage-crosshair crosshair-a">
            </div>
            <div class="voyage-crosshair crosshair-b">
            </div>
            <div class="voyage-orbit">
            </div><span class="voyage-coordinates">SPACE +<br>FIELD NOTES / 01—05</span><div class="voyage-planet-captions">${voyageChapters.map((c, i) => `<span data-planet-caption="${i}">${c.planet}<small>CHAPTER ${c.no} / ${c.world}</small></span>`).join('')}</div><span class="voyage-art-note">主题星球 · 非等比例模型</span></div>
          <div class="voyage-track"><i></i></div>
        </aside>
    <div class="voyage-steps">${voyageChapters.map((c, i) => `<article id="chapter-${c.id}" class="chapter-step ${i === 0 ? 'is-current' : ''}" data-chapter="${i}" style="--chapter-color:${c.color}"><div class="chapter-copy"><span class="chapter-index">${c.no}<i></i><span>${c.en}</span></span><h3>${c.title}</h3><p class="chapter-lead">${c.lead}</p><p>${c.body}</p><dl>${c.facts.map(([n, label]) => `<div><dt>${n}</dt><dd>${label}</dd></div>`).join('')}</dl><details data-experience-question="chapter-${c.id}" ${openedQuestions.has(`chapter-${c.id}`) ? 'open' : ''}><summary>${c.question}<span aria-hidden="true">＋</span></summary><p>${c.answer}</p></details><p class="chapter-prompt">${c.prompt}</p><div class="chapter-actions">${articleButton(c.article, c.reading)}${stampButton(c)}</div><a class="chapter-world-link" href="#${c.route}">进入${c.world}世界 <span aria-hidden="true">↗</span></a></div></article>`).join('')}</div>
      </div>
  </section>
  <section
      id="scale-lab"
      class="scale-lab experience-section"
      aria-labelledby="scale-title"
    >
      <header class="experience-heading">
        <div><span class="eyebrow">01 / THE SCALE OF EVERYTHING</span><h2 id="scale-title">把“很远”，变成可以理解的距离。</h2>
        </div>
        <p>拖动刻度，走过六种尺度。<br>每一格，都是一次视野的展开。</p>
      </header>
      <div class="scale-layout">
        <div class="scale-instrument">
          <div class="scale-rings" aria-hidden="true"><i></i><i></i><i></i><i></i><span class="scale-sun"></span><span class="scale-orbit-dot"></span></div>
          <div class="scale-exponent" aria-hidden="true">10<sup data-scale-power>${Math.log10(scaleStops[selectedScale].km).toFixed(1)}</sup><small>千米量级</small></div>
          <div class="scale-controls"><label for="cosmic-scale">选择一个距离尺度</label><input
              id="cosmic-scale"
              type="range"
              min="0"
              max="5"
              step="1"
              value="${selectedScale}"
              aria-valuetext="${scaleStops[selectedScale].name}"
            ><div class="scale-stop-labels">${scaleStops.map((s, i) => `<button data-expedition="scale" data-index="${i}" aria-pressed="${selectedScale === i}">${s.name.split(' → ').pop()}</button>`).join('')}</div>
          </div>
        </div>
        <div class="scale-result" data-scale-result aria-live="polite">${scaleResult()}</div>
      </div>
      <p class="experience-footnote">刻度位置按六个知识节点排列；中央数量级按千米的十进对数计算。光行时 = 长度 ÷ 299,792.458 km/s。数值为教学近似，并非实时天体位置。</p>
    </section>
  <section class="mission-archive experience-section" aria-labelledby="archive-title">
      <header class="experience-heading">
        <div><span class="eyebrow">02 / MESSAGES FROM AFAR</span><h2 id="archive-title">远方，已经寄来回信。</h2>
        </div>
        <p>三次任务，三种看见世界的方法。<br>从原始发布中，寻找照片背后的工程。</p>
      </header>
      <div class="experience-tabs" role="group" aria-label="选择任务档案">${missionArchives.map((m) => `<button data-expedition="archive" data-id="${m.id}" aria-pressed="${m.id === selectedArchive}"><span>${m.number}</span>${m.name}<small>${m.date.slice(0, 4)}</small></button>`).join('')}</div>
      <div class="archive-view" data-archive-view>${archiveView()}</div>
      <p class="experience-footnote">历史任务影像档案；日期对应拍摄或发布时点，页面不展示实时遥测。</p>
    </section>
  <section class="light-gallery experience-section" aria-labelledby="light-title">
      <header class="experience-heading">
        <div><span class="eyebrow">03 / ONE NEBULA, DIFFERENT STORIES</span><h2 id="light-title">同一片星云，不止一种看见。</h2>
        </div>
        <p>切换观测，让熟悉的轮廓重新显现。<br>图像里的颜色，是信息的另一种语言。</p>
      </header>
      <div class="experience-tabs" role="group" aria-label="选择创生之柱观测影像">${waveBands.map((b) => `<button data-expedition="band" data-id="${b.id}" aria-pressed="${b.id === selectedBand}">${b.name}<small>${b.instrument}</small></button>`).join('')}</div>
      <div class="band-view" data-band-view>${bandView()}</div>
      <p class="experience-footnote">两幅影像来自不同仪器、波段和观测日期，视野与分辨率不同，不作为严格配准的前后对照。</p>
    </section>
  <section class="voyage-passport experience-section" aria-labelledby="trails-title">
      <div data-passport>${passport()}</div>
      <div class="reading-trails"><span class="eyebrow">KEEP YOUR CURIOSITY ALIVE</span><h2 id="trails-title">接下来，让好奇心选路。</h2>
        <p>不用先懂天文学。选一个问题，从一篇文章开始。</p>${readingTrails.map((trail, i) => `<article><span class="trail-no">0${i + 1}</span><div><small>${trail.tag}</small><h3>${trail.name}</h3><p>${trail.intro}</p><ol>${trail.articles.map(([id, title]) => `<li>${articleButton(id, title)}</li>`).join('')}</ol></div></article>`).join('')}</div>
    </section>`;
}

export function setupSpaceExperience() {
  document.addEventListener(
    'toggle',
    (event) => {
      const key = event.target.dataset?.experienceQuestion;
      if (key) {
        event.target.open ? openedQuestions.add(key) : openedQuestions.delete(key);
        scheduleClip();
      }
    },
    true
  );
  let clipFrame = 0;
  function clipMobileCopy() {
    clipFrame = 0;
    const visual = document.querySelector('[data-voyage-visual]');
    if (!visual) return;
    const mobile = innerWidth <= 760,
      edge = visual.getBoundingClientRect().bottom + 24;
    document.querySelectorAll('.chapter-copy').forEach((copy) => {
      const r = copy.getBoundingClientRect();
      copy.style.setProperty(
        '--chapter-clip',
        mobile ? `${Math.min(r.height, Math.max(0, edge - r.top))}px` : '0px'
      );
    });
  }
  function scheduleClip() {
    if (!clipFrame) clipFrame = requestAnimationFrame(clipMobileCopy);
  }
  addEventListener('scroll', scheduleClip, { passive: true });
  addEventListener('resize', scheduleClip, { passive: true });
  function setScale(index) {
    selectedScale = Math.max(0, Math.min(5, Number(index) || 0));
    const input = document.querySelector('#cosmic-scale');
    if (!input) return;
    input.value = String(selectedScale);
    input.setAttribute('aria-valuetext', scaleStops[selectedScale].name);
    document.querySelector('[data-scale-result]').innerHTML = scaleResult();
    document.querySelector('[data-scale-power]').textContent = Math.log10(
      scaleStops[selectedScale].km
    ).toFixed(1);
    document
      .querySelectorAll('[data-expedition="scale"]')
      .forEach((b) =>
        b.setAttribute('aria-pressed', String(Number(b.dataset.index) === selectedScale))
      );
    document
      .querySelector('.scale-instrument')
      .style.setProperty('--scale-step', selectedScale / 5);
  }
  document.addEventListener('input', (event) => {
    if (event.target.id === 'cosmic-scale') setScale(event.target.value);
  });
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-expedition]');
    if (!button) return;
    const action = button.dataset.expedition;
    if (action === 'jump') {
      event.preventDefault();
      const target = document.getElementById(button.dataset.target);
      if (target) {
        target.scrollIntoView({
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
          block: 'start',
        });
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    }
    if (action === 'stamp') {
      const c = voyageChapters.find((c) => c.id === button.dataset.stamp);
      if (!c) return;
      stamps.has(c.id) ? stamps.delete(c.id) : stamps.add(c.id);
      try {
        localStorage.setItem(storageKey, JSON.stringify([...stamps]));
        storageAvailable = true;
      } catch {
        storageAvailable = false;
      }
      button.outerHTML = stampButton(c);
      document.querySelector(`[data-stamp="${c.id}"]`)?.focus({ preventScroll: true });
      const log = document.querySelector('[data-passport]');
      if (log) log.innerHTML = passport();
    }
    if (action === 'scale') setScale(button.dataset.index);
    if (action === 'archive') {
      if (!missionArchives.some((m) => m.id === button.dataset.id)) return;
      selectedArchive = button.dataset.id;
      document.querySelector('[data-archive-view]').innerHTML = archiveView();
      document
        .querySelectorAll('[data-expedition="archive"]')
        .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === selectedArchive)));
    }
    if (action === 'band') {
      if (!waveBands.some((b) => b.id === button.dataset.id)) return;
      selectedBand = button.dataset.id;
      document.querySelector('[data-band-view]').innerHTML = bandView();
      document
        .querySelectorAll('[data-expedition="band"]')
        .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === selectedBand)));
    }
  });
  return {
    afterRender() {
      if (document.querySelector('#cosmic-scale')) setScale(selectedScale);
      scheduleClip();
    },
  };
}
