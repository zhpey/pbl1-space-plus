const fs = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');
const { pathToFileURL } = require('node:url');
const { rolldown } = require(process.env.PBL_ROLLDOWN || 'rolldown');
const { PurgeCSS } = require('purgecss');
const { transform: transformCss } = require('lightningcss');
const sass = require('sass');
const { siteUrl } = require('../site.config.cjs');
const { cleanOldBuilds } = require('./clean-old-builds.cjs');
const { optimizeImages } = require('./optimize-images.cjs');
const root = path.resolve(__dirname, '..');
const outputComments = { legal: true, annotation: false, jsdoc: false };
const cssTargets = {
  chrome: 111 << 16,
  edge: 111 << 16,
  firefox: 113 << 16,
  safari: (16 << 16) | (2 << 8),
  ios_saf: (16 << 16) | (2 << 8),
};
const cssFiles = [
  'styles/base/style.css',
  'styles/components/reading.css',
  'styles/base/layouts.css',
  'styles/components/discovery.css',
  'styles/components/enhancements.css',
  'styles/components/library.css',
  'styles/base/polish.css',
  'styles/components/experience.css',
  'styles/themes/cinema-grade.css',
  'styles/themes/odyssey.css',
  'styles/themes/odyssey-visuals.css',
  'styles/themes/odyssey-gate.css',
  'styles/themes/bridge.css',
  'styles/themes/shipboard.css',
  'styles/themes/cosmos.css',
  'styles/themes/expedition.css',
  'styles/base/interface.scss',
  'styles/components/arrival.css',
  'styles/pages/fast-preview.css',
  'styles/components/instruments.css',
  'styles/components/lesson-reader.css',
  'styles/components/member-observation.css',
  'styles/components/member-gallery.css',
  'styles/components/space-plus-entry.css',
  'styles/themes/sci-fi-effects.css',
  'styles/base/accessibility.css',
];
const pages = [
  [
    '',
    'universe',
    '离开地面，重新看见我们的世界。',
    '从地球轨道出发，走过八站深空旅程，阅读真实观测影像背后的科学。',
  ],
  [
    '陈冠伟',
    'explore/earth',
    '行星漫游',
    '比较八大行星的体积、公转周期和表面引力。地球的平均半径约 6,371 公里。',
  ],
  [
    '邹海鹏',
    'solar',
    '太阳系 · 轨道总览',
    '从太阳出发，认识行星轨道。按平均日心距离，阳光约需 8 分 20 秒抵达地球。',
  ],
  [
    '朱雷',
    'atlas/orion',
    '今夜，抬头寻找什么？',
    '先找几乎排成一条直线的三颗亮星：这是猎户座的腰带。星图收录八个常见观测目标。',
  ],
  [
    '滕紫涵',
    'unknown/blackhole',
    '从黑洞开始读宇宙',
    '引力波和黑洞阴影让我们从不同角度研究黑洞。翻阅证据，一起区分观测、模型与假说。',
  ],
  [
    '訾舒然',
    'observatory',
    '光走了很久，才抵达这里。',
    '阅读来自哈勃的宇宙影像，在星云和星系之间漫游，或翻开四封原创星际来信。',
  ],
];
function rebaseCssUrls(source, file, imageManifest) {
  return source.replace(
    /url\(\s*(?:(['"])(.*?)\1|([^)]*?))\s*\)/gi,
    (match, quote, quoted, bare) => {
      const value = (quoted ?? bare ?? '').trim();
      if (!value || /^(?:[a-z][a-z\d+.-]*:|\/\/|#|\/)/i.test(value)) return match;
      const suffixAt = value.search(/[?#]/);
      const pathname = suffixAt < 0 ? value : value.slice(0, suffixAt);
      const suffix = suffixAt < 0 ? '' : value.slice(suffixAt);
      if (!pathname) return match;
      const absolute = path.resolve(path.dirname(file), pathname.replace(/\//g, path.sep));
      const relative = path.relative(root, absolute).split(path.sep).join('/');
      const image = imageManifest[relative];
      if (image && image.avif?.length && image.webp?.length && image.fallback?.length) {
        const candidateUrl = (candidate) => {
          const candidatePath = path
            .relative(root, path.resolve(root, candidate.url))
            .split(path.sep)
            .join('/');
          const rebasedCandidate = candidatePath.startsWith('../')
            ? candidatePath
            : './' + candidatePath;
          return rebasedCandidate + suffix;
        };
        const choices = [
          [image.avif.at(-1), 'image/avif'],
          [image.webp.at(-1), 'image/webp'],
          [image.fallback.at(-1), /\.png$/i.test(pathname) ? 'image/png' : 'image/jpeg'],
        ];
        return (
          'image-set(' +
          choices
            .map(
              ([candidate, type]) => 'url("' + candidateUrl(candidate) + '") type("' + type + '")'
            )
            .join(', ') +
          ')'
        );
      }
      const rebased = relative.startsWith('../') ? relative : './' + relative;
      const delimiter = quote || '';
      return 'url(' + delimiter + rebased + suffix + delimiter + ')';
    }
  );
}
async function expandCss(file, imageManifest) {
  const source =
    path.extname(file).toLowerCase() === '.scss'
      ? sass.compile(file, { style: 'expanded' }).css
      : (await fs.readFile(file, 'utf8')).replace(/^\uFEFF/, '');
  const includes = [...source.matchAll(/^@import url\(['"]([^'"]+)['"]\);/gm)];
  const expanded = await Promise.all(
    includes.map(async ([, target]) => {
      const filename = path.resolve(path.dirname(file), target);
      return expandCss(filename, imageManifest);
    })
  );
  const localSource = source.replace(/^@import url\(['"][^'"]+['"]\);/gm, '');
  return [...expanded, rebaseCssUrls(localSource, file, imageManifest)].filter(Boolean).join('\n');
}
async function collectContentFiles(directory) {
  const ignoredDirectories = new Set(['.git', 'node_modules', 'vendor', '.preview-check']);
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (!ignoredDirectories.has(entry.name))
        files.push(...(await collectContentFiles(path.join(directory, entry.name))));
      continue;
    }
    if (/\.(?:html|js)$/i.test(entry.name) && !/^public-.*\.js$/i.test(entry.name)) {
      files.push(path.join(directory, entry.name));
    }
  }
  return files.sort();
}
function launchMarkup(base, title, intro) {
  const names = ['行星漫游', '太阳系', '星座图谱', '宇宙理论', '影像与故事'];
  const links = pages.slice(1).map(
    ([dir], i) => `<a href="${base}${dir}/">${names[i]} <span aria-hidden="true">↗</span></a>`
  );
  if (base === './') {
    links.unshift(`<a href="${base}sunrise.html">轨道日出 <span aria-hidden="true">↗</span></a>`);
  }
  links.push(`<a href="${base}media-archive/">观测档案 <span aria-hidden="true">↗</span></a>`);
  links.push(`<a href="${base}space-plus/index.html">生命与异世界 <span aria-hidden="true">↗</span></a>`);
  links.push(`<a href="${base}space-plus/journey.html">从宇宙起源到未来 <span aria-hidden="true">↗</span></a>`);

  return `<main id="launch-preview" class="launch-preview">
      <a class="launch-brand" href="${base}">太空<sup>+</sup> <span>SPACE PLUS</span></a>
      <section class="launch-intro">
        <h1>${title}</h1>
        <p>${intro}</p>
      </section>
      <nav aria-label="探索入口">
        ${links.join('\n        ')}
      </nav>
    </main>`;
}
function escapeHtml(value) {
  return String(value).replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]
  );
}
function escapeXml(value) {
  return String(value).replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[char]
  );
}
async function prepareMemberGallery() {
  const readModule = (file) => import(pathToFileURL(path.join(root, file)).href);
  const [{ imageRecords }, { deepSkyRecords }, { solarSystemImageRecords }] = await Promise.all([
    readModule('media-archive/image-records.js'),
    readModule('media-archive/deep-sky/records.js'),
    readModule('media-archive/solar-system/records.js'),
  ]);
  const records = new Map(
    [...imageRecords, ...deepSkyRecords, ...solarSystemImageRecords].map((record) => [record.id, record])
  );
  const galleries = await Promise.all(
    pages.slice(1).map(([directory]) => readModule(path.join(directory, 'observation-gallery.js')))
  );
  const used = {};
  for (const { observationGallery: { entries } } of galleries) {
    for (const { record: id } of entries) {
      const { thumbnail, title, credit } = records.get(id) || {};
      if (!thumbnail) throw new Error(`Missing observation gallery image: ${id}`);
      await fs.access(path.join(root, 'media-archive', thumbnail));
      used[id] = { thumbnail, title, credit };
    }
  }
  const source = `export const galleryRecords = ${JSON.stringify(used, null, 2)};\n`;
  await fs.writeFile(path.join(root, 'js/member-gallery-records.generated.js'), source);
}
async function run() {
  const modes = process.argv.slice(2).filter((arg) => arg === '--dev' || arg === '--prod');
  if (modes.length > 1) throw new Error('Choose either --dev or --prod.');
  const mode = modes[0] === '--dev' ? 'dev' : 'prod';
  const imageResult = await optimizeImages();
  await prepareMemberGallery();
  if (imageResult.manifestChanged)
    console.log(`Prepared responsive image manifest for ${imageResult.images} sources.`);
  const vendor = path.join(root, 'vendor/three');
  const build = await rolldown({
    input: { site: path.join(root, 'js/main.js') },
    experimental: { attachDebugInfo: 'none' },
    plugins: [
      {
        name: 'local-three',
        resolveId(id) {
          if (id === 'three') return path.join(vendor, 'build/three.module.js');
          if (id.startsWith('three/addons/'))
            return path.join(vendor, 'examples/jsm', id.slice('three/addons/'.length));
        },
      },
    ],
  });
  const { output } = await build.write({
    dir: path.join(root, 'js'),
    format: 'es',
    entryFileNames: 'public-[name]-[hash].js',
    chunkFileNames: 'public-[name]-[hash].js',
    comments: outputComments,
    minify: mode === 'prod',
  });
  const entry = output.find((item) => item.type === 'chunk' && item.isEntry);
  if (!entry) throw new Error('No site entry was generated.');
  await Promise.all(
    [['main', 'public-expansion'], ['journey', 'public-journey']].map(async ([source, output]) => {
      const expansion = await rolldown({
        input: path.join(root, 'space-plus', source + '.js'),
        experimental: { attachDebugInfo: 'none' },
      });
      await expansion.write({
        file: path.join(root, 'space-plus', output + '.js'),
        format: 'iife',
        comments: outputComments,
      });
    })
  );
  const staticImports = new Set();
  function collectImports(chunk) {
    for (const name of chunk.imports) {
      if (staticImports.has(name)) continue;
      const dependency = output.find((part) => part.type === 'chunk' && part.fileName === name);
      if (!dependency) throw new Error(`Missing dependency ${name}`);
      staticImports.add(name);
      collectImports(dependency);
    }
  }
  collectImports(entry);
  const css = (
    await Promise.all(
      cssFiles.map((name) => expandCss(path.join(root, name), imageResult.manifest))
    )
  ).join('\n');
  const contentFiles = await collectContentFiles(root);
  const content = await Promise.all(
    contentFiles.map(async (file) => ({
      raw: await fs.readFile(file, 'utf8'),
      extension: path.extname(file).slice(1),
    }))
  );
  const purged =
    mode === 'prod'
      ? (
          await new PurgeCSS().purge({
            content,
            css: [{ raw: css }],
            dynamicAttributes: [/^data-/, /^aria-/],
            rejected: true,
            safelist: {
              greedy: [/^od-sphere-/, /^cosmos-world-/, /^lesson-room--/, /^member-observation--/, /^member-gallery--/],
            },
          })
        )[0]
      : { css, rejected: [] };
  const compressedCss = transformCss({
    filename: path.join(root, 'public-site.css'),
    code: Buffer.from(purged.css),
    minify: mode === 'prod',
    targets: cssTargets,
  }).code;
  const styleName =
    'public-site-' +
    crypto.createHash('sha256').update(compressedCss).digest('hex').slice(0, 10) +
    '.css';
  await fs.writeFile(path.join(root, styleName), compressedCss);
  const previewSource = (
    await fs.readFile(path.join(root, 'styles/pages/launch-preview.css'), 'utf8')
  ).replace(/^\uFEFF/, '');
  const previewStyle = transformCss({
    filename: path.join(root, 'styles/pages/launch-preview.css'),
    code: Buffer.from(previewSource),
    targets: cssTargets,
  }).code
    .toString('utf8')
    .trim()
    .split('\n')
    .map((line) => (line ? '      ' + line : ''))
    .join('\n');
  const template = await fs.readFile(path.join(root, 'templates/entry-page.html'), 'utf8');
  const absoluteUrl = (relativePath) => new URL(relativePath, siteUrl).toString();
  const seoMarkup = ({ title, description, url }) => {
    const image = absoluteUrl('assets/odyssey/earth-preview.webp');
    const jsonLd = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: title,
      description,
      url,
      isPartOf: { '@type': 'WebSite', name: '太空+ SPACE PLUS', url: siteUrl },
    }).replace(/</g, '\\u003c');
    return [
      `<link rel="canonical" href="${url}">`,
      '<meta property="og:type" content="website">',
      '<meta property="og:site_name" content="太空+ SPACE PLUS">',
      `<meta property="og:title" content="${escapeHtml(title)}">`,
      `<meta property="og:description" content="${escapeHtml(description)}">`,
      `<meta property="og:url" content="${url}">`,
      `<meta property="og:image" content="${image}">`,
      '<meta property="og:locale" content="zh_CN">',
      '<meta name="twitter:card" content="summary_large_image">',
      `<script type="application/ld+json">${jsonLd}</script>`,
    ].join('\n  ');
  };
  const fillTemplate = (source, values) => {
    const result = source.replace(/\{\{([A-Z_]+)\}\}/g, (token, key) => {
      if (!(key in values)) throw new Error(`Missing template value: ${key}`);
      return values[key];
    });
    if (/\{\{[A-Z_]+\}\}/.test(result)) throw new Error('Unresolved entry template token.');
    return result;
  };
  for (const [directory, route, title, intro] of pages) {
    const base = directory ? '../' : './';
    const pageUrl = absoluteUrl(directory ? `${encodeURI(directory)}/` : '');
    const fullTitle = `太空+ SPACE PLUS · ${title}`;
    const preloadMarkup = [...staticImports]
      .map((name) => `<link rel="modulepreload" href="${base}js/${name}">`)
      .join('\n  ');
    const page = fillTemplate(template, {
      BASE: base,
      DESCRIPTION: escapeHtml(intro),
      ENTRY_ROUTE: escapeHtml(route),
      ENTRY_SCRIPT: entry.fileName,
      FAVICON: `${base}favicon.svg`,
      LAUNCH_MARKUP: launchMarkup(base, title, intro),
      PRELOADS: preloadMarkup,
      PREVIEW_STYLE: previewStyle,
      SEO: seoMarkup({ title: fullTitle, description: intro, url: pageUrl }),
      STYLE_HREF: `${base}${styleName}`,
      TITLE: escapeHtml(fullTitle),
    });
    await fs.writeFile(path.join(root, directory, 'index.html'), page);
  }

  const sunrisePath = path.join(root, 'sunrise.html');
  const sunriseHtml = await fs.readFile(sunrisePath, 'utf8');
  const sunriseSeo = seoMarkup({
    title: '轨道上的日出 · 太空+',
    description: '从轨道看地球日出。拖动滑杆，观察晨昏线两侧的城市灯光与云层。',
    url: absoluteUrl('sunrise.html'),
  });
  const sunriseSeoBlock =
    /<link rel="canonical"[^>]*>[\s\S]*?<script type="application\/ld\+json">[\s\S]*?<\/script>/;
  if (!sunriseSeoBlock.test(sunriseHtml))
    throw new Error('sunrise.html is missing its generated SEO metadata.');
  const updatedSunrise = sunriseHtml.replace(sunriseSeoBlock, sunriseSeo);
  await fs.writeFile(sunrisePath, updatedSunrise);

  const sitemapUrls = [
    ...pages.map(([directory]) => absoluteUrl(directory ? `${encodeURI(directory)}/` : '')),
    absoluteUrl('sunrise.html'),
    absoluteUrl('media-archive/'),
    absoluteUrl('space-plus/'),
    absoluteUrl('space-plus/journey.html'),
  ];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`).join('\n')}\n</urlset>\n`;
  await fs.writeFile(path.join(root, 'sitemap.xml'), sitemap);
  await fs.writeFile(
    path.join(root, 'robots.txt'),
    `User-agent: *\nAllow: /\nSitemap: ${absoluteUrl('sitemap.xml')}\n`
  );
  const removedCss = await cleanOldBuilds();
  console.log(
    output.map(({ fileName, code }) => `${fileName} ${Buffer.byteLength(code || '')}`).join('\n')
  );
  if (removedCss.length) console.log(`Removed old CSS: ${removedCss.join(', ')}`);
  console.log(
    `[${mode}] CSS ${styleName}: ${Buffer.byteLength(css)} -> ${Buffer.byteLength(purged.css)} -> ${compressedCss.length} bytes; removed ${purged.rejected.length} unused selectors`
  );
}
run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
