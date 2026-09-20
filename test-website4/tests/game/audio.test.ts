import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AudioEngine,
  calculateFlatSixFrequency,
  calculateTireScreechGain,
} from '../../src/lib/game/AudioEngine.ts';

test('calculateFlatSixFrequency calculates accurate 4-stroke 6-cylinder harmonics', () => {
  // Idle (900 RPM) -> 900 / 20 = 45 Hz
  const idleFreq = calculateFlatSixFrequency(900);
  assert.equal(idleFreq, 45);

  // Redline (9000 RPM) -> 9000 / 20 = 450 Hz
  const redlineFreq = calculateFlatSixFrequency(9000);
  assert.equal(redlineFreq, 450);
});

test('calculateTireScreechGain modulates with drift slip and speed', () => {
  // No slip or stationary -> 0 gain
  assert.equal(calculateTireScreechGain(0, false, 0), 0);
  assert.equal(calculateTireScreechGain(0.02, false, 50), 0);

  // High slip and speed -> screech gain > 0
  const driftGain = calculateTireScreechGain(0.65, true, 70);
  assert.ok(driftGain > 0.2, `Tire screech gain should be audible during drift (${driftGain})`);
});

test('AudioEngine initializes and updates safely without crashing in non-browser env', () => {
  const audio = new AudioEngine();
  assert.equal(audio.isMuted(), false);

  const muted = audio.toggleMute();
  assert.equal(muted, true);
  assert.equal(audio.isMuted(), true);

  // Should update state without error even without Web Audio context
  assert.doesNotThrow(() => {
    audio.update({
      position: { x: 0, y: 0, z: 0 } as any,
      velocity: { x: 0, y: 0, z: 0 } as any,
      heading: 0,
      speedKmh: 120,
      rpm: 7200,
      gear: 3,
      steerAngle: 0.1,
      slipAngle: 0.2,
      isDrifting: true,
      brakeHeat: 0.5,
      throttle: 1.0,
      brake: 0,
    });
  });
});
