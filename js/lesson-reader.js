import { lessonCollections } from './lesson-data.js';
import { sources } from './lesson-sources.js';
import { assetRoot, photoRoot } from './assets.js';
import { imageCredits, odysseyAsset } from './odyssey-data.js';
import { photos, routes } from './data.js';
import { renderReadingDetails } from './reading-details.js';
import { lessonExperiments } from './lesson-experiments.js';

const siteRoot = new URL('..', assetRoot);
const savedViews = new Map();
const sharedLesson = new URLSearchParams(location.search).get('lesson');
const introFigures = {
  'jupiter-bands': ['jupiter.jpg', '木星的大气条纹与旋涡增强色影像'],
  'saturn-rings': ['saturn.jpg', '卡西尼号观测图中，土星环横过土星盘面'],
  'europa-ocean': ['europa.jpg', '木卫二的冰面有多条交错的深浅色纹路'],
  'moon-phases': ['moon.jpg', '阿波罗 8 号拍摄的月面与地出景象'],
  lagrange: ['webb.jpg', '显示韦伯的分段主镜与遮阳板的概念图'],
  horizon: ['blackhole.jpg', '黑洞周围发光物质被引力弯曲后的艺术示意'],
  shadow: ['m87-eht.jpg', '2019 年发布的 M87* 射电观测重建图，亮环下部更亮，中央较暗'],
  'pillars-bands': ['nebula.jpg', '韦伯近红外图像中的创生之柱'],
  'cliffs-front': ['cosmic-cliffs.jpg', '韦伯近红外图中的云缘和恒星'],
  'pale-dot': ['pale-blue-dot.jpg', '旅行者 1 号图像里，光带中的一颗小点是地球'],
};
const galleryFigures = {
  'deep-field': 'deepfield',
  'crab-spectrum': 'crab',
  'andromeda-mosaic': 'galaxy',
};
const sectionLabels = {
  explore: ['现象', '如何探测', '继续推理'],
  solar: ['基本原理', '计算与任务', '使用条件'],
  atlas: ['先找什么', '怎么核对', '记录要点'],
  unknown: ['物理机制', '观测依据', '解释的边界'],
  observatory: ['首先留意', '观测与处理', '如何核查'],
};
const readingStyles = {
  explore: '行星地质手记',
  solar: '深空任务控制',
  atlas: '夜空观测札记',
  unknown: '宇宙证据档案',
  observatory: '深空暗房记录',
};
const instrumentFeedback = {
  '[data-voyager-step]': '[data-mission-reading]',
  '[data-finder-option], [data-finder-reset]': '[data-finder-result]',
  '[data-evidence]': '[data-evidence-reading]',
  '[data-webb-view], [data-webb-cue]': '[data-webb-reading]',
};
const external = 'target="_blank" rel="noopener noreferrer"';
const escape = (text) =>
  String(text).replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]
  );

export function lessonUrl(route, id) {
  const url = new URL(lessonCollections[route].directory + '/', siteRoot);
  url.searchParams.set('lesson', id);
  return url.href;
}

function renderFigure(id) {
  const image = introFigures[id];
  const photo = photos.find((item) => item.id === galleryFigures[id]);
  if (!image && !photo) return '';
  const [url, alt, credit, original] = image
    ? [odysseyAsset(image[0]), image[1], ...imageCredits[image[0]]]
    : [new URL(photo.image, photoRoot).href, photo.title + '观测影像', photo.credit, photo.url];
  return `<figure class="lesson-image"><img src="${escape(url)}" alt="${escape(alt)}" loading="lazy" decoding="async"><figcaption>${escape(alt)}。<a href="${escape(original)}" ${external}>${escape(credit)} ↗</a></figcaption></figure>`;
}

