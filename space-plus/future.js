const examples = [
  {
    title: '去月球南极找水',
    image: '../media-archive/solar-system/thumbnails/pia00001.jpg',
    alt: '以月球南极为中心的克莱门汀号拼接影像',
    credit: '克莱门汀号观测 · NASA / JPL / USGS',
    imageSource: 'https://images.nasa.gov/details/PIA00001',
    observed: '轨道器已经在月球极区积累了地形、温度和照明数据。部分凹地长时间收不到阳光，低温有助于水冰保存。',
    future: '机器人可以在向阳坡和背阴凹地分别测温和取样，比较水冰分布，再判断哪里值得深入调查。',
    sourceTitle: 'NASA 月球勘测轨道飞行器',
    source: 'https://science.nasa.gov/mission/lro/',
  },
  {
    title: '在火星就地制氧',
    image: '../media-archive/thumbnails/nasa-pia23824.jpg',
    alt: '地面工程人员在毅力号火星车底部安装机智号',
    credit: '毅力号与机智号地面装配 · NASA / JPL',
    imageSource: 'https://images.nasa.gov/details/PIA23824',
    observed: '毅力号搭载的 MOXIE 已演示从火星大气中的二氧化碳提取氧气。任务期间共制得 122 克氧气。',
    future: '更大的系统可能为返程火箭制备氧化剂。持续运行需要稳定供电，还要验证储存和输送。',
    sourceTitle: 'NASA MOXIE 实验结果',
    source: 'https://www.nasa.gov/centers-and-facilities/jpl/nasas-oxygen-generating-experiment-moxie-completes-mars-mission/',
  },
  {
    title: '让太空用水循环起来',
    image: '../media-archive/thumbnails/nasa-iss063e062018.jpg',
    alt: '国际空间站命运号实验舱内的微重力实验设备',
    credit: '国际空间站命运号舱内 · NASA / JSC',
    imageSource: 'https://images.nasa.gov/details/iss063e062018',
    observed: '国际空间站回收呼吸与汗液形成的水汽，也处理尿液。改进设备后，团队演示了 98% 的总体水回收率。',
    future: '更远的载人飞行补给间隔更长，需要维持滤材、检测水质并准备备用水源。',
    sourceTitle: 'NASA 空间站水回收试验',
    source: 'https://www.nasa.gov/missions/station/iss-research/nasa-achieves-water-recovery-milestone-on-international-space-station/',
  },
];

const instruments = [
  { id: 'camera', name: '全景相机', mass: 2, energy: 12, use: '记录岩层和落脚点' },
  { id: 'thermal', name: '温度探针', mass: 1, energy: 15, use: '比较表面与浅层温度' },
  { id: 'drill', name: '浅层取样钻', mass: 5, energy: 55, use: '采集浅层月壤' },
  { id: 'relay', name: '通信中继', mass: 3, energy: 16, use: '在地形遮挡时转发数据' },
];

const batteries = [
  { name: '标准电池', mass: 2, energy: 110 },
  { name: '扩容电池', mass: 5, energy: 195 },
];

const scenarios = [
  {
    name: '向阳山脊地形测绘',
    goal: '拍摄地形并测量日照下的表面温度。',
    needs: ['camera', 'thermal'],
    distance: 2,
    overhead: 20,
    solar: 30,
    reserve: 25,
  },
  {
    name: '背阴凹地水冰调查',
    goal: '对浅层月壤取样，并测量样本附近的温度。',
    needs: ['thermal', 'drill'],
    distance: 3.5,
    overhead: 30,
    solar: 0,
    reserve: 30,
  },
  {
    name: '长程巡视与通信',
    goal: '传回沿途影像。山脊会遮挡直接通信。',
    needs: ['camera', 'relay'],
    distance: 4.5,
    overhead: 20,
    solar: 24,
    reserve: 35,
  },
];

const massLimit = 11;
const energyPerKilometer = 18;

function link(url, label) {
  return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
}

