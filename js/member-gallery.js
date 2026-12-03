import { observationGallery as planets } from '../陈冠伟/observation-gallery.js';
import { observationGallery as solar } from '../邹海鹏/observation-gallery.js';
import { observationGallery as atlas } from '../朱雷/observation-gallery.js';
import { observationGallery as theory } from '../滕紫涵/observation-gallery.js';
import { observationGallery as images } from '../訾舒然/observation-gallery.js';
import { galleryRecords } from './member-gallery-records.generated.js';
import { escapeText } from './fieldwork.js';

const galleries = { explore: planets, solar, atlas, unknown: theory, observatory: images };
const archive = new URL('../media-archive/', import.meta.url);

function renderImage(entry) {
  const record = galleryRecords[entry.record];
  const link = new URL('index.html', archive);
  link.searchParams.set('record', entry.record);

  return `<figure class="member-gallery-figure">
    <a href="${link.href}" aria-label="在观测档案查看${escapeText(entry.title)}">
      <img src="${new URL(record.thumbnail, archive).href}" alt="${escapeText(record.title)}" loading="lazy" decoding="async">
    </a>
    <figcaption><span>${escapeText(record.credit)}</span><a href="${link.href}">查看原图与来源 <span aria-hidden="true">↗</span></a></figcaption>
  </figure>`;
}

function answerFeedback(entry, choice) {
  if (choice === undefined) return '';
  return `${choice === entry.answer ? '判断正确。' : '再对照图中细节。'}${entry.explanation}`;
}

function renderQuestion(entry, choice) {
  return `
    <p id="member-gallery-question" class="member-gallery-question">${escapeText(entry.question)}</p>
    <div class="member-gallery-answers" role="group" aria-labelledby="member-gallery-question">
      ${entry.options.map((option, index) => `<button type="button" data-gallery-answer="${index}" aria-pressed="${index === choice}">${escapeText(option)}</button>`).join('')}
    </div>
    <p class="member-gallery-feedback" role="status" aria-atomic="true">${escapeText(answerFeedback(entry, choice))}</p>`;
}

function renderComparison(entry) {
  return `
    <h3>${escapeText(entry.title)}</h3>
    ${renderImage(entry)}
    <p>${escapeText(entry.comparison)}</p>`;
}

function renderCase(route, current) {
  const { entries } = galleries[route];
  const entry = entries[current.index];

  if (route === 'explore') {
    return `
      <div class="member-gallery-compare-control">
        <label class="member-gallery-compare-label" for="member-gallery-compare-select">并排对照</label>
        <select id="member-gallery-compare-select" data-gallery-compare>
          ${entries.map((item, index) => index === current.index ? '' : `
            <option value="${index}"${index === current.comparison ? ' selected' : ''}>${escapeText(item.title)}</option>`).join('')}
        </select>
      </div>
      <div class="member-gallery-reading">
        <h3>${escapeText(entry.title)}</h3>
        ${renderImage(entry)}
        <p>${escapeText(entry.reading)}</p>
      </div>
      <div class="member-gallery-reading member-gallery-compare">${renderComparison(entries[current.comparison])}</div>`;
  }

  return `${renderImage(entry)}
    <div class="member-gallery-reading">
      ${entry.date ? `<p class="member-gallery-date">${escapeText(entry.date)}</p>` : ''}
      <h3>${escapeText(entry.title)}</h3>
      ${entry.caption ? `<p class="member-gallery-caption">${escapeText(entry.caption)}</p>` : ''}
      <p>${escapeText(entry.reading)}</p>
      ${entry.finding ? `<dl class="member-gallery-finder"><dt>${escapeText(entry.target)}</dt><dd>${escapeText(entry.finding)}</dd></dl>` : ''}
      ${route === 'unknown' ? renderQuestion(entry, current.choices.get(entry.id)) : ''}
    </div>`;
}

export function setupMemberGallery(root) {
  const state = new Map();

  function render(route) {
    const gallery = galleries[route];
    if (!gallery) return '';
    if (!state.has(route)) state.set(route, { index: 0, comparison: 1, choices: new Map() });
    const current = state.get(route);
    const entry = gallery.entries[current.index];

    return `<section class="member-gallery member-gallery--${route}" id="member-gallery" data-gallery="${route}" aria-labelledby="member-gallery-title">
      <header class="member-gallery-header">
        <h2 id="member-gallery-title">${escapeText(gallery.title)}</h2>
        <p>${escapeText(gallery.intro)}</p>
      </header>
      <div class="member-gallery-tabs" role="tablist" aria-label="选择观测案例">
        ${gallery.entries.map((item, index) => `
          <button type="button" role="tab" id="member-case-${item.id}" aria-controls="member-gallery-case" data-gallery-tab="${index}" aria-selected="${index === current.index}" tabindex="${index === current.index ? 0 : -1}">
            <img src="${new URL(galleryRecords[item.record].thumbnail, archive).href}" alt="" loading="lazy" decoding="async">
            <span>${item.date ? `<small>${escapeText(item.date)}</small>` : ''}${escapeText(item.title)}</span>
          </button>`).join('')}
      </div>
      <div class="member-gallery-case" id="member-gallery-case" role="tabpanel" aria-labelledby="member-case-${entry.id}" tabindex="0">
        ${renderCase(route, current)}
      </div>
    </section>`;
  }

  function select(section, index, focus = false) {
    const route = section.dataset.gallery;
    const current = state.get(route);
    const tabs = section.querySelectorAll('[data-gallery-tab]');
    const panel = section.querySelector('#member-gallery-case');
    if (index === current.index) return;
    if (current.comparison === index) current.comparison = current.index;
    current.index = index;
    tabs.forEach((tab, position) => {
      tab.tabIndex = position === index ? 0 : -1;
      tab.setAttribute('aria-selected', String(position === index));
    });
    panel.setAttribute('aria-labelledby', tabs[index].id);
    panel.innerHTML = renderCase(route, current);
    if (focus) tabs[index].focus();
  }

  root.addEventListener('click', (event) => {
    const section = event.target.closest('[data-gallery]');
    if (!section) return;
    const tab = event.target.closest('[data-gallery-tab]');
    if (tab) {
      select(section, Number(tab.dataset.galleryTab));
      return;
    }

    const button = event.target.closest('[data-gallery-answer]');
    if (!button) return;
    const route = section.dataset.gallery;
    const current = state.get(route);
    const entry = galleries[route].entries[current.index];
    const choice = Number(button.dataset.galleryAnswer);
    current.choices.set(entry.id, choice);
    section.querySelectorAll('[data-gallery-answer]').forEach((option) => {
      option.setAttribute('aria-pressed', String(option === button));
    });
    const feedback = section.querySelector('.member-gallery-feedback');
    feedback.textContent = answerFeedback(entry, choice);
  });

  root.addEventListener('change', (event) => {
    const select = event.target.closest('[data-gallery-compare]');
    if (!select) return;
    const section = select.closest('[data-gallery]');
    const current = state.get('explore');
    current.comparison = Number(select.value);
    section.querySelector('.member-gallery-compare').innerHTML = renderComparison(
      galleries.explore.entries[current.comparison]
    );
  });

  root.addEventListener('keydown', (event) => {
    const tab = event.target.closest('[data-gallery-tab]');
    if (!tab) return;
    const section = tab.closest('[data-gallery]');
    const count = galleries[section.dataset.gallery].entries.length;
    const index = Number(tab.dataset.galleryTab);
    const next = {
      ArrowLeft: (index + count - 1) % count,
      ArrowRight: (index + 1) % count,
      Home: 0,
      End: count - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(section, next, true);
  });

  return { render };
}
