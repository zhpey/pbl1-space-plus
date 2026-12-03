const experiments = [
  ['transit', '凌星测光'],
  ['spectrum', '大气光谱'],
  ['radio', '无线电复测'],
];

const molecules = [
  { name: '水蒸气 H₂O', color: '#7bdbff', bands: [[1.4, 0.13, 1], [1.9, 0.12, 0.55], [2.7, 0.23, 0.8]] },
  { name: '甲烷 CH₄', color: '#a8efa1', bands: [[1.65, 0.08, 0.4], [2.3, 0.13, 0.46], [3.3, 0.12, 1]] },
  { name: '二氧化碳 CO₂', color: '#ffd48a', bands: [[2.05, 0.08, 0.3], [4.3, 0.18, 1]] },
];

const spectrumSamples = [
  { strengths: [0.34, 0, 0.42], result: 'A 在 1.4、2.7 和 4.3 μm 附近起峰，与水蒸气和二氧化碳模板相符。' },
  { strengths: [0, 0.57, 0], result: 'B 在 3.3 μm 附近起峰，2.3 μm 附近也有较弱特征，与甲烷模板相符。' },
  { strengths: [0.31, 0.27, 0.39], result: 'C 同时具有 1.4、3.3 和 4.3 μm 一带的特征，与三种模板均相符。' },
];

const radioCases = [
  {
    tracks: [{ center: 0.05, drift: 0.45 }, null, { center: 0.05, drift: 0.45 }],
    answer: 'interference',
    explanation: '目标和偏离方向均出现同样斜率的窄带条纹。本组数据优先考虑共同干扰，可以再切换地点、时段和接收设备做排查。',
  },
  {
    tracks: [{ center: -0.3, drift: 0.92 }, { center: -0.3, drift: 0.92 }, null],
    answer: 'candidate',
    explanation: '两次目标观测都出现漂移条纹，偏离观测则没有。本组数据值得复测，可用另一台望远镜独立核查。',
  },
  {
    tracks: [{ center: 0.38, drift: 0.12, start: 0.34, end: 0.58 }, null, null],
    answer: 'unclear',
    explanation: '仅在第一次看到短条纹，第二次未复现。需要更长时间复测，并用偏离方向与另一台设备交叉核对。',
  },
];

const colors = {
  background: '#0b1726',
  grid: '#293b50',
  label: '#c1d5e5',
  model: '#7ef2cf',
  data: '#c0aeff',
};

function panel(id, index, intro, content) {
  return `<section class="lab-panel" id="lab-panel-${id}" role="tabpanel" aria-labelledby="lab-tab-${id}"${index ? ' hidden' : ''}>
    <p class="lab-intro">${intro}</p>${content}
  </section>`;
}

function slider(id, label, min, max, step, value) {
  return `<div class="lab-control">
    <label for="${id}">${label} <output for="${id}" data-reading="${id}" aria-hidden="true"></output></label>
    <input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}">
  </div>`;
}

