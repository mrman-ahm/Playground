import test from 'node:test';
import assert from 'node:assert/strict';
import { createVolumetricMesh } from '../../src/lib/three/createVolumetricText.ts';

test('createVolumetricMesh creates a 3D Mesh with extruded geometry and shadows', () => {
  const mesh = createVolumetricMesh('MORPH', {
    size: 2.0,
    depth: 0.4,
    bevelThickness: 0.03,
  });

  assert.ok(mesh, 'Mesh should be defined');
  assert.equal(mesh.isMesh, true, 'Object should be a Three.js Mesh');
  assert.equal(mesh.castShadow, true, 'Mesh should cast shadows');
  assert.equal(mesh.receiveShadow, true, 'Mesh should receive shadows');
  assert.ok(mesh.geometry, 'Mesh should have geometry');
});
