import * as THREE from 'three';
import type { VehicleState } from './VehiclePhysics.ts';

export class LightingSystem {
  public leftSpotlight: THREE.SpotLight;
  public rightSpotlight: THREE.SpotLight;
  public volumetricBeams: THREE.Mesh[] = [];
  public tailLights: THREE.Mesh[] = [];
  public rearBrakePointLight: THREE.PointLight;
  private brakeDiscs: THREE.Mesh[] = [];
  private carGroup: THREE.Group;

  constructor(carGroup: THREE.Group, brakeDiscs: THREE.Mesh[] = []) {
    this.carGroup = carGroup;
    this.brakeDiscs = brakeDiscs;

    // 1. Dual Xenon Projector Headlights
    const headlightColor = 0xdff0ff;
    const intensity = 320;
    const distance = 65;
    const angle = Math.PI / 7;
    const penumbra = 0.45;

    // Left Headlight
    this.leftSpotlight = new THREE.SpotLight(headlightColor, intensity, distance, angle, penumbra, 1.6);
    this.leftSpotlight.position.set(-0.65, 0.63, 1.80);
    this.leftSpotlight.castShadow = true;
    this.leftSpotlight.shadow.mapSize.width = 1024;
    this.leftSpotlight.shadow.mapSize.height = 1024;
    this.leftSpotlight.shadow.bias = -0.0005;

    const leftTarget = new THREE.Object3D();
    leftTarget.position.set(-0.65, 0.1, 30.0);
    carGroup.add(leftTarget);
    this.leftSpotlight.target = leftTarget;
    carGroup.add(this.leftSpotlight);

    // Right Headlight
    this.rightSpotlight = new THREE.SpotLight(headlightColor, intensity, distance, angle, penumbra, 1.6);
    this.rightSpotlight.position.set(0.65, 0.63, 1.80);
    this.rightSpotlight.castShadow = true;
    this.rightSpotlight.shadow.mapSize.width = 1024;
    this.rightSpotlight.shadow.mapSize.height = 1024;
    this.rightSpotlight.shadow.bias = -0.0005;

    const rightTarget = new THREE.Object3D();
    rightTarget.position.set(0.65, 0.1, 30.0);
    carGroup.add(rightTarget);
    this.rightSpotlight.target = rightTarget;
    carGroup.add(this.rightSpotlight);

    // 2. Volumetric Headlight Cones (Cutting through wet mist)
    const coneGeom = new THREE.CylinderGeometry(0.1, 3.2, 22, 24, 1, true);
    // Cylinder by default is oriented along Y. Rotate geometry so length is along Z forward
    coneGeom.rotateX(Math.PI / 2);
    coneGeom.translate(0, 0, 11); // base at 0, cone extends to +22 on Z

    const coneMat = new THREE.MeshBasicMaterial({
      color: 0xcde5ff,
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const leftCone = new THREE.Mesh(coneGeom, coneMat);
    leftCone.position.set(-0.65, 0.63, 1.80);
    carGroup.add(leftCone);
    this.volumetricBeams.push(leftCone);

    const rightCone = new THREE.Mesh(coneGeom, coneMat.clone());
    rightCone.position.set(0.65, 0.63, 1.80);
    carGroup.add(rightCone);
    this.volumetricBeams.push(rightCone);

    // 3. Rear LED Lightbar & Brake Light
    const tailGeom = new THREE.BoxGeometry(1.65, 0.06, 0.08);
    const tailMat = new THREE.MeshStandardMaterial({
      color: 0x550005,
      emissive: new THREE.Color(0xff1122),
      emissiveIntensity: 0.8,
      roughness: 0.2,
      metalness: 0.1,
    });
    const tailMesh = new THREE.Mesh(tailGeom, tailMat);
    tailMesh.position.set(0, 0.82, -2.18);
    carGroup.add(tailMesh);
    this.tailLights.push(tailMesh);

    // Pointlight for rear red brake flare
    this.rearBrakePointLight = new THREE.PointLight(0xff1122, 0, 8, 2.0);
    this.rearBrakePointLight.position.set(0, 0.82, -2.25);
    carGroup.add(this.rearBrakePointLight);

    // Ensure brake disc materials have emissive properties ready
    this.initBrakeDiscs();
  }

  private initBrakeDiscs(): void {
    const hotRotorColor = new THREE.Color(0xff4400);
    for (const disc of this.brakeDiscs) {
      if (disc.material instanceof THREE.MeshStandardMaterial) {
        disc.material.emissive = hotRotorColor;
        disc.material.emissiveIntensity = 0;
      }
    }
  }

  public update(state: VehicleState, delta: number): void {
    // 1. Update Brake Rotor Incandescent Glow
    const heat = Math.min(Math.max(state.brakeHeat, 0), 1.0);
    // Exponential curve: visible glow starts around 0.2, reaches searing orange at 1.0
    const emissiveIntensity = heat > 0.05 ? Math.pow(heat, 1.8) * 4.5 : 0;

    for (const disc of this.brakeDiscs) {
      if (disc.material instanceof THREE.MeshStandardMaterial) {
        disc.material.emissiveIntensity = emissiveIntensity;
      }
    }

    // 2. Rear Brake Light Flares
    const isBraking = state.brake > 0.05 || (state.handbrake && state.speedKmh > 5);
    const isReversing = state.gear === -1;

    for (const tail of this.tailLights) {
      const mat = tail.material as THREE.MeshStandardMaterial;
      if (isReversing) {
        mat.emissive.setHex(0xffffff);
        mat.emissiveIntensity = 2.5;
      } else if (isBraking) {
        mat.emissive.setHex(0xff0011);
        mat.emissiveIntensity = 4.0;
      } else {
        mat.emissive.setHex(0xff1122);
        mat.emissiveIntensity = 0.8;
      }
    }

    this.rearBrakePointLight.intensity = isBraking ? 45 : 0;

    // 3. Slight volumetric beam flutter based on RPM/speed for immersion
    const flutter = 1.0 + Math.sin(Date.now() * 0.02) * 0.03;
    for (const beam of this.volumetricBeams) {
      const mat = beam.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.16 * flutter;
    }
  }

  public dispose(): void {
    this.leftSpotlight.dispose();
    this.rightSpotlight.dispose();
    this.rearBrakePointLight.dispose();
    for (const beam of this.volumetricBeams) {
      beam.geometry.dispose();
      (beam.material as THREE.Material).dispose();
    }
    for (const tail of this.tailLights) {
      tail.geometry.dispose();
      (tail.material as THREE.Material).dispose();
    }
  }
}
