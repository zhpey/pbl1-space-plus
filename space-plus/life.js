const dossiers = [
  {
    title: "火星的古湖泊",
    topic: "岩石里的旧环境",
    intro: "毅力号在耶泽罗撞击坑调查古老的三角洲。沉积物像按时间叠放的记录，当湖水和河流早已消失时，岩层仍能留下当时的水流和化学环境。",
    observations: "毅力号在撞击坑内拍到了倾斜叠置的沉积岩层，还观察到夹有大块砾石的较高岩层。科学家用岩层的形状和颗粒大小重建沉积环境。",
    hypothesis: "撞击坑曾经有湖泊，河流把泥沙送入湖中，后来又发生过强水流事件。细泥沉积在较平静的水域，有机会保存古环境留下的化学信息。",
    followUp: "比较细泥岩和粗砾石层的矿物组成，再看有机分子在岩层中的分布。判断它们的形成机制需要考虑地质反应、陨石输入与可能的生物过程。",
    image: "../media-archive/thumbnails/nasa-pia25884.jpg",
    alt: "机智号从空中拍摄位于贝尔瓦撞击坑边缘的毅力号",
    caption: "机智号拍摄毅力号，耶泽罗撞击坑区域",
    credit: "NASA / JPL-Caltech",
    imageSource: "https://images.nasa.gov/details/PIA25884",
    source: "https://science.nasa.gov/mission/mars-2020-perseverance/",
    sourceLabel: "NASA 毅力号任务"
  },
  {
    title: "木卫二的冰下海洋",
    topic: "在冰壳外寻找线索",
    intro: "木卫二表面交错着长条裂缝。冰壳遮住了内部，航天器要把影像、磁场和雷达数据放在一起，才能判断冰下面可能有什么。",
    observations: "伽利略号记录到木卫二附近的磁场变化，也拍摄了表面的裂缝和错动地形。木卫二运动时，穿过它的木星磁场随时间改变。",
    hypothesis: "全球性的咸水层能导电，在变化的外部磁场中产生感应磁场，因此可以解释部分磁测量结果。海水与岩石交换物质的途径仍是研究问题。",
    followUp: "木卫二快船将在多次飞越中用雷达探测冰壳内部，再用磁强计和重力测量交叉约束海洋的深度、盐度与冰壳结构。",
    image: "../media-archive/solar-system/thumbnails/pia16827.jpg",
    alt: "木卫二表面的极到极拼接影像，能看到交错的条带",
    caption: "伽利略号多次飞越拼接的木卫二影像",
    credit: "NASA / JPL-Caltech / University of Arizona",
    imageSource: "https://images.nasa.gov/details/PIA16827",
    source: "https://science.nasa.gov/mission/europa-clipper/",
    sourceLabel: "NASA 木卫二快船任务"
  },
  {
    title: "土卫二的南极喷流",
    topic: "飞过喷流就能采样",
    intro: "卡西尼号看到土卫二南极的裂缝喷出冰粒和水汽，并从喷流中飞过。在南极裂缝持续活动时，来自内部的材料能被送到航天器可达的高度。",
    observations: "卡西尼号在喷流及相关冰粒样本中测得水、盐类和有机成分。后续研究人员重新分析卡西尼号数据，在土星 E 环中源自土卫二的冰粒里识别出磷酸盐。",
    hypothesis: "可用的液态水、化学原料和潜在能量来源让这片海洋成为研究宜居性的目标。不同温度和岩石条件下的地质过程，也能产生许多这类化学成分。",
    followUp: "未来探测可多次穿越喷流，比较不同裂缝喷出的微粒，并区分来自海洋深处、冰壳和采样过程的化学变化。",
    image: "../media-archive/thumbnails/nasa-pia07758.jpg",
    alt: "阳光逆光照亮土卫二南极上方多道细长喷流",
    caption: "卡西尼号逆光拍摄的土卫二南极喷流",
    credit: "NASA / JPL",
    imageSource: "https://images.nasa.gov/details/PIA07758",
    source: "https://science.nasa.gov/saturn/moons/enceladus/",
    sourceLabel: "NASA 土卫二资料"
  },
  {
    title: "给系外行星的大气做检查",
    topic: "用恒星光识别气体",
    intro: "当行星从恒星前方经过时，恒星会变暗。一小部分星光掠过行星大气，不同气体会吸收不同波长的光。比较各波长变暗的程度，就能推断大气中的部分成分。",
    observations: "韦布望远镜观测了热气态巨行星 WASP-96 b 的凌日。一条光变曲线展示总亮度随时间的变化，透射光谱则比较不同波长的凌日深度。",
    hypothesis: "某些气体组合可能长期需要持续补充，因此可被当作候选生命迹象。恒星紫外线、大气化学、火山和测量误差都能改变气体组合的解释。",
    followUp: "重复观测多次凌日，检查恒星活动对光谱的影响，并同时测试含生命过程和仅含非生物过程的模型。气体组合需要结合行星大小、温度与大气结构来判断。",
    image: "../assets/odyssey/wasp96-transit.webp",
    alt: "韦布望远镜测得的 WASP-96 b 凌日光变曲线，亮度在凌日期间下降后恢复",
    caption: "WASP-96 b 凌日实测光变曲线与位置示意",
    credit: "NASA / ESA / CSA / STScI",
    imageSource: "https://science.nasa.gov/asset/webb/exoplanet-wasp-96-b-niriss-transit-light-curve/",
    source: "https://science.nasa.gov/exoplanets/search-for-life/",
    sourceLabel: "NASA 系外行星生命搜寻"
  },
  {
    title: "一段像外星广播的信号",
    topic: "检验技术迹象",
    intro: "寻找外星技术迹象的观测会检查无线电信号的频宽、频率随时间的变化，以及信号是否会在同一个天区反复出现。地面通信系统和望远镜附近的电子设备也会留下类似模式。",
    observations: "比邻星观测数据中曾出现一条窄带候选信号 BLC1。研究团队又搜索了相似的频率变化模式，发现多条与它形状相似的信号也出现在指向其他天区的观测中。",
    hypothesis: "如果确有遥远的发射源，多次独立观测应能把信号定位到同一方向。BLC1 的相似信号和频率关系更符合本地电子设备的干扰解释。",
    followUp: "将望远镜交替指向目标和对照天区，再用地理位置相隔很远的设备同步复测，检查当地通信记录及仪器状态。",
    source: "https://seti.berkeley.edu/blc1/",
    sourceLabel: "伯克利 SETI 对 BLC1 的分析"
  }
];

