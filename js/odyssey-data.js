import { textureAssetUrl } from './shared/texture-assets.js';

// Keep original-size URLs for <img> so the responsive <picture> upgrader can
// select a format and width; use this smaller variant for WebGL texture maps.
export const odysseyAsset = (name) => new URL('../assets/odyssey/' + name, import.meta.url).href;
export const odysseyTextureAsset = (name, preferredWidth) =>
  textureAssetUrl(`odyssey/${name}`, preferredWidth);
export const imageCredits = {
  'wasp96-transit.webp': [
    'NASA / ESA / CSA / STScI · WASP-96 b 凌日示意与韦伯 NIRISS 实测光变曲线',
    'https://science.nasa.gov/asset/webb/exoplanet-wasp-96-b-niriss-transit-light-curve/',
  ],
  'sun.jpg': [
    'NASA / ESA / SOHO / EIT · 极紫外日珥观测影像',
    'https://images.nasa.gov/details/PIA03149',
  ],
  'europa.jpg': [
    'NASA / JPL-Caltech / SETI Institute · 伽利略木卫二观测拼接',
    'https://images.nasa.gov/details/PIA19048',
  ],
  'pluto.jpg': [
    'NASA / JHUAPL / SwRI · 新视野号多仪器观测合成',
    'https://images.nasa.gov/details/PIA19857',
  ],
  'earth.jpg': [
    'NASA / NOAA / Suomi NPP · 多次观测合成',
    'https://images.nasa.gov/details/GSFC_20171208_Archive_e001386',
  ],
  'moon.jpg': [
    'NASA / Apollo 8 / Bill Anders · 地出实拍',
    'https://www.nasa.gov/image-article/apollo-8-earthrise/',
  ],
  'mars.jpg': ['NASA / JPL-Caltech / USGS · 轨道观测拼接', 'https://science.nasa.gov/mars/'],
  'jupiter.jpg': [
    'NASA / JPL-Caltech / SwRI / MSSS · Kevin M. Gill 增强色处理（CC BY）',
    'https://images.nasa.gov/details/PIA21395',
  ],
  'saturn.jpg': [
    'NASA / JPL / Space Science Institute · 卡西尼观测影像',
    'https://images.nasa.gov/details/PIA06193',
  ],
  'cosmic-cliffs.jpg': [
    'NASA / ESA / CSA / STScI · NIRCam 近红外观测影像',
    'https://esawebb.org/images/weic2205a/',
  ],
  'nebula.jpg': [
    'NASA / ESA / CSA / STScI · 创生之柱近红外观测影像',
    'https://esawebb.org/images/weic2216a/',
  ],
  'deepfield.jpg': [
    'NASA / ESA / CSA / STScI · SMACS 0723 深场合成',
    'https://esawebb.org/images/weic2209a/',
  ],
  'blackhole.jpg': [
    'NASA / Goddard / Jeremy Schnittman · 黑洞透镜艺术示意',
    'https://science.nasa.gov/universe/black-holes/anatomy/',
  ],
  'm87-eht.jpg': [
    'EHT Collaboration · M87* 射电观测重建',
    'https://www.eso.org/public/images/eso1907a/',
  ],
  'pale-blue-dot.jpg': [
    'NASA / JPL-Caltech · 旅行者 1 号影像重新处理版',
    'https://images.nasa.gov/details/PIA23645',
  ],
  'webb.jpg': [
    'NASA / GSFC / CIL · 韦伯望远镜艺术概念图',
    'https://science.nasa.gov/mission/webb/',
  ],
};
export const referenceSources = [
  ['earth', 'NASA · Earth Facts', 'https://science.nasa.gov/earth/facts/'],
  ['moon', 'NASA · Moon Facts', 'https://science.nasa.gov/moon/facts/'],
  ['mars', 'NASA · Mars Facts', 'https://science.nasa.gov/mars/facts/'],
  ['jupiter', 'NASA · Jupiter Facts', 'https://science.nasa.gov/jupiter/facts/'],
  ['saturn', 'NASA · Saturn Facts', 'https://science.nasa.gov/saturn/facts/'],
  ['sun', 'NASA · Sun Facts', 'https://science.nasa.gov/sun/facts/'],
  ['blackholes', 'NASA · Black Holes', 'https://science.nasa.gov/universe/black-holes/'],
  [
    'anatomy',
    'NASA · Anatomy of a Black Hole',
    'https://science.nasa.gov/universe/black-holes/anatomy/',
  ],
  ['universe', 'NASA · Universe Overview', 'https://science.nasa.gov/universe/overview/'],
  ['exoplanets', 'NASA · Exoplanets', 'https://science.nasa.gov/exoplanets/facts/'],
  ['cassini', 'NASA · Cassini–Huygens', 'https://science.nasa.gov/mission/cassini/'],
  ['voyager', 'NASA · Voyager', 'https://science.nasa.gov/mission/voyager/'],
  ['newhorizons', 'NASA · New Horizons', 'https://science.nasa.gov/mission/new-horizons/'],
  ['webb', 'NASA · James Webb Space Telescope', 'https://science.nasa.gov/mission/webb/'],
  ['europa', 'NASA · Europa Clipper', 'https://science.nasa.gov/mission/europa-clipper/'],
  ['parker', 'NASA · Parker Solar Probe', 'https://science.nasa.gov/mission/parker-solar-probe/'],
  ['eht', 'ESO · 银河系中心黑洞的首张影像', 'https://www.eso.org/public/news/eso2208/'],
  ['pillars', 'ESA/Webb · 创生之柱', 'https://esawebb.org/images/weic2216a/'],
  ['cliffs', 'ESA/Webb · 宇宙悬崖', 'https://esawebb.org/images/weic2205a/'],
  ['deepfield', 'ESA/Webb · 韦伯首幅深场', 'https://esawebb.org/images/weic2209a/'],
  ['euclid', 'ESA · Euclid', 'https://www.esa.int/Science_Exploration/Space_Science/Euclid'],
  ['artemis', 'NASA · Artemis I', 'https://www.nasa.gov/mission/artemis-i/'],
];

