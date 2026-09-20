import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { createSpatialConsole } from '../../src/lib/three/createSpatialConsole.ts';

test('createSpatialConsole creates interactive 3D console with dial, pedestal, and update method', () => {
  let emittedState: any = null;
  const consoleObj = createSpatialConsole(
    { kelvin: 3200, lumens: 1800, bladeAperture: 45 },
    (update) => {
      emittedState = update;
    }
  );

  assert.ok(consoleObj.group, 'Console group should exist');
  assert.equal(consoleObj.group.isGroup, true, 'Object should be a Three.js Group');
  assert.ok(typeof consoleObj.update === 'function', 'Should have update method');
  assert.ok(typeof consoleObj.handlePointer === 'function', 'Should have handlePointer method');

  // Verify dial mesh exists inside group
  const dial = consoleObj.group.getObjectByName('kelvinDial');
  assert.ok(dial, 'Kelvin rotary dial should exist in scene hierarchy');

  // Test state update reflects in dial rotation
  consoleObj.update({ kelvin: 6500, lumens: 2400, bladeAperture: 90 });
  assert.ok(dial.rotation.y !== 0, 'Dial rotation should update with Kelvin value');
});
