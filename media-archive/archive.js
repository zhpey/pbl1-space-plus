import { imageRecords } from './image-records.js';
import { deepSkyRecords } from './deep-sky/records.js';
import { solarSystemImageRecords } from './solar-system/records.js';

const grid = document.querySelector('#archive-grid');
const searchInput = document.querySelector('#search');
const visibleCount = document.querySelector('#visible-count');
const recordCount = document.querySelector('#record-count');
const archiveSize = document.querySelector('#archive-size');
const categorySelect = document.querySelector('#category-filter');
const collectionSelect = document.querySelector('#collection-filter');
const showMore = document.querySelector('#show-more');
const dialog = document.querySelector('#asset-dialog');
const dialogContent = document.querySelector('#dialog-content');
const pageSize = 24;
let kind = 'all';
let category = 'all';
let collection = 'all';
let query = '';
let shown = 0;

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 1) return '—';
  const units = ['B', 'kB', 'MB', 'GB'];
  let size = bytes;
  let unit = 0;
  while (size >= 1000 && unit < units.length - 1) {
    size /= 1000;
    unit += 1;
  }
  const digits = unit > 1 ? 1 : 0;
  return `${size.toFixed(digits)} ${units[unit]}`;
}

function localAsset(path) {
  return new URL(path, import.meta.url).href;
}

function addText(parent, tag, className, value) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = value || '';
  parent.append(element);
  return element;
}

function filteredRecords() {
  const normalizedQuery = query.trim().toLocaleLowerCase('zh-CN');
  return records.filter((record) => {
    if (kind !== 'all' && record.type !== kind) return false;
    if (category !== 'all' && record.category !== category) return false;
    if (collection !== 'all' && (record.collection || 'general') !== collection) return false;
    if (!normalizedQuery) return true;
    return [
      record.title,
      record.category,
      record.description,
      record.credit,
      record.originalTitle,
      record.nasaId,
      record.eventDate || record.date,
      record.instrument,
      record.observatory,
      record.band,
      record.target,
      record.id,
    ]
      .filter(Boolean)
      .join(' ')
      .toLocaleLowerCase('zh-CN')
      .includes(normalizedQuery);
  });
}

function diversify(recordsToOrder) {
  const groups = new Map();
  for (const record of recordsToOrder) {
    const category = record.category || '其他';
    if (!groups.has(category)) groups.set(category, []);
    groups.get(category).push(record);
  }

  const categories = [...groups.values()];
  const largestGroup = Math.max(0, ...categories.map((items) => items.length));
  const ordered = [];
  for (let index = 0; index < largestGroup; index += 1) {
    for (const items of categories) {
      if (items[index]) ordered.push(items[index]);
    }
  }
  return ordered;
}

function renderCard(record) {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'asset-card';
  card.dataset.assetId = record.id;
  card.dataset.assetType = record.type;

  const visual = document.createElement('div');
  visual.className = `asset-visual${record.type === 'video' ? ' asset-video-poster' : ''}`;
  const image = document.createElement('img');
  image.alt = record.type === 'video' ? `${record.title}视频预览` : `${record.title}影像预览`;
  image.loading = 'lazy';
  image.decoding = 'async';
  const preview = record.thumbnail || record.poster;
  if (preview) image.src = localAsset(preview);
  visual.append(image);
  if (record.type === 'video') addText(visual, 'span', 'asset-type', record.duration || '视频');

  const copy = document.createElement('div');
  copy.className = 'asset-card-copy';
  addText(copy, 'span', 'eyebrow', record.category || '观测档案');
  addText(copy, 'h3', '', record.title);
  addText(copy, 'p', '', record.description);
  addText(copy, 'span', 'asset-credit', record.credit);
  card.append(visual, copy);
  return card;
}

function renderGrid(append = false) {
  const visible = filteredRecords();
  const start = append ? shown : 0;
  shown = Math.min(start + pageSize, visible.length);
  if (!append) grid.replaceChildren();
  visibleCount.textContent = `已显示 ${shown} / ${visible.length} 条`;
  showMore.hidden = shown >= visible.length;

  if (visible.length === 0) {
    addText(grid, 'p', 'empty-message', '没有找到符合条件的档案。试试其他关键词或类别。');
    return;
  }

  const fragment = document.createDocumentFragment();
  for (const record of visible.slice(start, shown)) fragment.append(renderCard(record));
  const firstCard = fragment.firstElementChild;
  grid.append(fragment);
  if (append) firstCard?.focus();
}

