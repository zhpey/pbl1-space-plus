(function() {
	const epochs = [
		{
			id: "nuclei",
			time: "最初几分钟",
			label: "轻元素形成",
			title: "炽热宇宙开始冷却",
			story: "约 138 亿年前，宇宙处于比今天更热、更致密的状态。空间膨胀的同时，物质也在冷却。最初几分钟里，部分质子和中子结合成氘、氦等轻元素的原子核。",
			evidence: "研究人员用原始气体云的吸收谱估算氘的丰度，并与大爆炸核合成模型比较。模型的氘丰度对普通物质密度很敏感。",
			question: "早期宇宙的条件怎样影响这些原子核的比例？不同观测可以交叉检验同一组参数。",
			source: {
				url: "https://science.nasa.gov/universe/the-big-bang/",
				label: "NASA 宇宙早期演化"
			},
			metric: {
				value: "约 138 亿年",
				label: "标准宇宙学模型估算的宇宙年龄"
			}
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
				label: "ESA 普朗克与宇宙微波背景"
			},
			metric: {
				value: "约 2.73 K",
				label: "今天宇宙微波背景的平均温度"
			}
		},
		{
			id: "dawn",
			time: "最初几亿年",
			label: "第一批星光",
			title: "恒星与星系逐渐点亮宇宙",
			story: "在引力作用下，一些区域中的物质不断聚集，气体逐渐形成第一批恒星和早期星系。年轻恒星发出的高能紫外光能使周围的中性氢电离，推动了宇宙再电离。",
			evidence: "韦布可以观察许多早期星系。图中的 GS-NDG-9422 来自宇宙年龄约 10 亿年时。研究团队比较它的光谱和模型，检验强烈的气体辐射如何改变早期星系的光谱形状。",
			question: "第一批恒星何时形成，以及哪些光源主导了再电离，仍需要更多光谱和其他观测来约束。",
			source: {
				url: "https://science.nasa.gov/mission/webb/early-universe/",
				label: "NASA 韦布早期宇宙研究"
			},
			image: {
				file: "weic2424a.jpg",
				width: 600,
				height: 600,
				alt: "韦布深空图用框标出早期星系 GS-NDG-9422，旁边展示放大局部",
				caption: "韦布观测的早期星系 GS-NDG-9422",
				credit: "NASA, ESA, CSA, STScI, A. Cameron (University of Oxford)",
				url: "https://esawebb.org/images/weic2424a/"
			}
		},
		{
			id: "solar",
			time: "距今约 46 亿年",
			label: "太阳系诞生",
			title: "气体与尘埃形成太阳和行星",
			story: "几代恒星在一生中产生并散布碳、氧等较重元素。约 46 亿年前，一片富含气体与尘埃的云在引力下收缩，形成太阳和周围的盘。盘中的固体颗粒逐渐聚集，最终构成行星等天体。",
			evidence: "研究人员用陨石中放射性同位素的衰变估算太阳系早期固体的年龄。望远镜在猎户座星云等区域看到的年轻恒星圆盘，则为行星形成提供了可以直接观察的其他实例。",
			question: "周围恒星的辐射会怎样影响气体、尘埃和水分子？望远镜能在不同形成环境之间做对照。",
			source: {
				url: "https://science.nasa.gov/solar-system/solar-system-facts/",
				label: "NASA 太阳系概况"
			},
			image: {
				file: "weic2315a.jpg",
				width: 600,
				height: 428,
				alt: "观测拼图逐级放大，显示猎户座星云中年轻恒星附近的原行星盘",
				caption: "猎户座星云中的原行星盘 d203-506",
				credit: "ESA/Webb, NASA, CSA, M. Zamani (ESA/Webb), the PDRs4All ERS Team",
				url: "https://esawebb.org/images/weic2315a/"
			}
		},
		{
			id: "today",
			time: "今天",
			label: "从深场回看过去",
			title: "一幅深场图，多个宇宙年代",
			story: "光在空间中传播需要时间。一束光在数十亿年前离开遥远星系，今天才有可能抵达望远镜。深场图像将观测方向相近、距离和发光年代不同的天体投影在一张图上。",
			evidence: "光谱能为具体天体提供距离和年代的线索。已知实验室中的谱线位置后，可量出观测时谱线位移的比例，也就是红移。把红移转换为宇宙年龄还需采用膨胀模型。",
			question: "当同一条谱线的波长被拉得更长，仪器需要转到哪个波段？可以用下方实验亲手比较。",
			source: {
				url: "https://science.nasa.gov/universe/galaxies/",
				label: "NASA 星系研究"
			},
			image: {
				file: "heic0406a.jpg",
				width: 600,
				height: 600,
				alt: "哈勃超深场中有大量不同形状和亮度的遥远星系",
				caption: "哈勃太空望远镜的超深场观测",
				credit: "NASA, ESA, S. Beckwith (STScI) and the HUDF Team",
				url: "https://esahubble.org/images/heic0406a/"
			}
		}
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
	function renderOrigins() {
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
	function setupOrigins(root) {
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
				const next = {
					ArrowLeft: (index + tabs.length - 1) % tabs.length,
					ArrowRight: (index + 1) % tabs.length,
					Home: 0,
					End: tabs.length - 1
				}[event.key];
				if (next === void 0) return;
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
	const classDays = 200;
	const dailyHours = 7;
	const oldWatts = 36;
	const ledWatts = 18;
	const observations = [{
		title: "从轨道看夜间灯光",
		image: "../media-archive/originals/nasa-gsfc_20171208_archive_e001593.jpg",
		alt: "面向大西洋的地球夜面，北美和欧洲的城市灯光沿海岸和内陆展开",
		width: 1920,
		height: 1080,
		caption: "黑色弹珠 · 2012 年夜光合成影像",
		credit: "NASA Earth Observatory / NOAA NGDC",
		source: "https://images.nasa.gov/details/GSFC_20171208_Archive_e001593",
		reading: "苏奥米国家极轨卫星的 VIIRS 仪器能在夜间记录微弱的可见光。从这张合成影像中可以辨认密集的城市和交通沿线。比较长期变化时，还要对照观测条件、光源类型和地面的用电记录。"
	}, {
		title: "在冰川边界上找变化",
		image: "../media-archive/solar-system/thumbnails/gsfc-20171208-archive-e000507.jpg",
		alt: "阿拉斯加马拉斯皮纳冰川从山区流入平原，深色岩屑在浅色冰面形成弧带",
		width: 900,
		height: 900,
		caption: "Landsat 8 观测 · 阿拉斯加马拉斯皮纳冰川",
		credit: "NASA Earth Observatory / Jesse Allen / USGS",
		source: "https://images.nasa.gov/details/GSFC_20171208_Archive_e000507",
		reading: "暗色弧带是冰川流动时携带的岩屑。研究人员用同一区域、相近季节的多期影像追踪冰川边界，再用长期气温和降水记录研究变化原因。"
	}];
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
	function renderEarth() {
		return `
    <section id="earth" class="chapter earth-chapter" aria-labelledby="earth-title">
      <header class="chapter-heading">
        <p class="chapter-kicker">地球观测</p>
        <h2 id="earth-title">守护地球</h2>
        <p>从轨道上可以看到城市亮起，也能追踪冰川随时间改变的边界。回到校园，一次用电记录也能帮我们比较两种做法的效果。</p>
      </header>
      <div class="earth-observations">
        ${observations.map(renderObservation).join("")}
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
            ${renderEnergyRow("baseline", "原有灯具")}
            ${renderEnergyRow("led", "只换用 LED")}
            ${renderEnergyRow("schedule", "换用 LED 并在空置时关灯")}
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
	const numberFormat = new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 2 });
	function setupEarth(root) {
		const section = root.matches?.("#earth") ? root : root.querySelector("#earth");
		if (!section || section.dataset.ready) return;
		section.dataset.ready = "true";
		const fixtures = section.querySelector("#earth-fixtures");
		const vacant = section.querySelector("#earth-vacant");
		const fixturesValue = section.querySelector("#earth-fixtures-value");
		const vacantValue = section.querySelector("#earth-vacant-value");
		const rows = [...section.querySelectorAll("[data-energy-row]")].map((row) => ({
			reading: row.querySelector("strong"),
			bar: row.querySelector("meter")
		}));
		const savings = section.querySelector(".earth-savings");
		function refreshEnergy() {
			const fixtureCount = fixtures.valueAsNumber;
			const vacantHours = vacant.valueAsNumber;
			const factor = fixtureCount * classDays / 1e3;
			const baseline = factor * oldWatts * dailyHours;
			const led = factor * ledWatts * dailyHours;
			const withSchedule = factor * ledWatts * (dailyHours - vacantHours);
			const reduced = baseline - withSchedule;
			const percentage = reduced / baseline * 100;
			fixturesValue.value = `${fixtureCount} 盏`;
			vacantValue.value = `${vacantHours} 小时`;
			fixtures.setAttribute("aria-valuetext", fixturesValue.value);
			vacant.setAttribute("aria-valuetext", vacantValue.value);
			[
				baseline,
				led,
				withSchedule
			].forEach((energy, index) => {
				const { reading, bar } = rows[index];
				reading.textContent = `${numberFormat.format(energy)} kWh`;
				bar.max = baseline;
				bar.value = energy;
			});
			savings.textContent = `采用第三种方案，预计一学年少用 ${numberFormat.format(reduced)} kWh，照明用电减少 ${numberFormat.format(percentage)}%。`;
		}
		fixtures.addEventListener("input", refreshEnergy);
		vacant.addEventListener("input", refreshEnergy);
		section.querySelector("[data-earth-reset]").addEventListener("click", () => {
			fixtures.value = fixtures.defaultValue;
			vacant.value = vacant.defaultValue;
			refreshEnergy();
		});
		refreshEnergy();
	}
	const examples = [
		{
			title: "去月球南极找水",
			image: "../media-archive/solar-system/thumbnails/pia00001.jpg",
			alt: "以月球南极为中心的克莱门汀号拼接影像",
			credit: "克莱门汀号观测 · NASA / JPL / USGS",
			imageSource: "https://images.nasa.gov/details/PIA00001",
			observed: "轨道器已经在月球极区积累了地形、温度和照明数据。部分凹地长时间收不到阳光，低温有助于水冰保存。",
			future: "机器人可以在向阳坡和背阴凹地分别测温和取样，比较水冰分布，再判断哪里值得深入调查。",
			sourceTitle: "NASA 月球勘测轨道飞行器",
			source: "https://science.nasa.gov/mission/lro/"
		},
		{
			title: "在火星就地制氧",
			image: "../media-archive/thumbnails/nasa-pia23824.jpg",
			alt: "地面工程人员在毅力号火星车底部安装机智号",
			credit: "毅力号与机智号地面装配 · NASA / JPL",
			imageSource: "https://images.nasa.gov/details/PIA23824",
			observed: "毅力号搭载的 MOXIE 已演示从火星大气中的二氧化碳提取氧气。任务期间共制得 122 克氧气。",
			future: "更大的系统可能为返程火箭制备氧化剂。持续运行需要稳定供电，还要验证储存和输送。",
			sourceTitle: "NASA MOXIE 实验结果",
			source: "https://www.nasa.gov/centers-and-facilities/jpl/nasas-oxygen-generating-experiment-moxie-completes-mars-mission/"
		},
		{
			title: "让太空用水循环起来",
			image: "../media-archive/thumbnails/nasa-iss063e062018.jpg",
			alt: "国际空间站命运号实验舱内的微重力实验设备",
			credit: "国际空间站命运号舱内 · NASA / JSC",
			imageSource: "https://images.nasa.gov/details/iss063e062018",
			observed: "国际空间站回收呼吸与汗液形成的水汽，也处理尿液。改进设备后，团队演示了 98% 的总体水回收率。",
			future: "更远的载人飞行补给间隔更长，需要维持滤材、检测水质并准备备用水源。",
			sourceTitle: "NASA 空间站水回收试验",
			source: "https://www.nasa.gov/missions/station/iss-research/nasa-achieves-water-recovery-milestone-on-international-space-station/"
		}
	];
	const instruments = [
		{
			id: "camera",
			name: "全景相机",
			mass: 2,
			energy: 12,
			use: "记录岩层和落脚点"
		},
		{
			id: "thermal",
			name: "温度探针",
			mass: 1,
			energy: 15,
			use: "比较表面与浅层温度"
		},
		{
			id: "drill",
			name: "浅层取样钻",
			mass: 5,
			energy: 55,
			use: "采集浅层月壤"
		},
		{
			id: "relay",
			name: "通信中继",
			mass: 3,
			energy: 16,
			use: "在地形遮挡时转发数据"
		}
	];
	const batteries = [{
		name: "标准电池",
		mass: 2,
		energy: 110
	}, {
		name: "扩容电池",
		mass: 5,
		energy: 195
	}];
	const scenarios = [
		{
			name: "向阳山脊地形测绘",
			goal: "拍摄地形并测量日照下的表面温度。",
			needs: ["camera", "thermal"],
			distance: 2,
			overhead: 20,
			solar: 30,
			reserve: 25
		},
		{
			name: "背阴凹地水冰调查",
			goal: "对浅层月壤取样，并测量样本附近的温度。",
			needs: ["thermal", "drill"],
			distance: 3.5,
			overhead: 30,
			solar: 0,
			reserve: 30
		},
		{
			name: "长程巡视与通信",
			goal: "传回沿途影像。山脊会遮挡直接通信。",
			needs: ["camera", "relay"],
			distance: 4.5,
			overhead: 20,
			solar: 24,
			reserve: 35
		}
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
  `).join("");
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
            ${scenarios.map(({ name }, index) => `<option value="${index}">${name}</option>`).join("")}
          </select>
          <p id="future-goal"></p>
          <label for="future-battery">电池</label>
          <select id="future-battery">
            ${batteries.map(({ name, mass, energy }, index) => `<option value="${index}">${name} · ${mass} kg · ${energy} Wh</option>`).join("")}
          </select>
          <fieldset class="future-instruments">
            <legend>仪器</legend>
            ${instruments.map(({ id, name, mass, energy, use }) => `
              <label>
                <input type="checkbox" name="future-instrument" value="${id}"${scenarios[0].needs.includes(id) ? " checked" : ""}>
                <span><strong>${name}</strong><small>${use} · ${mass} kg · ${energy} Wh</small></span>
              </label>
            `).join("")}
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
            <meter id="future-mass-meter" min="0" max="${massLimit}" optimum="0" high="10" value="0"></meter>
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
	function renderFuture() {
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
        <p>大约 50 亿年后，太阳将进入红巨星阶段，外层大幅膨胀，随后演化为白矮星。不同质量的恒星有不同的寿命和归宿。 ${link("https://science.nasa.gov/sun/facts/", "NASA 太阳的演化")}</p>
        <p>遥远超新星等观测显示宇宙近代在加速膨胀。如果暗能量一直像宇宙学常数那样保持稳定，宇宙将继续加速膨胀。暗能量的物理性质仍有待观测检验。 ${link("https://science.nasa.gov/dark-energy/", "NASA 暗能量专题")}</p>
      </details>
    </section>
  `;
	}
	function setupFuture(root) {
		const section = root.matches?.("#future") ? root : root.querySelector("#future");
		if (!section || section.dataset.ready) return;
		section.dataset.ready = "true";
		const form = section.querySelector("form");
		const scenarioField = form.querySelector("#future-scenario");
		const batteryField = form.querySelector("#future-battery");
		const goal = form.querySelector("#future-goal");
		const massMeter = form.querySelector("#future-mass-meter");
		const energyMeter = form.querySelector("#future-energy-meter");
		const energyBudget = form.querySelector("[data-future-energy]");
		const result = form.querySelector(".future-result");
		const readings = Object.fromEntries([
			"distance",
			"drive",
			"overhead",
			"instruments",
			"solar",
			"reserve",
			"mass",
			"remaining"
		].map((name) => [name, form.querySelector(`[data-future-${name}]`)]));
		function update() {
			const { distance, goal: taskGoal, overhead, solar, reserve, needs } = scenarios[scenarioField.selectedIndex];
			const battery = batteries[batteryField.selectedIndex];
			const selectedValues = new FormData(form).getAll("future-instrument");
			const selected = instruments.filter(({ id }) => selectedValues.includes(id));
			const mass = selected.reduce((total, instrument) => total + instrument.mass, battery.mass);
			const instrumentEnergy = selected.reduce((total, instrument) => total + instrument.energy, 0);
			const drive = distance * energyPerKilometer;
			const remaining = battery.energy + solar - drive - overhead - instrumentEnergy;
			const missing = instruments.filter(({ id }) => needs.includes(id) && !selectedValues.includes(id)).map(({ name }) => name);
			goal.textContent = taskGoal;
			const values = {
				distance: `${distance} km`,
				drive: `${drive} Wh`,
				overhead: `${overhead} Wh`,
				instruments: `${instrumentEnergy} Wh`,
				solar: `${solar} Wh`,
				reserve: `${reserve} Wh`,
				mass: `${mass} / ${massLimit} kg`,
				remaining: `${remaining} Wh`
			};
			for (const [name, value] of Object.entries(values)) readings[name].textContent = value;
			massMeter.value = Math.min(mass, massLimit);
			massMeter.parentElement.dataset.over = String(mass > massLimit);
			energyMeter.max = battery.energy + solar;
			energyMeter.optimum = energyMeter.max;
			energyMeter.low = reserve;
			energyMeter.value = Math.max(0, remaining);
			energyBudget.dataset.over = String(remaining < reserve);
			return {
				mass,
				remaining,
				reserve,
				missing
			};
		}
		function clearResult() {
			result.hidden = true;
			result.textContent = "";
		}
		form.addEventListener("change", () => {
			update();
			clearResult();
		});
		form.addEventListener("reset", () => {
			requestAnimationFrame(() => {
				update();
				clearResult();
			});
		});
		form.addEventListener("submit", (event) => {
			event.preventDefault();
			const { mass, remaining, reserve, missing } = update();
			const issues = [];
			if (missing.length) issues.push(`还缺少${missing.join("、")}。`);
			if (mass > massLimit) issues.push(`超出载荷上限 ${mass - massLimit} kg。`);
			if (remaining < reserve) issues.push(`距离应急电量要求还差 ${reserve - remaining} Wh。`);
			result.textContent = issues.length ? `请调整方案。${issues.join("")}` : `方案通过。机器人具备所需仪器，返航后预计剩余 ${remaining} Wh，比应急要求多 ${remaining - reserve} Wh。`;
			result.dataset.state = issues.length ? "review" : "correct";
			result.hidden = false;
		});
		update();
	}
	const chapters = document.querySelector("#chapters");
	chapters.innerHTML = renderOrigins() + renderEarth() + renderFuture();
	setupOrigins(chapters);
	setupEarth(chapters);
	setupFuture(chapters);
	const chapter = document.getElementById(location.hash.slice(1));
	if (chapter?.closest("#chapters")) chapter.scrollIntoView();
})();