const evidenceTypes = {
  observation: "观测记录",
  hypothesis: "科学推断",
  fiction: "虚构设定"
};

const cases = [
  {
    subject: "火星岩层",
    statement: "毅力号拍摄的影像中出现了倾斜岩层，以及位于较高岩层中的大块砾石。",
    answer: "observation",
    explanation: "影像能直接记录岩层形状和砾石分布。用这些影像重建过去的湖泊和水流，则进入解释环节。"
  },
  {
    subject: "木卫二磁场",
    statement: "木卫二冰壳下的咸水层可以解释伽利略号测到的部分磁场变化。",
    answer: "hypothesis",
    explanation: "仪器记录的是磁场。研究人员借助导电流体的模型推断咸水层，并用后续测量缩小冰壳和海洋性质的可能范围。"
  },
  {
    subject: "冰下生态",
    statement: "一则太空故事写道，土卫二的发光生物会给南极喷流染上紫色。",
    answer: "fiction",
    explanation: "真实的喷流可以启发故事创作。发光生物及其染色机制来自故事设定。"
  },
  {
    subject: "凌日光谱",
    statement: "一颗温和岩质行星可能存在能持续补充大气气体的生命过程。",
    answer: "hypothesis",
    explanation: "这是可供比较的解释。需要先复测气体信号，再计算光化学和地质过程能否维持相同的气体水平。"
  },
  {
    subject: "无线电记录",
    statement: "研究团队在与比邻星方向不同的观测记录里，也找到了与 BLC1 相似的信号。",
    answer: "observation",
    explanation: "对照方向的数据是实际记录。相似信号的频率关系还能帮助检验本地干扰的解释。"
  },
  {
    subject: "跨世界通信",
    statement: "一篇角色日志描述，提瓦特的研究者借助地脉把消息发送到另一颗行星。",
    answer: "fiction",
    explanation: "地脉通信属于本站的幻想延伸。真实的技术迹象研究使用电波、光等可测信号，并检验其频率、时序和来源。"
  }
];

