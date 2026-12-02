import { responsiveImageManifest } from './image-manifest.generated.js';

const siteRoot = new URL('../', import.meta.url);
const defaultSizes = '(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 720px';

function imageKey(image) {
  const rawSource = image.getAttribute('src');
  if (!rawSource) return null;
  try {
    const source = new URL(rawSource, image.baseURI || document.baseURI);
    if (source.origin !== siteRoot.origin || !source.pathname.startsWith(siteRoot.pathname))
      return null;
    return decodeURIComponent(source.pathname.slice(siteRoot.pathname.length)).replace(/\\/g, '/');
  } catch {
    return null;
  }
}

function srcset(candidates) {
  return candidates
    .map((candidate) => `${new URL(candidate.url, siteRoot).href} ${candidate.width}w`)
    .join(', ');
}

function upgradeImage(image) {
  if (image.dataset.responsiveImages === 'true') return;
  if (!image.hasAttribute('loading'))
    image.loading = image.hasAttribute('data-eager') ? 'eager' : 'lazy';
  if (!image.hasAttribute('decoding')) image.decoding = 'async';

  const entry = responsiveImageManifest[imageKey(image)];
  if (!entry || !entry.avif?.length || !entry.webp?.length || !entry.fallback?.length) return;
  const existingPicture = image.parentElement?.closest('picture');
  if (existingPicture && !existingPicture.dataset.generatedResponsivePicture) return;

  image.dataset.responsiveImages = 'true';
  const sizes = image.getAttribute('sizes') || defaultSizes;
  image.sizes = sizes;
  image.srcset = srcset(entry.fallback);

  let picture = existingPicture;
  if (!picture) {
    picture = document.createElement('picture');
    picture.dataset.generatedResponsivePicture = 'true';
    picture.style.display = 'contents';
    image.parentNode?.insertBefore(picture, image);
    picture.appendChild(image);
  }

  for (const [type, candidates] of [
    ['image/avif', entry.avif],
    ['image/webp', entry.webp],
  ]) {
    const source = document.createElement('source');
    source.type = type;
    source.sizes = sizes;
    source.srcset = srcset(candidates);
    source.dataset.generatedResponsiveImage = 'true';
    picture.insertBefore(source, image);
  }
}

function upgrade(node) {
  if (!node || ![1, 9, 11].includes(node.nodeType)) return;
  if (node.matches?.('img')) upgradeImage(node);
  for (const image of node.querySelectorAll?.('img') || []) upgradeImage(image);
}

// Prepare rendered markup while detached. If src is first connected and only
// then replaced with srcset by MutationObserver, browsers may download both
// the full JPEG and the responsive AVIF/WebP candidate.
export function prepareResponsiveImages(root) {
  upgrade(root);
}

export function enableLazyImages(root = document) {
  upgrade(root);
  const target = root.nodeType === 9 ? root.documentElement : root;
  if (!target || typeof MutationObserver === 'undefined') return () => {};
  const observer = new MutationObserver((records) => {
    for (const record of records) for (const node of record.addedNodes) upgrade(node);
  });
  observer.observe(target, { childList: true, subtree: true });
  return () => observer.disconnect();
}
