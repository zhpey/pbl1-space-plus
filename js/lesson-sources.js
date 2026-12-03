const nasa = 'https://science.nasa.gov/';
const n = (label, path) => [label, nasa + path];
const sky = n('NASA · 观星指南', 'skywatching/');
const moon = n('NASA · 月相', 'moon/moon-phases/');
const small = n('NASA · 小行星、彗星与流星', 'asteroids-comets-meteors/facts/');
export const sources = {
  'mercury-solar-day': n('NASA · 水星自转、公转与太阳日', 'mercury/facts/'),
  'venus-volcanism': [
    'NASA · 麦哲伦号金星火山变化研究',
    'https://www.nasa.gov/solar-system/nasas-magellan-data-reveals-volcanic-activity-on-venus/',
  ],
  'ingenuity-flight': n('NASA · 机智号火星直升机', 'mission/mars-2020-perseverance/ingenuity-mars-helicopter/'),
  'cassini-occultation': n('NASA · 卡西尼号无线电科学仪器', 'mission/cassini/spacecraft/cassini-orbiter/radio-science-subsystem/'),
  'ganymede-magnetosphere': n(
    'NASA · 哈勃观测木卫三极光与地下海洋',
    'missions/hubble/nasas-hubble-observations-suggest-underground-ocean-on-jupiters-largest-moon/'
  ),
  'triton-geysers': n('NASA · 海卫一及其喷流', 'neptune/moons/triton/'),
  'geostationary-orbit': n(
    'NASA · 地球卫星轨道目录',
    'earth/earth-observatory/catalog-of-earth-satellite-orbits/'
  ),
  'perseverance-edl': [
    'NASA · 毅力号着陆前任务说明',
    'https://www.nasa.gov/solar-system/7-things-to-know-about-the-nasa-rover-about-to-land-on-mars/',
  ],
  'landsat-repeat': n('NASA · Landsat 9 全球重复成像', 'mission/landsat-9/'),
  'parker-heat': [
    'NASA · 帕克太阳探测器的隔热设计',
    'https://www.nasa.gov/solar-system/traveling-to-the-sun-why-wont-parker-solar-probe-melt/',
  ],
  'dawn-ion': n('NASA · 黎明号离子推进技术', 'mission/dawn/technology/ion-propulsion/'),
  'voyager-power': n('NASA · 旅行者号的航天器与供电', 'mission/voyager/spacecraft/'),
  'sky-geometry': ['OpenStax · 天球与恒星的视运动', 'https://openstax.org/books/astronomy-2e/pages/2-1-the-sky-above'],
  'twilight-stages': ['美国国家气象局 · 曙暮光的三个阶段', 'https://www.weather.gov/fsd/twilight'],
  'telescope-optics': ['OpenStax · 望远镜', 'https://openstax.org/books/astronomy-2e/pages/6-1-telescopes'],
  'galilean-moons': n('NASA · 木星的卫星', 'jupiter/jupiter-moons/'),
  'station-pass': ['NASA · 国际空间站过境预报', 'https://www.nasa.gov/spot-the-station/'],
  'supernova-neutrinos': [
    'Kamiokande 合作组 · SN 1987A 的中微子观测',
    'https://doi.org/10.1103/PhysRevLett.58.1490',
  ],
  'fast-radio-bursts': ['CHIME · 快速射电暴观测', 'https://chime-experiment.ca/en/science/frb'],
  'desi-bao': ['DESI 合作组 · 重子声学振荡首年测量', 'https://arxiv.org/abs/2404.03002'],
  'stellar-diameters': [
    'OpenStax · 恒星直径的测量',
    'https://openstax.org/books/astronomy-2e/pages/18-3-diameters-of-stars',
  ],
  'standard-siren': ['LIGO/Virgo 等 · GW170817 标准汽笛测距', 'https://arxiv.org/abs/1710.05835'],
  'ccd-reduction': [
    'Astropy · CCD 图像校准与测光指南',
    'https://www.astropy.org/ccd-reduction-and-photometry-guide/v/dev/notebooks/00-00-Preface.html',
  ],
  'image-combination': [
    'Astropy ccdproc · 多帧合成与异常值处理',
    'https://docs.astropy.org/projects/ccdproc/en/latest/image_combination.html',
  ],
  'photutils-psf': [
    'Astropy Photutils · 点扩展函数匹配',
    'https://docs.astropy.org/projects/photutils/en/stable/user_guide/psf_matching.html',
  ],
  'iraspec-wavecal': [
    'IRAF · 参考谱线识别与波长标定',
    'https://iraf.readthedocs.io/en/latest/tasks/noao/onedspec/identify.html',
  ],
  'ixpe-crab': n('NASA · IXPE 的 X 射线偏振观测', 'mission/ixpe/'),
  'mars-insight': n('NASA · 洞察号火星地震观测', 'mission/insight/'),
  'deep-space-network': [
    'NASA · 深空网',
    'https://www.nasa.gov/directorates/somd/space-communications-navigation-program/what-is-the-deep-space-network/',
  ],
  'white-dwarf-age': n('NASA · 恒星演化与白矮星', 'universe/stars/types/'),
  'aperture-photometry': [
    'Astropy Photutils · 孔径测光与背景估计',
    'https://docs.astropy.org/projects/photutils/en/stable/user_guide/aperture.html',
  ],
  'crater-counts': n('NASA · 撞击坑观测影像', 'photojournal/impact-craters/'),
  'planet-albedo': n('NASA · 金星及其大气', 'venus/venus-facts/'),
  'planet-interiors': n('NASA · 系外行星的探测与表征', 'exoplanets/how-we-find-and-characterize/'),
  'mars-retrograde': n('NASA · 火星轨道与行星资料', 'mars/facts/'),
  'globe-at-night': ['NOIRLab · Globe at Night 暗夜观测', 'https://globeatnight.org/'],
  'galactic-center': ['ESO · S2 恒星轨道观测', 'https://www.eso.org/public/news/eso2006/'],
  'distance-ladder': n(
    'NASA · 哈勃的距离阶梯测量',
    'missions/hubble/hubble-reaches-new-milestone-in-mystery-of-universes-expansion-rate/'
  ),
  dither: [
    'STScI · 偏移曝光的对齐与合成',
    'https://www.stsci.edu/scientific-community/software/drizzlepac.html',
  ],
  mercury: n('NASA · 水星', 'mercury/facts/'),
  titan: n('NASA · 泰坦观测资料', 'photojournal/titan/'),
  'sample-return': n('NASA · 火星采样返回任务', 'mission/mars-sample-return/'),
  mro: n('NASA · 火星勘测轨道飞行器', 'mission/mars-reconnaissance-orbiter/'),
  io: n('NASA · 木卫一的火山活动', 'jupiter/jupiter-moons/io/'),
  conjunction: [
    'NASA · 火星太阳合日的任务安排',
    'https://www.nasa.gov/solar-system/whats-mars-solar-conjunction-and-why-does-it-matter/',
  ],
  dart: n('NASA · DART 双小行星改道测试', 'mission/dart/'),
  'solar-orbiter': n('NASA · 太阳轨道飞行器', 'mission/solar-orbiter/'),
  spaceflight: n('NASA · 航天任务与发射', 'learn/basics-of-space-flight/chapter14-1/'),
  venus: n('NASA · 金星', 'venus/venus-facts/'),
  seasons: n('NASA · 地轴倾斜与四季', 'earth/facts/'),
  mars: n('NASA · 毅力号在耶泽罗陨石坑', 'mission/mars-2020-perseverance/'),
  jupiter: n('NASA · 木星', 'jupiter/jupiter-facts/'),
  saturn: n('NASA · 土星', 'saturn/facts/'),
  uranus: n('NASA · 天王星', 'uranus/facts/'),
  neptune: n('NASA · 海王星', 'neptune/neptune-facts/'),
  europa: n('NASA · 木卫二', 'jupiter/moons/europa/'),
  enceladus: n('NASA · 土卫二', 'saturn/moons/enceladus/'),
  transit: n('NASA · 凌星法及其他系外行星探测方法', 'exoplanets/how-we-find-and-characterize/'),
  au: n('NASA · 太阳系尺寸与距离', 'solar-system/solar-system-facts/'),
  kepler: n('NASA · 开普勒轨道定律', 'solar-system/orbits-and-keplers-laws/'),
  transfer: n('NASA · 航天基础：行星际轨迹', 'learn/basics-of-space-flight/chapter4-1/'),
  iss: ['NASA · 微重力', 'https://www.nasa.gov/centers-and-facilities/glenn/what-is-microgravity/'],
  moon,
  eclipse: n('NASA · 月食', 'moon/eclipses/'),
  l2: n('NASA · 韦伯望远镜的轨道', 'mission/webb/orbit/'),
  'small-bodies': small,
  voyager: n('NASA · 旅行者 1 号', 'mission/voyager/voyager-1/'),
  flyby: n('NASA · 旅行者 2 号与外行星飞掠', 'mission/voyager/voyager-2/'),
  bennu: n('NASA · OSIRIS-REx 样品返回任务', 'mission/osiris-rex/'),
  skywatch: sky,
  polaris: n(
    'NASA · 怎样找到北极星',
    'solar-system/skywatching/what-is-the-north-star-and-how-do-you-find-it/'
  ),
  iau: ['IAU · 星座定义', 'https://www.iau.org/IAU/IAU/Astronomy-FAQs/Constellations.aspx'],
  orion: sky,
  parallax: [
    'ESA · Gaia 的视差测量',
    'https://www.esa.int/articles/about-us/directorates/science/gaia/parallax',
  ],
  'black-holes': n('NASA · 黑洞的结构', 'universe/black-holes/anatomy/'),
  eht: ['ESO / EHT · 人马座 A* 观测成果', 'https://www.eso.org/public/news/eso2208-eht-mw/'],
  ligo: ['LIGO · GW150914 公告', 'https://www.ligo.caltech.edu/page/press-release-gw150914'],
  lensing: n(
    'NASA · 引力透镜',
    'mission/hubble/science/universe-uncovered/hubbles-gravitational-lenses/'
  ),
  cmb: [
    'ESA · 普朗克任务的微波背景地图',
    'https://www.esa.int/articles/about-us/directorates/science/planck/planck-reveals-an-almost-perfect-universe',
  ],
  expansion: n('NASA · 宇宙的演化', 'universe/overview/'),
  'dark-matter': n('NASA · 暗物质', 'dark-matter/'),
  'dark-energy': n('NASA · 暗能量与宇宙膨胀', 'dark-energy/'),
  stars: n('NASA · 恒星生命周期', 'universe/stars/'),
  euclid: n('NASA · Euclid 与宇宙大尺度结构', 'mission/euclid/'),
  'first-light': n('NASA · 韦伯与早期宇宙', 'mission/webb/early-universe/'),
  fermi: n('NASA · 费米伽马射线空间望远镜', 'mission/fermi/'),
  pulsars: n('NASA · 恒星类型与中子星', 'universe/stars/types/'),
  bullet: [
    'Chandra · 子弹星系团的 X 射线与质量图',
    'https://chandra.harvard.edu/photo/2006/1e0657/',
  ],
  wcs: ['NASA/GSFC · 天文影像世界坐标系统', 'https://fits.gsfc.nasa.gov/fits_wcs.html'],
  fits: ['NASA/GSFC · FITS 科学数据格式', 'https://fits.gsfc.nasa.gov/fits_primer.html'],
  transients: [
    'Zooniverse · Supernova Hunters 巡天图像练习',
    'https://www.zooniverse.org/projects/dwright04/supernova-hunters',
  ],
  kilonova: [
    'LIGO · GW170817 的引力波与电磁信号',
    'https://www.ligo.caltech.edu/page/press-release-gw170817',
  ],
  hypotheses: n('NASA · 黑洞研究概述', 'universe/black-holes/'),
  color: ['ESA/Webb · 影像处理', 'https://esawebb.org/about/general/image-processing/'],
  pillars: ['ESA/Webb · 创生之柱', 'https://esawebb.org/images/weic2216a/'],
  cliffs: ['ESA/Webb · 宇宙悬崖', 'https://esawebb.org/images/weic2205a/'],
  spikes: n('NASA · 韦伯影像与衍射尖刺', 'mission/webb/multimedia/about-webb-images/'),
  'deep-field': n(
    'NASA · 哈勃深场',
    'mission/hubble/science/universe-uncovered/hubble-deep-fields/'
  ),
  crab: ['Chandra X-ray Observatory · 蟹状星云', 'https://chandra.harvard.edu/photo/2017/crab/'],
  andromeda: ['ESA/Hubble · 仙女座星系拼图', 'https://esahubble.org/images/heic1502a/'],
  spectra: n(
    'NASA · 光谱学',
    'mission/webb/science-overview/science-explainers/webbs-scientific-instruments/'
  ),
  'pale-dot': n('NASA · 暗淡蓝点', 'mission/voyager/voyager-1s-pale-blue-dot/'),
};