function renderDossier(dossier) {
  const figure = dossier.image ? `
    <figure class="life-figure">
      <img class="life-image" src="${dossier.image}" alt="${dossier.alt}" loading="lazy" decoding="async">
      <figcaption>${dossier.caption} · <a href="${dossier.imageSource}">${dossier.credit}</a></figcaption>
    </figure>` : "";

  return `
    <article class="life-dossier">
      ${figure}
      <div class="life-copy">
        <p class="life-tag">${dossier.topic}</p>
        <h3>${dossier.title}</h3>
        <p>${dossier.intro}</p>
        <details class="life-details">
          <summary>展开观测和下一步研究</summary>
          <dl class="life-facts">
            <dt>观测记录</dt>
            <dd>${dossier.observations}</dd>
            <dt>科学推断</dt>
            <dd>${dossier.hypothesis}</dd>
            <dt>怎么复核</dt>
            <dd>${dossier.followUp}</dd>
          </dl>
          <a class="life-source" href="${dossier.source}">${dossier.sourceLabel}</a>
        </details>
      </div>
    </article>`;
}

export function renderLife() {
  const options = Object.entries(evidenceTypes).map(([value, label]) => `
    <button type="button" data-evidence="${value}" aria-pressed="false">${label}</button>`);

  return `
    <section id="life" class="chapter life-chapter" aria-labelledby="life-title">
      <header class="chapter-heading">
        <p class="chapter-kicker">天体生物学</p>
        <h2 id="life-title">外星生命搜寻</h2>
        <p>从火星古湖泊一路追到遥远恒星。探测器已经找到过水活动、冰下海洋和大气化学的线索，地球之外是否存在生命仍待验证。</p>
      </header>
      <div class="life-grid">${dossiers.map(renderDossier).join("")}</div>
      <section class="life-challenge" aria-labelledby="life-challenge-title">
        <h3 id="life-challenge-title">给太空线索归类</h3>
        <p>把仪器记录、从证据得到的解释和故事设定分别归类。每道题答完可查看解析。</p>
        <p class="life-counter">第 1 / ${cases.length} 题</p>
        <h4 class="life-case" id="life-case-title" tabindex="-1">${cases[0].subject}</h4>
        <p class="life-statement" id="life-case-statement">${cases[0].statement}</p>
        <div class="life-options" role="group" aria-labelledby="life-case-title" aria-describedby="life-case-statement">${options.join("")}</div>
        <p class="life-feedback" role="status" aria-atomic="true"></p>
        <div class="life-controls">
          <button class="life-next" type="button" disabled>下一题</button>
          <button class="life-reset" type="button">重新开始</button>
        </div>
      </section>
    </section>`;
}

export function setupLife(root) {
  const challenge = root.querySelector(".life-challenge");
  if (!challenge || challenge.dataset.ready) return;

  challenge.dataset.ready = "true";

  const counter = challenge.querySelector(".life-counter");
  const subject = challenge.querySelector(".life-case");
  const statement = challenge.querySelector(".life-statement");
  const feedback = challenge.querySelector(".life-feedback");
  const options = challenge.querySelectorAll("[data-evidence]");
  const next = challenge.querySelector(".life-next");
  const reset = challenge.querySelector(".life-reset");
  let currentIndex = 0;
  let tally = 0;
  let submitted = false;

  function showCase() {
    const current = cases[currentIndex];
    submitted = false;
    counter.textContent = `第 ${currentIndex + 1} / ${cases.length} 题`;
    subject.textContent = current.subject;
    statement.textContent = current.statement;
    feedback.textContent = "";
    delete feedback.dataset.state;
    next.textContent = currentIndex === cases.length - 1 ? "查看结果" : "下一题";
    next.disabled = true;
    options.forEach((option) => {
      option.setAttribute("aria-pressed", "false");
      option.removeAttribute("aria-disabled");
    });
    subject.focus();
  }

  options.forEach((option) => {
    option.addEventListener("click", () => {
      if (submitted) return;

      const current = cases[currentIndex];
      const correct = option.dataset.evidence === current.answer;
      if (correct) tally += 1;

      submitted = true;
      option.setAttribute("aria-pressed", "true");
      options.forEach((choice) => choice.setAttribute("aria-disabled", "true"));
      feedback.dataset.state = correct ? "correct" : "review";
      const result = correct ? "答对了。" : `正确分类为${evidenceTypes[current.answer]}。`;
      feedback.textContent = `${result}${current.explanation}`;
      next.disabled = false;
    });
  });

  next.addEventListener("click", () => {
    if (currentIndex < cases.length - 1) {
      currentIndex += 1;
      showCase();
      return;
    }

    counter.textContent = `已完成 ${cases.length} 道题`;
    feedback.dataset.state = "complete";
    feedback.textContent += ` 本轮答对 ${tally} / ${cases.length} 题。`;
    reset.focus();
    next.disabled = true;
  });

  reset.addEventListener("click", () => {
    currentIndex = 0;
    tally = 0;
    showCase();
  });
}
