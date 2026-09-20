import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {
  calibratePorscheModel,
  PORSCHE_CONSTANTS,
} from '../../src/lib/game/carModelCalibration.ts';

test('carModelCalibration exports accurate dimensions and ground offset', () => {
  assert.equal(PORSCHE_CONSTANTS.GROUND_OFFSET_Y, -0.0202);
  assert.equal(PORSCHE_CONSTANTS.DIMENSIONS.width, 2.05);
  assert.equal(PORSCHE_CONSTANTS.DIMENSIONS.length, 4.77);
  assert.deepEqual(PORSCHE_CONSTANTS.COCKPIT_EYE, [0.306, 0.90, -0.05]);
});

test('calibratePorscheModel organizes hierarchy and identifies wheel/brake components', () => {
  const mockScene = new THREE.Group();
  mockScene.name = 'Porsche_Root';

  // Add mock body and wheel meshes
  const body = new THREE.Mesh(new THREE.BoxGeometry(2, 1, 4));
  body.name = 'Car_Body';
  mockScene.add(body);

  const wheelFL = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.2));
  wheelFL.name = 'Wheel_FL';
  mockScene.add(wheelFL);

  const calibrated = calibratePorscheModel(mockScene);

  assert.ok(calibrated.root, 'Root group should exist');
  assert.equal(calibrated.root.position.y, PORSCHE_CONSTANTS.GROUND_OFFSET_Y);
  assert.ok(calibrated.wheels, 'Wheel references should exist');
  assert.ok(Array.isArray(calibrated.brakeDiscs), 'Brake discs array should exist');
});