function renderExamples() {
  return examples.map(({ title, image, alt, credit, imageSource, observed, future, source, sourceTitle }) => `
    <article class="future-example">
      <figure>
        <img src="${image}" alt="${alt}" loading="lazy" decoding="async">
        <figcaption>${link(imageSource, credit)}</figcaption>
      </figure>
      <div class="future-example-copy">
        <h3>${title}</h3>
        <p><strong>已有成果</strong> ${observed}</p>
        <p><strong>后续方向</strong> ${future}</p>
        <p class="future-source">${link(source, sourceTitle)}</p>
      </div>
    </article>
  `).join('');
}

function renderPlanner() {
  return `
    <section class="future-planner" aria-labelledby="future-planner-title">
      <h3 id="future-planner-title">月球机器人任务规划</h3>
      <p>选一项任务，给机器人配电池和仪器。出发前需要装齐任务设备、控制重量，并留够应急用电。</p>
      <form class="future-planner-grid">
        <div class="future-controls">
          <label for="future-scenario">任务</label>
          <select id="future-scenario">
            ${scenarios.map(({ name }, index) => `<option value="${index}">${name}</option>`).join('')}
          </select>
          <p id="future-goal"></p>
          <label for="future-battery">电池</label>
          <select id="future-battery">
            ${batteries.map(({ name, mass, energy }, index) => `<option value="${index}">${name} · ${mass} kg · ${energy} Wh</option>`).join('')}
          </select>
          <fieldset class="future-instruments">
            <legend>仪器</legend>
            ${instruments.map(({ id, name, mass, energy, use }) => `
              <label>
                <input type="checkbox" name="future-instrument" value="${id}"${scenarios[0].needs.includes(id) ? ' checked' : ''}>
                <span><strong>${name}</strong><small>${use} · ${mass} kg · ${energy} Wh</small></span>
              </label>
            `).join('')}
          </fieldset>
        </div>
        <div class="future-budget">
          <h4>返航预算</h4>
          <ul class="future-costs" aria-label="路线和用电信息">
            <li><span>往返路线</span><strong data-future-distance></strong></li>
            <li><span>行驶用电</span><strong data-future-drive></strong></li>
            <li><span>保温与基础通信</span><strong data-future-overhead></strong></li>
            <li><span>仪器用电</span><strong data-future-instruments></strong></li>
            <li><span>途中太阳能补给</span><strong data-future-solar></strong></li>
            <li><span>返航所需最低电量</span><strong data-future-reserve></strong></li>
          </ul>
          <div class="future-meter">
            <label for="future-mass-meter">电池和仪器总重 <strong data-future-mass></strong></label>
            <meter id="future-mass-meter" min="0" max="${massLimit}" optimum="0" high="${massLimit - 1}" value="0"></meter>
          </div>
          <div class="future-meter" data-future-energy>
            <label for="future-energy-meter">预计返航电量 <strong data-future-remaining></strong></label>
            <meter id="future-energy-meter" min="0" max="110" low="25" optimum="110" value="0"></meter>
          </div>
          <div class="future-actions">
            <button type="submit">核对任务方案</button>
            <button type="reset">重置</button>
          </div>
          <div class="future-result" role="status" aria-atomic="true" hidden></div>
        </div>
      </form>
      <details class="future-assumptions">
        <summary>查看模型假设</summary>
        <p>这是虚构的教学任务。往返耗电按每千米 ${energyPerKilometer} Wh 计算，保温与基础通信耗电按场景给定。电池与仪器总重上限为 ${massLimit} kg。返航电量等于电池电量加途中太阳能补给，再减去行驶、基础和仪器耗电。模型采用固定供电和能耗，真实任务还需要考虑随时间变化的功率、地形、设备效率和温度。</p>
      </details>
    </section>
  `;
}

