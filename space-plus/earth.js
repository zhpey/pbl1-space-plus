const classDays = 200;
const dailyHours = 7;
const oldWatts = 36;
const ledWatts = 18;

const observations = [
  {
    title: '从轨道看夜间灯光',
    image: '../media-archive/originals/nasa-gsfc_20171208_archive_e001593.jpg',
    alt: '面向大西洋的地球夜面，北美和欧洲的城市灯光沿海岸和内陆展开',
    width: 1920,
    height: 1080,
    caption: '黑色弹珠 · 2012 年夜光合成影像',
    credit: 'NASA Earth Observatory / NOAA NGDC',
    source: 'https://images.nasa.gov/details/GSFC_20171208_Archive_e001593',
    reading: '苏奥米国家极轨卫星的 VIIRS 仪器能在夜间记录微弱的可见光。从这张合成影像中可以辨认密集的城市和交通沿线。比较长期变化时，还要对照观测条件、光源类型和地面的用电记录。',
  },
  {
    title: '在冰川边界上找变化',
    image: '../media-archive/solar-system/thumbnails/gsfc-20171208-archive-e000507.jpg',
    alt: '阿拉斯加马拉斯皮纳冰川从山区流入平原，深色岩屑在浅色冰面形成弧带',
    width: 900,
    height: 900,
    caption: 'Landsat 8 观测 · 阿拉斯加马拉斯皮纳冰川',
    credit: 'NASA Earth Observatory / Jesse Allen / USGS',
    source: 'https://images.nasa.gov/details/GSFC_20171208_Archive_e000507',
    reading: '暗色弧带是冰川流动时携带的岩屑。研究人员用同一区域、相近季节的多期影像追踪冰川边界，再用长期气温和降水记录研究变化原因。',
  },
];

function renderObservation({ title, image, alt, width, height, caption, credit, source, reading }) {
  return `<article class="earth-observation">
    <figure>
      <img src="${image}" alt="${alt}" width="${width}" height="${height}" loading="lazy" decoding="async">
      <figcaption>${caption} · <a href="${source}" target="_blank" rel="noopener noreferrer">${credit} ↗</a></figcaption>
    </figure>
    <div class="earth-observation-copy">
      <h3>${title}</h3>
      <p>${reading}</p>
    </div>
  </article>`;
}

function renderEnergyRow(id, label) {
  return `<div class="earth-energy-row" data-energy-row="${id}">
    <span id="earth-energy-${id}">${label}</span>
    <strong></strong>
    <meter min="0" max="1" value="0" aria-labelledby="earth-energy-${id}"></meter>
  </div>`;
}