export const destinations = [
  {
    id: 'earth',
    number: '01',
    en: 'EARTH ORBIT',
    name: '地球轨道',
    tag: '旅程，从家开始',
    title: ['离开地面，', '重新看见', '我们的世界。'],
    intro: '日落沿着大气层缓缓展开。跨过昼与夜的边界，城市的灯火正在接替星光。',
    image: 'earth.jpg',
    accent: '#8dbbdb',
    coordinates: 'SOL SYSTEM / 03',
    facts: [
      ['12,742', 'km · 平均直径'],
      ['71', '% · 表面海洋覆盖'],
      ['8 分 20 秒', '太阳光到达地球的约需时间'],
    ],
    article: 'thin-blue-line',
    kind: '真实纹理 · 艺术化轨道视角',
  },
  {
    id: 'moon',
    number: '02',
    en: 'THE SILENT MOON',
    name: '月球静海',
    tag: '在寂静里，听见时间',
    title: ['越过熟悉，', '去往另一种', '寂静。'],
    intro: '没有风掠过陨石坑，没有雨冲淡旧脚印。抬头望去，家园是一颗悬在黑暗里的蓝色星球。',
    image: 'moon.jpg',
    accent: '#d5d1c5',
    coordinates: 'EARTH–MOON SYSTEM',
    facts: [
      ['约 38.4 万', 'km · 平均地月距离'],
      ['1.28', '秒 · 地月单程光行时'],
      ['约 27.3', '天 · 恒星公转周期'],
    ],
    article: 'moon-memory',
    kind: '真实纹理 · 月面与地球的比例经过调整',
  },
  {
    id: 'mars',
    number: '03',
    en: 'THE RED FRONTIER',
    name: '火星边境',
    tag: '红色地平线之外',
    title: ['风吹过，', '一颗曾经', '湿润的星球。'],
    intro:
      '铁锈色的尘土覆住古老河道。我们寻找的，不只是下一处落脚点，也是行星可能拥有过的另一种过去。',
    image: 'mars.jpg',
    accent: '#e2a17b',
    coordinates: 'SOL SYSTEM / 04',
    facts: [
      ['6,779', 'km · 平均直径'],
      ['687', '地球日 · 一个火星年'],
      ['24.6', '小时 · 一个火星太阳日'],
    ],
    article: 'mars-water',
    kind: '真实纹理 · 艺术化近轨视角',
  },
  {
    id: 'jupiter',
    number: '04',
    en: 'EYE OF THE STORM',
    name: '木星风暴',
    tag: '云层之下，没有海岸',
    title: ['一场风暴，', '比我们的', '世界还大。'],
    intro: '明暗云带沿相反方向奔流。大红斑在巨行星上旋转，而冰封的卫星，把关于海洋的问题留在远处。',
    image: 'jupiter.jpg',
    accent: '#dbb493',
    coordinates: 'SOL SYSTEM / 05',
    facts: [
      ['139,820', 'km · 平均直径'],
      ['约 9.9', '小时 · 恒星自转周期'],
      ['氢与氦', '构成主体的气体'],
    ],
    article: 'jupiter-storm',
    kind: '真实纹理 · 卫星大小和位置为构图示意',
  },
  {
    id: 'saturn',
    number: '05',
    en: 'RINGS OF SILENCE',
    name: '土星环带',
    tag: '让引力，写下一道弧线',
    title: ['穿过光，', '与一场宏大', '擦肩而过。'],
    intro: '冰屑与岩石并不连成一整块圆盘。无数独立运行的微小世界，共同留下了这道几乎不真实的轮廓。',
    image: 'saturn.jpg',
    accent: '#e5c99d',
    coordinates: 'SOL SYSTEM / 06',
    facts: [
      ['116,460', 'km · 平均直径'],
      ['约 29.4', '地球年 · 公转一周'],
      ['冰与岩石', '环的主要组成物质'],
    ],
    article: 'saturn-rings',
    kind: '真实纹理 · 环带结构与光影艺术重构',
  },
  {
    id: 'nebula',
    number: '06',
    en: 'WHERE STARS ARE BORN',
    name: '恒星摇篮',
    tag: '每一束光，都有一个开始',
    title: ['在尘埃里，', '有新的太阳', '正在醒来。'],
    intro: '看起来像群山的轮廓，其实是被恒星风雕刻的气体与尘埃。星光穿过它，也在改变它。',
    image: 'cosmic-cliffs.jpg',
    accent: '#e7b58c',
    coordinates: 'NGC 3324 / CARINA',
    facts: [
      ['约 7,600', '光年 · 宇宙悬崖参考距离'],
      ['NIRCam', '韦伯近红外相机'],
      ['2022', '这幅观测影像的发布年份'],
    ],
    article: 'stellar-nursery',
    kind: 'NASA / ESA / CSA / STScI 观测影像 · 空间化展示',
  },
  {
    id: 'blackhole',
    number: '07',
    en: 'THE EVENT HORIZON',
    name: '事件视界',
    tag: '在光能逃离的边界之前',
    title: ['再向前，', '连光也无法', '带回消息。'],
    intro: '黑暗本身不会发光。让我们看见它的，是炽热的物质、弯折的光，以及被引力改写的背景。',
    image: 'blackhole.jpg',
    accent: '#e9b673',
    coordinates: 'BEYOND / SPACETIME',
    facts: [
      ['约 400 万', '个太阳质量 · 人马座 A*'],
      ['2022', '人马座 A* 首幅影像发布'],
      ['事件视界', '单向的时空边界'],
    ],
    article: 'edge-of-light',
    kind: '物理启发的艺术示意 · 非广义相对论数值模拟',
  },
  {
    id: 'deepfield',
    number: '08',
    en: 'THE DISTANT LIGHT',
    name: '深空尽头',
    tag: '越看向远方，越接近从前',
    title: ['你看见的，', '是宇宙寄来', '的过去。'],
    intro: '一粒沙遮住的天空，也可以藏下成千上万座星系。有些光出发时，太阳与地球都还没有诞生。',
    image: 'deepfield.jpg',
    accent: '#b3b4e7',
    coordinates: 'SMACS 0723 / DEEP FIELD',
    facts: [
      ['成千上万', '幅画面中的星系影像'],
      ['引力透镜', '放大和弯曲遥远的光'],
      ['NIRCam', '韦伯首幅深场的观测仪器'],
    ],
    article: 'deep-time',
    kind: 'NASA / ESA / CSA / STScI 观测影像 · 空间化展示',
  },
];

