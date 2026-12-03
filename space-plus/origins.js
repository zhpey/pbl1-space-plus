const epochs = [
  {
    id: "nuclei",
    time: "最初几分钟",
    label: "轻元素形成",
    title: "炽热宇宙开始冷却",
    story: "约 138 亿年前，宇宙处于比今天更热、更致密的状态。空间膨胀的同时，物质也在冷却。最初几分钟里，部分质子和中子结合成氘、氦等轻元素的原子核。",
    evidence: "研究人员用原始气体云的吸收谱估算氘的丰度，并与大爆炸核合成模型比较。模型的氘丰度对普通物质密度很敏感。",
    question: "早期宇宙的条件怎样影响这些原子核的比例？不同观测可以交叉检验同一组参数。",
    source: { url: "https://science.nasa.gov/universe/the-big-bang/", label: "NASA 宇宙早期演化" },
    metric: { value: "约 138 亿年", label: "标准宇宙学模型估算的宇宙年龄" },
  },
  {
    id: "background",
    time: "约 38 万年后",
    label: "宇宙逐渐透明",
    title: "光开始长距离传播",
    story: "早期物质中有大量自由电子，光容易被反复散射。约 38 万年后，电子与原子核逐渐结合成中性原子，大部分光子从此能够穿过宇宙空间。随宇宙持续膨胀，这些光的波长被拉长，今天可用微波仪器观测。",
    evidence: "普朗克卫星记录了宇宙微波背景在各方向的微小温度差异。研究人员用不同角尺度上的涨落特征来约束宇宙的物质组成及演化历史。",
    question: "温度略高或略低的区域分布在多大的角尺度上？这种统计信息可以用来检验模型。",
    source: {
      url: "https://www.esa.int/articles/about-us/directorates/science/planck/planck-and-the-cosmic-microwave-background",
      label: "ESA 普朗克与宇宙微波背景",
    },
    metric: { value: "约 2.73 K", label: "今天宇宙微波背景的平均温度" },
  },
  {
    id: "dawn",
    time: "最初几亿年",
    label: "第一批星光",
    title: "恒星与星系逐渐点亮宇宙",
    story: "在引力作用下，一些区域中的物质不断聚集，气体逐渐形成第一批恒星和早期星系。年轻恒星发出的高能紫外光能使周围的中性氢电离，推动了宇宙再电离。",
    evidence: "韦布可以观察许多早期星系。图中的 GS-NDG-9422 来自宇宙年龄约 10 亿年时。研究团队比较它的光谱和模型，检验强烈的气体辐射如何改变早期星系的光谱形状。",
    question: "第一批恒星何时形成，以及哪些光源主导了再电离，仍需要更多光谱和其他观测来约束。",
    source: { url: "https://science.nasa.gov/mission/webb/early-universe/", label: "NASA 韦布早期宇宙研究" },
    image: {
      file: "weic2424a.jpg",
      width: 600,
      height: 600,
      alt: "韦布深空图用框标出早期星系 GS-NDG-9422，旁边展示放大局部",
      caption: "韦布观测的早期星系 GS-NDG-9422",
      credit: "NASA, ESA, CSA, STScI, A. Cameron (University of Oxford)",
      url: "https://esawebb.org/images/weic2424a/",
    },
  },
  {
    id: "solar",
    time: "距今约 46 亿年",
    label: "太阳系诞生",
    title: "气体与尘埃形成太阳和行星",
    story: "几代恒星在一生中产生并散布碳、氧等较重元素。约 46 亿年前，一片富含气体与尘埃的云在引力下收缩，形成太阳和周围的盘。盘中的固体颗粒逐渐聚集，最终构成行星等天体。",
    evidence: "研究人员用陨石中放射性同位素的衰变估算太阳系早期固体的年龄。望远镜在猎户座星云等区域看到的年轻恒星圆盘，则为行星形成提供了可以直接观察的其他实例。",
    question: "周围恒星的辐射会怎样影响气体、尘埃和水分子？望远镜能在不同形成环境之间做对照。",
    source: { url: "https://science.nasa.gov/solar-system/solar-system-facts/", label: "NASA 太阳系概况" },
    image: {
      file: "weic2315a.jpg",
      width: 600,
      height: 428,
      alt: "观测拼图逐级放大，显示猎户座星云中年轻恒星附近的原行星盘",
      caption: "猎户座星云中的原行星盘 d203-506",
      credit: "ESA/Webb, NASA, CSA, M. Zamani (ESA/Webb), the PDRs4All ERS Team",
      url: "https://esawebb.org/images/weic2315a/",
    },
  },
  {
    id: "today",
    time: "今天",
    label: "从深场回看过去",
    title: "一幅深场图，多个宇宙年代",
    story: "光在空间中传播需要时间。一束光在数十亿年前离开遥远星系，今天才有可能抵达望远镜。深场图像将观测方向相近、距离和发光年代不同的天体投影在一张图上。",
    evidence: "光谱能为具体天体提供距离和年代的线索。已知实验室中的谱线位置后，可量出观测时谱线位移的比例，也就是红移。把红移转换为宇宙年龄还需采用膨胀模型。",
    question: "当同一条谱线的波长被拉得更长，仪器需要转到哪个波段？可以用下方实验亲手比较。",
    source: { url: "https://science.nasa.gov/universe/galaxies/", label: "NASA 星系研究" },
    image: {
      file: "heic0406a.jpg",
      width: 600,
      height: 600,
      alt: "哈勃超深场中有大量不同形状和亮度的遥远星系",
      caption: "哈勃太空望远镜的超深场观测",
      credit: "NASA, ESA, S. Beckwith (STScI) and the HUDF Team",
      url: "https://esahubble.org/images/heic0406a/",
    },
  },
];

