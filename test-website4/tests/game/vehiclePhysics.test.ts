import test from 'node:test';
import assert from 'node:assert/strict';
import { VehiclePhysics } from '../../src/lib/game/VehiclePhysics.ts';

test('VehiclePhysics accelerates with throttle and shifts gears', () => {
  const physics = new VehiclePhysics();

  // Accelerate for 2 seconds
  for (let i = 0; i < 120; i++) {
    physics.update(1 / 60, { throttle: 1.0, brake: 0, steer: 0, handbrake: false });
  }

  const state = physics.getState();
  assert.ok(state.speedKmh > 40, 'Vehicle should accelerate past 40 km/h');
  assert.ok(state.gear >= 1, 'Gear should be in forward gear');
  assert.ok(state.rpm > 2000, 'Engine RPM should rise');
});

test('VehiclePhysics triggers drift state with handbrake during cornering', () => {
  const physics = new VehiclePhysics();

  // Get up to speed
  for (let i = 0; i < 60; i++) {
    physics.update(1 / 60, { throttle: 1.0, brake: 0, steer: 0, handbrake: false });
  }

  // Corner hard with handbrake
  for (let i = 0; i < 30; i++) {
    physics.update(1 / 60, { throttle: 0.5, brake: 0, steer: 1.0, handbrake: true });
  }

  const state = physics.getState();
  assert.equal(state.isDrifting, true, 'Vehicle should enter drift state on handbrake turn');
  assert.ok(Math.abs(state.slipAngle) > 0.1, 'Slip angle should be non-zero during drift');
});

test('VehiclePhysics accumulates brake heat on deceleration', () => {
  const physics = new VehiclePhysics();

  // Accelerate first
  for (let i = 0; i < 60; i++) {
    physics.update(1 / 60, { throttle: 1.0, brake: 0, steer: 0, handbrake: false });
  }

  // Hard threshold brake
  for (let i = 0; i < 30; i++) {
    physics.update(1 / 60, { throttle: 0, brake: 1.0, steer: 0, handbrake: false });
  }

  const state = physics.getState();
  assert.ok(state.brakeHeat > 0.2, 'Brake heat should accumulate under heavy braking');
});
