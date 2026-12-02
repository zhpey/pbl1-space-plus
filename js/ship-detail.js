import * as THREE from 'three';

// Original modular structure: pressure vessels, load paths and service housings.
export function createShipDetail({
  vessel,
  modules,
  materials,
  mesh,
  box,
  tube,
  ring,
  shell,
  instances,
}) {
  const { power, engine, bridge } = modules;
  const body = new THREE.Group();
  body.name = 'wa-structural-frame';
  vessel.add(body);
  function brace(parent, a, b, r = 0.035) {
    const from = new THREE.Vector3(...a),
      to = new THREE.Vector3(...b),
      direction = to.clone().sub(from),
      o = mesh(
        parent,
        new THREE.CylinderGeometry(r, r, direction.length(), 8),
        materials.silver,
        from.add(to).multiplyScalar(0.5).toArray()
      );
    o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
    return o;
  }
  // A raised service spine gives the deck a stepped silhouette and a visible power unit.
  shell(
    power,
    [
      [-0.3, -0.85],
      [0.3, -0.85],
      [0.42, 0.42],
      [0.24, 1],
      [-0.24, 1],
      [-0.42, 0.42],
    ],
    0.34,
    materials.hull,
    [0, 0.82, -0.35]
  );
  const core = mesh(
    power,
    new THREE.PlaneGeometry(0.26, 0.83),
    new THREE.MeshPhysicalMaterial({
      color: 0x153441,
      emissive: 0x50aebc,
      emissiveIntensity: 0.12,
      metalness: 0.35,
      roughness: 0.22,
      clearcoat: 1,
    }),
    [0, 0.862, -0.35],
    [-Math.PI / 2, 0, 0]
  );
  core.name = 'wa-power-core';
  const grilles = [];
  for (let j = 0; j < 9; j++) grilles.push([0, 0.874, -0.7 + j * 0.087]);
  instances(
    power,
    'wa-core-guards',
    new THREE.BoxGeometry(0.3, 0.018, 0.019),
    materials.dark,
    grilles
  );
  const flankVents = [];
  for (const side of [-1, 1])
    for (let j = 0; j < 6; j++) flankVents.push([side * 0.402, 0.66, -0.65 + j * 0.16]);
  instances(
    power,
    'wa-service-vents',
    new THREE.BoxGeometry(0.02, 0.13, 0.055),
    materials.dark,
    flankVents
  );
  for (const side of [-1, 1]) {
    tube(body, 0.18, 0.18, 2.7, materials.silver, [side * 0.4, -0.56, -0.4]);
    for (const z of [-1.48, -0.35, 0.65])
      ring(body, 0.19, 0.025, materials.dark, [side * 0.4, -0.56, z]);
    // External diagonal beams visibly carry each engine instead of floating pods.
    for (const z of [-0.25, 1.3]) {
      brace(engine, [side * 0.72, -0.14, z], [side * 1.38, 0.16, z + 0.25], 0.055);
      brace(engine, [side * 0.72, -0.38, z + 0.3], [side * 1.38, -0.13, z + 0.25], 0.035);
    }
    shell(
      engine,
      [
        [side * 1.42, -0.8],
        [side * 1.83, -0.42],
        [side * 2.02, 1.45],
        [side * 1.55, 1.8],
      ],
      0.1,
      materials.dark,
      [0, 0.55, 0]
    );
    box(engine, 0.31, 0.1, 0.55, materials.hull, [side * 1.71, 0.65, 0.28], [0.1, 0, side * 0.08]);
    for (let j = 0; j < 4; j++)
      box(engine, 0.23, 0.012, 0.035, materials.orange, [side * 1.71, 0.712, 0.07 + j * 0.11]);
    // Forward sensor recesses and a chamfered fairing around the flight deck.
    tube(bridge, 0.075, 0.11, 0.15, materials.dark, [side * 0.3, -0.03, -1.25]);
    mesh(
      bridge,
      new THREE.CircleGeometry(0.064, 16),
      materials.glass,
      [side * 0.3, -0.03, -1.335],
      [0, Math.PI, 0]
    );
    shell(
      bridge,
      [
        [side * 0.47, -1.14],
        [side * 0.61, -0.78],
        [side * 0.66, 0.48],
        [side * 0.46, 0.56],
      ],
      0.14,
      materials.hull,
      [0, 0.03, 0]
    );
    brace(body, [side * 0.64, -0.28, -2.1], [side * 0.46, -0.38, -3.1], 0.034);
  }
  return {
    update({ time, values, moving }) {
      core.material.emissiveIntensity =
        0.12 + values.power * (0.78 + (moving ? Math.sin(time * 1.8) * 0.07 : 0));
    },
  };
}