const restWavelength = 121.6;
const spectrumStart = 100;
const spectrumEnd = 1800;
const visibleStart = 380;
const infraredStart = 750;

function bandPosition(wavelength) {
  return 100 * Math.log(wavelength / spectrumStart) / Math.log(spectrumEnd / spectrumStart);
}

function renderEpoch(epoch, index) {
  const { id, time, title, story, evidence, question, source, metric, image } = epoch;
  const visual = image ? `
    <figure class="origins-figure">
      <img src="../media-archive/deep-sky/thumbnails/${image.file}" width="${image.width}" height="${image.height}" alt="${image.alt}" loading="lazy" decoding="async">
      <figcaption>
        ${image.caption}<br>
        ${image.credit} · <a href="${image.url}">影像来源</a>
      </figcaption>
    </figure>` : `
    <div class="origins-stat">
      <strong>${metric.value}</strong>
      <p>${metric.label}</p>
    </div>`;

  return `
    <article id="origins-panel-${id}" class="origins-epoch" role="tabpanel" aria-labelledby="origins-tab-${id}" tabindex="0"${index ? " hidden" : ""}>
      <div class="origins-copy">
        <p class="origins-time">${time}</p>
        <h3>${title}</h3>
        <p>${story}</p>
        <dl class="origins-evidence">
          <dt>观测线索</dt>
          <dd>${evidence}</dd>
          <dt>继续追问</dt>
          <dd>${question}</dd>
        </dl>
        <a class="origins-source" href="${source.url}">${source.label}</a>
      </div>
      ${visual}
    </article>`;
}

export function renderOrigins() {
  return `
    <section id="origins" class="chapter origins-chapter" aria-labelledby="origins-title">
      <header class="chapter-heading">
        <h2 id="origins-title">宇宙从哪里来？</h2>
        <p>从最初的轻元素到今天望远镜收到的星光，沿着五个时期，看看人类如何重建宇宙的历史。</p>
      </header>
      <div class="origins-timeline" role="tablist" aria-label="宇宙时间轴">
        ${epochs.map(({ id, time, label }, index) => `
          <button id="origins-tab-${id}" type="button" role="tab" aria-controls="origins-panel-${id}" aria-selected="${index === 0}" tabindex="${index ? -1 : 0}">
            <span>${time}</span><strong>${label}</strong>
          </button>
        `).join("")}
      </div>
      ${epochs.map(renderEpoch).join("")}
      <section class="origins-lab" aria-labelledby="origins-lab-title">
        <h3 id="origins-lab-title">做一次红移实验</h3>
        <p>调整宇宙学红移 z，追踪氢的莱曼 α 谱线。它发出时处在紫外波段，波长约为 121.6 纳米。看看遥远星系的同一条谱线会落在哪个波段。</p>
        <label class="origins-slider" for="origins-redshift">
          <span>红移 z</span>
          <output id="origins-redshift-value" for="origins-redshift">0.0</output>
        </label>
        <input id="origins-redshift" type="range" min="0" max="12" step="0.1" value="0" aria-describedby="origins-equation">
        <div class="origins-presets">
          <button type="button" data-origins-z="0">实验室基准</button>
          <button type="button" data-origins-z="3">红移 3</button>
          <button type="button" data-origins-z="8">红移 8</button>
        </div>
        <div class="origins-spectrum" aria-hidden="true" style="--origins-visible:${bandPosition(visibleStart)}%;--origins-infrared:${bandPosition(infraredStart)}%">
          <div class="origins-spectrum-bands"><span>紫外</span><span>可见</span><span>近红外</span></div>
          <div class="origins-spectrum-marker"></div>
        </div>
        <p class="origins-spectrum-reading" id="origins-spectrum-reading" role="status"></p>
        <p id="origins-equation">观测波长 = 121.6 × (1 + z) 纳米。色带用对数刻度展示波长，波段边界取近似值。实际观测中，星系附近以及星际空间中的中性氢也会吸收这条谱线。</p>
      </section>
    </section>`;
}

export function setupOrigins(root) {
  const section = root.querySelector("#origins");
  if (!section) return;

  const tabs = [...section.querySelectorAll("[role='tab']")];
  const panels = [...section.querySelectorAll("[role='tabpanel']")];

  function selectEpoch(index) {
    tabs.forEach((tab, position) => {
      const selected = position === index;
      tab.tabIndex = selected ? 0 : -1;
      tab.setAttribute("aria-selected", String(selected));
      panels[position].hidden = !selected;
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectEpoch(index));
    tab.addEventListener("keydown", (event) => {
      const destinations = {
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };
      const next = destinations[event.key];
      if (next === undefined) return;
      event.preventDefault();
      selectEpoch(next);
      tabs[next].focus();
    });
  });

  const slider = section.querySelector("#origins-redshift");
  const value = section.querySelector("#origins-redshift-value");
  const reading = section.querySelector("#origins-spectrum-reading");
  const spectrum = section.querySelector(".origins-spectrum");

  function updateSpectrum() {
    const redshift = slider.valueAsNumber;
    const wavelength = restWavelength * (1 + redshift);
    let band = "紫外波段";
    if (wavelength >= infraredStart) band = "近红外波段";
    else if (wavelength >= visibleStart) band = "可见光波段";
    value.textContent = redshift.toFixed(1);
    spectrum.style.setProperty("--origins-marker", `${bandPosition(wavelength)}%`);
    reading.textContent = `观测波长约 ${wavelength.toFixed(1)} 纳米，落在${band}。`;
  }

  slider.addEventListener("input", updateSpectrum);
  section.querySelectorAll("[data-origins-z]").forEach((button) => {
    button.addEventListener("click", () => {
      slider.value = button.dataset.originsZ;
      updateSpectrum();
    });
  });
  updateSpectrum();
}
