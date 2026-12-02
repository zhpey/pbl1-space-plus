import * as THREE from 'three';

// Original faceted observation module, informed by pressure-window construction.
export function createShipCupola({ bridge, canopy, materials, mesh, box }) {
  for (const child of canopy.children) if (child.isMesh) child.visible = false;
  const body = new THREE.Group();
  body.name = 'wa-observation-cupola';
  bridge.add(body);
  body.position.set(0, 0.13, -0.57);
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0x284453,
    metalness: 0,
    roughness: 0.25,
    clearcoat: 0.12,
    transparent: true,
    opacity: 0.88,
    side: THREE.DoubleSide,
    specularIntensity: 0.22,
    emissive: 0x12252d,
    emissiveIntensity: 0.15,
  });
  function beam(parent, a, b, r = 0.018) {
    const from = new THREE.Vector3(...a),
      to = new THREE.Vector3(...b),
      o = mesh(
        parent,
        new THREE.CylinderGeometry(r, r, from.distanceTo(to), 8),
        materials.silver,
        from.clone().add(to).multiplyScalar(0.5).toArray()
      );
    o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.sub(from).normalize());
  }
  const bottom = [],
    top = [];
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3 + Math.PI / 6;
    bottom.push([Math.cos(a) * 0.51, 0.02, Math.sin(a) * 0.51]);
    top.push([Math.cos(a) * 0.34, 0.37, Math.sin(a) * 0.34]);
  }
  for (let i = 0; i < 6; i++) {
    const j = (i + 1) % 6,
      points = [bottom[i], bottom[j], top[j], bottom[i], top[j], top[i]],
      g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(points.flat(), 3));
    g.computeVertexNormals();
    const window = mesh(body, g, glass);
    window.name = 'wa-cupola-window-' + i;
    beam(body, bottom[i], bottom[j], 0.026);
    beam(body, top[i], top[j]);
    beam(body, bottom[i], top[i], 0.024);
  }
  const roof = mesh(
    body,
    new THREE.CircleGeometry(0.34, 6),
    glass,
    [0, 0.37, 0],
    [-Math.PI / 2, 0, Math.PI / 6]
  );
  roof.name = 'wa-cupola-zenith';
  mesh(
    body,
    new THREE.CylinderGeometry(0.52, 0.55, 0.13, 6),
    materials.hull,
    [0, -0.045, 0],
    [0, Math.PI / 6, 0]
  );
  for (const side of [-1, 1]) {
    box(bridge, 0.08, 0.1, 0.23, materials.orange, [side * 0.49, 0.08, -0.5]);
    beam(canopy, [side * 0.36, 0, 0], [side * 0.36, 0.34, -1.03], 0.025);
  }
  const cover = mesh(
    canopy,
    new THREE.CylinderGeometry(0.54, 0.54, 0.035, 6),
    new THREE.MeshStandardMaterial({ color: 0x3a4346, roughness: 0.98, metalness: 0.05 }),
    [0, 0.37, -1.05],
    [0, Math.PI / 6, 0]
  );
  cover.name = 'wa-cupola-shutter';
  box(canopy, 0.26, 0.016, 0.05, materials.orange, [0, 0.395, -1.05]);
  return body;
}
