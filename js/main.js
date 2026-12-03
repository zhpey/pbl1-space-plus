import { createController } from './controller.js';
import {
  renderHeader,
  renderSidebar,
  renderContent,
  renderDock,
  renderFooter,
  renderControls,
  renderDialog,
} from './ui.js';
import { renderLearning, renderReadingEntry } from './learning.js';
import { setupSpaceAudio } from './ambient.js';
import { setupSpaceExperience } from './experience.js';
import { setupCinematicPresentation } from './cinema-presentation.js';
import { captureReadingDetails, restoreReadingDetails } from './reading-details.js';
import { setupOdysseyExperience } from './odyssey.js';
import { setupFilmPlayer } from './film-player.js';
import { setupOdysseyVisuals } from './odyssey-visuals.js';
import { setupShipboardExperience } from './shipboard.js';
import { setupCosmos, renderNextChapter } from './cosmos.js';
import { setupExpedition, renderFieldGuide } from './expedition.js';
import { renderScaleLab, bindScaleLab } from '../陈冠伟/scale-lab.js';
import { renderMissionLog, bindMissionLog } from '../邹海鹏/mission-log.js';
import { bindFinder } from '../朱雷/star-finder.js';
import { renderEvidence, bindEvidence } from '../滕紫涵/evidence.js';
import { renderWebbCompare, bindWebbCompare } from '../訾舒然/webb-compare.js';
import { setupInterface } from './interface.js';
import { lessonUrl, renderLessonCollection, setupLessonReader } from './lesson-reader.js';
import { lessonCollections } from './lesson-data.js';
import { renderMemberObservation } from './member-observations.js';
import { setupMemberGallery } from './member-gallery.js';
import { enableLazyImages, prepareResponsiveImages } from './shared/image-loading.js';
const stylesheet = document.querySelector('[data-site-style]');
if (stylesheet?.media === 'print' && !stylesheet.dataset.failed) {
  await new Promise((resolve) => {
    stylesheet.addEventListener('load', resolve, { once: true });
    stylesheet.addEventListener('error', resolve, { once: true });
  });
}
if (stylesheet?.dataset.failed) throw new Error('站点样式加载失败');
const fastPreview = new URLSearchParams(location.search).get('view') === 'fast';
if (fastPreview) document.documentElement.dataset.fastView = 'true';
document.body.dataset.portalRenderer = fastPreview ? 'fallback' : 'loading';
document.body.dataset.spaceBackdrop = 'static';
const canvas = document.querySelector('#universe');
canvas.inert = true;
const entryRoute = document.body.dataset.entryRoute;
if (!location.hash && entryRoute && entryRoute !== 'universe') {
  history.replaceState(null, '', '#' + entryRoute);
}

