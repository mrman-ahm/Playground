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
      new THREE.Vector3(0.0, 1.6, 6.8),   // 0.00 - Chamber 1: Arrival (Centered upward monumental view)
      new THREE.Vector3(-3.2, 2.2, 4.2),  // 0.35 - Chamber 2: Kinetics & Horology (Angled view of 18 blades)
      new THREE.Vector3(3.4, 2.2, 4.0),   // 0.65 - Chamber 3: Material Lab (Side view of sleeve & monolith)
      new THREE.Vector3(0.0, 1.4, 3.4),   // 1.00 - Chamber 4: Instrument & Allocation (Framed on 3D console)
    ];

    // Spline points for focal lookAt targets along [0.0, 1.0]
    const targetPoints = [
      new THREE.Vector3(0.0, 1.4, 0.0),   // 0.00 - Core body & background MORPH letters
      new THREE.Vector3(-0.6, 1.6, 0.0),  // 0.35 - Exposed blades & kinetic monolith
      new THREE.Vector3(0.6, 1.7, 0.0),   // 0.65 - Glass sleeve & material tablet
      new THREE.Vector3(0.0, 0.8, 1.0),   // 1.00 - 3D rotary console & numbered plinth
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
      this.currentPosition.x += mouseParallax.x * 0.25;
      this.currentPosition.y += mouseParallax.y * 0.18;
    }

    this.camera.position.copy(this.currentPosition);
    this.camera.lookAt(this.currentTarget);
  }

  public getActiveChamber(scrollProgress: number): ActiveChamber {
    const t = Math.max(0, Math.min(1, scrollProgress));
    if (t < 0.28) {
      return { index: 1, name: 'ARRIVAL' };
    } else if (t < 0.58) {
      return { index: 2, name: 'KINETIC CORE' };
    } else if (t < 0.82) {
      return { index: 3, name: 'MATERIAL LAB' };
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