function renderArticle(route, lesson) {
  const [sourceName, sourceUrl] = sources[lesson.source];
  const related = routes.find((item) => item.id === lesson.related.split('/')[0]);
  const guide = lessonCollections[route].guide;
  const stop = guide.findIndex(([id]) => id === lesson.id);
  return `<article class="lesson-paper" aria-labelledby="lesson-title">
    <div class="lesson-paper-masthead">${readingStyles[route]}</div>
    <span class="lesson-paper-group">${escape(lesson.group)}</span>
    <h3 id="lesson-title" tabindex="-1">${escape(lesson.title)}</h3>
    ${renderFigure(lesson.id)}
    ${lesson.paragraphs.map((text, index) => `<section class="lesson-paragraph"><h4>${sectionLabels[route][index]}</h4><p>${escape(text)}</p></section>`).join('')}
    ${lesson.table ? renderTable(lesson.table) : ''}
    ${lessonExperiments[lesson.id] ? renderExperiment(lesson.id, lessonExperiments[lesson.id]) : ''}
    <div class="lesson-exercise"><h4>试着回答</h4><p>${escape(lesson.question)}</p>${renderReadingDetails(`lesson-${lesson.id}`, '查看解析', `<p>${escape(lesson.answer)}</p>`)}</div>
    <div class="lesson-paper-links" aria-label="资料与延伸阅读"><a href="${escape(sourceUrl)}" ${external}>${escape(sourceName)} ↗</a><a href="#${escape(lesson.related)}" data-lesson-scene>回到场景 · ${escape(related.name)} ↑</a><a href="${escape(lessonUrl(route, lesson.id))}">此篇的直达链接 ↗</a></div>
    ${
      stop < 0
        ? ''
        : `<nav class="lesson-guide-turn" aria-label="导览前后篇">
      ${renderGuideTurn(guide[stop - 1], '上一篇')}
      ${renderGuideTurn(guide[stop + 1], '下一篇')}
    </nav>`
    }
  </article>`;
}

function renderGuideTurn(lesson, label) {
  if (!lesson) return '';
  const [id, title] = lesson;
  return `<button type="button" data-open-lesson="${id}"><span>${label}</span><strong>${escape(title)}</strong></button>`;
}