function addExternalLink(parent, href, label) {
  if (!href) return;
  try {
    const source = new URL(href);
    if (source.protocol !== 'https:') return;
    const link = addText(parent, 'a', 'archive-source', label);
    link.href = source.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  } catch {
    return;
  }
}

function renderComparison(record, related) {
  const panel = document.createElement('section');
  panel.className = 'archive-comparison';
  addText(panel, 'h3', '', '同一目标的观测对照');
  const label = addText(panel, 'label', '', '选择对照影像');
  const select = document.createElement('select');
  for (const item of related) select.add(new Option(item.title, item.id));
  label.append(select);
  const pair = document.createElement('div');
  pair.className = 'archive-comparison-pair';
  const renderPair = () => {
    const selected = related.find((item) => item.id === select.value);
    pair.replaceChildren();
    for (const item of [record, selected]) {
      const figure = document.createElement('figure');
      const image = document.createElement('img');
      image.src = localAsset(item.thumbnail);
      image.alt = item.title;
      figure.append(image);
      const caption = addText(figure, 'figcaption', '', item.band || item.title);
      addText(caption, 'small', '', item.credit);
      pair.append(figure);
    }
  };
  select.addEventListener('change', renderPair);
  renderPair();
  panel.append(pair);
  return panel;
}

function addImageActions(links, media, record) {
  const isTiff = /\.tiff?$/i.test(record.file);
  const detail = record.view || (isTiff ? '' : record.file);
  if (detail) {
    const view = addText(links, 'button', 'original-link load-detail', '在档案中查看细节');
    view.type = 'button';
    media.style.setProperty('--detail-width', `${record.viewWidth || record.width}px`);
    view.addEventListener('click', () => {
      const image = media.querySelector('img');
      const expanded = media.classList.toggle('is-zoomed');
      if (expanded) {
        image.src = localAsset(detail);
      }
      view.setAttribute('aria-pressed', String(expanded));
      view.textContent = expanded ? '适应窗口' : '在档案中查看细节';
    });
    view.setAttribute('aria-pressed', 'false');
    const link = addText(links, 'a', 'original-link', `打开高清图 · ${formatBytes(record.viewBytes || record.bytes)}`);
    link.href = localAsset(detail);
    link.target = '_blank';
    link.rel = 'noopener';
  }
  if (record.downloadUrl) {
    addExternalLink(links, record.downloadUrl, '前往官方下载 TIFF ↗');
    return;
  }
  const isWebImage = record.format === 'WEBP';
  const download = record.download || (isTiff || isWebImage ? record.file : '');
  if (download) {
    const bytes = record.downloadBytes || record.bytes;
    const label = record.downloadVariant || (isWebImage ? '网页图' : '官方 TIFF 原图');
    const link = addText(links, 'a', 'original-link', `下载${label} · ${formatBytes(bytes)}`);
    link.href = localAsset(download);
    link.download = '';
  }
}

