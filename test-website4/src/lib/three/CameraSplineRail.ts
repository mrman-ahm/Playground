import * as THREE from 'three';

export interface ActiveChamber {
  index: number;
  name: string;
}

export class CameraSplineRail {
  private camera: THREE.PerspectiveCamera;
  private positionSpline: THREE.CatmullRomCurve3;
  private targetSpline: THREE.CatmullRomCurve3;

  private currentTarget: THREE.Vector3 = new THREE.Vector3();
  private currentPosition: THREE.Vector3 = new THREE.Vector3();

  constructor(camera: THREE.PerspectiveCamera) {
    this.camera = camera;

    // Spline points for camera position along [0.0, 1.0]
    const camPoints = [
      new THREE.Vector3(0.0, 1.8, 8.5),   // 0.00 - Arrival: monumental low perspective
      new THREE.Vector3(2.2, 0.8, 3.2),   // 0.28 - Base Horology: close inspection of teeth & dial
      new THREE.Vector3(-2.8, 3.2, 3.8),  // 0.52 - Kinetic Core: angled mid-height view of blades
      new THREE.Vector3(3.8, 2.2, 3.5),   // 0.76 - Materiality: side view of glass & aluminium
      new THREE.Vector3(0.0, 1.6, 3.8),   // 1.00 - Console & Allocation: framed on 3D control deck
    ];

    // Spline points for focal lookAt targets along [0.0, 1.0]
    const targetPoints = [
      new THREE.Vector3(0.0, 1.5, 0.0),   // 0.00 - Center of sculpture body
      new THREE.Vector3(0.0, 0.4, 0.0),   // 0.28 - Base milled dial
      new THREE.Vector3(0.0, 2.8, 0.0),   // 0.52 - Filament & upper blade iris
      new THREE.Vector3(0.8, 2.0, -0.5),  // 0.76 - Material monolith
      new THREE.Vector3(0.0, 1.0, 1.0),   // 1.00 - Console dial & allocation pedestal
    ];

    this.positionSpline = new THREE.CatmullRomCurve3(camPoints, false, 'centripetal', 0.5);
    this.targetSpline = new THREE.CatmullRomCurve3(targetPoints, false, 'centripetal', 0.5);
  }

  public update(
    scrollProgress: number,
    orbitOffset?: { theta: number; phi: number },
    mouseParallax?: { x: number; y: number }
  ): void {
    const t = Math.max(0, Math.min(1, scrollProgress));

    // Sample base position & target from splines
    this.positionSpline.getPoint(t, this.currentPosition);
    this.targetSpline.getPoint(t, this.currentTarget);

    // Apply orbit offsets around current target if provided
    if (orbitOffset && (orbitOffset.theta !== 0 || orbitOffset.phi !== 0)) {
      const relPos = this.currentPosition.clone().sub(this.currentTarget);
      const spherical = new THREE.Spherical().setFromVector3(relPos);

      spherical.theta += orbitOffset.theta;
      // Clamp phi to prevent flip
      spherical.phi = Math.max(0.1, Math.min(Math.PI - 0.1, spherical.phi + orbitOffset.phi));

      relPos.setFromSpherical(spherical);
      this.currentPosition.copy(this.currentTarget).add(relPos);
    }

    // Apply mouse parallax micro-delta
    if (mouseParallax) {
      this.currentPosition.x += mouseParallax.x * 0.3;
      this.currentPosition.y += mouseParallax.y * 0.2;
    }

    this.camera.position.copy(this.currentPosition);
    this.camera.lookAt(this.currentTarget);
  }

  public getActiveChamber(scrollProgress: number): ActiveChamber {
    const t = Math.max(0, Math.min(1, scrollProgress));
    if (t < 0.25) {
      return { index: 1, name: 'ARRIVAL' };
    } else if (t < 0.50) {
      return { index: 2, name: 'HOROLOGY & BASE' };
    } else if (t < 0.75) {
      return { index: 3, name: 'KINETIC CORE' };
    } else {
      return { index: 4, name: 'INSTRUMENT & ALLOCATION' };
    }
  }

  public getCurrentTarget(): THREE.Vector3 {
    return this.currentTarget.clone();
  }

  public getCurrentPosition(): THREE.Vector3 {
    return this.currentPosition.clone();
  }
}
