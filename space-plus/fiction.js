const regions = [
  {
    id: "wind",
    name: "听风高原",
    inspiration: "蒙德的长风与开阔山地",
    observation: "探测器越过终年迎风的山脊。峡口气流贴着坡面抬升，细尘在开阔地留下平行波纹。随风移动的白点连续三次在同一条上升气流里折返。",
    lifeName: "帆翼群",
    life: "半透明的帆翼铺开时像一枚薄薄的种子。它会改变翼缘倾角，沿上升气流折返，并把从雾滴里滤到的有机颗粒带回背风面的巢。离开峡口之后，翼面会折叠成一条窄缝，减少失水。",
    analogy: "真实火星的沙丘和波纹也由风塑造。地球上的鸟可以借上升气流延长滑翔。对应到这段故事，地形给出了气流条件，独立的转向记录能帮助判断目标是否在主动利用气流。",
    image: {
      src: "../media-archive/solar-system/view/pia22040.jpg",
      alt: "普罗克特撞击坑里深色的火星沙丘与浅色波纹",
      label: "火星普罗克特撞击坑的沙丘和波纹",
      credit: "NASA / JPL-Caltech / Univ. of Arizona",
      source: "https://images.nasa.gov/details/PIA22040"
    },
    question: "你需要区分主动转向与被风推着走。下一轮记录怎么做？",
    choices: [
      { label: "拍下同一时刻的目标和沙丘", response: "照片能记录目标的位置和背景地貌。需要连续观察，才能把目标的机动与风速变化排在同一条时间线上。" },
      { label: "对照目标轨迹与同高度的漂尘", matched: true, response: "探测器发现帆翼先改变翼角，随后跨风折返。同高度的漂尘在这段时间仍顺风移动。日志记下了可复查的行为线索。" },
      { label: "只测山脊的最大风速", response: "峰值能说明峡口气流很强。要判断是否借风飞行，还需要保留时序，并比较同一高度的目标与漂尘。" }
    ],
    clue: "用同一高度的漂尘作参照，找出主动改变方向的迹象。"
  },
  {
    id: "stone",
    name: "琥珀地峡",
    inspiration: "璃月的群山、岩层与矿物",
    observation: "探测器沿层状岩壁下降，在裂缝里测到比地表稳定的温度。扫描灯照过岩壁时，裸露矿物和一片不规则的膜都会发出蓝绿色的光。",
    lifeName: "岩灯膜",
    life: "故事里的薄膜生长在渗水的岩缝，利用水和不同矿物之间的化学反应获取能量。膜收缩时会亮起，光从岩壁的一端传到另一端，可能是相邻群落的响应。",
    analogy: "一些矿物受到紫外光照射时会发出荧光，另一些材料在停止照射后仍会短暂发光。地球的深部环境也有利用化学能的微生物。记录裸岩对照和发光随时间的变化，可以缩小解释范围。",
    image: {
      src: "../media-archive/solar-system/view/pia16101.jpg",
      alt: "好奇号从火星盖尔撞击坑拍摄的层状山体全景",
      label: "火星盖尔撞击坑与远处的层状山体",
      credit: "NASA / JPL-Caltech / MSSS",
      source: "https://images.nasa.gov/details/PIA16101"
    },
    question: "裸岩和薄膜都亮了。怎样检验两者是否遵循同一种发光规律？",
    choices: [
      { label: "比较各处最亮的斑点", response: "亮度也会受到照射强度、表面角度和距离影响。把条件调成一致，才能比较不同区域的发光曲线。" },
      { label: "给薄膜拍一张放大照片", response: "放大照片可以显示结构边界。你还需要在相同条件下记录裸岩和薄膜在开灯、关灯后的变化。" },
      { label: "同样照射裸岩和薄膜，比较关灯后的变化", matched: true, response: "裸岩的余辉平滑衰减，薄膜在暗处出现沿湿润边缘传播的脉冲。日志保留了观察条件，也留下了用多块岩面重复验证的计划。" }
    ],
    clue: "用同条件下的裸岩区分普通余辉与薄膜的脉冲传播。"
  },
  {
    id: "storm",
    name: "回雷群岛",
    inspiration: "稻妻的岛屿和雷暴意象",
    observation: "群岛上空的雷暴沿海岸推进。轨道探测器收到像是回应的闪光。一次雷声之后出现三道短光，下一次又换成间隔接近的两道长光。",
    lifeName: "深潮通信者",
    life: "故事里的群居生物生活在消波洞里，通过集体发光向邻近岛洞传递潮位和危险信号。部分群体会跟随雷暴的节奏，首次相遇时，探测器很难直接判断闪光是在应答还是同步于环境。",
    analogy: "地球上的极光来自带电粒子与大气相互作用，照片记录了无需生物参与的天空发光。电闪雷鸣也能产生有节律的光。检验是否收到应答，可以改变发送间隔并混入静默对照。",
    image: {
      src: "../media-archive/originals/nasa-gsfc_20171208_archive_e001646.jpg",
      alt: "从太空观测到的北美上空的绿色极光",
      label: "从太空观测的北美极光",
      credit: "NASA Earth Observatory",
      source: "https://images.nasa.gov/details/GSFC_20171208_Archive_e001646"
    },
    question: "探测器似乎收到了回复。怎样检查岛上的目标到底在回应什么？",
    choices: [
      { label: "随机切换短光节奏，加入静默对照", matched: true, response: "几组闪光按探测器的不同节奏返回，静默时只留下和雷暴同步的背景闪光。日志把主动应答列为待验证假设，下一步由独立的探测器复测。" },
      { label: "只观察雷暴最强的一分钟", response: "这一分钟的闪光最多，也最难分辨光源。记录多个时段和雷暴强度，可以把环境变化纳入对照。" },
      { label: "重复发送同一个固定节奏", response: "固定节奏容易与潮汐、雷暴或设备周期碰巧重合。换几种间隔，记录有发送和静默时的差别。" }
    ],
    clue: "用随机节奏和静默对照估计雷暴背景，再追踪可能的应答。"
  }
];

