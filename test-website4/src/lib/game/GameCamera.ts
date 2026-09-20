import * as THREE from 'three';
import type { VehicleState } from './VehiclePhysics.ts';
import { PORSCHE_CONSTANTS } from './carModelCalibration.ts';

export type CameraMode = 'chase' | 'cockpit' | 'bumper';

export class GameCamera {
  public camera: THREE.PerspectiveCamera;
  private mode: CameraMode = 'chase';
  private currentPos: THREE.Vector3 = new THREE.Vector3();
  private currentTarget: THREE.Vector3 = new THREE.Vector3();
  private initialized = false;

  constructor(camera: THREE.PerspectiveCamera) {
    this.camera = camera;
    this.camera.fov = 60;
    this.camera.near = 0.05;
    this.camera.far = 1500;
    this.camera.updateProjectionMatrix();
  }

  public getMode(): CameraMode {
    return this.mode;
  }

  public setMode(mode: CameraMode): void {
    this.mode = mode;
    this.initialized = false; // Reset smoothing for instant switch
  }

  public toggleMode(): CameraMode {
    const modes: CameraMode[] = ['chase', 'cockpit', 'bumper'];
    const nextIndex = (modes.indexOf(this.mode) + 1) % modes.length;
    this.setMode(modes[nextIndex]);
    return this.mode;
  }

  public update(state: VehicleState, delta: number): void {
    const heading = state.heading !== undefined
      ? state.heading
      : (state.velocity.lengthSq() > 0.01 ? Math.atan2(state.velocity.x, state.velocity.z) : 0);

    // Coordinate frame from car heading
    const forwardDir = new THREE.Vector3(Math.sin(heading), 0, Math.cos(heading));
    const lateralDir = new THREE.Vector3(Math.cos(heading), 0, -Math.sin(heading)); // Local +X (Left in Porsche model)
    const upDir = new THREE.Vector3(0, 1, 0);

    const carPos = state.position;

    let targetPos = new THREE.Vector3();
    let lookTarget = new THREE.Vector3();
    let targetFov = 60;

    switch (this.mode) {
      case 'chase': {
        // High speed dynamic FOV dilation: 60 deg -> up to 75 deg at 260 km/h
        const speedRatio = Math.min(1.0, state.speedKmh / 260);
        targetFov = 60 + speedRatio * 15;

        // Position camera behind and slightly above vehicle
        const chaseDist = 6.4;
        const chaseHeight = 2.15;
        targetPos.copy(carPos)
          .addScaledVector(forwardDir, -chaseDist)
          .addScaledVector(upDir, chaseHeight);

        // Lookahead: target slightly ahead of vehicle
        lookTarget.copy(carPos)
          .addScaledVector(forwardDir, 7.0)
          .addScaledVector(upDir, 0.85);

        if (!this.initialized) {
          this.currentPos.copy(targetPos);
          this.currentTarget.copy(lookTarget);
          this.initialized = true;
        } else {
          // Smooth spring damping (cinematic car chase weight)
          const posAlpha = 1.0 - Math.pow(0.002, delta);
          const targetAlpha = 1.0 - Math.pow(0.001, delta);
          this.currentPos.lerp(targetPos, posAlpha);
          this.currentTarget.lerp(lookTarget, targetAlpha);
        }

        this.camera.position.copy(this.currentPos);
        this.camera.lookAt(this.currentTarget);
        break;
      }

      case 'cockpit': {
        targetFov = 72;
        const eyeOffset = PORSCHE_CONSTANTS.COCKPIT_EYE;

        // Transform local eye position to world (aligned with bucket seat & steering column)
        targetPos.copy(carPos)
          .addScaledVector(lateralDir, eyeOffset[0])
          .addScaledVector(upDir, eyeOffset[1])
          .addScaledVector(forwardDir, eyeOffset[2]);

        // Look forward through windshield over steering wheel
        lookTarget.copy(targetPos)
          .addScaledVector(forwardDir, 35.0)
          .addScaledVector(upDir, -0.05);

        this.camera.position.copy(targetPos);
        this.camera.lookAt(lookTarget);
        this.initialized = true;
        break;
      }

      case 'bumper': {
        targetFov = 80;

        // Front splitter viewpoint ahead of chassis nose
        targetPos.copy(carPos)
          .addScaledVector(forwardDir, 2.48)
          .addScaledVector(upDir, 0.40);

        lookTarget.copy(targetPos)
          .addScaledVector(forwardDir, 35.0)
          .addScaledVector(upDir, 0.02);

        this.camera.position.copy(targetPos);
        this.camera.lookAt(lookTarget);
        this.initialized = true;
        break;
      }
    }

    // Smooth FOV interpolation
    const fovStep = (targetFov - this.camera.fov) * Math.min(1.0, delta * 8.0);
    this.camera.fov += fovStep;
    this.camera.updateProjectionMatrix();
  }
}
