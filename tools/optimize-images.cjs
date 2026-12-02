'use strict';
const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');

const root = path.resolve(__dirname, '..');
const excludedRoots = new Set(['.git', 'node_modules', 'vendor', 'assets', '.preview-check']);
const widths = [480, 960, 1440];
const formats = [
  { extension: 'avif', quality: 65 },
  { extension: 'webp', quality: 85 },
];
const manifestPath = path.join(root, 'js/shared/image-manifest.generated.js');

function toPosix(value) {
  return value.split(path.sep).join('/');
}

async function collectImages(directory) {
  let entries;
  try {
    entries = await fs.readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
  const files = [];
  for (const entry of entries) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectImages(absolute)));
    } else if (/\.(?:jpe?g|png)$/i.test(entry.name) && !/-\d+w\.(?:jpe?g|png)$/i.test(entry.name)) {
      files.push(absolute);
    }
  }
  return files;
}

async function findImageRoots() {
  const roots = [path.join(root, 'assets')];
  const entries = await fs.readdir(root, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory() || excludedRoots.has(entry.name)) continue;
    const imagesPath = path.join(root, entry.name, 'images');
    try {
      if ((await fs.stat(imagesPath)).isDirectory()) roots.push(imagesPath);
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
  }
  return roots;
}

async function isFresh(output, inputMtime) {
  try {
    const stat = await fs.stat(output);
    return stat.size > 0 && stat.mtimeMs >= inputMtime;
  } catch (error) {
    if (error.code === 'ENOENT') return false;
    throw error;
  }
}

async function optimizeOne(input) {
  const metadata = await sharp(input).metadata();
  if (!metadata.width || metadata.width < 1)
    throw new Error(`Cannot read image dimensions: ${input}`);
  const rotated = metadata.orientation >= 5 && metadata.orientation <= 8;
  const imageWidth = rotated ? metadata.height : metadata.width;
  const imageHeight = rotated ? metadata.width : metadata.height;
  // Never create oversized derivatives beyond the largest useful responsive candidate.
  const targetWidths = [
    ...new Set([
      ...widths.filter((width) => width < imageWidth),
      Math.min(imageWidth, widths.at(-1)),
    ]),
  ].sort((a, b) => a - b);
  const inputStat = await fs.stat(input);
  const stem = path.basename(input, path.extname(input));
  const relative = toPosix(path.relative(root, input));
  const relativeDirectory = toPosix(path.dirname(relative));
  const extension = path.extname(input).toLowerCase();
  const fallbackFormat = extension === '.png' ? 'png' : 'jpeg';
  const entry = { width: imageWidth, height: imageHeight, fallback: [], avif: [], webp: [] };

  for (const width of targetWidths) {
    // The original is already the best fallback at native size; don't duplicate it.
    if (width === imageWidth) {
      entry.fallback.push({ url: relative, width });
    } else {
      const suffix = `-${width}w`;
      const fallback = toPosix(path.join(relativeDirectory, `${stem}${suffix}${extension}`));
      const fallbackAbsolute = path.join(root, fallback);
      if (!(await isFresh(fallbackAbsolute, inputStat.mtimeMs))) {
        let pipeline = sharp(input).rotate().resize({ width, withoutEnlargement: true });
        pipeline =
          fallbackFormat === 'png'
            ? pipeline.png({ compressionLevel: 9, adaptiveFiltering: true })
            : pipeline.jpeg({ quality: 85, progressive: true, mozjpeg: true });
        await pipeline.toFile(fallbackAbsolute);
      }
      entry.fallback.push({ url: fallback, width });
    }

    for (const format of formats) {
      const suffix = `-${width}w`;
      const outputRelative = toPosix(
        path.join(relativeDirectory, `${stem}${suffix}.${format.extension}`)
      );
      const outputAbsolute = path.join(root, outputRelative);
      if (!(await isFresh(outputAbsolute, inputStat.mtimeMs))) {
        let pipeline = sharp(input).rotate().resize({ width, withoutEnlargement: true });
        pipeline =
          format.extension === 'avif'
            ? pipeline.avif({ quality: format.quality, effort: 4, chromaSubsampling: '4:4:4' })
            : pipeline.webp({ quality: format.quality, effort: 4 });
        await pipeline.toFile(outputAbsolute);
      }
      entry[format.extension].push({ url: outputRelative, width });
    }
  }
  return [relative, entry];
}

