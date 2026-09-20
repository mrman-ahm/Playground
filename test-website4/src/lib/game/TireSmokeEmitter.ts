import * as THREE from 'three';
import type { VehicleState } from './VehiclePhysics.ts';

interface SmokeParticle {
  mesh: THREE.Mesh;
  velocity: THREE.Vector3;
  age: number;
  maxLife: number;
  baseScale: number;
  active: boolean;
}

export class TireSmokeEmitter {
  public group: THREE.Group;
  private particles: SmokeParticle[] = [];
  private poolSize = 100;
  private sharedMaterial: THREE.MeshBasicMaterial;
  private sharedGeometry: THREE.SphereGeometry;
  private spawnAccumulator = 0;

  constructor(parent: THREE.Group | THREE.Scene) {
    this.group = new THREE.Group();
    this.group.name = 'TireSmoke';
    parent.add(this.group);

    this.sharedGeometry = new THREE.SphereGeometry(0.25, 6, 6);
    this.sharedMaterial = new THREE.MeshBasicMaterial({
      color: 0xdde4ec,
      transparent: true,
      opacity: 0.25,
      depthWrite: false,
    });

    for (let i = 0; i < this.poolSize; i++) {
      // Clone material so each particle can have its own fading opacity
      const mat = this.sharedMaterial.clone();
      const mesh = new THREE.Mesh(this.sharedGeometry, mat);
      mesh.visible = false;
      this.group.add(mesh);

      this.particles.push({
        mesh,
        velocity: new THREE.Vector3(),
        age: 0,
        maxLife: 1.0,
        baseScale: 0.4,
        active: false,
      });
    }
  }

  public update(state: VehicleState, delta: number): void {
    // 1. Check if smoke should be emitted
    const isSlipping = state.isDrifting || Math.abs(state.lateralSlip) > 0.25;
    const isMoving = state.speedKmh > 5;

    if (isSlipping && isMoving) {
      this.spawnAccumulator += delta;
      const spawnRate = 0.03; // Emit every 30ms during drift

      while (this.spawnAccumulator >= spawnRate) {
        this.spawnAccumulator -= spawnRate;
        this.spawnFromWheels(state);
      }
    } else {
      this.spawnAccumulator = 0;
    }

    // 2. Update all active particles
    for (let i = 0; i < this.poolSize; i++) {
      const p = this.particles[i];
      if (!p.active) continue;

      p.age += delta;
      if (p.age >= p.maxLife) {
        p.active = false;
        p.mesh.visible = false;
        continue;
      }

      // Update position with velocity & slight upward draft
      p.mesh.position.addScaledVector(p.velocity, delta);
      p.velocity.y += delta * 0.5; // slight thermal rise

      // Expand scale over life
      const progress = p.age / p.maxLife;
      const currentScale = p.baseScale * (1.0 + progress * 2.5);
      p.mesh.scale.set(currentScale, currentScale, currentScale);

      // Fade out opacity
      const mat = p.mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - progress) * 0.25;
    }
  }

  private spawnFromWheels(state: VehicleState): void {
    // Porsche rear wheel local coordinates
    const rearOffsets = [
      new THREE.Vector3(-0.83, 0.15, -1.2),
      new THREE.Vector3(0.83, 0.15, -1.2),
    ];

    // Compute vehicle world rotation
    const angleY = Math.atan2(state.velocity.x, state.velocity.z);

    for (const offset of rearOffsets) {
      const p = this.getAvailableParticle();
      if (!p) break;

      // Transform local wheel pos to world pos
      const worldPos = offset.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), angleY).add(state.position);

      p.mesh.position.copy(worldPos);
      p.velocity.set(
        (Math.random() - 0.5) * 1.5,
        Math.random() * 0.8 + 0.3,
        (Math.random() - 0.5) * 1.5
      );
      p.age = 0;
      p.maxLife = 0.6 + Math.random() * 0.4;
      p.baseScale = 0.3 + Math.random() * 0.2;
      p.active = true;
      p.mesh.visible = true;

      const mat = p.mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.25;
      p.mesh.scale.set(p.baseScale, p.baseScale, p.baseScale);
    }
  }

  private getAvailableParticle(): SmokeParticle | null {
    for (let i = 0; i < this.poolSize; i++) {
      if (!this.particles[i].active) return this.particles[i];
    }
    return null;
  }

  public getActiveCount(): number {
    let count = 0;
    for (let i = 0; i < this.poolSize; i++) {
      if (this.particles[i].active) count++;
    }
    return count;
  }

  public dispose(): void {
    this.sharedGeometry.dispose();
    this.sharedMaterial.dispose();
    for (const p of this.particles) {
      (p.mesh.material as THREE.Material).dispose();
    }
  }
}