const contactChoices = [
  { label: "短 · 长 · 长", response: "灯塔重发对照记录。两次示范都保留了所有闪光，但改变了它们的顺序。" },
  { label: "长 · 长 · 短", matched: true, response: "灯塔确认收到。海廊人打开了灯塔旁的观测窗。" },
  { label: "长 · 短 · 长", response: "窗口里的接收灯亮了一下。你保留了三次闪光，再看看每次示范是从原信号的哪一端读起的。" }
];

function renderChoices(choices, promptId) {
  return `
    <div class="fiction-choices" role="group" aria-labelledby="${promptId}">
      ${choices.map(({ label }, index) => `
        <button type="button" class="fiction-choice" data-choice="${index}" aria-pressed="false">${label}</button>
      `).join("")}
    </div>
    <p class="fiction-feedback" role="status" aria-atomic="true"></p>
  `;
}

function renderRegion(region, index) {
  const { id, name, inspiration, observation, lifeName, life, analogy, image, question, choices } = region;

  return `
    <div id="fiction-panel-${id}" class="fiction-region" data-region="${id}" role="tabpanel" aria-labelledby="fiction-tab-${id}" tabindex="0"${index === 0 ? "" : " hidden"}>
      <header class="fiction-region-heading">
        <div>
          <h3>${name}</h3>
          <p>灵感来自${inspiration}</p>
        </div>
      </header>
      <div class="fiction-layout">
        <figure class="fiction-visual">
          <img src="${image.src}" alt="${image.alt}" loading="lazy" decoding="async">
          <figcaption>真实观测类比 · ${image.label}<br><a href="${image.source}" target="_blank" rel="noopener noreferrer">${image.credit} 影像原页</a></figcaption>
        </figure>
        <div class="fiction-notes">
          <article>
            <h4>虚构现场</h4>
            <p>${observation}</p>
          </article>
          <article>
            <h4>虚构生物 · ${lifeName}</h4>
            <p>${life}</p>
          </article>
          <article>
            <h4>真实科学类比</h4>
            <p>${analogy}</p>
          </article>
        </div>
      </div>
      <div class="fiction-fieldwork">
        <h4 id="fiction-question-${id}">野外记录</h4>
        <p id="fiction-prompt-${id}">${question}</p>
        ${renderChoices(choices, `fiction-prompt-${id}`)}
      </div>
    </div>
  `;
}

