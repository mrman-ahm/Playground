import * as THREE from 'three';
import type { VehicleState } from './VehiclePhysics.ts';

export class LightingSystem {
  public leftSpotlight: THREE.SpotLight;
  public rightSpotlight: THREE.SpotLight;
  public volumetricBeams: THREE.Mesh[] = [];
  public tailLights: THREE.Mesh[] = [];
  public rearBrakePointLight: THREE.PointLight;
  private brakeDiscs: THREE.Mesh[] = [];
  private taillightMaterials: THREE.MeshStandardMaterial[] = [];
  private carGroup: THREE.Group;

  constructor(
    carGroup: THREE.Group,
    brakeDiscs: THREE.Mesh[] = [],
    taillightMaterials: THREE.MeshStandardMaterial[] = []
  ) {
    this.carGroup = carGroup;
    this.brakeDiscs = brakeDiscs;
    this.taillightMaterials = taillightMaterials;

    // 1. Dual Xenon Projector Headlights
    const headlightColor = 0xdfe0ff;
    const intensity = 420;
    const distance = 90;
    const angle = Math.PI / 6.5; // ~27 degrees spread
    const penumbra = 0.6;

    // Left Headlight
    this.leftSpotlight = new THREE.SpotLight(headlightColor, intensity, distance, angle, penumbra, 1.6);
    this.leftSpotlight.position.set(0.65, 0.645, 1.77);
    this.leftSpotlight.castShadow = true;
    this.leftSpotlight.shadow.mapSize.width = 1024;
    this.leftSpotlight.shadow.mapSize.height = 1024;
    this.leftSpotlight.shadow.bias = -0.0005;

    const leftTarget = new THREE.Object3D();
    leftTarget.position.set(0.65, 0.0, 42.0);
    carGroup.add(leftTarget);
    this.leftSpotlight.target = leftTarget;
    carGroup.add(this.leftSpotlight);

    // Right Headlight
    this.rightSpotlight = new THREE.SpotLight(headlightColor, intensity, distance, angle, penumbra, 1.6);
    this.rightSpotlight.position.set(-0.65, 0.645, 1.77);
    this.rightSpotlight.castShadow = true;
    this.rightSpotlight.shadow.mapSize.width = 1024;
    this.rightSpotlight.shadow.mapSize.height = 1024;
    this.rightSpotlight.shadow.bias = -0.0005;

    const rightTarget = new THREE.Object3D();
    rightTarget.position.set(-0.65, 0.0, 42.0);
    carGroup.add(rightTarget);
    this.rightSpotlight.target = rightTarget;
    carGroup.add(this.rightSpotlight);

    // 2. Volumetric Headlight Beams (Photorealistic atmospheric xenon mist)
    const beamLength = 20.0;
    const coneGeom = new THREE.CylinderGeometry(1.15, 0.04, beamLength, 32, 1, true);
    coneGeom.rotateX(Math.PI / 2);
    coneGeom.translate(0, 0, beamLength / 2);

    const beamMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(0xcfe4ff) },
        uIntensity: { value: 0.045 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uIntensity;
        varying vec2 vUv;
        void main() {
          float lengthFade = pow(clamp(1.0 - vUv.y, 0.0, 1.0), 2.2);
          float radialFade = sin(vUv.x * 3.14159265);
          float alpha = lengthFade * radialFade * uIntensity;
          if (alpha < 0.0008) discard;
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const leftCone = new THREE.Mesh(coneGeom, beamMaterial);
    leftCone.position.set(0.65, 0.645, 1.77);
    leftCone.rotation.x = 0.032; // Angled downwards onto asphalt
    leftCone.rotation.y = -0.012;
    carGroup.add(leftCone);
    this.volumetricBeams.push(leftCone);

    const rightCone = new THREE.Mesh(coneGeom, beamMaterial.clone());
    rightCone.position.set(-0.65, 0.645, 1.77);
    rightCone.rotation.x = 0.032; // Angled downwards onto asphalt
    rightCone.rotation.y = 0.012;
    carGroup.add(rightCone);
    this.volumetricBeams.push(rightCone);

    // 3. Rear Brake Flare & Point Light
    // High-power red point light illuminating wet asphalt behind vehicle during threshold braking
    this.rearBrakePointLight = new THREE.PointLight(0xff0022, 0, 12, 2.0);
    this.rearBrakePointLight.position.set(0, 0.68, -2.15);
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
    // Exponential curve: glowing hot carbon-ceramic look under threshold braking
    const emissiveIntensity = heat > 0.05 ? Math.pow(heat, 1.8) * 4.5 : 0;

    for (const disc of this.brakeDiscs) {
      if (disc.material instanceof THREE.MeshStandardMaterial) {
        disc.material.emissiveIntensity = emissiveIntensity;
      }
    }

    // 2. Rear Brake Light Flares (Authentic 992 GT3 R lightbar modulation)
    const isBraking = state.brake > 0.05 || (state.handbrake && state.speedKmh > 5);
    const isReversing = state.gear === -1;

    for (const mat of this.taillightMaterials) {
      if (isReversing) {
        mat.emissive.setHex(0xffffff);
        mat.emissiveIntensity = 2.5;
      } else if (isBraking) {
        mat.emissive.setHex(0xff0011);
        mat.emissiveIntensity = 4.2;
      } else {
        mat.emissive.setHex(0xff0022);
        mat.emissiveIntensity = 0.85; // Subtle, elegant running light
      }
    }

    // Also update any fallback tail meshes
    for (const tail of this.tailLights) {
      const mat = tail.material as THREE.MeshStandardMaterial;
      if (isReversing) {
        mat.emissive.setHex(0xffffff);
        mat.emissiveIntensity = 2.5;
      } else if (isBraking) {
        mat.emissive.setHex(0xff0011);
        mat.emissiveIntensity = 4.2;
      } else {
        mat.emissive.setHex(0xff0022);
        mat.emissiveIntensity = 0.85;
      }
    }

    // Dynamic ground illumination under braking
    this.rearBrakePointLight.intensity = isBraking ? 70 : 0;

    // 3. Subtle atmospheric beam flutter
    const flutter = 1.0 + Math.sin(Date.now() * 0.02) * 0.02;
    for (const beam of this.volumetricBeams) {
      if (beam.material instanceof THREE.ShaderMaterial) {
        beam.material.uniforms.uIntensity.value = 0.045 * flutter;
      } else if (beam.material instanceof THREE.MeshBasicMaterial) {
        beam.material.opacity = 0.035 * flutter;
      }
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
