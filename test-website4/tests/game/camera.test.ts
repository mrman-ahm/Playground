import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { GameCamera, type CameraMode } from '../../src/lib/game/GameCamera.ts';
import type { VehicleState } from '../../src/lib/game/VehiclePhysics.ts';
import { PORSCHE_CONSTANTS } from '../../src/lib/game/carModelCalibration.ts';

function createMockVehicleState(overrides: Partial<VehicleState> = {}): VehicleState {
  return {
    position: new THREE.Vector3(0, 0, 0),
    velocity: new THREE.Vector3(0, 0, -10),
    speedKmh: 36,
    rpm: 4500,
    gear: 2,
    steeringAngle: 0,
    throttle: 0.8,
    brake: 0,
    handbrake: false,
    isDrifting: false,
    driftScore: 0,
    lateralSlip: 0,
    brakeHeat: 0,
    wheelRotations: [0, 0, 0, 0],
    surfaceGrip: 1.0,
    ...overrides,
  };
}

test('GameCamera cycles modes and aligns cockpit eye coordinates', () => {
  const camera = new THREE.PerspectiveCamera(60, 16 / 9, 0.1, 1000);
  const gameCam = new GameCamera(camera);

  assert.equal(gameCam.getMode(), 'chase');

  // Toggle to cockpit
  const nextMode1 = gameCam.toggleMode();
  assert.equal(nextMode1, 'cockpit');
  assert.equal(gameCam.getMode(), 'cockpit');

  // Test cockpit alignment
  const state = createMockVehicleState({
    position: new THREE.Vector3(10, 0, -50),
    velocity: new THREE.Vector3(0, 0, -20), // heading along -Z
  });

  gameCam.update(state, 0.016);

  // In local space, eye is (0.306, 0.765, 0.480). With heading along -Z:
  // Cockpit Y should be close to 0.765
  assert.ok(Math.abs(camera.position.y - PORSCHE_CONSTANTS.COCKPIT_EYE[1]) < 0.05);

  // Toggle to bumper
  const nextMode2 = gameCam.toggleMode();
  assert.equal(nextMode2, 'bumper');

  // Toggle back to chase
  const nextMode3 = gameCam.toggleMode();
  assert.equal(nextMode3, 'chase');
});

test('GameCamera applies dynamic FOV dilation at high speed', () => {
  const camera = new THREE.PerspectiveCamera(60, 16 / 9, 0.1, 1000);
  const gameCam = new GameCamera(camera);

  // Standstill
  const stateStop = createMockVehicleState({ speedKmh: 0 });
  gameCam.update(stateStop, 0.016);
  const fovRest = camera.fov;

  // High speed (240 km/h)
  const stateFast = createMockVehicleState({ speedKmh: 240 });
  for (let i = 0; i < 30; i++) {
    gameCam.update(stateFast, 0.016);
  }
  const fovFast = camera.fov;

  assert.ok(fovFast > fovRest + 8, `FOV should dilate at high speed (rest: ${fovRest}, fast: ${fovFast})`);
});
