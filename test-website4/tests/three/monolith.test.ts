import test from 'node:test';
import assert from 'node:assert/strict';
import { createBlueprintMonolith } from '../../src/lib/three/createBlueprintMonolith.ts';

test('createBlueprintMonolith creates a 3D Group with tablet, frame, and callout reticle', () => {
  const specs: [string, string][] = [
    ['MATERIAL', '6063-T6 CNC BILLET'],
    ['OPTICS', 'BOROSILICATE GLASS'],
    ['TOLERANCE', '±0.02 MM'],
  ];

  const monolith = createBlueprintMonolith('SPECIFICATION // 03', specs, {
    width: 2.4,
    height: 1.6,
  });

  assert.ok(monolith, 'Monolith group should be defined');
  assert.equal(monolith.isGroup, true, 'Object should be a Three.js Group');
  assert.ok(monolith.children.length >= 2, 'Should contain tablet mesh and frame/reticle');
  assert.equal(monolith.name, 'BlueprintMonolith_SPECIFICATION // 03');
});
