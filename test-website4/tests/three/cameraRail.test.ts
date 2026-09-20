import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { CameraSplineRail } from '../../src/lib/three/CameraSplineRail.ts';

test('CameraSplineRail computes smooth camera waypoints along scroll progress t in [0, 1]', () => {
  const camera = new THREE.PerspectiveCamera(45, 16 / 9, 0.1, 100);
  const rail = new CameraSplineRail(camera);

  // t = 0
  rail.update(0.0);
  const pos0 = camera.position.clone();
  assert.ok(pos0.z > 7.0, 'Arrival camera should start back at z > 7');

  // t = 0.5
  rail.update(0.5);
  const posHalf = camera.position.clone();
  assert.notDeepEqual(posHalf, pos0, 'Position should update at t = 0.5');

  // t = 1.0
  rail.update(1.0);
  const pos1 = camera.position.clone();
  assert.notDeepEqual(pos1, posHalf, 'Position should update at t = 1.0');

  // Chamber lookup
  const ch0 = rail.getActiveChamber(0.0);
  assert.equal(ch0.index, 1);
  assert.equal(ch0.name, 'ARRIVAL');

  const chFinal = rail.getActiveChamber(1.0);
  assert.equal(chFinal.index, 4);
  assert.equal(chFinal.name, 'INSTRUMENT & ALLOCATION');
});