function renderTable([caption, headers, rows]) {
  return `<table class="lesson-data-table">
    <caption>${escape(caption)}</caption>
    <thead><tr>${headers.map((header) => `<th scope="col">${escape(header)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(([label, ...values]) => `<tr><th scope="row">${escape(label)}</th>${values.map((value) => `<td>${escape(value)}</td>`).join('')}</tr>`).join('')}</tbody>
  </table>`;
}

const experimentNumber = new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 2 });

function readout(value, unit) {
  return [experimentNumber.format(value), unit].filter(Boolean).join(' ');
}

function renderExperiment(id, experiment) {
  const result = experiment.compute(experiment.initial);
  return `<section class="lesson-experiment" data-lesson-experiment="${id}" aria-labelledby="experiment-title-${id}">
    <h4 id="experiment-title-${id}">动手计算</h4>
    <p>${escape(experiment.assumption)}</p>
    <label for="lesson-input-${id}">
      <span>${escape(experiment.label)}</span>
      <span data-experiment-value>${escape(readout(experiment.initial, experiment.unit))}</span>
    </label>
    <input id="lesson-input-${id}" type="range" min="${experiment.min}" max="${experiment.max}"
      step="${experiment.step}" value="${experiment.initial}"
      aria-valuetext="${escape(readout(experiment.initial, experiment.unit))}" data-experiment-input>
    <div class="lesson-experiment-result">
      <span>${escape(experiment.result)}</span>
      <output for="lesson-input-${id}">${escape(readout(result, experiment.resultUnit))}</output>
    </div>
    <progress max="${experiment.maxResult}" value="${result}" aria-hidden="true"></progress>
    ${experiment.detail ? `<p data-experiment-detail>${escape(experiment.detail(experiment.initial))}</p>` : ''}
  </section>`;
}

function updateList(section, collection, view) {
  const query = view.query.trim().toLocaleLowerCase();
  let visible = 0;
  for (const row of section.querySelectorAll('[data-lesson-row]')) {
    const lesson = collection.entries[Number(row.dataset.lessonRow)];
    const match =
      (!view.group || lesson.group === view.group) &&
      [lesson.title, lesson.group, ...lesson.paragraphs, lesson.question]
        .join(' ')
        .toLocaleLowerCase()
        .includes(query);
    row.hidden = !match;
    visible += Number(match);
    const button = row.querySelector('button');
    if (lesson.id === view.id) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  }
  section.querySelector('[data-lesson-count]').textContent = visible
    ? `显示 ${visible} / ${collection.entries.length} 篇`
    : '没有符合条件的专题';
  for (const button of section.querySelectorAll('.lesson-guide button')) {
    if (button.dataset.openLesson === view.id) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  }
}

export function renderLessonCollection(route) {
  const collection = lessonCollections[route];
  if (!collection) return '';
  const view = savedViews.get(route) || {
    id:
      collection.entries.find((lesson) => lesson.id === sharedLesson)?.id ||
      collection.entries[0].id,
    query: '',
    group: '',
  };
  savedViews.set(route, view);
  const lesson = collection.entries.find((entry) => entry.id === view.id);
  const groups = [...new Set(collection.entries.map((entry) => entry.group))];
  const featured = collection.entries.find((entry) => entry.id === collection.featured);
  const inquiries = collection.entries.filter((entry) => entry.group === '数据探究');
  const firstExperiment = inquiries.find((entry) => lessonExperiments[entry.id]);
  return `<section
      id="science-lessons"
      class="lesson-room lesson-room--${route}"
      data-lesson-collection="${route}"
      style="--lesson-accent:${collection.accent}"
      aria-labelledby="lessons-heading"
    >
    <header class="lesson-heading">
        <div><span>${collection.name} · ${collection.entries.length} 篇专题</span><h2 id="lessons-heading" tabindex="-1">${collection.title}</h2>
        </div>
        <p>${collection.summary}</p>
      </header>
    <nav class="lesson-guide" aria-label="${collection.name}导览">
      <h3>三篇导览</h3>
      <ol>${collection.guide.map(([id, title]) => `<li><button type="button" data-open-lesson="${id}">${escape(title)}<span aria-hidden="true">↗</span></button></li>`).join('')}</ol>
    </nav>
    ${featured && !collection.guide.some(([id]) => id === featured.id) ? `<button type="button" class="lesson-featured" data-open-lesson="${featured.id}"><span>重点专题</span><strong>${escape(featured.title)}</strong><span aria-hidden="true">↓</span></button>` : ''}
    ${firstExperiment ? `<button type="button" class="lesson-featured lesson-inquiries" data-open-lesson="${firstExperiment.id}" data-open-inquiries><span>数据探究</span><strong>浏览 ${inquiries.length} 个案例与计算练习</strong><span aria-hidden="true">↓</span></button>` : ''}
    <div class="lesson-layout">
      <div class="lesson-index"><label class="lesson-search">搜索专题<input type="search" data-lesson-search placeholder="关键词或主题" value="${escape(view.query)}"></label>
        <label class="lesson-filter">主题<select data-lesson-filter><option value="">全部主题</option>${groups.map((group) => `<option${group === view.group ? ' selected' : ''}>${escape(group)}</option>`).join('')}</select></label>
        <p class="lesson-count" data-lesson-count role="status">
          </p>
        <nav aria-label="${collection.title}目录">
            <ul>${collection.entries.map((entry, index) => `<li data-lesson-row="${index}"><button type="button" data-open-lesson="${entry.id}">${escape(entry.title)}</button></li>`).join('')}</ul>
          </nav>
      </div>
      <div data-lesson-reader>${renderArticle(route, lesson)}</div>
    </div>
  </section>`;
}

export function setupLessonReader(app) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const pendingFeedback = new WeakMap();
  const activeFeedback = new Map();
  let openedSharedLesson = false;
  function showHeading(heading, smooth) {
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({
      block: 'start',
      behavior: smooth && !motion.matches ? 'smooth' : 'instant',
    });
  }

  function update(event) {
    const section = event.target.closest('[data-lesson-collection]');
    if (!section) return;
    const route = section.dataset.lessonCollection;
    const collection = lessonCollections[route];
    const view = savedViews.get(route);
    if (event.target.matches('[data-lesson-search]')) view.query = event.target.value;
    else if (event.target.matches('[data-lesson-filter]')) view.group = event.target.value;
    else return;
    updateList(section, collection, view);
  }

  function updateExperiment(event) {
    const input = event.target.closest('[data-experiment-input]');
    if (!input) return;
    const section = input.closest('[data-lesson-experiment]');
    const experiment = lessonExperiments[section.dataset.lessonExperiment];
    const value = input.valueAsNumber;
    const result = experiment.compute(value);
    const inputText = readout(value, experiment.unit);
    input.setAttribute('aria-valuetext', inputText);
    section.querySelector('[data-experiment-value]').textContent = inputText;
    section.querySelector('output').textContent = readout(result, experiment.resultUnit);
    section.querySelector('progress').value = result;
    if (experiment.detail) {
      section.querySelector('[data-experiment-detail]').textContent = experiment.detail(value);
    }
  }

  function emphasizeInstrumentResult(instrument, resultSelector) {
    if (motion.matches) return;
    if (pendingFeedback.has(instrument)) cancelAnimationFrame(pendingFeedback.get(instrument));
    const frame = requestAnimationFrame(() => {
      pendingFeedback.delete(instrument);
      if (motion.matches || !instrument.isConnected) return;
      const result = instrument.querySelector(resultSelector);
      if (!result || typeof result.animate !== 'function') return;
      activeFeedback.get(result)?.cancel();
      const animation = result.animate([{ opacity: 0.78 }, { opacity: 1 }], {
        duration: 200,
        easing: 'ease-out',
      });
      activeFeedback.set(result, animation);
      const clear = () => {
        if (activeFeedback.get(result) === animation) activeFeedback.delete(result);
      };
      animation.onfinish = clear;
      animation.oncancel = clear;
    });
    pendingFeedback.set(instrument, frame);
  }

  motion.addEventListener('change', () => {
    if (!motion.matches) return;
    for (const animation of activeFeedback.values()) animation.cancel();
    activeFeedback.clear();
  });
  app.addEventListener('input', update);
  app.addEventListener('input', updateExperiment);
  app.addEventListener('change', update);
  app.addEventListener('change', (event) => {
    const scale = event.target.closest('[data-scale-target]');
    if (scale) emphasizeInstrumentResult(scale.closest('.scale-lab'), '[data-scale-reading]');
  });
  app.addEventListener('click', (event) => {
    const instrument = event.target.closest('.pbl-instrument');
    if (instrument) {
      for (const [controlSelector, resultSelector] of Object.entries(instrumentFeedback)) {
        const control = event.target.closest(controlSelector);
        if (!control) continue;
        if (!control.disabled && control.getAttribute('aria-pressed') !== 'true') {
          emphasizeInstrumentResult(instrument, resultSelector);
        }
        break;
      }
    }
    const sceneLink = event.target.closest('[data-lesson-scene]');
    if (sceneLink) window.scrollTo({ top: 0, behavior: 'instant' });
    const button = event.target.closest('[data-open-lesson]');
    if (!button) return;
    const section = button.closest('[data-lesson-collection]');
    const route = section.dataset.lessonCollection;
    const collection = lessonCollections[route];
    const lesson = collection.entries.find((entry) => entry.id === button.dataset.openLesson);
    if (!lesson) return;
    const view = savedViews.get(route);
    const reader = section.querySelector('[data-lesson-reader]');
    if (button.hasAttribute('data-open-inquiries')) {
      view.group = '数据探究';
      view.query = '';
      section.querySelector('[data-lesson-filter]').value = view.group;
      section.querySelector('[data-lesson-search]').value = '';
    }
    if (view.id !== lesson.id) {
      view.id = lesson.id;
      reader.innerHTML = renderArticle(route, lesson);
      reader.firstElementChild.classList.add('lesson-paper-entering');
    }
    updateList(section, collection, view);
    showHeading(reader.querySelector('#lesson-title'), true);
  });
  return {
    afterRender(route) {
      const section = app.querySelector('[data-lesson-collection]');
      if (!section) return;
      const view = savedViews.get(route);
      updateList(section, lessonCollections[route], view);
      if (!openedSharedLesson && sharedLesson === view.id) {
        openedSharedLesson = true;
        requestAnimationFrame(() => {
          if (section.isConnected) showHeading(section.querySelector('#lesson-title'), false);
        });
      }
    },
  };
}