export const dossiers = [
  {
    id: 'thin-blue-line',
    category: '行星',
    title: '那条蓝色细线，为什么值得凝视',
    en: 'THE THIN BLUE LINE',
    image: 'earth.jpg',
    read: '4 分钟',
    lead: '从地面看，天空像没有尽头；从轨道看，生命依赖的世界有一条清楚的边缘。',
    sections: [
      [
        '一颗有边界的世界',
        '地球大气并没有一条突然结束的硬边界，而是随着高度升高逐渐稀薄。轨道照片里明亮的弧线，是阳光穿过气体、被散射后形成的视觉轮廓。它把一颗直径约 12,742 千米的岩石行星，与几乎真空的外部环境分隔开。科普中常提到的 100 千米高度，是常用的太空边界约定，并不意味着那里已经没有空气。',
      ],
      [
        '白昼之外，还有另一张地图',
        '白昼的海洋与陆地，记录自然地理；夜间灯光则显露人类活动的分布。城市之所以能在黑夜中连成网络，是因为无数独立的照明、交通和能源系统共同工作。夜光图通常经过多次观测与处理，不能当作某一秒钟的全球实况，也不能把每一个亮点简单等同于一座城市。',
      ],
      [
        '水、空气与适宜的温度',
        '地球表面约 71% 被海洋覆盖。液态水、合适的温度区间、大气以及长期的地质和生物循环，共同构成我们熟悉的环境。“距恒星合适的距离”只是一部分条件。判断别的世界是否宜居，还需要考虑大气成分、内部活动、辐射和持续时间。',
      ],
      [
        '把家园作为一次观测',
        '尝试在昼夜分界附近辨认云层与大陆：云会随天气变化，地形的轮廓则相对稳定。再观察光照边缘，思考照片中哪些信息来自天体，哪些来自相机、曝光和合成方式。太空视角并不把地球变得遥远，它让“共同生活在同一颗星球”成为可以直观看见的事实。',
      ],
    ],
    sources: ['earth', 'exoplanets'],
    question: '如果只有地球的一张照片，你会怎样区分云层、冰雪和陆地？',
  },
  {
    id: 'moon-memory',
    category: '行星',
    title: '月球为什么像一本没有合上的历史书',
    en: 'A WORLD THAT REMEMBERS',
    image: 'moon.jpg',
    read: '4 分钟',
    lead: '陨石坑、熔岩平原与古老岩石，把太阳系的过去留在了月面。',
    sections: [
      [
        '深色的“海”，并不是海水',
        '月球正面大片深色区域被称为月海，它们主要由古代玄武岩熔岩填充而成。早期观测者借用了地球上的地理词汇，名字却不等于真实环境。静海、雨海、澄海听起来像目的地的海岸，实际对应的是具有不同地质历史的巨大平原。',
      ],
      [
        '脚印为什么可以留下很久',
        '月球没有像地球这样浓厚的大气，也没有降雨与流动的河流，所以许多地表痕迹不会迅速被风雨擦去。但月面并非永远不变：微陨石撞击、温度循环和太阳风仍会缓慢重塑表层。“没有风雨”不等于“永远没有变化”，长久保留与永久不变是两回事。',
      ],
      [
        '总是同一面朝向地球',
        '月球的自转周期与绕地球公转周期接近一致，因此它大体以同一面朝向地球。这叫潮汐锁定，并不是月球不自转。月球背面也会经历白昼与黑夜；“背面”描述朝向，“暗面”描述光照，二者不能混用。',
      ],
      [
        '一次回望改变了构图',
        '阿波罗八号任务中的“地出”影像，把地球放进荒凉月面上方的黑色天空。看似熟悉的蓝色家园，第一次以如此明确的整体形象进入许多人的视野。照片不仅保存了任务，也提醒我们：观察的位置发生变化，同一个对象就会提出新的问题。',
      ],
    ],
    sources: ['moon', 'artemis'],
    question: '如果你在月面同一位置等候一天，地球一定会像太阳一样升起吗？为什么？',
  },
  {
    id: 'mars-water',
    category: '行星',
    title: '火星的红色，藏着怎样的蓝色过去',
    en: 'THE WATER THAT WAS',
    image: 'mars.jpg',
    read: '4 分钟',
    lead: '今天的火星寒冷、干燥、空气稀薄，地貌却保存了另一种环境的线索。',
    sections: [
      [
        '红色来自什么',
        '火星表面富含含铁矿物，与氧发生反应后呈现类似铁锈的颜色。颜色并不是温度计：火星虽然看起来温暖，整体却是寒冷的沙漠世界。不同地区的矿物、尘埃厚度和观测光照，也会让地表出现从暗灰到橙红的变化。',
      ],
      [
        '流水留下的形状',
        '古河道、三角洲、沉积层和某些含水矿物，说明火星在遥远过去存在过更湿润的环境。科学家把这些证据放在一起，重建水曾在哪里流动、维持多久，以及环境如何变化。看到一条像河流的沟槽只是开始，还需要地形、成分与地层关系相互支持。',
      ],
      [
        '寻找宜居，不等于宣布生命',
        '探测器可以研究有机分子、岩石形成环境和保存潜在生物痕迹的条件。有机物可以通过非生物过程形成，曾经有水也不代表一定出现过生命。严谨的生命探测需要排除其他解释、控制污染，并结合多种独立证据。',
      ],
      [
        '机器人的日常并不浪漫',
        '火星车要处理电力、温度、尘埃、地形和通信延迟。它们不会像遥控玩具那样实时响应地球上的每一次操作。一次看起来简单的取样，背后可能是路径规划、仪器标定、风险判断和漫长等待。真正的远航，往往是由这些细小而可靠的步骤组成。',
      ],
    ],
    sources: ['mars'],
    question: '把一块“看起来像化石”的石头当作生命证据，还缺少哪些检验？',
  },
  {
    id: 'jupiter-storm',
    category: '行星',
    title: '木星：没有地面的天气系统',
    en: 'WEATHER WITHOUT A SHORE',
    image: 'jupiter.jpg',
    read: '4 分钟',
    lead: '在这颗巨行星上，最醒目的“地理”，其实是一层层不断运动的云。',
    sections: [
      [
        '条纹是流动的',
        '木星的明暗条带分别称为带与区，来自复杂的大气流动和云层结构。相邻纬度的风可以向相反方向吹，旋涡就在这些剪切流中形成。照片冻结了瞬间，因此不要把云带看成像大陆海岸那样固定的边界。',
      ],
      [
        '大红斑是一场风暴',
        '大红斑是巨大的长期反气旋风暴，尺度可以超过地球直径，已被观测数百年。它的大小、形状和颜色会变化，因此介绍中的比较需要带着时代背景理解。朱诺近距离观测让我们看到云顶纹理，也让科学家研究风暴在云层下延伸的结构。',
      ],
      [
        '往下走，不会遇到熟悉的陆地',
        '木星主要由氢和氦构成。随着深度增加，压力和温度急剧升高，物质状态也发生变化，不能把它想象成一颗有薄薄云层、下面藏着普通岩石地面的地球。所谓“表面”常常只是为比较方便选取的参考气压层。',
      ],
      [
        '另一种海洋藏在卫星里',
        '木卫二的冰壳下可能存在全球性海洋。研究它的重点不是在木星云中寻找海岸，而是判断海洋、冰壳、岩石和能量之间是否形成适合生命的条件。Europa Clipper 于 2024 年发射，计划通过多次飞越研究木卫二；探测宜居条件与直接寻找生物并不相同。',
      ],
    ],
    sources: ['jupiter', 'europa'],
    question: '如果只得到一张木星照片，你怎样证明条带是云，而不是固体表面的花纹？',
  },
  {
    id: 'saturn-rings',
    category: '行星',
    title: '土星环不是一张唱片',
    en: 'A BILLION SMALL WORLDS',
    image: 'saturn.jpg',
    read: '4 分钟',
    lead: '远看平整、连续、安静的环，近看是一整个独立运动的微小世界。',
    sections: [
      [
        '无数颗粒，各走各的轨道',
        '土星环由大量冰粒、岩石和尘埃组成，颗粒大小差异很大。它们分别绕土星运行，并不是粘在一块固体圆盘上。远距离观测时，大量颗粒的反射光叠加，才形成肉眼熟悉的整体轮廓。',
      ],
      [
        '为什么环会分成带',
        '环中的亮暗和缝隙，与粒子数量、大小、轨道动力学以及卫星的引力作用有关。卡西尼缝并不意味着一个没有任何物质的绝对真空区域。研究者还可以从波纹、边缘结构和扰动中，反推隐藏的引力影响。',
      ],
      [
        '一层很薄的宏大',
        '相对于惊人的横向尺度，主环在垂直方向非常薄。地球与土星的相对观测角度随时间变化，环可以从宽阔的椭圆收成细线。场景里的环带厚度、亮度和粒子间距经过视觉处理，帮助辨认结构，并不对应真实飞行中的安全通道。',
      ],
      [
        '卡西尼留下的最后章节',
        '卡西尼于 2004 年进入土星轨道，2017 年结束任务。它研究了环、土星大气以及泰坦和恩克拉多斯等卫星。任务最后阶段穿过土星与内环之间的区域，最终进入土星大气，以避免未来可能污染具有潜在宜居条件的卫星。',
      ],
    ],
    sources: ['saturn', 'cassini'],
    question: '从侧面几乎看不见环，说明环消失了，还是观测角度变了？',
  },
  {
    id: 'stellar-nursery',
    category: '观测',
    title: '宇宙悬崖：这些“山”，正在诞生恒星',
    en: 'THE COSMIC CLIFFS',
    image: 'cosmic-cliffs.jpg',
    read: '4 分钟',
    lead: '韦伯拍到的壮丽轮廓不是山脉，而是被新生恒星照亮和侵蚀的气体边缘。',
    sections: [
      [
        '先认清图像中的对象',
        '这幅近红外影像指向船底座星云中的恒星形成区 NGC 3324，参考距离约 7,600 光年。画面像连绵群山的边缘，实际属于巨大气体空腔的一部分。位于画面上方区域的炽热大质量恒星，用紫外辐射与恒星风不断雕刻这片边界。',
      ],
      [
        '恒星从哪里来',
        '星际气体与尘埃并非均匀散布。在足够致密的区域，引力可以让物质开始坍缩。中心逐渐升温、积累质量，形成原恒星。并非每一团气体最终都成为恒星，周围环境的辐射、流动、磁场和物质供应，都可能影响结果。',
      ],
      [
        '红外打开了什么',
        '可见光容易被部分尘埃遮挡，红外观测可以看到某些被遮蔽的结构和恒星。但“红外能穿透一切”同样不正确，透过程度依赖波长、物质组成和厚度。NIRCam 把肉眼看不到的信号记录下来，再通过颜色映射显示。',
      ],
      [
        '不要把配色当作现场肉眼画面',
        '彩色天文图像往往把不同波段的数据分配给可见颜色，以突出温度、尘埃和结构。它们承载真实观测信息，却不是人站在旁边看到的同一套颜色。本站把图像展开成有纵深的场景，是为了帮助体验尺度；这部分纵深并非由这张二维图像精确测得。',
      ],
    ],
    sources: ['cliffs', 'pillars', 'webb'],
    question: '你会用怎样的图注，让别人同时理解影像的科学来源和颜色处理？',
  },
  {
    id: 'pillars-of-dust',
    category: '观测',
    title: '创生之柱：尘埃如何同时遮挡光与孕育光',
    en: 'PILLARS OF CREATION',
    image: 'nebula.jpg',
    read: '4 分钟',
    lead: '同一个轮廓，在不同波段里会讲述不同的故事。',
    sections: [
      [
        '柱子并不坚硬',
        '鹰状星云中的创生之柱由冷气体与尘埃构成，而不是石头。它们不断变化，边界受到周围恒星辐射和喷流的影响。用“柱”“山峰”“云墙”描述外形很直观，但这些地球上的比喻不应该替代对物质组成的解释。',
      ],
      [
        '一张照片里的年轻恒星',
        '韦伯近红外影像显示大量年轻恒星，有些仍处于形成过程中。局部高密度气体受引力坍缩后，中心的温度与密度逐步升高。正在形成的恒星可以喷出物质，与周围云气相互作用，产生弯曲、波浪状的结构。',
      ],
      [
        '同一目标，为何看起来不一样',
        '哈勃可见光强调轮廓与被遮挡的背景；近红外显露更多恒星；中红外对温暖尘埃更敏感。要比较影像，必须同时看仪器、波段、视场、日期与分辨率。两幅未配准的照片，不能直接被当成某段时间内的前后变化。',
      ],
      [
        '从审美走向证据',
        '先欣赏整体轮廓，再提出可检验的问题：亮点是不是恒星？红色来自温度还是波段映射？暗处是没有物质，还是光被挡住？一幅好看的天文照片可以成为科学阅读的起点，答案则要回到观测说明和多波段资料中寻找。',
      ],
    ],
    sources: ['pillars', 'webb'],
    question: '“暗”是否必然意味着那里没有东西？在星云中，你能提出另一种解释吗？',
  },
  {
    id: 'edge-of-light',
    category: '宇宙',
    title: '黑洞附近，究竟是什么在发光',
    en: 'AT THE EDGE OF LIGHT',
    image: 'blackhole.jpg',
    read: '5 分钟',
    lead: '不是黑洞发出了那道光，而是光在告诉我们黑洞在哪里。',
    sections: [
      [
        '边界，不是一层坚硬外壳',
        '事件视界是信息无法再传到外部观察者的边界。黑洞并不是宇宙中通向别处的普通洞口，视界也不是可以站立的表面。光不能从视界内部到达我们，因此我们研究的是它对外部物质、运动和光传播造成的影响。',
      ],
      [
        '吸积盘为什么明亮',
        '黑洞附近的气体可能形成快速旋转的吸积流。物质在相互作用中把一部分引力势能转化为热和辐射，产生从无线电到 X 射线等不同波段的信号。并非每个黑洞周围都存在同样明亮的盘；环境和物质供应决定了它在观测中有多显眼。',
      ],
      [
        '盘为什么像绕到了后面',
        '强引力会改变光的传播路径，来自盘背面的光也可能绕过黑洞到达观察者。相对运动还会让向我们运动的一侧更亮。影视中常见的拱形光带受到这些物理效应启发，但艺术场景的亮度、配色和比例不能直接拿来测量黑洞参数。本站也是物理启发的视觉示意，并未求解完整的相对论光线路径。',
      ],
      [
        '真正的影像是怎样得到的',
        '事件视界望远镜利用分布在全球的射电望远镜进行甚长基线干涉观测，通过重建得到黑洞附近发射区的影像。2019 年发布 M87* 影像，2022 年发布人马座 A* 影像。亮环与暗影并非手机相机意义上的普通快照，也不是黑洞内部的照片。',
      ],
    ],
    sources: ['blackholes', 'anatomy', 'eht'],
    question: '把吸积盘和事件视界分开描述，你会如何解释“黑洞是黑的，却能被看见”？',
  },
  {
    id: 'deep-time',
    category: '宇宙',
    title: '仰望远方，也是在回望时间',
    en: 'LOOKING BACK IN TIME',
    image: 'deepfield.jpg',
    read: '4 分钟',
    lead: '望远镜不仅放大空间，也把不同时代的宇宙叠在同一幅画面里。',
    sections: [
      [
        '光需要时间抵达',
        '光在真空中的速度约为每秒 299,792 千米。太阳光抵达地球约需 8 分 20 秒，因此我们看到的太阳已经是几分钟前的样子。当天体的光走过数百万或数十亿年，望远镜接收到的就成为这些天体很久以前的状态。',
      ],
      [
        '深场为什么要长时间曝光',
        '遥远星系传来的光非常微弱。长时间积分有助于累积足够的信号，并从噪声中识别更暗的对象。深场不是把所有星系摆在同一个平面上：前景恒星、相对较近的星系团与更遥远的背景星系，恰好叠在同一个视线方向。',
      ],
      [
        '一粒沙大小的视野',
        '韦伯首幅深场观察星系团 SMACS 0723，其视场常被比喻为手臂伸直时一粒沙遮住的天空大小。画面中许多细小的光斑是完整的星系，而不是银河系内单独的恒星。中央星系团的引力还把背景星系的光拉成弧线。',
      ],
      [
        '距离与年龄不要混成一个数字',
        '宇宙在膨胀，光的旅行时间、今天的距离与天体形成的年龄，不一定能用简单的“距离除以光速”互相替代。介绍遥远星系时，需要说明采用的是哪一种距离或时间。对局部短距离做光行时估算很有用，但把同一个公式不加区别地用于整个宇宙，就会产生误解。',
      ],
    ],
    sources: ['deepfield', 'webb', 'universe'],
    question: '同一张深场照片里的星系，是否都处于宇宙的同一时刻？',
  },
  {
    id: 'gravity-lens',
    category: '宇宙',
    title: '引力透镜：宇宙自己的望远镜',
    en: 'A TELESCOPE MADE OF GRAVITY',
    image: 'deepfield.jpg',
    read: '4 分钟',
    lead: '那些被拉长的弧线，不一定来自镜头故障，而可能来自时空的几何。',
    sections: [
      [
        '光路如何被改写',
        '广义相对论描述质量与能量如何影响时空，光沿其中的路径传播。当前景星系或星系团恰好位于遥远天体与观察者之间，背景光源可能被放大、拉长，甚至形成多个影像。这种现象称为引力透镜。',
      ],
      [
        '一条弧线，可能不止一个对象',
        '韦伯深场中的某些橙色弧线，是遥远星系经过透镜效应形成的变形影像。同一个背景星系有时会在画面中出现不止一次，因此不能只靠数亮斑来统计独立星系。识别多重影像需要亮度、颜色、形状和光谱等信息共同支持。',
      ],
      [
        '看不见的质量也参与其中',
        '透镜效应对沿途的总质量分布敏感，其中可以包含不发光的暗物质。研究者可以利用大量背景星系的形变，推断前景质量如何分布。这种推断依赖模型、测量误差和统计方法，并不是把暗物质直接拍成一张普通照片。',
      ],
      [
        '从一幅深场，到更大的地图',
        'ESA 的欧几里得任务把大范围星系观测与宇宙大尺度结构研究联系起来。大量微小的统计形变，能够帮助研究物质分布和宇宙演化。它展示了天文学的一种力量：最细小、最不直观的变化，在足够多的数据中会变成重要证据。',
      ],
    ],
    sources: ['deepfield', 'euclid'],
    question: '如果同一个星系在照片里出现两次，你会怎样寻找它们属于同一对象的证据？',
  },
  {
    id: 'ocean-worlds',
    category: '探索',
    title: '生命的下一条线索，可能在冰下面',
    en: 'OCEANS UNDER ICE',
    image: 'europa.jpg',
    read: '4 分钟',
    lead: '太阳系里最引人好奇的海洋，不全都暴露在阳光下。',
    sections: [
      [
        '海洋不一定需要蓝色海面',
        '木卫二的表面是冰，土卫二也有厚厚的冰壳。来自磁场、地质和喷流等多方面证据，让科学家推断这些世界内部可能存在液态海洋。潮汐作用能够在内部产生热量，使得遥远的冰卫星不必只靠太阳照射来维持活动。',
      ],
      [
        '宜居条件由几部分构成',
        '液态水、可利用的能量、适当的化学物质以及长期稳定的环境，是讨论宜居性的重要因素。有水只是其中之一。地球深海的化学合成生态系统提醒我们，生命不一定在任何地方都要直接依靠阳光，但也不能据此推断外星海洋已经有生命。',
      ],
      [
        '探测器如何“看”到冰下面',
        '飞船可以测量磁场、引力、表面组成、热辐射，以及冰层结构；如果存在喷流，还可能研究喷出的物质。不同仪器对同一个问题提供不同约束。把证据拼起来，比单独看一张漂亮照片更接近了解内部世界。',
      ],
      [
        '去得足够近，也要留下距离',
        'Europa Clipper 的主要任务是研究木卫二的宜居条件，飞船将绕木星运行，再多次飞越木卫二。选择这样的轨道与辐射环境、能源、数据量和任务寿命有关。了解一个世界，并不总意味着立即着陆或钻入它的内部。',
      ],
    ],
    sources: ['europa', 'cassini', 'jupiter'],
    question: '如果海洋在十几千米厚的冰下，你会优先设计怎样的遥感测量？',
  },
  {
    id: 'pale-blue-dot',
    category: '探索',
    title: '旅行者回头时，地球只剩一个像素',
    en: 'A PALE BLUE DOT',
    image: 'pale-blue-dot.jpg',
    read: '4 分钟',
    lead: '一张不够清晰的地球照片，为什么可以成为最有力量的太空影像之一？',
    sections: [
      [
        '最后一次向内回望',
        '1990 年 2 月 14 日，旅行者一号在远离太阳系内侧的路上回望地球。照片中的地球只占极小的范围，落在相机杂散光形成的条纹附近。这不是一张用来辨认城市或大陆的影像，它让人看到的恰恰是尺度上的悬殊。',
      ],
      [
        '远，不等于离开了整个太阳系',
        '旅行者一号于 2012 年、旅行者二号于 2018 年越过日球层顶，进入星际空间环境。这里的边界与太阳风和星际介质的相互作用有关。太阳的引力影响延伸得更远，因此“离开日球层”不应简单改写为“完全脱离太阳系的一切影响”。',
      ],
      [
        '信号抵达需要等待',
        '深空飞船的无线电信号也以光速传播。距离越远，地球发出指令到飞船执行、再到回信抵达，需要的时间越长。通信延迟与飞船的航行时间是两个不同问题：前者看信号传播，后者还取决于速度、轨道与推进方案。',
      ],
      [
        '把一个像素留给自己',
        '旅行者影像的震撼不来自细节有多少，而来自它改变了“我们在哪里”的比较基准。从那样的距离看，人类全部日常活动都落在难以分辨的小点上。科学给出距离与成像过程，人们则在同一张照片中读出了责任、谦逊与共同生活的意义。',
      ],
    ],
    sources: ['voyager'],
    question: '“进入星际空间”和“飞出太阳引力范围”，为什么不是同一件事？',
  },
  {
    id: 'webb-cold-light',
    category: '观测',
    title: '韦伯为什么要在寒冷里寻找宇宙',
    en: 'TO SEE THE INVISIBLE',
    image: 'webb.jpg',
    read: '4 分钟',
    lead: '要看见微弱的红外光，望远镜首先要学会不让自己太明亮。',
    sections: [
      [
        '温暖的仪器也会发出红外辐射',
        '红外望远镜需要区分目标信号与设备自身、周围环境产生的热辐射。韦伯的巨大遮阳板把观测设备与太阳、地球方向的热源隔开，让望远镜在寒冷一侧工作。这种设计不是装饰，它直接影响能够探测多么微弱的天体。',
      ],
      [
        '为什么选择 L2 附近',
        '韦伯在日地系统第二拉格朗日点附近的轨道上运行，距地球约 150 万千米。它并不是固定停在一个点上，也不是像哈勃那样绕地球低轨飞行。这个位置有利于保持太阳、地球和月球大体位于遮阳板的一侧，提供较稳定的热环境。',
      ],
      [
        '红移把古老的光带向红外',
        '随着宇宙膨胀，远方星系的光在传播过程中波长被拉长。一些最初以紫外或可见光形式发出的信号，抵达我们时已经进入红外波段。因此红外观测不仅可以研究被尘埃遮挡的结构，也能研究遥远宇宙中的早期星系。',
      ],
      [
        '镜面、仪器与数据一起工作',
        '分段主镜收集光，科学仪器分光或成像，地面团队再进行标定和分析。镜面直径并不是望远镜能力的唯一指标，观测波段、背景噪声、探测器和数据处理同样重要。漂亮的最终图片，是一条完整观测链条的结果。',
      ],
    ],
    sources: ['webb', 'deepfield'],
    question: '一台用来测量热辐射的仪器，为什么特别需要控制自己的温度？',
  },
  {
    id: 'touch-the-sun',
    category: '探索',
    title: '靠近太阳，为什么不能径直飞过去',
    en: 'TOUCHING OUR STAR',
    image: 'sun.jpg',
    read: '4 分钟',
    lead: '最强烈的阳光之外，还有一个不那么直观的困难：地球已经给了飞船很快的横向速度。',
    sections: [
      [
        '从地球出发，先带着地球的速度',
        '飞船离开地球时，也继承了地球绕太阳运动的大量速度。要接近太阳，并不只是把飞船朝着太阳推过去，还需要改变轨道的能量与角动量。轨道设计常常比地图上的两点直线复杂得多。',
      ],
      [
        '行星也可以帮助改变轨道',
        '帕克太阳探测器利用金星引力助推逐步调整轨道，使近日点越来越接近太阳。所谓引力助推，不是凭空获得能量，而是飞船与行星在运动过程中交换能量和动量。不同助推几何能够让飞船加速、减速或改变方向。',
      ],
      [
        '穿过日冕，不等于降落在太阳表面',
        '2021 年，帕克成为首个飞入太阳日冕的探测器。太阳是等离子体构成的恒星，没有像地球一样可以着陆的固体表面。“触碰太阳”指的是进入特定外层大气环境并进行测量，不能按日常语言理解为碰到一块发光的硬壳。',
      ],
      [
        '研究太阳，也是在研究地球附近',
        '太阳风和太阳活动影响行星际环境，也关系到卫星、通信、电网和航天员安全。太阳近距离探测把基础物理与现实技术连接起来：恒星如何加热日冕、如何加速粒子，最终也会改变我们身边的太空天气。',
      ],
    ],
    sources: ['parker', 'sun'],
    question: '在太阳系里，“朝向目标飞”与“进入目标轨道”为什么可能需要完全不同的操作？',
  },
  {
    id: 'beyond-neptune',
    category: '探索',
    title: '冥王星之后，太阳系还有多少故事',
    en: 'BEYOND THE EIGHT PLANETS',
    image: 'pluto.jpg',
    read: '4 分钟',
    lead: '八大行星是一个方便的入口，不是太阳系的结尾。',
    sections: [
      [
        '行星之外，还有小天体的世界',
        '海王星轨道之外分布着大量冰质小天体，柯伊伯带是其中重要的一部分。它们保存着早期太阳系形成过程中留下的物质和动力学线索。把太阳系只理解为太阳加八颗行星，会遗漏卫星、彗星、小行星、矮行星和尘埃共同构成的复杂系统。',
      ],
      [
        '新视野号第一次近看冥王星',
        '2015 年，新视野号飞越冥王星及其卫星系统，看到复杂的地形、冰层与大气现象。一个在望远镜里长期只能被看成微小光点的对象，变成了具有具体地貌的世界。远比“冰冷小球”这个想象丰富的细节，让科学家重新讨论小天体的活动与演化。',
      ],
      [
        '再向外，遇见 Arrokoth',
        '2019 年，新视野号飞越柯伊伯带天体 Arrokoth。它独特的接触双体形状，为早期小天体怎样聚集提供了重要线索。理解遥远的小世界，可以帮助解释更大天体形成前的步骤。',
      ],
      [
        '尺度感需要不断更新',
        '旅行者探测器与新视野号的任务和轨迹不同，不能把它们当作同一条线路上的前后班车。航行里程、距太阳距离、飞越目标和通信延迟，也各自回答不同问题。探索不是一条被画完的路线图，而是不断增加新问题的过程。',
      ],
    ],
    sources: ['newhorizons', 'voyager'],
    question: '一个很小的天体，为什么可能比一颗大行星更完整地保存太阳系早期的信息？',
  },
  {
    id: 'another-earth',
    category: '宇宙',
    title: '怎样在一束星光里，找到另一颗行星',
    en: 'A WORLD IN A SHADOW',
    image: 'wasp96-transit.webp',
    alt: 'WASP-96 b 从恒星前方经过的示意图，以及恒星亮度先下降再恢复的实测曲线',
    read: '4 分钟',
    lead: '有些世界从来没有被直接拍到，但它们经过时，会让恒星的光轻轻颤动。',
    sections: [
      [
        '一小次变暗，可以是一次经过',
        '凌日法通过测量行星从恒星前方经过时造成的周期性变暗寻找系外行星。亮度下降的深度可以约束行星与恒星的相对大小，周期则提供轨道信息。单次变暗也可能来自其他原因，通常需要重复观测与后续确认。配图中的黄点来自韦伯对 WASP-96 b 的测量，横轴是时间，纵轴是恒星相对亮度。行星通过时，亮度下降约 1.4%。',
      ],
      [
        '恒星也会被行星拉动',
        '径向速度法利用恒星光谱的微小周期变化，探测恒星在行星引力作用下沿视线方向的运动。它常常与凌日观测结合，让研究者同时约束质量和大小，从而估计平均密度。密度提供组成线索，却不能单凭一个数字画出真实内部结构。',
      ],
      [
        '宜居带不是生命证明',
        '宜居带描述在某些假设下，行星表面可能允许液态水存在的轨道距离范围。大气、云层、反射率、恒星活动以及行星本身的演化都很重要。同样位于某个范围内的两个世界，实际环境也可能截然不同。',
      ],
      [
        '下一步，是分析穿过大气的光',
        '部分行星凌日时，恒星光会穿过其大气边缘，留下与化学成分有关的吸收特征。信号极其微弱，恒星活动、云雾和仪器效应会带来困难。潜在生命迹象需要结合环境和非生物解释谨慎判断，不能从单一分子直接跳到“发现生命”。',
      ],
    ],
    sources: ['exoplanets', 'webb'],
    question: '如果你同时知道一颗行星的半径和质量，你能推测什么，又还不能确定什么？',
  },
];

export const humanMilestones = [
  ['1968', '从月球回望', '阿波罗八号绕月飞行，回望共同的家园。', 'moon-memory', 'moon.jpg'],
  [
    '1977',
    '向行星际出发',
    '两艘旅行者飞船，开启跨越数十年的探索。',
    'pale-blue-dot',
    'pale-blue-dot.jpg',
  ],
  ['2004', '进入土星轨道', '卡西尼开始近距离研究土星及其卫星。', 'saturn-rings', 'saturn.jpg'],
  ['2015', '近看冥王星', '新视野号把遥远光点变成真实的世界。', 'beyond-neptune', 'pluto.jpg'],
  ['2021', '飞入太阳日冕', '帕克探测器在恒星大气中进行测量。', 'touch-the-sun', 'sun.jpg'],
  ['2022', '看见古老的光', '韦伯首批科学影像，打开红外宇宙。', 'webb-cold-light', 'deepfield.jpg'],
  [
    '2024',
    '前往冰下海洋',
    'Europa Clipper 发射，研究木卫二宜居条件。',
    'ocean-worlds',
    'europa.jpg',
  ],
];