setupSpaceAudio();
const app = document.querySelector('#app');
enableLazyImages(app);
const controller = createController();
const lessonReader = setupLessonReader(app);
const memberGallery = setupMemberGallery(app);
const experience = setupSpaceExperience();
const cinema = setupCinematicPresentation();
const odyssey = setupOdysseyExperience();
const filmPlayer = setupFilmPlayer();
const visuals = setupOdysseyVisuals();
const shipboard = setupShipboardExperience();
const cosmos = setupCosmos();
const expedition = setupExpedition();
const interfaceExperience = setupInterface();
bindScaleLab();
bindMissionLog();
bindFinder();
bindEvidence();
bindWebbCompare();
app.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-instrument-jump]');
  const section = trigger && document.getElementById(trigger.dataset.instrumentJump);
  if (!section) return;
  if (trigger.matches('a')) event.preventDefault();
  const heading = section.querySelector('h1,h2');
  if (heading) {
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
  section.scrollIntoView({
    block: 'start',
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  });
});
function renderObservingInstrument(state) {
  switch (state.route) {
    case 'explore':
      return renderScaleLab(state.planet);
    case 'solar':
      return renderMissionLog();
    case 'unknown':
      return state.mystery === 'blackhole' ? renderEvidence() : '';
    case 'observatory':
      return renderWebbCompare();
    default:
      return '';
  }
}
function renderLessonEntry(route) {
  const collection = lessonCollections[route];
  if (!collection) return '';
  return `<aside class="lesson-entry" style="--lesson-accent:${collection.accent}"><a href="#science-lessons" data-instrument-jump="science-lessons"><strong>${collection.title}</strong><span>${collection.entries.length} 篇专题与练习 ↓</span></a><a href="#member-gallery" data-instrument-jump="member-gallery"><strong>观测图集</strong><span>浏览本栏观测案例 ↓</span></a></aside>`;
}
function render() {
  const state = controller.state;
  const expanded = captureReadingDetails();
  const enable3d = new URL(location.href);
  enable3d.searchParams.delete('view');
  const markup =
    renderHeader(state) +
    renderSidebar(state) +
    `<main id="page-content" tabindex="-1">${renderContent(state)}${renderLessonEntry(state.route)}${renderDock(state)}${renderObservingInstrument(state)}${renderMemberObservation(state.route, lessonUrl)}${memberGallery.render(state.route)}${renderReadingEntry(state)}${renderLessonCollection(state.route)}${renderFieldGuide(state.route)}${renderLearning(state)}${renderNextChapter(state.route)}</main>` +
    renderControls(state) +
    renderFooter(state) +
    `<div class="dialog-host ${state.dialog ? '' : 'hidden'}">${renderDialog(state)}</div>`;
  const template = document.createElement('template');
  template.innerHTML = markup;
  prepareResponsiveImages(template.content);
  app.replaceChildren(template.content);
  if (fastPreview && state.route !== 'universe') {
    const notice = document.createElement('aside');
    notice.className = 'fast-preview-notice';
    notice.setAttribute('role', 'status');
    notice.setAttribute('aria-live', 'polite');
    notice.setAttribute('aria-label', '快速预览状态');
    const status = document.createElement('span');
    status.textContent = '快速预览 · 三维场景未加载';
    const link = document.createElement('a');
    link.href = enable3d.href;
    link.textContent = '开启完整 3D 场景 ↗';
    notice.append(status, link);
    app.querySelector('#page-content')?.prepend(notice);
  }
  if (fastPreview && state.route === 'universe') {
    const fallback = app.querySelector('.od-fallback');
    if (fallback) {
      fallback.classList.add('visually-hidden');
      fallback.textContent = '快速预览模式未加载三维场景，仍可切换八站与阅读档案。';
    }
    const keyHint = app.querySelector('.od-key-hint');
    if (keyHint) {
      const link = document.createElement('a');
      link.className = 'fast-preview-link';
      link.href = enable3d.href;
      link.setAttribute('aria-label', '退出快速预览并开启三维场景');
      link.append(document.createTextNode('开启 3D '));
      const arrow = document.createElement('span');
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '↗';
      link.append(arrow);
      keyHint.append(' ', link);
    }
  }
  restoreReadingDetails(expanded);
  controller.afterRender();
  lessonReader.afterRender(state.route);
  experience.afterRender(state);
  cinema.afterRender(state);
  odyssey.afterRender(state);
  filmPlayer.afterRender(state);
  visuals.afterRender(state);
  shipboard.afterRender();
  cosmos.afterRender(state);
  expedition.afterRender(state);
  interfaceExperience.afterRender();
}

controller.subscribe(render);
const preview = document.querySelector('.launch-preview');
const site = document.querySelector('#space-site');
try {
  if (site) site.hidden = false;
  render();
} catch (error) {
  if (site) site.hidden = true;
  throw error;
}
preview?.remove();

const sceneCommands = new Map();
function rememberSceneCommand(event) {
  const action = event.detail?.action;
  if (
    !['select', 'quality', 'bridge', 'observation', 'ship-mode', 'dialog', 'tour'].includes(action)
  )
    return;
  sceneCommands.delete(action);
  sceneCommands.set(action, event.detail);
}
if (!fastPreview) document.addEventListener('space-odyssey-command', rememberSceneCommand);

async function loadScene() {
  try {
    const { createUniverse } = await import('./universe.js');
    document.removeEventListener('space-odyssey-command', rememberSceneCommand);
    controller.attachEngine(
      createUniverse(canvas, {
        onPlanet: controller.selectPlanet,
        onWorld: controller.selectWorld,
        onPause: controller.togglePause,
        initialState: controller.state,
      })
    );
    canvas.inert = document.body.dataset.portalRenderer !== 'webgl';
    if (!canvas.inert && controller.state.route === 'universe') {
      for (const detail of sceneCommands.values()) {
        document.dispatchEvent(new CustomEvent('space-odyssey-command', { detail }));
      }
    }
  } catch (error) {
    console.warn('三维场景加载失败', error);
    document.body.dataset.portalRenderer = 'fallback';
    document.body.dataset.spaceBackdrop = 'static';
    const canvas = document.querySelector('#universe');
    canvas.inert = true;
    canvas.hidden = true;
    if (!document.querySelector('.fallback-note')) {
      const notice = document.createElement('p');
      notice.className = 'fallback-note';
      notice.setAttribute('role', 'status');
      notice.textContent = '三维场景暂不可用，已保留行星文字介绍与可交互内容。';
      document.body.append(notice);
    }
  }
  document.removeEventListener('space-odyssey-command', rememberSceneCommand);
  sceneCommands.clear();
  odyssey.afterRender(controller.state);
  filmPlayer.afterRender(controller.state);
  shipboard.afterRender();
}
if (!fastPreview) requestAnimationFrame(() => requestAnimationFrame(loadScene));
