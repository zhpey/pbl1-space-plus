import { constellations } from './data.js';
import { renderFinder, isFinderStar } from './star-finder.js';
import { renderAtlasControls } from './tools.js';

export function renderView(s) {
  if (s.route !== 'atlas') return;
  const c = constellations.find((x) => x.id === s.constellation) || constellations[0];
  return `<section class="page atlas-page sky-workbench" aria-labelledby="page-title">
    <header class="workbench-heading">
      <div class="eyebrow">星座图谱</div>
      <h1 class="page-title" id="page-title">今夜，抬头寻找什么？</h1>
      <p class="intro">从几颗亮星开始，在夜空里认出一个星座。</p>
    </header>
    ${renderAtlasControls(s)}
    <div class="atlas-layout">
      <nav class="atlas-catalogue" aria-label="选择星座" aria-describedby="atlas-keyboard-hint">
        <div class="catalogue-label">星图目录 <small id="atlas-keyboard-hint">方向键切换</small></div>
        ${constellations.map((x) => `<button class="tab ${x.id === c.id ? 'active' : ''}" data-action="constellation" data-value="${x.id}" aria-pressed="${x.id === c.id}">${x.name}</button>`).join('')}
      </nav>
      <div class="star-map" tabindex="-1">
        <span class="map-label">${c.en}</span>
        <svg viewBox="0 0 330 350" role="img" aria-label="${c.name}简化星图">
          <defs>
            <pattern id="atlas-reference-grid" width="33" height="35" patternUnits="userSpaceOnUse">
              <path d="M33 0H0V35" fill="none" stroke="currentColor"/>
            </pattern>
          </defs>
          <rect
            class="atlas-reference-grid"
            width="330"
            height="350"
            fill="url(#atlas-reference-grid)"
            aria-hidden="true"/>
          <g class="atlas-figure">
            ${c.lines.map(([a, b]) => `<line x1="${c.stars[a][0]}" y1="${c.stars[a][1]}" x2="${c.stars[b][0]}" y2="${c.stars[b][1]}"/>`).join('')}
            ${c.stars.map(([x, y, r], index) => `<circle data-map-star="${index}" class="${isFinderStar(c.id, index) ? 'finder-highlight' : ''}" cx="${x}" cy="${y}" r="${r}"/>`).join('')}
            ${c.labels.map(([x, y, t]) => `<text x="${x}" y="${y}" text-anchor="middle">${t}</text>`).join('')}
          </g>
        </svg>
        <span class="map-corner">简化示意 · 非精确星位</span>
      </div>
      <aside class="atlas-copy">
        <span class="eyebrow">观星笔记</span>
        <h2>${c.name}</h2>
        <span class="atlas-season">${c.season}</span>
        <p>${c.desc}</p>
        <p class="science-note">${c.note}</p>
        <div class="buttons">
          <button class="text-button" data-action="zodiac">星座与十二星座的区别 <span>↗</span></button>
        </div>
      </aside>
    </div>
    ${renderFinder(c.id)}
  </section>`;
}
