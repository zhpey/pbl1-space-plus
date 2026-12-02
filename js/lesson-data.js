import { lessons as planetLessons } from '../陈冠伟/lessons.js';
import { lessons as solarLessons } from '../邹海鹏/lessons.js';
import { lessons as atlasLessons } from '../朱雷/lessons.js';
import { lessons as theoryLessons } from '../滕紫涵/lessons.js';
import { lessons as imageLessons } from '../訾舒然/lessons.js';

const guides = {
  explore: [
    ['jupiter-bands', '从木星云带找线索'],
    ['titan-lakes', '换到泰坦看天气'],
    ['mars-radar', '用回波读火星地下'],
  ],
  solar: [
    ['transfer', '选定出发窗口'],
    ['orbit-rendezvous', '在轨道上追赶会合'],
    ['mars-conjunction', '遇上火星合日'],
  ],
  atlas: [
    ['dark-adapt', '出门前适应黑暗'],
    ['orion-path', '用腰带找到猎户座'],
    ['star-trails', '从照片认出天极'],
  ],
  unknown: [
    ['stellar-orbits', '从恒星轨道估计质量'],
    ['shadow', '对照黑洞亮环和暗区'],
    ['waves', '看引力波留下的信号'],
  ],
  observatory: [
    ['cliffs-front', '看见星云的边缘'],
    ['sky-coordinates', '对齐两幅天空影像'],
    ['transient-search', '从差异里寻找新天体'],
  ],
};

const featuredLessons = {
  explore: 'mars-seismic-waves',
  solar: 'tracking-radio',
  atlas: 'lunar-terminator',
  unknown: 'white-dwarf-cooling',
  observatory: 'stellar-aperture-photometry',
};

const definitions = [
  [
    'explore',
    '行星漫游',
    '行星观察档案',
    '从大气、地形和卫星读懂每个世界。',
    '陈冠伟',
    '#ffbc9f',
    planetLessons,
  ],
  [
    'solar',
    '太阳系',
    '轨道与航天课',
    '沿距离、轨道和任务记录，走一遍探测器的行程。',
    '邹海鹏',
    '#f6d18e',
    solarLessons,
  ],
  [
    'atlas',
    '星座图谱',
    '夜空观测手册',
    '从辨方向、认亮星开始，试着写下自己的观测记录。',
    '朱雷',
    '#a5e6d9',
    atlasLessons,
  ],
  [
    'unknown',
    '宇宙谜题',
    '宇宙证据室',
    '追问每个结论怎样测得，还有哪些问题悬而未决。',
    '滕紫涵',
    '#d5c1ff',
    theoryLessons,
  ],
  [
    'observatory',
    '深空影像',
    '影像解读工作室',
    '读懂照片中的光、颜色和仪器留下的痕迹。',
    '訾舒然',
    '#a9d7ff',
    imageLessons,
  ],
];
export const lessonCollections = Object.fromEntries(
  definitions.map(([route, name, title, summary, directory, accent, entries]) => [
    route,
    {
      name,
      title,
      summary,
      directory,
      accent,
      guide: guides[route],
      featured: featuredLessons[route],
      entries: entries.map(
        ([id, group, title, source, paragraphs, question, answer, related, table]) => ({
          id,
          group,
          title,
          source,
          paragraphs,
          question,
          answer,
          related,
          table,
        })
      ),
    },
  ])
);
export const lessonTotal = definitions.reduce(
  (total, definition) => total + definition[6].length,
  0
);
