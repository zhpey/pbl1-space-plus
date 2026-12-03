(function() {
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
		return `
    <article class="life-dossier">
      ${dossier.image ? `
    <figure class="life-figure">
      <img class="life-image" src="${dossier.image}" alt="${dossier.alt}" loading="lazy" decoding="async">
      <figcaption>${dossier.caption} · <a href="${dossier.imageSource}">${dossier.credit}</a></figcaption>
    </figure>` : ""}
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
	function renderLife() {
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
	function setupLife(root) {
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
				{
					label: "拍下同一时刻的目标和沙丘",
					response: "照片能记录目标的位置和背景地貌。需要连续观察，才能把目标的机动与风速变化排在同一条时间线上。"
				},
				{
					label: "对照目标轨迹与同高度的漂尘",
					matched: true,
					response: "探测器发现帆翼先改变翼角，随后跨风折返。同高度的漂尘在这段时间仍顺风移动。日志记下了可复查的行为线索。"
				},
				{
					label: "只测山脊的最大风速",
					response: "峰值能说明峡口气流很强。要判断是否借风飞行，还需要保留时序，并比较同一高度的目标与漂尘。"
				}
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
				{
					label: "比较各处最亮的斑点",
					response: "亮度也会受到照射强度、表面角度和距离影响。把条件调成一致，才能比较不同区域的发光曲线。"
				},
				{
					label: "给薄膜拍一张放大照片",
					response: "放大照片可以显示结构边界。你还需要在相同条件下记录裸岩和薄膜在开灯、关灯后的变化。"
				},
				{
					label: "同样照射裸岩和薄膜，比较关灯后的变化",
					matched: true,
					response: "裸岩的余辉平滑衰减，薄膜在暗处出现沿湿润边缘传播的脉冲。日志保留了观察条件，也留下了用多块岩面重复验证的计划。"
				}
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
				{
					label: "随机切换短光节奏，加入静默对照",
					matched: true,
					response: "几组闪光按探测器的不同节奏返回，静默时只留下和雷暴同步的背景闪光。日志把主动应答列为待验证假设，下一步由独立的探测器复测。"
				},
				{
					label: "只观察雷暴最强的一分钟",
					response: "这一分钟的闪光最多，也最难分辨光源。记录多个时段和雷暴强度，可以把环境变化纳入对照。"
				},
				{
					label: "重复发送同一个固定节奏",
					response: "固定节奏容易与潮汐、雷暴或设备周期碰巧重合。换几种间隔，记录有发送和静默时的差别。"
				}
			],
			clue: "用随机节奏和静默对照估计雷暴背景，再追踪可能的应答。"
		}
	];
	const contactChoices = [
		{
			label: "短 · 长 · 长",
			response: "灯塔重发对照记录。两次示范都保留了所有闪光，但改变了它们的顺序。"
		},
		{
			label: "长 · 长 · 短",
			matched: true,
			response: "灯塔确认收到。海廊人打开了灯塔旁的观测窗。"
		},
		{
			label: "长 · 短 · 长",
			response: "窗口里的接收灯亮了一下。你保留了三次闪光，再看看每次示范是从原信号的哪一端读起的。"
		}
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
	function renderFiction() {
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
	function setupFiction(root) {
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
				if (nextIndex === void 0) return;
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
	const experiments = [
		["transit", "凌星测光"],
		["spectrum", "大气光谱"],
		["radio", "无线电复测"]
	];
	const molecules = [
		{
			name: "水蒸气 H₂O",
			color: "#7bdbff",
			bands: [
				[
					1.4,
					.13,
					1
				],
				[
					1.9,
					.12,
					.55
				],
				[
					2.7,
					.23,
					.8
				]
			]
		},
		{
			name: "甲烷 CH₄",
			color: "#a8efa1",
			bands: [
				[
					1.65,
					.08,
					.4
				],
				[
					2.3,
					.13,
					.46
				],
				[
					3.3,
					.12,
					1
				]
			]
		},
		{
			name: "二氧化碳 CO₂",
			color: "#ffd48a",
			bands: [[
				2.05,
				.08,
				.3
			], [
				4.3,
				.18,
				1
			]]
		}
	];
	const spectrumSamples = [
		{
			strengths: [
				.34,
				0,
				.42
			],
			result: "A 在 1.4、2.7 和 4.3 μm 附近起峰，与水蒸气和二氧化碳模板相符。"
		},
		{
			strengths: [
				0,
				.57,
				0
			],
			result: "B 在 3.3 μm 附近起峰，2.3 μm 附近也有较弱特征，与甲烷模板相符。"
		},
		{
			strengths: [
				.31,
				.27,
				.39
			],
			result: "C 同时具有 1.4、3.3 和 4.3 μm 一带的特征，与三种模板均相符。"
		}
	];
	const radioCases = [
		{
			tracks: [
				{
					center: .05,
					drift: .45
				},
				null,
				{
					center: .05,
					drift: .45
				}
			],
			answer: "interference",
			explanation: "目标和偏离方向均出现同样斜率的窄带条纹。本组数据优先考虑共同干扰，可以再切换地点、时段和接收设备做排查。"
		},
		{
			tracks: [
				{
					center: -.3,
					drift: .92
				},
				{
					center: -.3,
					drift: .92
				},
				null
			],
			answer: "candidate",
			explanation: "两次目标观测都出现漂移条纹，偏离观测则没有。本组数据值得复测，可用另一台望远镜独立核查。"
		},
		{
			tracks: [
				{
					center: .38,
					drift: .12,
					start: .34,
					end: .58
				},
				null,
				null
			],
			answer: "unclear",
			explanation: "仅在第一次看到短条纹，第二次未复现。需要更长时间复测，并用偏离方向与另一台设备交叉核对。"
		}
	];
	const colors = {
		background: "#0b1726",
		grid: "#293b50",
		label: "#c1d5e5",
		model: "#7ef2cf",
		data: "#c0aeff"
	};
	function panel(id, index, intro, content) {
		return `<section class="lab-panel" id="lab-panel-${id}" role="tabpanel" aria-labelledby="lab-tab-${id}"${index ? " hidden" : ""}>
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
	function renderLabs() {
		return `<section class="chapter labs-chapter" id="labs" aria-labelledby="labs-title">
    <header class="lab-header">
      <h2 id="labs-title">观测实验室</h2>
      <p>从光变曲线里找行星，辨认大气吸收峰，再用复测筛选无线电信号。三个实验均使用合成数据。</p>
    </header>
    <div class="lab-tabs" role="tablist" aria-label="选择观测实验">
      ${experiments.map(([id, title], index) => `<button type="button" role="tab" id="lab-tab-${id}" aria-controls="lab-panel-${id}" aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}">${title}</button>`).join("")}
    </div>
    ${panel("transit", 0, "同一颗恒星前，地球和木星会让亮度下降多少？先用两个预设比较，再拖动轨迹和噪声滑块，找出曲线难以辨认的条件。", `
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
          ${slider("lab-radius", "行星半径（地球 = 1）", .5, 18, .1, 11.2)}
          ${slider("lab-impact", "轨迹距星心（恒星半径 = 1）", 0, 1.2, .01, .25)}
          ${slider("lab-noise", "测光误差标准差（ppm）", 0, 2e3, 20, 320)}
          <p class="lab-reading" id="lab-transit-reading" role="status"></p>
        </div>
      </div>
      <p class="lab-notes">固定一颗大小与太阳相同、表面均匀发光的恒星。行星轮廓完全落在恒星圆盘内时，变暗比例为（行星半径 ÷ 恒星半径）²，掠过恒星边缘时则按圆盘实际重叠面积计算。真实观测还要处理恒星自身变化以及边缘比中心暗的效应。${source("https://science.nasa.gov/exoplanets/how-we-find-and-characterize/", "NASA 系外行星探测")}</p>
    `)}
    ${panel("spectrum", 1, "挑一份未知光谱，依次打开分子模板，与紫色测量点对照。只保留与峰位吻合的模板，再核对判断。", `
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
            ${molecules.map(({ name, color }, index) => `<label style="--lab-key:${color}"><input type="checkbox" data-molecule="${index}"><span>${name}</span></label>`).join("")}
          </fieldset>
          <div class="lab-actions"><button type="button" data-spectrum-check>核对判断</button></div>
          <p class="lab-feedback" role="status" data-spectrum-feedback hidden></p>
        </div>
      </div>
      <p class="lab-notes">行星经过恒星前方时，大气在特定波段吸收额外的星光，光谱上的凌星深度随之增大。本实验以典型峰位绘制简化模板，曲线叠加仅供认峰。真实光谱需要联合估计温度、云层、分子丰度和各项误差。${source("https://science.nasa.gov/missions/webb/nasas-webb-detects-carbon-dioxide-in-exoplanet-atmosphere/", "NASA 韦伯望远镜的大气观测")}</p>
    `)}
    ${panel("radio", 2, "用三次扫描筛选一条窄带无线电信号。先对准目标并复扫，再将天线移向偏离方向，看看相似的条纹会不会继续出现。", `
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
      <p class="lab-notes">相对于望远镜的运动或设备频率变化都可能产生斜条纹。偏离扫描可查找共同来源的干扰，独立复测则有助于排查单台设备的问题。${source("https://breakthroughinitiatives.org/initiative/1", "Breakthrough Listen 观测计划")}</p>
    `)}
  </section>`;
	}
	function chart(canvas, labels, scales) {
		const rect = canvas.getBoundingClientRect();
		const ctx = canvas.getContext("2d");
		if (!ctx || rect.width < 100 || rect.height < 100) return null;
		const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
		canvas.width = Math.round(rect.width * pixelRatio);
		canvas.height = Math.round(rect.height * pixelRatio);
		ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
		const { width, height } = rect;
		const area = {
			left: 56,
			top: 18,
			right: width - 18,
			bottom: height - 43
		};
		const x = (fraction) => area.left + fraction * (area.right - area.left);
		const y = (fraction) => area.bottom - fraction * (area.bottom - area.top);
		ctx.fillStyle = colors.background;
		ctx.fillRect(0, 0, width, height);
		function grid() {
			ctx.save();
			ctx.font = "11px system-ui, sans-serif";
			ctx.fillStyle = colors.label;
			ctx.strokeStyle = colors.grid;
			ctx.lineWidth = 1;
			scales[0].forEach((label, index, ticks) => {
				const px = x(index / (ticks.length - 1));
				ctx.beginPath();
				ctx.moveTo(px, area.top);
				ctx.lineTo(px, area.bottom);
				ctx.stroke();
				ctx.textAlign = "center";
				ctx.fillText(label, px, area.bottom + 15);
			});
			scales[1].forEach((label, index, ticks) => {
				const py = y(index / (ticks.length - 1));
				ctx.beginPath();
				ctx.moveTo(area.left, py);
				ctx.lineTo(area.right, py);
				ctx.stroke();
				ctx.textAlign = "right";
				ctx.fillText(label, area.left - 5, py + 4);
			});
			ctx.textAlign = "center";
			ctx.fillText(labels[0], x(.5), height - 8);
			ctx.translate(12, height / 2 - 12);
			ctx.rotate(-Math.PI / 2);
			ctx.fillText(labels[1], 0, 0);
			ctx.restore();
		}
		return {
			ctx,
			area,
			x,
			y,
			grid
		};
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
		const a = Math.max(randomUnit(seed), 1e-6);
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
		const canvas = panel.querySelector("canvas");
		const radiusInput = panel.querySelector("#lab-radius");
		const impactInput = panel.querySelector("#lab-impact");
		const noiseInput = panel.querySelector("#lab-noise");
		const reading = panel.querySelector("#lab-transit-reading");
		const output = (input, value) => {
			panel.querySelector(`[data-reading="${input.id}"]`).value = value;
		};
		function draw() {
			const radius = radiusInput.valueAsNumber / 109.1;
			const impact = impactInput.valueAsNumber;
			const noise = noiseInput.valueAsNumber;
			const depth = blockedFraction(radius, impact) * 1e6;
			const step = depth + noise * 3 < 800 ? 200 : 1e3;
			const maxDrop = Math.max(step * 4, Math.ceil((depth + noise * 3) / (step * 4)) * step * 4);
			const bright = Math.max(step, Math.ceil(noise * 3 / step) * step);
			const fluxAt = (fraction) => -blockedFraction(radius, Math.hypot(impact, 3 * (fraction - .5))) * 1e6;
			const normalize = (flux) => (flux + maxDrop) / (maxDrop + bright);
			const model = Array.from({ length: 181 }, (_, i) => normalize(fluxAt(i / 180)));
			const observations = Array.from({ length: 43 }, (_, i) => normalize(fluxAt(i / 42) + normalNoise(i + 1) * noise));
			const ticks = Array.from({ length: 5 }, (_, i) => Math.round(-maxDrop + i * (maxDrop + bright) / 4));
			output(radiusInput, radiusInput.valueAsNumber.toFixed(1));
			output(impactInput, impact.toFixed(2));
			output(noiseInput, `${noise} ppm`);
			const signal = depth === 0 ? "本条轨迹未遮挡恒星圆盘。" : noise > depth ? "当前误差大于单次最深的变暗幅度。" : "曲线中部对应遮挡面积最大的位置。";
			reading.textContent = `最大变暗 ${Math.round(depth).toLocaleString("zh-CN")} ppm（${(depth / 1e4).toFixed(3)}%）。${signal}`;
			renderPlot(canvas, ["相对于凌星中心的时间（归一化）", "亮度变化（ppm）"], [[
				"−1",
				"−0.5",
				"0",
				"+0.5",
				"+1"
			], ticks], [{
				values: model,
				color: colors.model
			}, {
				values: observations,
				color: colors.data,
				points: true
			}]);
		}
		[
			radiusInput,
			impactInput,
			noiseInput
		].forEach((input) => input.addEventListener("input", draw));
		panel.querySelectorAll("[data-transit-preset]").forEach((button) => button.addEventListener("click", () => {
			radiusInput.value = button.dataset.transitPreset === "earth" ? 1 : 11.2;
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
		const canvas = panel.querySelector("canvas");
		const select = panel.querySelector("#lab-sample");
		const toggles = [...panel.querySelectorAll("[data-molecule]")];
		const feedback = panel.querySelector("[data-spectrum-feedback]");
		const reading = panel.querySelector("#lab-spectrum-reading");
		function draw() {
			const index = Number(select.value);
			const sample = spectrumSamples[index];
			const observations = Array.from({ length: 73 }, (_, i) => {
				const wavelength = 1 + i / 18;
				return .15 + molecules.reduce((sum, molecule, j) => sum + sample.strengths[j] * absorption(wavelength, molecule), 0) + .017 * normalNoise(i + index * 73);
			});
			const templates = toggles.filter((toggle) => toggle.checked).map((toggle) => {
				const moleculeIndex = Number(toggle.dataset.molecule);
				const molecule = molecules[moleculeIndex];
				return {
					values: Array.from({ length: 161 }, (_, i) => .15 + absorption(1 + i / 40, molecule) * .62),
					color: molecule.color,
					dashed: moleculeIndex !== 1
				};
			});
			const peaks = observations.map((value, i) => ({
				value,
				i
			})).filter(({ value, i }) => value > .27 && value > Math.max(...observations.slice(Math.max(0, i - 3), i), ...observations.slice(i + 1, i + 4))).sort((a, b) => b.value - a.value).slice(0, 3).map(({ i }) => (1 + i / 18).toFixed(2));
			reading.textContent = `主要峰位按强度排列约为 ${peaks.join("、")} μm。`;
			renderPlot(canvas, ["波长（μm）", "附加深度（相对单位）"], [[
				"1",
				"2",
				"3",
				"4",
				"5"
			], [
				"0",
				"0.25",
				"0.5",
				"0.75",
				"1"
			]], [...templates, {
				values: observations,
				color: colors.data,
				points: true
			}]);
		}
		select.addEventListener("change", () => {
			toggles.forEach((toggle) => {
				toggle.checked = false;
			});
			feedback.hidden = true;
			draw();
		});
		toggles.forEach((toggle) => toggle.addEventListener("change", () => {
			feedback.hidden = true;
			draw();
		}));
		panel.querySelector("[data-spectrum-check]").addEventListener("click", () => {
			const sample = spectrumSamples[Number(select.value)];
			const correct = toggles.every((toggle, index) => toggle.checked === sample.strengths[index] > 0);
			feedback.hidden = false;
			feedback.dataset.state = correct ? "correct" : "review";
			feedback.textContent = `${correct ? "匹配正确。" : "再比较峰位。"}${sample.result}`;
		});
		return draw;
	}
	function drawRadio(canvas, track, seed) {
		const plot = chart(canvas, ["观测时间（秒）", "频率偏移（Hz）"], [[
			"0",
			"20",
			"40",
			"60",
			"80"
		], [
			"−40",
			"−20",
			"0",
			"+20",
			"+40"
		]]);
		if (!plot) return;
		const { ctx, x, y, grid } = plot;
		const bins = 70;
		const samples = 60;
		const sampleWidth = x(1 / samples) - x(0);
		const binHeight = y(0) - y(1 / bins);
		for (let i = 0; i < samples; i += 1) {
			const time = i / 59;
			for (let j = 0; j < bins; j += 1) {
				const frequency = j / 69 * 2 - 1;
				const background = randomUnit(i * bins + j + seed * samples * bins) * .35;
				const offset = track ? frequency - (track.center + (time - .5) * track.drift) : 1;
				const pulse = track && time >= (track.start ?? 0) && time <= (track.end ?? 1) ? .88 * Math.exp(-(offset ** 2) / .0012) : 0;
				const power = Math.min(1, background + pulse);
				ctx.fillStyle = `hsl(${225 - 176 * power} ${54 + 39 * power}% ${12 + 53 * power}%)`;
				ctx.fillRect(x(i / samples), y((j + 1) / bins), sampleWidth + .3, binHeight + .3);
			}
		}
		grid();
	}
	function setupRadio(panel) {
		const canvas = panel.querySelector("canvas");
		const select = panel.querySelector("#lab-radio-case");
		const scans = [...panel.querySelectorAll("[data-radio-view]")];
		const answers = [...panel.querySelectorAll("[data-radio-answer]")];
		const feedback = panel.querySelector("[data-radio-feedback]");
		const reading = panel.querySelector("#lab-radio-reading");
		let scan = 0;
		let visited = new Set([0]);
		function draw() {
			const index = Number(select.value);
			const track = radioCases[index].tracks[scan];
			scans.forEach((button, buttonIndex) => button.setAttribute("aria-pressed", String(buttonIndex === scan)));
			const description = track ? track.start ? "中段出现一条短窄带条纹。" : "一条窄带条纹随时间向高频移动。" : "频谱呈背景噪声，当前没有明显窄带条纹。";
			reading.textContent = `${scans[scan].textContent}。${description} 已查阅 ${visited.size} / 3 次扫描。`;
			drawRadio(canvas, track, index * scans.length + scan);
		}
		select.addEventListener("change", () => {
			scan = 0;
			visited = new Set([0]);
			feedback.hidden = true;
			answers.forEach((answer) => {
				answer.checked = false;
			});
			draw();
		});
		scans.forEach((button, index) => button.addEventListener("click", () => {
			scan = index;
			visited.add(index);
			if (visited.size === scans.length && !answers.some((answer) => answer.checked)) feedback.hidden = true;
			draw();
		}));
		answers.forEach((answer) => answer.addEventListener("change", () => {
			feedback.hidden = false;
			if (visited.size < scans.length) {
				answer.checked = false;
				feedback.dataset.state = "review";
				feedback.textContent = "先查阅三次扫描，再比较复现情况与偏离观测。";
				return;
			}
			const sample = radioCases[Number(select.value)];
			const correct = answer.value === sample.answer;
			feedback.dataset.state = correct ? "correct" : "review";
			feedback.textContent = `${correct ? "判读正确。" : "再比较三次扫描。"}${sample.explanation}`;
		}));
		return draw;
	}
	function setupLabs(root) {
		const section = root.matches?.("#labs") ? root : root.querySelector("#labs");
		if (!section) return;
		const tabs = [...section.querySelectorAll("[role=\"tab\"]")];
		const panels = [...section.querySelectorAll(".lab-panel")];
		const draws = [
			setupTransit(panels[0]),
			setupSpectrum(panels[1]),
			setupRadio(panels[2])
		];
		let active = 0;
		function activate(index, focus = false) {
			active = index;
			tabs.forEach((tab, i) => {
				tab.tabIndex = i === index ? 0 : -1;
				tab.setAttribute("aria-selected", String(i === index));
				panels[i].hidden = i !== index;
			});
			draws[index]();
			if (focus) tabs[index].focus();
		}
		const keyboardTargets = {
			ArrowLeft: (index) => (index - 1 + tabs.length) % tabs.length,
			ArrowRight: (index) => (index + 1) % tabs.length,
			Home: () => 0,
			End: () => tabs.length - 1
		};
		tabs.forEach((tab, index) => {
			tab.addEventListener("click", () => activate(index));
			tab.addEventListener("keydown", (event) => {
				const target = keyboardTargets[event.key];
				if (!target) return;
				event.preventDefault();
				activate(target(index), true);
			});
		});
		const observer = new ResizeObserver(() => draws[active]());
		panels.forEach((panel) => observer.observe(panel.querySelector("canvas")));
		activate(0);
	}
	const chapters = document.querySelector("#chapters");
	chapters.innerHTML = renderLife() + renderFiction() + renderLabs();
	setupLife(chapters);
	setupFiction(chapters);
	setupLabs(chapters);
	const chapter = document.getElementById(location.hash.slice(1));
	if (chapter?.closest("#chapters")) chapter.scrollIntoView();
})();
