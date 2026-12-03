const archive = new URL('../media-archive/', import.meta.url);

const observations = {
  explore: {
    title: '沿着火星的沙丘找风向',
    copy: '在普罗克特撞击坑里，长条沙丘与细密波纹的尺度不同。先比较纹路的方向，再观察它们在沙丘边缘怎样转弯。',
    prompt: '找出一处波纹方向明显改变的位置。单张图能判断风吹过的先后顺序吗？',
    id: 'PIA22040',
    image: 'solar-system/thumbnails/pia22040.jpg',
    alt: '深色的火星沙丘与坡面上细密的浅色波纹',
    credit: 'NASA/JPL-Caltech/Univ. of Arizona',
    lesson: 'mars-seismic-waves',
    lessonLabel: '用地震波认识火星内部',
  },
  solar: {
    title: '从着陆点到夏普山',
    copy: '好奇号从盖尔撞击坑底部拍下这张全景。放大横向扫描，可以对照近处碎石、坑缘和远处的层状山体。',
    prompt: '在全景里选两个地标。若要比较它们的真实尺寸，还需要哪一种距离或测量资料？',
    id: 'PIA16101',
    image: 'solar-system/thumbnails/pia16101.jpg',
    alt: '好奇号拍到的火星地平线和远处的夏普山',
    credit: 'NASA/JPL-Caltech/MSSS',
    lesson: 'perseverance-landing-chain',
    lessonLabel: '看毅力号怎样分段减速',
  },
  atlas: {
    title: '在猎户座星云找被照亮的边缘',
    copy: '猎户座腰带往南的剑鞘里可以找到 M42。韦布照片取的是星云的局部，要辨认照片朝向，还需查阅发布页的视场和方向。',
    prompt: '先用星座图认出剑鞘的区域，再在影像里找一条亮而弯曲的云边。记录两次观察用了什么尺度。',
    id: 'weic2315a',
    image: 'deep-sky/thumbnails/weic2315a.jpg',
    alt: '猎户座星云内的发光云缘与背景星点',
    credit: 'ESA/Webb, NASA, CSA, M. Zamani (ESA/Webb), the PDRs4All ERS Team',
    lesson: 'binocular-star-hop',
    lessonLabel: '练习用视场和亮星找目标',
  },
  unknown: {
    title: '找出被引力透镜拉长的星系',
    copy: '在韦布星系团影像中，观察团中心附近的弧形光斑。前景质量改变了背景光的路径，多个像有时来自同一个背景星系。',
    prompt: '先找到两条弧，再对照它们的颜色和形状。要核对是否为同一来源，还可比较哪些观测证据？',
    id: 'weic2429a',
    image: 'deep-sky/thumbnails/weic2429a.jpg',
    alt: '星系团附近可见多条被拉长的亮弧',
    credit: 'NASA, ESA, CSA, STScI, C. Willott (NRC-Canada), L. Mowla (Wellesley College), K. Iyer (Columbia)',
    lesson: 'lens',
    lessonLabel: '阅读引力透镜的观测原理',
  },
  observatory: {
    title: '同一片创生之柱，三种波段',
    copy: '并排比较哈勃可见光、韦布近红外与中红外影像。用云柱轮廓定位同一区域，再看三幅图中星点与尘埃的变化。',
    prompt: '试着守住同一处柱顶做对照。哪些星点换波段后变清楚了，哪些变化可能跟取景或分辨率有关？',
    id: 'weic2216b',
    image: 'deep-sky/thumbnails/weic2216b.jpg',
    alt: '韦布近红外影像中的创生之柱与柱顶附近的年轻恒星',
    credit: 'NASA, ESA, CSA, STScI; J. DePasquale, A. Koekemoer, A. Pagan (STScI).',
    lesson: 'pillars-bands',
    lessonLabel: '阅读可见光和红外的差异',
  },
};

export function renderMemberObservation(route, lessonUrl) {
  const item = observations[route];
  if (!item) return '';
  const record = new URL(archive);
  record.searchParams.set('record', item.id);
  return `<section class="member-observation member-observation--${route}" aria-labelledby="member-observation-title">
    <div class="member-observation-copy">
      <h2 id="member-observation-title">${item.title}</h2>
      <p>${item.copy}</p>
      <p class="member-observation-task">${item.prompt}</p>
      <div class="member-observation-links">
        <a href="${record.href}">打开观测档案 <span aria-hidden="true">↗</span></a>
        <a href="${lessonUrl(route, item.lesson)}">${item.lessonLabel} <span aria-hidden="true">↗</span></a>
      </div>
    </div>
    <figure class="member-observation-image">
      <a href="${record.href}" aria-label="查看${item.title}的高清影像">
        <img src="${new URL(item.image, archive).href}" alt="${item.alt}" loading="lazy" decoding="async">
      </a>
      <figcaption>${item.credit}</figcaption>
    </figure>
  </section>`;
}
