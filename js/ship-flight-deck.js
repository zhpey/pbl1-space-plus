import * as THREE from 'three';
import { createShipInstruments } from './ship-instruments.js';

// A real 3D cabin around the viewing position, sharing the external scene.
export function createShipFlightDeck({ root, camera, environment }) {
  const group = new THREE.Group();
  group.name = 'wa-flight-deck-view';
  root.add(group);
  group.visible = false;
  const frame = new THREE.MeshStandardMaterial({
    color: 0x313a3d,
    metalness: 0.5,
    roughness: 0.76,
    envMap: environment,
    envMapIntensity: 0.35,
  });
  const padding = new THREE.MeshStandardMaterial({
    color: 0x111b20,
    metalness: 0.12,
    roughness: 0.96,
    envMap: environment,
    envMapIntensity: 0.2,
  });
  const seal = new THREE.MeshBasicMaterial({ color: 0x080e14 });
  const warm = new THREE.MeshBasicMaterial({ color: 0xc3aa79, toneMapped: false });
  function box(w, h, d, material, position, rotation) {
    const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    o.position.set(...position);
    if (rotation) o.rotation.set(...rotation);
    group.add(o);
    return o;
  }
  function bar(a, b, r = 0.055, material = frame) {
    const from = new THREE.Vector3(...a),
      to = new THREE.Vector3(...b),
      o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, from.distanceTo(to), 10), material);
    o.position.copy(from).add(to).multiplyScalar(0.5);
    o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.sub(from).normalize());
    group.add(o);
    return o;
  }
  for (const side of [-1, 1]) {
    bar([side * 2.35, -1.25, -2.2], [side * 1.65, 1.48, -2.6], 0.12, padding);
    bar([side * 0.95, -0.58, -2.5], [side * 0.64, 1.4, -2.8], 0.045);
    bar([side * 2.2, 1.4, -2.7], [side * 0.64, 1.4, -2.8], 0.08);
    bar([side * 2.3, -0.68, -2.2], [side * 0.9, -0.68, -2.5], 0.07);
    box(0.035, 0.9, 0.025, warm, [side * 2.17, 0.1, -2.25], [0, 0, side * 0.25]);
    box(0.66, 0.7, 0.15, padding, [side * 1.34, -0.98, -1.75], [0.25, side * 0.18, 0]);
    for (let j = 0; j < 5; j++)
      box(0.31, 0.022, 0.045, frame, [side * 1.35, -1.1 + j * 0.065, -1.65]);
  }
  bar([-0.64, 1.4, -2.8], [0.64, 1.4, -2.8], 0.08);
  box(6, 0.6, 0.4, padding, [0, 1.73, -2.9]);
  box(6, 0.15, 0.3, seal, [0, 1.44, -2.9]);
  const console = box(2.35, 0.68, 0.3, frame, [0, -0.94, -1.8], [0.18, 0, 0]);
  console.name = 'wa-deck-console';
  box(2.1, 0.55, 0.025, seal, [0, -0.88, -1.57], [0.18, 0, 0]);
  const light = new THREE.PointLight(0xffd7a3, 0.55, 5, 1);
  light.position.set(0, 0.2, -0.5);
  group.add(light);
  const instruments = createShipInstruments({ group, camera });
  return {
    group,
    pick(e) {
      return group.visible ? instruments.pick(e) : null;
    },
    update({ active, lamps, quaternion, values, selected, hovered, index }) {
      group.visible = active;
      if (!active) return;
      group.position.copy(camera.position).sub(root.position);
      group.quaternion.copy(quaternion);
      light.intensity = lamps ? 0.55 : 0.08;
      instruments.update({ values, selected, hovered, index });
    },
  };
}
