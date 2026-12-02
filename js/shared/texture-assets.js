import { responsiveImageManifest } from './image-manifest.generated.js';

// Three.js textures bypass <picture>, so route them through the same generated
// responsive-image manifest used by editorial images. The original NASA/JPL
// maps remain untouched as the archival and high-resolution source files.
const siteRoot = new URL('../', import.meta.url);
const webpSupported = (() => {
  if (typeof document === 'undefined') return false;
  try {
    return document.createElement('canvas').toDataURL('image/webp').startsWith('data:image/webp');
  } catch {
    return false;
  }
})();

function defaultWidth() {
  const viewport = globalThis.innerWidth || 1024;
  return viewport < 760 ? 480 : Math.min(1440, Math.max(960, Math.round(viewport * 0.75)));
}

export function textureAssetUrl(relativePath, preferredWidth = defaultWidth()) {
  const path = String(relativePath).replace(/^\.\//, '').replace(/^\//, '');
  const key = path.startsWith('assets/') ? path : `assets/${path}`;
  const entry = responsiveImageManifest[key];
  const candidates = webpSupported && entry?.webp?.length ? entry.webp : entry?.fallback;
  if (!candidates?.length) return new URL(key, siteRoot).href;

  const candidate = candidates.find((item) => item.width >= preferredWidth) || candidates.at(-1);
  return new URL(candidate.url, siteRoot).href;
}