function openRecord(record) {
  dialogContent.replaceChildren();

  const media = document.createElement('div');
  media.className = 'dialog-media';

  const filePath = record.type === 'video' ? record.src : record.file;
  if (record.type === 'video') {
    const video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    if (record.poster) video.poster = localAsset(record.poster);
    const source = document.createElement('source');
    source.src = localAsset(filePath);
    source.type = filePath.toLowerCase().endsWith('.webm') ? 'video/webm' : 'video/mp4';
    video.append(source);
    media.append(video);
  } else {
    const image = document.createElement('img');
    image.className = 'full-resolution';
    image.src = localAsset(record.thumbnail);
    image.alt = record.title;
    image.loading = 'eager';
    image.decoding = 'async';
    media.append(image);
  }
  dialogContent.append(media);

  addText(dialogContent, 'p', 'dialog-meta', record.category);
  const title = addText(dialogContent, 'h2', '', record.title);
  title.id = 'dialog-title';
  const audio = record.type === 'video' ? {
    present: '含音轨',
    none: '无音轨',
    removed: '本地版无音轨',
  }[record.audio] : '';
  const metadata = [
    record.eventDate || record.date,
    record.instrument || record.observatory,
    record.band,
    record.duration,
    audio,
    record.width && record.height ? `${record.width} × ${record.height} px` : '',
  ]
    .filter(Boolean)
    .join(' · ');
  if (metadata) addText(dialogContent, 'p', 'dialog-meta', metadata);
  addText(dialogContent, 'p', 'dialog-description', record.description);
  addText(dialogContent, 'p', 'dialog-credit', `署名：${record.credit || '来源页面所列任务团队'}${record.license ? ` · ${record.license}` : ''}`);

  const links = document.createElement('div');
  links.className = 'dialog-links';
  addExternalLink(links, record.source, '查看原始档案 ↗');
  addExternalLink(links, record.licenseUrl, '查看素材使用说明 ↗');
  if (record.type === 'image') addImageActions(links, media, record);
  dialogContent.append(links);
  if (record.adaptation) addText(dialogContent, 'p', 'dialog-credit', record.adaptation);
  if (record.comparison) {
    const related = records.filter((item) => item.comparison === record.comparison && item !== record);
    if (related.length) dialogContent.append(renderComparison(record, related));
  }

  if (new URLSearchParams(location.search).get('record') !== record.id) {
    const url = new URL(location.href);
    url.searchParams.set('record', record.id);
    history.replaceState(null, '', url);
  }
  dialog.scrollTop = 0;
  if (!dialog.open) dialog.showModal();
}

async function loadVideos() {
  try {
    const response = await fetch('./videos.json', { cache: 'no-cache' });
    if (!response.ok) return [];
    const videoRecords = await response.json();
    return Array.isArray(videoRecords)
      ? videoRecords
          .filter((record) => record && record.id && record.src && record.title)
          .map((record) => ({ ...record, type: 'video' }))
      : [];
  } catch {
    return [];
  }
}

const videos = await loadVideos();
const records = diversify([...deepSkyRecords, ...solarSystemImageRecords, ...imageRecords, ...videos]);
const initial = new URLSearchParams(location.search);
const initialCollection = initial.get('collection');
if ([...collectionSelect.options].some((option) => option.value === initialCollection)) {
  collection = initialCollection;
  collectionSelect.value = collection;
}
const categories = [...new Set(records.map((record) => record.category).filter(Boolean))].sort((a, b) =>
  a.localeCompare(b, 'zh-CN')
);
for (const label of categories) {
  const option = document.createElement('option');
  option.value = label;
  option.textContent = label;
  categorySelect.append(option);
}
recordCount.textContent = String(records.length).padStart(2, '0');
archiveSize.textContent = formatBytes(
  records.reduce((sum, record) => {
    const localDownloadBytes = record.download ? (record.downloadBytes || 0) : 0;
    return sum + record.bytes + localDownloadBytes + (record.viewBytes || 0);
  }, 0)
);
grid.setAttribute('aria-busy', 'false');
renderGrid();

document.querySelector('.filters').addEventListener('click', (event) => {
  const button = event.target.closest('[data-kind]');
  if (!button) return;
  kind = button.dataset.kind;
  for (const item of document.querySelectorAll('[data-kind]')) {
    const active = item === button;
    item.classList.toggle('is-active', active);
    item.setAttribute('aria-pressed', String(active));
  }
  renderGrid();
});

searchInput.addEventListener('input', () => {
  query = searchInput.value;
  renderGrid();
});

categorySelect.addEventListener('change', () => {
  category = categorySelect.value;
  renderGrid();
});
collectionSelect.addEventListener('change', () => {
  collection = collectionSelect.value;
  const url = new URL(location.href);
  if (collection === 'all') url.searchParams.delete('collection');
  else url.searchParams.set('collection', collection);
  history.replaceState(null, '', url);
  renderGrid();
});
showMore.addEventListener('click', () => renderGrid(true));

grid.addEventListener('click', (event) => {
  const card = event.target.closest('[data-asset-id]');
  if (!card) return;
  const record = records.find(
    (item) => item.id === card.dataset.assetId && item.type === card.dataset.assetType
  );
  if (record) openRecord(record);
});

dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => {
  const video = dialog.querySelector('video');
  if (video) video.pause();
  dialogContent.replaceChildren();
  const url = new URL(location.href);
  url.searchParams.delete('record');
  history.replaceState(null, '', url);
});

const initialRecord = records.find((item) => item.id === initial.get('record'));
if (initialRecord) openRecord(initialRecord);