function source(url, label) {
  return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label} <span aria-hidden="true">↗</span></a>`;
}

export function renderLabs() {
  return `<section class="chapter labs-chapter" id="labs" aria-labelledby="labs-title">
    <header class="lab-header">
      <h2 id="labs-title">观测实验室</h2>
      <p>从光变曲线里找行星，辨认大气吸收峰，再用复测筛选无线电信号。三个实验均使用合成数据。</p>
    </header>
    <div class="lab-tabs" role="tablist" aria-label="选择观测实验">
      ${experiments.map(([id, title], index) => `<button type="button" role="tab" id="lab-tab-${id}" aria-controls="lab-panel-${id}" aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}">${title}</button>`).join('')}
    </div>
    ${panel('transit', 0, '同一颗恒星前，地球和木星会让亮度下降多少？先用两个预设比较，再拖动轨迹和噪声滑块，找出曲线难以辨认的条件。', `
      <div class="lab-workspace">
        <figure class="lab-figure">
          <canvas class="lab-chart" role="img" aria-label="模拟凌星光变曲线" aria-describedby="lab-transit-reading"></canvas>
          <figcaption class="lab-legend"><span style="--lab-key:${colors.model}">理论曲线</span><span style="--lab-key:${colors.data}">模拟测光点</span></figcaption>
        </figure>
        <div class="lab-controls">
          <div class="lab-actions">
            <button type="button" data-transit-preset="earth">地球越过太阳</button>
            <button type="button" data-transit-preset="jupiter">木星越过太阳</button>
          </div>
          ${slider('lab-radius', '行星半径（地球 = 1）', 0.5, 18, 0.1, 11.2)}
          ${slider('lab-impact', '轨迹距星心（恒星半径 = 1）', 0, 1.2, 0.01, 0.25)}
          ${slider('lab-noise', '测光误差标准差（ppm）', 0, 2000, 20, 320)}
          <p class="lab-reading" id="lab-transit-reading" role="status"></p>
        </div>
      </div>
      <p class="lab-notes">固定一颗大小与太阳相同、表面均匀发光的恒星。行星轮廓完全落在恒星圆盘内时，变暗比例为（行星半径 ÷ 恒星半径）²，掠过恒星边缘时则按圆盘实际重叠面积计算。真实观测还要处理恒星自身变化以及边缘比中心暗的效应。${source('https://science.nasa.gov/exoplanets/how-we-find-and-characterize/', 'NASA 系外行星探测')}</p>
    `)}
    ${panel('spectrum', 1, '挑一份未知光谱，依次打开分子模板，与紫色测量点对照。只保留与峰位吻合的模板，再核对判断。', `
      <div class="lab-workspace">
        <figure class="lab-figure">
          <canvas class="lab-chart" role="img" aria-label="合成系外行星大气透射光谱" aria-describedby="lab-spectrum-reading"></canvas>
          <figcaption class="lab-legend"><span style="--lab-key:${colors.data}">合成测量点</span><span>彩色曲线为所选分子模板</span></figcaption>
        </figure>
        <div class="lab-controls">
          <div class="lab-control">
            <label for="lab-sample">未知光谱</label>
            <select id="lab-sample"><option value="0">样本 A</option><option value="1">样本 B</option><option value="2">样本 C</option></select>
          </div>
          <p class="lab-reading" id="lab-spectrum-reading"></p>
          <fieldset class="lab-choices">
            <legend>叠加分子模板</legend>
            ${molecules.map(({ name, color }, index) => `<label style="--lab-key:${color}"><input type="checkbox" data-molecule="${index}"><span>${name}</span></label>`).join('')}
          </fieldset>
          <div class="lab-actions"><button type="button" data-spectrum-check>核对判断</button></div>
          <p class="lab-feedback" role="status" data-spectrum-feedback hidden></p>
        </div>
      </div>
      <p class="lab-notes">行星经过恒星前方时，大气在特定波段吸收额外的星光，光谱上的凌星深度随之增大。本实验以典型峰位绘制简化模板，曲线叠加仅供认峰。真实光谱需要联合估计温度、云层、分子丰度和各项误差。${source('https://science.nasa.gov/missions/webb/nasas-webb-detects-carbon-dioxide-in-exoplanet-atmosphere/', 'NASA 韦伯望远镜的大气观测')}</p>
    `)}
    ${panel('radio', 2, '用三次扫描筛选一条窄带无线电信号。先对准目标并复扫，再将天线移向偏离方向，看看相似的条纹会不会继续出现。', `
      <div class="lab-workspace">
        <figure class="lab-figure">
          <canvas class="lab-chart" role="img" aria-label="模拟无线电动态频谱" aria-describedby="lab-radio-reading"></canvas>
          <figcaption class="lab-legend"><span style="--lab-key:#ffde7d">较亮表示相对功率较高</span></figcaption>
        </figure>
        <div class="lab-controls">
          <div class="lab-control">
            <label for="lab-radio-case">观测记录</label>
            <select id="lab-radio-case"><option value="0">记录 01</option><option value="1">记录 02</option><option value="2">记录 03</option></select>
          </div>
          <div class="lab-actions" aria-label="选择模拟扫描">
            <button type="button" data-radio-view="0" aria-pressed="true">目标首扫</button>
            <button type="button" data-radio-view="1" aria-pressed="false">目标复扫</button>
            <button type="button" data-radio-view="2" aria-pressed="false">偏离扫描</button>
          </div>
          <p class="lab-reading" id="lab-radio-reading" role="status"></p>
          <fieldset class="lab-choices">
            <legend>给出判断</legend>
            <label><input type="radio" name="lab-radio-answer" value="interference" data-radio-answer>更像共同干扰</label>
            <label><input type="radio" name="lab-radio-answer" value="candidate" data-radio-answer>候选信号，值得独立复测</label>
            <label><input type="radio" name="lab-radio-answer" value="unclear" data-radio-answer>未复现，证据不足</label>
          </fieldset>
          <p class="lab-feedback" role="status" data-radio-feedback hidden></p>
        </div>
      </div>
      <p class="lab-notes">相对于望远镜的运动或设备频率变化都可能产生斜条纹。偏离扫描可查找共同来源的干扰，独立复测则有助于排查单台设备的问题。${source('https://breakthroughinitiatives.org/initiative/1', 'Breakthrough Listen 观测计划')}</p>
    `)}
  </section>`;
}

function chart(canvas, labels, scales) {
  const rect = canvas.getBoundingClientRect();
  const ctx = canvas.getContext('2d');
  if (!ctx || rect.width < 100 || rect.height < 100) return null;

  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(rect.width * pixelRatio);
  canvas.height = Math.round(rect.height * pixelRatio);
  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  const { width, height } = rect;
  const area = { left: 56, top: 18, right: width - 18, bottom: height - 43 };
  const x = (fraction) => area.left + fraction * (area.right - area.left);
  const y = (fraction) => area.bottom - fraction * (area.bottom - area.top);
  ctx.fillStyle = colors.background;
  ctx.fillRect(0, 0, width, height);

  function grid() {
    ctx.save();
    ctx.font = '11px system-ui, sans-serif';
    ctx.fillStyle = colors.label;
    ctx.strokeStyle = colors.grid;
    ctx.lineWidth = 1;
    scales[0].forEach((label, index, ticks) => {
      const px = x(index / (ticks.length - 1));
      ctx.beginPath();
      ctx.moveTo(px, area.top);
      ctx.lineTo(px, area.bottom);
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillText(label, px, area.bottom + 15);
    });
    scales[1].forEach((label, index, ticks) => {
      const py = y(index / (ticks.length - 1));
      ctx.beginPath();
      ctx.moveTo(area.left, py);
      ctx.lineTo(area.right, py);
      ctx.stroke();
      ctx.textAlign = 'right';
      ctx.fillText(label, area.left - 5, py + 4);
    });
    ctx.textAlign = 'center';
    ctx.fillText(labels[0], x(0.5), height - 8);
    ctx.translate(12, height / 2 - 12);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(labels[1], 0, 0);
    ctx.restore();
  }

  return { ctx, area, x, y, grid };
}

function renderPlot(canvas, labels, scales, layers) {
  const plot = chart(canvas, labels, scales);
  if (!plot) return;
  const { ctx, x, y, area, grid } = plot;
  grid();
  ctx.save();
  ctx.beginPath();
  ctx.rect(area.left, area.top, area.right - area.left, area.bottom - area.top);
  ctx.clip();

  layers.forEach(({ values, color, points = false, dashed = false }) => {
    ctx.beginPath();
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.setLineDash(dashed ? [5, 4] : []);
    values.forEach((value, index) => {
      const px = x(index / (values.length - 1));
      const py = y(value);
      if (points) {
        ctx.moveTo(px + 2, py);
        ctx.arc(px, py, 2, 0, Math.PI * 2);
        return;
      }
      if (index === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    if (points) ctx.fill();
    else ctx.stroke();
  });
  ctx.restore();
}

function randomUnit(seed) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

function normalNoise(seed) {
  const a = Math.max(randomUnit(seed), 0.000001);
  return Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * randomUnit(seed + 29));
}

function blockedFraction(radius, distance) {
  if (distance >= 1 + radius) return 0;
  if (distance <= 1 - radius) return radius ** 2;

  const angle = (cosine) => Math.acos(Math.max(-1, Math.min(1, cosine)));
  const stellarAngle = angle((distance ** 2 + 1 - radius ** 2) / (2 * distance));
  const planetAngle = angle((distance ** 2 + radius ** 2 - 1) / (2 * distance * radius));
  const triangle = Math.sqrt((1 + radius - distance) * (distance + 1 - radius) * (distance + radius - 1) * (distance + radius + 1)) / 2;
  return (stellarAngle + radius ** 2 * planetAngle - triangle) / Math.PI;
}

function setupTransit(panel) {
  const canvas = panel.querySelector('canvas');
  const radiusInput = panel.querySelector('#lab-radius');
  const impactInput = panel.querySelector('#lab-impact');
  const noiseInput = panel.querySelector('#lab-noise');
  const reading = panel.querySelector('#lab-transit-reading');
  const output = (input, value) => {
    panel.querySelector(`[data-reading="${input.id}"]`).value = value;
  };

  function draw() {
    const radius = radiusInput.valueAsNumber / 109.1;
    const impact = impactInput.valueAsNumber;
    const noise = noiseInput.valueAsNumber;
    const depth = blockedFraction(radius, impact) * 1e6;
    const step = depth + noise * 3 < 800 ? 200 : 1000;
    const maxDrop = Math.max(step * 4, Math.ceil((depth + noise * 3) / (step * 4)) * step * 4);
    const bright = Math.max(step, Math.ceil(noise * 3 / step) * step);
    const fluxAt = (fraction) => -blockedFraction(radius, Math.hypot(impact, 3 * (fraction - 0.5))) * 1e6;
    const normalize = (flux) => (flux + maxDrop) / (maxDrop + bright);
    const model = Array.from({ length: 181 }, (_, i) => normalize(fluxAt(i / 180)));
    const observations = Array.from({ length: 43 }, (_, i) => normalize(fluxAt(i / 42) + normalNoise(i + 1) * noise));
    const ticks = Array.from({ length: 5 }, (_, i) => Math.round(-maxDrop + i * (maxDrop + bright) / 4));

    output(radiusInput, radiusInput.valueAsNumber.toFixed(1));
    output(impactInput, impact.toFixed(2));
    output(noiseInput, `${noise} ppm`);
    const signal = depth === 0 ? '本条轨迹未遮挡恒星圆盘。' : noise > depth ? '当前误差大于单次最深的变暗幅度。' : '曲线中部对应遮挡面积最大的位置。';
    reading.textContent = `最大变暗 ${Math.round(depth).toLocaleString('zh-CN')} ppm（${(depth / 10000).toFixed(3)}%）。${signal}`;
    renderPlot(canvas, ['相对于凌星中心的时间（归一化）', '亮度变化（ppm）'], [['−1', '−0.5', '0', '+0.5', '+1'], ticks], [
      { values: model, color: colors.model },
      { values: observations, color: colors.data, points: true },
    ]);
  }

  [radiusInput, impactInput, noiseInput].forEach((input) => input.addEventListener('input', draw));
  panel.querySelectorAll('[data-transit-preset]').forEach((button) => button.addEventListener('click', () => {
    radiusInput.value = button.dataset.transitPreset === 'earth' ? 1 : 11.2;
    impactInput.value = 0;
    noiseInput.value = 80;
    draw();
  }));
  return draw;
}

function absorption(wavelength, molecule) {
  return molecule.bands.reduce((sum, [peak, width, height]) => sum + height * Math.exp(-((wavelength - peak) ** 2) / (2 * width ** 2)), 0);
}

function setupSpectrum(panel) {
  const canvas = panel.querySelector('canvas');
  const select = panel.querySelector('#lab-sample');
  const toggles = [...panel.querySelectorAll('[data-molecule]')];
  const feedback = panel.querySelector('[data-spectrum-feedback]');
  const reading = panel.querySelector('#lab-spectrum-reading');

  function draw() {
    const index = Number(select.value);
    const sample = spectrumSamples[index];
    const observations = Array.from({ length: 73 }, (_, i) => {
      const wavelength = 1 + i / 18;
      const mixture = molecules.reduce((sum, molecule, j) => sum + sample.strengths[j] * absorption(wavelength, molecule), 0);
      return 0.15 + mixture + 0.017 * normalNoise(i + index * 73);
    });
    const templates = toggles.filter((toggle) => toggle.checked).map((toggle) => {
      const moleculeIndex = Number(toggle.dataset.molecule);
      const molecule = molecules[moleculeIndex];
      return {
        values: Array.from({ length: 161 }, (_, i) => 0.15 + absorption(1 + i / 40, molecule) * 0.62),
        color: molecule.color,
        dashed: moleculeIndex !== 1,
      };
    });
    const peaks = observations.map((value, i) => ({ value, i }))
      .filter(({ value, i }) => value > 0.27 && value > Math.max(...observations.slice(Math.max(0, i - 3), i), ...observations.slice(i + 1, i + 4)))
      .sort((a, b) => b.value - a.value)
      .slice(0, 3)
      .map(({ i }) => (1 + i / 18).toFixed(2));
    reading.textContent = `主要峰位按强度排列约为 ${peaks.join('、')} μm。`;
    renderPlot(canvas, ['波长（μm）', '附加深度（相对单位）'], [['1', '2', '3', '4', '5'], ['0', '0.25', '0.5', '0.75', '1']], [
      ...templates,
      { values: observations, color: colors.data, points: true },
    ]);
  }

  select.addEventListener('change', () => {
    toggles.forEach((toggle) => { toggle.checked = false; });
    feedback.hidden = true;
    draw();
  });
  toggles.forEach((toggle) => toggle.addEventListener('change', () => {
    feedback.hidden = true;
    draw();
  }));
  panel.querySelector('[data-spectrum-check]').addEventListener('click', () => {
    const sample = spectrumSamples[Number(select.value)];
    const correct = toggles.every((toggle, index) => toggle.checked === (sample.strengths[index] > 0));
    feedback.hidden = false;
    feedback.dataset.state = correct ? 'correct' : 'review';
    feedback.textContent = `${correct ? '匹配正确。' : '再比较峰位。'}${sample.result}`;
  });
  return draw;
}

function drawRadio(canvas, track, seed) {
  const plot = chart(canvas, ['观测时间（秒）', '频率偏移（Hz）'], [['0', '20', '40', '60', '80'], ['−40', '−20', '0', '+20', '+40']]);
  if (!plot) return;
  const { ctx, x, y, grid } = plot;
  const bins = 70;
  const samples = 60;
  const sampleWidth = x(1 / samples) - x(0);
  const binHeight = y(0) - y(1 / bins);

  for (let i = 0; i < samples; i += 1) {
    const time = i / (samples - 1);
    for (let j = 0; j < bins; j += 1) {
      const frequency = j / (bins - 1) * 2 - 1;
      const background = randomUnit(i * bins + j + seed * samples * bins) * 0.35;
      const offset = track ? frequency - (track.center + (time - 0.5) * track.drift) : 1;
      const pulse = track && time >= (track.start ?? 0) && time <= (track.end ?? 1) ? 0.88 * Math.exp(-(offset ** 2) / 0.0012) : 0;
      const power = Math.min(1, background + pulse);
      ctx.fillStyle = `hsl(${225 - 176 * power} ${54 + 39 * power}% ${12 + 53 * power}%)`;
      ctx.fillRect(x(i / samples), y((j + 1) / bins), sampleWidth + 0.3, binHeight + 0.3);
    }
  }
  grid();
}

function setupRadio(panel) {
  const canvas = panel.querySelector('canvas');
  const select = panel.querySelector('#lab-radio-case');
  const scans = [...panel.querySelectorAll('[data-radio-view]')];
  const answers = [...panel.querySelectorAll('[data-radio-answer]')];
  const feedback = panel.querySelector('[data-radio-feedback]');
  const reading = panel.querySelector('#lab-radio-reading');
  let scan = 0;
  let visited = new Set([0]);

  function draw() {
    const index = Number(select.value);
    const track = radioCases[index].tracks[scan];
    scans.forEach((button, buttonIndex) => button.setAttribute('aria-pressed', String(buttonIndex === scan)));
    const description = track ? (track.start ? '中段出现一条短窄带条纹。' : '一条窄带条纹随时间向高频移动。') : '频谱呈背景噪声，当前没有明显窄带条纹。';
    reading.textContent = `${scans[scan].textContent}。${description} 已查阅 ${visited.size} / 3 次扫描。`;
    drawRadio(canvas, track, index * scans.length + scan);
  }

  select.addEventListener('change', () => {
    scan = 0;
    visited = new Set([0]);
    feedback.hidden = true;
    answers.forEach((answer) => { answer.checked = false; });
    draw();
  });
  scans.forEach((button, index) => button.addEventListener('click', () => {
    scan = index;
    visited.add(index);
    if (visited.size === scans.length && !answers.some((answer) => answer.checked)) feedback.hidden = true;
    draw();
  }));
  answers.forEach((answer) => answer.addEventListener('change', () => {
    feedback.hidden = false;
    if (visited.size < scans.length) {
      answer.checked = false;
      feedback.dataset.state = 'review';
      feedback.textContent = '先查阅三次扫描，再比较复现情况与偏离观测。';
      return;
    }
    const sample = radioCases[Number(select.value)];
    const correct = answer.value === sample.answer;
    feedback.dataset.state = correct ? 'correct' : 'review';
    feedback.textContent = `${correct ? '判读正确。' : '再比较三次扫描。'}${sample.explanation}`;
  }));
  return draw;
}

export function setupLabs(root) {
  const section = root.matches?.('#labs') ? root : root.querySelector('#labs');
  if (!section) return;
  const tabs = [...section.querySelectorAll('[role="tab"]')];
  const panels = [...section.querySelectorAll('.lab-panel')];
  const draws = [setupTransit(panels[0]), setupSpectrum(panels[1]), setupRadio(panels[2])];
  let active = 0;

  function activate(index, focus = false) {
    active = index;
    tabs.forEach((tab, i) => {
      tab.tabIndex = i === index ? 0 : -1;
      tab.setAttribute('aria-selected', String(i === index));
      panels[i].hidden = i !== index;
    });
    draws[index]();
    if (focus) tabs[index].focus();
  }

  const keyboardTargets = {
    ArrowLeft: (index) => (index - 1 + tabs.length) % tabs.length,
    ArrowRight: (index) => (index + 1) % tabs.length,
    Home: () => 0,
    End: () => tabs.length - 1,
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(index));
    tab.addEventListener('keydown', (event) => {
      const target = keyboardTargets[event.key];
      if (!target) return;
      event.preventDefault();
      activate(target(index), true);
    });
  });

  const observer = new ResizeObserver(() => draws[active]());
  panels.forEach((panel) => observer.observe(panel.querySelector('canvas')));
  activate(0);
}
