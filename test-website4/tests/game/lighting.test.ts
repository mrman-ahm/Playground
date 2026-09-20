import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { LightingSystem } from '../../src/lib/game/LightingSystem.ts';
import { TireSmokeEmitter } from '../../src/lib/game/TireSmokeEmitter.ts';
import type { VehicleState } from '../../src/lib/game/VehiclePhysics.ts';

function createMockVehicleState(overrides: Partial<VehicleState> = {}): VehicleState {
  return {
    position: new THREE.Vector3(0, 0, 0),
    velocity: new THREE.Vector3(0, 0, -10),
    speedKmh: 36,
    rpm: 4500,
    gear: 2,
    steeringAngle: 0.1,
    throttle: 0.8,
    brake: 0,
    handbrake: false,
    isDrifting: false,
    driftScore: 0,
    lateralSlip: 0.1,
    brakeHeat: 0.0,
    wheelRotations: [0, 0, 0, 0],
    surfaceGrip: 1.0,
    ...overrides,
  };
}

test('LightingSystem creates dual headlights and volumetric beams', () => {
  const carGroup = new THREE.Group();
  const mockBrakeDisc = new THREE.Mesh(
    new THREE.BufferGeometry(),
    new THREE.MeshStandardMaterial({ color: 0x333333 })
  );

  const lighting = new LightingSystem(carGroup, [mockBrakeDisc]);

  assert.ok(lighting.leftSpotlight instanceof THREE.SpotLight, 'Left headlight should be a SpotLight');
  assert.ok(lighting.rightSpotlight instanceof THREE.SpotLight, 'Right headlight should be a SpotLight');
  assert.equal(lighting.volumetricBeams.length, 2, 'Should have 2 volumetric headlight cones');

  // Test brake heat illumination update
  const stateCold = createMockVehicleState({ brakeHeat: 0.0, brake: 0.0 });
  lighting.update(stateCold, 0.016);
  const coldEmissive = (mockBrakeDisc.material as THREE.MeshStandardMaterial).emissiveIntensity;
  assert.equal(coldEmissive, 0);

  const stateHot = createMockVehicleState({ brakeHeat: 0.9, brake: 0.8 });
  lighting.update(stateHot, 0.016);
  const hotEmissive = (mockBrakeDisc.material as THREE.MeshStandardMaterial).emissiveIntensity;
  assert.ok(hotEmissive > 2.0, 'Hot brake discs should have high emissive intensity for bloom');
});

test('TireSmokeEmitter activates particles during drift', () => {
  const scene = new THREE.Group();
  const smoke = new TireSmokeEmitter(scene);

  // Normal driving, no drift
  const stateNormal = createMockVehicleState({ isDrifting: false, lateralSlip: 0.05 });
  smoke.update(stateNormal, 0.016);
  assert.equal(smoke.getActiveCount(), 0, 'No smoke when not drifting or slipping');

  // Heavy drift
  const stateDrift = createMockVehicleState({
    isDrifting: true,
    lateralSlip: 0.7,
    speedKmh: 65,
  });

  // Multiple frames of drift to emit particles
  for (let i = 0; i < 5; i++) {
    smoke.update(stateDrift, 0.016);
  }

  assert.ok(smoke.getActiveCount() > 0, 'Drifting should emit smoke particles');
});