export function renderEarth() {
  return `
    <section id="earth" class="chapter earth-chapter" aria-labelledby="earth-title">
      <header class="chapter-heading">
        <p class="chapter-kicker">地球观测</p>
        <h2 id="earth-title">守护地球</h2>
        <p>从轨道上可以看到城市亮起，也能追踪冰川随时间改变的边界。回到校园，一次用电记录也能帮我们比较两种做法的效果。</p>
      </header>
      <div class="earth-observations">
        ${observations.map(renderObservation).join('')}
      </div>
      <section class="earth-energy" aria-labelledby="earth-energy-title">
        <header class="earth-energy-heading">
          <h3 id="earth-energy-title">给教学楼做一次照明用电实验</h3>
          <p>选一组灯，估计这片区域每天空置多久。看看更换灯具和空置时关灯，分别能省下多少电。</p>
        </header>
        <div class="earth-energy-workbench">
          <div class="earth-inputs">
            <div class="earth-field">
              <label for="earth-fixtures">灯具数量</label>
              <output id="earth-fixtures-value" for="earth-fixtures" aria-hidden="true"></output>
              <input type="range" id="earth-fixtures" min="5" max="100" step="1" value="20">
            </div>
            <div class="earth-field">
              <label for="earth-vacant">每天可关灯的空置时间</label>
              <output id="earth-vacant-value" for="earth-vacant" aria-hidden="true"></output>
              <input type="range" id="earth-vacant" min="0" max="4" step="0.25" value="1.5">
            </div>
            <button type="button" data-earth-reset>恢复初始设置</button>
          </div>
          <div class="earth-energy-results" aria-label="一学年预计照明用电">
            <h4>一学年预计用电</h4>
            ${renderEnergyRow('baseline', '原有灯具')}
            ${renderEnergyRow('led', '只换用 LED')}
            ${renderEnergyRow('schedule', '换用 LED 并在空置时关灯')}
            <p class="earth-savings" role="status" aria-atomic="true"></p>
          </div>
        </div>
        <details class="earth-method">
          <summary>查看实验设定与计算过程</summary>
          <p>假设一学年有 ${classDays} 个使用日，原计划每天照明 ${dailyHours} 小时。假设原灯具为 ${oldWatts} W，替换后的 LED 为 ${ledWatts} W，两者能提供同等照明。方案三保留有人使用时的照明，并只在空闲时段关闭本区灯具。</p>
          <p>耗电量（kWh）＝灯具数量 × 单灯功率（W）× 每日照明小时数 × 使用天数 ÷ 1000。现场可从灯具铭牌或设备台账取得功率，再用一周的实际开灯记录修正使用时长。<a href="https://www.eia.gov/energyexplained/electricity/measuring-electricity.php" target="_blank" rel="noopener noreferrer">EIA 用电量计量资料 ↗</a></p>
        </details>
      </section>
      <section class="earth-actions" aria-labelledby="earth-actions-title">
        <h3 id="earth-actions-title">把观测带回校园</h3>
        <div>
          <article>
            <h4>查找长期亮灯的区域</h4>
            <p>连续五天在同一时间记录空教室和走廊的灯光，注明是否有人、是否有充足日光，带着记录和后勤讨论分区照明。</p>
          </article>
          <article>
            <h4>画一张校园热环境地图</h4>
            <p>选树荫、草地和裸露硬化地面，在相近时间测地表温度。按同样的方法复测，把行人需要遮阴的地点标在图上。</p>
          </article>
          <article>
            <h4>给漏水做一张记录卡</h4>
            <p>在不影响使用的时段，用有刻度的容器量一分钟滴水的体积，记录位置和时间，报修后用同一方法复查。</p>
          </article>
        </div>
      </section>
    </section>`;
}

const numberFormat = new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 2 });

export function setupEarth(root) {
  const section = root.matches?.('#earth') ? root : root.querySelector('#earth');
  if (!section || section.dataset.ready) return;
  section.dataset.ready = 'true';

  const fixtures = section.querySelector('#earth-fixtures');
  const vacant = section.querySelector('#earth-vacant');
  const fixturesValue = section.querySelector('#earth-fixtures-value');
  const vacantValue = section.querySelector('#earth-vacant-value');
  const rows = [...section.querySelectorAll('[data-energy-row]')].map((row) => ({
    reading: row.querySelector('strong'),
    bar: row.querySelector('meter'),
  }));
  const savings = section.querySelector('.earth-savings');

  function refreshEnergy() {
    const fixtureCount = fixtures.valueAsNumber;
    const vacantHours = vacant.valueAsNumber;
    const factor = fixtureCount * classDays / 1000;
    const baseline = factor * oldWatts * dailyHours;
    const led = factor * ledWatts * dailyHours;
    const withSchedule = factor * ledWatts * (dailyHours - vacantHours);
    const reduced = baseline - withSchedule;
    const percentage = reduced / baseline * 100;

    fixturesValue.value = `${fixtureCount} 盏`;
    vacantValue.value = `${vacantHours} 小时`;
    fixtures.setAttribute('aria-valuetext', fixturesValue.value);
    vacant.setAttribute('aria-valuetext', vacantValue.value);

    [baseline, led, withSchedule].forEach((energy, index) => {
      const { reading, bar } = rows[index];
      reading.textContent = `${numberFormat.format(energy)} kWh`;
      bar.max = baseline;
      bar.value = energy;
    });
    savings.textContent = `采用第三种方案，预计一学年少用 ${numberFormat.format(reduced)} kWh，照明用电减少 ${numberFormat.format(percentage)}%。`;
  }

  fixtures.addEventListener('input', refreshEnergy);
  vacant.addEventListener('input', refreshEnergy);
  section.querySelector('[data-earth-reset]').addEventListener('click', () => {
    fixtures.value = fixtures.defaultValue;
    vacant.value = vacant.defaultValue;
    refreshEnergy();
  });
  refreshEnergy();
}
