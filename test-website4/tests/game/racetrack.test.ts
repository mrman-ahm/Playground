import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { createRacetrack, TRACK_CONFIG } from '../../src/lib/game/Racetrack.ts';

test('createRacetrack generates closed circuit geometry and bounds', () => {
  const racetrack = createRacetrack();

  assert.ok(racetrack.group instanceof THREE.Group, 'Should produce a THREE.Group');
  assert.ok(racetrack.spline instanceof THREE.CatmullRomCurve3, 'Should have a CatmullRomCurve3 centerline');
  assert.ok(racetrack.spline.getLength() > 500, 'Track length should be at least 500 meters');
  assert.equal(racetrack.trackWidth, TRACK_CONFIG.width);
  assert.ok(racetrack.floodlights.length >= 4, 'Should have at least 4 floodlight towers');
});

test('checkBounds correctly determines on-track, kerb, and off-track status', () => {
  const racetrack = createRacetrack();
  const startPoint = racetrack.spline.getPointAt(0);

  // Directly on the center line
  const centerStatus = racetrack.checkBounds(startPoint);
  assert.equal(centerStatus.onTrack, true);
  assert.equal(centerStatus.surfaceGrip, 1.0);
  assert.ok(centerStatus.distanceToCenter < 0.1);

  // Off the track (lateral offset > half width)
  const offTrackPoint = startPoint.clone().add(new THREE.Vector3(racetrack.trackWidth + 10, 0, 0));
  const offStatus = racetrack.checkBounds(offTrackPoint);
  assert.equal(offStatus.onTrack, false);
  assert.ok(offStatus.surfaceGrip < 0.6);
});