export function renderFiction() {
  return `
    <section id="fiction" class="chapter fiction-chapter" aria-labelledby="fiction-title">
      <header class="chapter-heading">
        <p class="kicker">原创科幻远征</p>
        <h2 id="fiction-title">三境星远征</h2>
        <p>一颗遥远的行星在风、岩、雷三种环境里留下了异常信号。选择登陆点，把可复查的线索带回飞船，解锁一次与异星居民的接触。地貌灵感来自《原神》的提瓦特大陆。</p>
      </header>
      <div class="fiction-stops" role="tablist" aria-label="登陆点">
        ${regions.map(({ id, name }, index) => `
          <button type="button" id="fiction-tab-${id}" class="fiction-stop" role="tab" aria-controls="fiction-panel-${id}" aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}">
            ${name}
          </button>
        `).join("")}
      </div>
      ${regions.map(renderRegion).join("")}
      <p class="fiction-progress" role="status" aria-atomic="true">已归档线索 0 / ${regions.length}</p>
      <div class="fiction-debrief" hidden>
        <h3>飞船日志已归档</h3>
        <ul>${regions.map(({ clue }) => `<li>${clue}</li>`).join("")}</ul>
        <article id="fiction-contact" class="fiction-fieldwork" aria-labelledby="fiction-contact-title">
          <h4 id="fiction-contact-title">首次接触 · 原创科幻剧情</h4>
          <p>雷停后，探测器拍到一座潮汐灯塔。站在灯塔上的海廊人有六条肢体，其中两条短臂会发光。他们把灯塔用作岛屿间的航标。看到探测器，他们用两组灯光示范了如何回信。</p>
          <ul>
            <li>示范一 · 发出「短 · 长」，回信「长 · 短」。</li>
            <li>示范二 · 发出「长 · 短 · 短」，回信「短 · 短 · 长」。</li>
          </ul>
          <p id="fiction-contact-prompt">下一组灯光是「短 · 长 · 长」。照刚才的规则，你要回哪一组？</p>
          ${renderChoices(contactChoices, "fiction-contact-prompt")}
          <div id="fiction-contact-ending" hidden>
            <h5>两张海图</h5>
            <p>窗口里，一位海廊人举起潮线刻板，指向一段能避开风暴的航道。探测器把刚走过的路线投在旁边，将背风处和积水点一一标出。对方看了一会儿，给潮线刻板补上了一个新标记。</p>
            <p>归航日志记下了双方交换灯光的全过程。远征队离开前，飞船发出一短一长，灯塔用一长一短回信。</p>
          </div>
        </article>
      </div>
    </section>
  `;
}

function bindChoices(container, choices, onMatch) {
  const buttons = Array.from(container.querySelectorAll(".fiction-choice"));
  const feedback = container.querySelector(".fiction-feedback");

  buttons.forEach((button, choiceIndex) => {
    button.addEventListener("click", () => {
      if (button.getAttribute("aria-disabled") === "true") return;
      const { matched, response } = choices[choiceIndex];
      buttons.forEach((option) => {
        option.setAttribute("aria-pressed", String(option === button));
        delete option.dataset.result;
      });
      button.dataset.result = matched ? "matched" : "investigate";
      feedback.dataset.correct = String(Boolean(matched));
      feedback.textContent = response;
      if (matched) onMatch();
    });
  });
}

export function setupFiction(root) {
  const section = root.matches?.("#fiction") ? root : root.querySelector("#fiction");
  if (!section || section.dataset.ready === "true") return;
  section.dataset.ready = "true";

  const tabs = Array.from(section.querySelectorAll(".fiction-stop"));
  const panels = Array.from(section.querySelectorAll(".fiction-region"));
  const progress = section.querySelector(".fiction-progress");
  const debrief = section.querySelector(".fiction-debrief");
  const recorded = new Set();

  function activate(index) {
    tabs.forEach((tab, tabIndex) => {
      const active = index === tabIndex;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[tabIndex].hidden = !active;
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activate(index));
    tab.addEventListener("keydown", (event) => {
      const nextIndex = {
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1
      }[event.key];
      if (nextIndex === undefined) return;
      event.preventDefault();
      activate(nextIndex);
      tabs[nextIndex].focus();
    });
  });

  panels.forEach((panel, index) => {
    const region = regions[index];
    bindChoices(panel, region.choices, () => {
      if (recorded.has(region.id)) return;
      recorded.add(region.id);
      tabs[index].dataset.recorded = "true";
      const finished = recorded.size === regions.length;
      progress.textContent = `已归档线索 ${recorded.size} / ${regions.length}${finished ? "，首次接触剧情已解锁" : ""}`;
      debrief.hidden = !finished;
    });
  });

  const contact = section.querySelector("#fiction-contact");
  const ending = contact.querySelector("#fiction-contact-ending");
  bindChoices(contact, contactChoices, () => {
    ending.hidden = false;
    contact.querySelectorAll(".fiction-choice").forEach((button) => {
      button.setAttribute("aria-disabled", "true");
    });
  });
}