export function renderFuture() {
  return `
    <section class="chapter future-chapter" id="future" aria-labelledby="future-title">
      <header class="chapter-heading">
        <p class="chapter-kicker">从现有技术到下一次远征</p>
        <h2 id="future-title">探索未来</h2>
        <p>从月球南极的取样任务，到火星制氧和太空用水循环。看看哪些技术已做过实验，再给自己的机器人安排一次月面远征。</p>
      </header>
      <div class="future-examples">${renderExamples()}</div>
      ${renderPlanner()}
      <details class="future-horizon">
        <summary>更远的未来 · 太阳和宇宙会怎样？</summary>
        <p>大约 50 亿年后，太阳将进入红巨星阶段，外层大幅膨胀，随后演化为白矮星。不同质量的恒星有不同的寿命和归宿。 ${link('https://science.nasa.gov/sun/facts/', 'NASA 太阳的演化')}</p>
        <p>遥远超新星等观测显示宇宙近代在加速膨胀。如果暗能量一直像宇宙学常数那样保持稳定，宇宙将继续加速膨胀。暗能量的物理性质仍有待观测检验。 ${link('https://science.nasa.gov/dark-energy/', 'NASA 暗能量专题')}</p>
      </details>
    </section>
  `;
}

export function setupFuture(root) {
  const section = root.matches?.('#future') ? root : root.querySelector('#future');
  if (!section || section.dataset.ready) return;
  section.dataset.ready = 'true';

  const form = section.querySelector('form');
  const scenarioField = form.querySelector('#future-scenario');
  const batteryField = form.querySelector('#future-battery');
  const goal = form.querySelector('#future-goal');
  const massMeter = form.querySelector('#future-mass-meter');
  const energyMeter = form.querySelector('#future-energy-meter');
  const energyBudget = form.querySelector('[data-future-energy]');
  const result = form.querySelector('.future-result');
  const readings = Object.fromEntries(
    ['distance', 'drive', 'overhead', 'instruments', 'solar', 'reserve', 'mass', 'remaining']
      .map((name) => [name, form.querySelector(`[data-future-${name}]`)])
  );

  function update() {
    const { distance, goal: taskGoal, overhead, solar, reserve, needs } = scenarios[scenarioField.selectedIndex];
    const battery = batteries[batteryField.selectedIndex];
    const selectedValues = new FormData(form).getAll('future-instrument');
    const selected = instruments.filter(({ id }) => selectedValues.includes(id));
    const mass = selected.reduce((total, instrument) => total + instrument.mass, battery.mass);
    const instrumentEnergy = selected.reduce((total, instrument) => total + instrument.energy, 0);
    const drive = distance * energyPerKilometer;
    const remaining = battery.energy + solar - drive - overhead - instrumentEnergy;
    const missing = instruments
      .filter(({ id }) => needs.includes(id) && !selectedValues.includes(id))
      .map(({ name }) => name);
    goal.textContent = taskGoal;

    const values = {
      distance: `${distance} km`,
      drive: `${drive} Wh`,
      overhead: `${overhead} Wh`,
      instruments: `${instrumentEnergy} Wh`,
      solar: `${solar} Wh`,
      reserve: `${reserve} Wh`,
      mass: `${mass} / ${massLimit} kg`,
      remaining: `${remaining} Wh`,
    };
    for (const [name, value] of Object.entries(values)) readings[name].textContent = value;
    massMeter.value = Math.min(mass, massLimit);
    massMeter.parentElement.dataset.over = String(mass > massLimit);
    energyMeter.max = battery.energy + solar;
    energyMeter.optimum = energyMeter.max;
    energyMeter.low = reserve;
    energyMeter.value = Math.max(0, remaining);
    energyBudget.dataset.over = String(remaining < reserve);
    return { mass, remaining, reserve, missing };
  }

  function clearResult() {
    result.hidden = true;
    result.textContent = '';
  }

  form.addEventListener('change', () => {
    update();
    clearResult();
  });
  form.addEventListener('reset', () => {
    requestAnimationFrame(() => {
      update();
      clearResult();
    });
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const { mass, remaining, reserve, missing } = update();
    const issues = [];
    if (missing.length) issues.push(`还缺少${missing.join('、')}。`);
    if (mass > massLimit) issues.push(`超出载荷上限 ${mass - massLimit} kg。`);
    if (remaining < reserve) issues.push(`距离应急电量要求还差 ${reserve - remaining} Wh。`);
    result.textContent = issues.length
      ? `请调整方案。${issues.join('')}`
      : `方案通过。机器人具备所需仪器，返航后预计剩余 ${remaining} Wh，比应急要求多 ${remaining - reserve} Wh。`;
    result.dataset.state = issues.length ? 'review' : 'correct';
    result.hidden = false;
  });
  update();
}
