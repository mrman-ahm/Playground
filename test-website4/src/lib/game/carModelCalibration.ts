import * as THREE from 'three';

export const PORSCHE_CONSTANTS = {
  GROUND_OFFSET_Y: -0.0202,
  DIMENSIONS: {
    width: 2.05,
    height: 1.25,
    length: 4.77,
  },
  COCKPIT_EYE: [0.306, 0.765, 0.48],
  WHEEL_COORDS: {
    fl: [0.841, 0.34, 1.301] as [number, number, number],
    fr: [-0.841, 0.34, 1.301] as [number, number, number],
    rl: [0.834, 0.355, -1.215] as [number, number, number],
    rr: [-0.82, 0.355, -1.215] as [number, number, number],
  },
  LIGHT_COORDS: {
    leftHeadlight: [0.65, 0.63, 1.8] as [number, number, number],
    rightHeadlight: [-0.65, 0.63, 1.8] as [number, number, number],
    taillightCenter: [0.0, 0.665, -1.9] as [number, number, number],
  },
};

export interface CalibratedWheels {
  fl: THREE.Object3D | null;
  fr: THREE.Object3D | null;
  rl: THREE.Object3D | null;
  rr: THREE.Object3D | null;
}

export interface CalibratedPorsche {
  root: THREE.Group;
  wheels: CalibratedWheels;
  brakeDiscs: THREE.Mesh[];
  taillightMaterials?: THREE.MeshStandardMaterial[];
  paintMaterials?: THREE.MeshStandardMaterial[];
  bodyMeshes?: THREE.Mesh[];
}

export type CalibratedCar = CalibratedPorsche;

export function calibratePorscheModel(gltfScene: THREE.Group): CalibratedPorsche {
  const root = new THREE.Group();
  root.name = 'Porsche_992_GT3_R_Calibrated';
  root.position.y = PORSCHE_CONSTANTS.GROUND_OFFSET_Y;

  // Add the loaded glTF scene to our calibrated root
  root.add(gltfScene);

  const brakeDiscs: THREE.Mesh[] = [];
  const taillightMaterials: THREE.MeshStandardMaterial[] = [];
  const paintMaterials: THREE.MeshStandardMaterial[] = [];

  // Dedicated wheel pivot objects for physics-driven rotation & steering
  const fl = new THREE.Group();
  const fr = new THREE.Group();
  const rl = new THREE.Group();
  const rr = new THREE.Group();

  fl.position.set(...PORSCHE_CONSTANTS.WHEEL_COORDS.fl);
  fr.position.set(...PORSCHE_CONSTANTS.WHEEL_COORDS.fr);
  rl.position.set(...PORSCHE_CONSTANTS.WHEEL_COORDS.rl);
  rr.position.set(...PORSCHE_CONSTANTS.WHEEL_COORDS.rr);

  root.add(fl, fr, rl, rr);

  const wheelPivots: CalibratedWheels = { fl, fr, rl, rr };

  // Traverse hierarchy to calibrate PBR materials and identify components
  gltfScene.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      const mesh = child as THREE.Mesh;
      mesh.castShadow = true;
      mesh.receiveShadow = true;

      const name = mesh.name.toLowerCase();
      const mat = mesh.material as THREE.MeshStandardMaterial;

      // Identify and calibrate brake discs / rotors
      if (name.includes('brake') || name.includes('disc') || name.includes('rotor')) {
        brakeDiscs.push(mesh);
        if (mat) {
          mat.roughness = 0.35;
          mat.metalness = 0.85;
        }
      }

      // Identify rear lights for dynamic braking flare
      if (name.includes('tail') || name.includes('rearlight') || name.includes('lightbar')) {
        if (mat) {
          mat.emissive = new THREE.Color(0xff1100);
          mat.emissiveIntensity = 2.0;
          taillightMaterials.push(mat);
        }
      }

      // Calibrate exterior body paint for luxury GT3 R racing finish
      if (
        name.includes('body') ||
        name.includes('paint') ||
        name.includes('exterior') ||
        name.includes('hood') ||
        name.includes('door')
      ) {
        if (mat) {
          mat.roughness = 0.18;
          mat.metalness = 0.82;
          paintMaterials.push(mat);
        }
      }
    }
  });

  return {
    root,
    wheels: wheelPivots,
    brakeDiscs,
    taillightMaterials,
    paintMaterials,
  };
}