async function readManifest() {
  try {
    const source = await fs.readFile(manifestPath, 'utf8');
    const match = source.match(/export const responsiveImageManifest = (.*);\s*$/s);
    if (!match) throw new Error(`Unrecognized generated image manifest: ${manifestPath}`);
    return JSON.parse(match[1]);
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

function manifestUrls(manifest) {
  const urls = new Set();
  for (const entry of Object.values(manifest || {})) {
    for (const group of ['fallback', 'avif', 'webp']) {
      for (const candidate of entry?.[group] || []) {
        if (typeof candidate?.url === 'string') urls.add(candidate.url.replace(/\\/g, '/'));
      }
    }
  }
  return urls;
}

function generatedVariantPath(source, url) {
  const sourcePath = path.resolve(root, source.replace(/\//g, path.sep));
  const outputPath = path.resolve(root, url.replace(/\//g, path.sep));
  const sourceRelative = path.relative(root, sourcePath);
  const outputRelative = path.relative(root, outputPath);
  if (
    sourceRelative === '..' ||
    sourceRelative.startsWith(`..${path.sep}`) ||
    path.isAbsolute(sourceRelative) ||
    outputRelative === '..' ||
    outputRelative.startsWith(`..${path.sep}`) ||
    path.isAbsolute(outputRelative) ||
    path.dirname(sourcePath) !== path.dirname(outputPath)
  )
    return false;
  const stem = path.basename(sourcePath, path.extname(sourcePath));
  const outputName = path.basename(outputPath);
  if (!outputName.toLowerCase().startsWith(`${stem}-`.toLowerCase())) return false;
  return /^\d+w\.(?:jpe?g|png|avif|webp)$/i.test(outputName.slice(stem.length + 1));
}

async function removeStaleVariants(previousManifest, currentManifest) {
  const current = manifestUrls(currentManifest);
  const removed = [];
  for (const [source, entry] of Object.entries(previousManifest || {})) {
    for (const group of ['fallback', 'avif', 'webp']) {
      for (const candidate of entry?.[group] || []) {
        const url = candidate?.url?.replace(/\\/g, '/');
        if (!url || current.has(url) || !generatedVariantPath(source, url)) continue;
        const absolute = path.resolve(root, url.replace(/\//g, path.sep));
        try {
          await fs.unlink(absolute);
          removed.push(url);
        } catch (error) {
          if (error.code !== 'ENOENT') throw error;
        }
      }
    }
  }
  return [...new Set(removed)];
}

async function optimizeImages() {
  const previousManifest = await readManifest();
  const roots = await findImageRoots();
  const sources = (await Promise.all(roots.map((directory) => collectImages(directory))))
    .flat()
    .sort((a, b) => a.localeCompare(b, 'en'));
  const manifest = Object.create(null);
  for (let index = 0; index < sources.length; index += 4) {
    const batch = sources.slice(index, index + 4);
    for (const [key, entry] of await Promise.all(batch.map(optimizeOne))) manifest[key] = entry;
  }
  const generatedModule = `// Generated by tools/optimize-images.cjs; do not edit by hand.\nexport const responsiveImageManifest = ${JSON.stringify(manifest)};\n`;
  let manifestChanged = true;
  try {
    manifestChanged = (await fs.readFile(manifestPath, 'utf8')) !== generatedModule;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  if (manifestChanged) await fs.writeFile(manifestPath, generatedModule);
  const removedVariants = await removeStaleVariants(previousManifest, manifest);
  return { images: sources.length, manifestChanged, manifest, removedVariants };
}

if (require.main === module) {
  optimizeImages()
    .then((result) => {
      const cleanup = result.removedVariants.length
        ? `; removed ${result.removedVariants.length} stale generated variant(s)`
        : '';
      console.log(
        `Responsive images ready: ${result.images} sources${result.manifestChanged ? ' (manifest updated)' : ''}${cleanup}.`
      );
    })
    .catch((error) => {
      console.error(error);
      process.exitCode = 1;
    });
}

module.exports = { optimizeImages };
