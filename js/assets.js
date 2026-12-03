import { textureAssetUrl } from './shared/texture-assets.js';

export const assetRoot = new URL('../assets/', import.meta.url).href;
export const photoRoot = new URL('../訾舒然/images/', import.meta.url).href;
const sharedPlanetMaps = {
  jupiter: 'odyssey/jupiter-map.jpg',
  mars: 'odyssey/mars-map.jpg',
  moon: 'odyssey/moon-map.jpg',
  saturn: 'odyssey/saturn-map.jpg',
};
export const planetTexturePath = (name) => sharedPlanetMaps[name] || `textures/${name}.jpg`;
export const planetTextureAsset = (name, width = 480) =>
  textureAssetUrl(planetTexturePath(name), width);
