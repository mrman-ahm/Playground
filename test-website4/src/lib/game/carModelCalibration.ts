import * as THREE from 'three';

export const PORSCHE_CONSTANTS = {
  GROUND_OFFSET_Y: -0.0202,
  DIMENSIONS: {
    width: 2.05,
    height: 1.25,
    length: 4.77,
  },
  COCKPIT_EYE: [0.306, 0.90, -0.05],
  WHEEL_COORDS: {
    fl: [0.841, 0.34, 1.301] as [number, number, number],
    fr: [-0.841, 0.34, 1.301] as [number, number, number],
    rl: [0.834, 0.355, -1.215] as [number, number, number],
    rr: [-0.82, 0.355, -1.215] as [number, number, number],
  },
  LIGHT_COORDS: {
    leftHeadlight: [0.65, 0.645, 1.77] as [number, number, number],
    rightHeadlight: [-0.65, 0.645, 1.77] as [number, number, number],
    taillightCenter: [0.0, 0.68, -1.99] as [number, number, number],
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
  headlightMaterials?: THREE.MeshStandardMaterial[];
  taillightMaterials?: THREE.MeshStandardMaterial[];
  paintMaterials?: THREE.MeshStandardMaterial[];
  bodyMeshes?: THREE.Mesh[];
}

export type CalibratedCar = CalibratedPorsche;

function createWheelPivot(wheelNode: THREE.Object3D): THREE.Group {
  const box = new THREE.Box3().setFromObject(wheelNode);
  const center = new THREE.Vector3();
  box.getCenter(center);

  const pivot = new THREE.Group();
  pivot.name = `${wheelNode.name}_Pivot`;
  pivot.position.copy(center);

  // Re-parent children shifted relative to pivot center
  const children = [...wheelNode.children];
  for (const child of children) {
    child.position.sub(center);
    pivot.add(child);
  }
  wheelNode.add(pivot);
  return pivot;
}

export function calibratePorscheModel(gltfScene: THREE.Group): CalibratedPorsche {
  // Check if raw model has FBX-to-GLTF 0.01 hierarchy scale
  const initialBox = new THREE.Box3().setFromObject(gltfScene);
  const initialSize = new THREE.Vector3();
  initialBox.getSize(initialSize);
  if (initialSize.z < 1.0) {
    gltfScene.scale.set(100, 100, 100);
    gltfScene.updateMatrixWorld(true);
  }

  const root = new THREE.Group();
  root.name = 'Porsche_992_GT3_R_Calibrated';
  root.position.y = PORSCHE_CONSTANTS.GROUND_OFFSET_Y;
  root.add(gltfScene);

  const brakeDiscs: THREE.Mesh[] = [];
  const headlightMaterials: THREE.MeshStandardMaterial[] = [];
  const taillightMaterials: THREE.MeshStandardMaterial[] = [];
  const paintMaterials: THREE.MeshStandardMaterial[] = [];

  const wheelNodes: { fl: THREE.Object3D | null; fr: THREE.Object3D | null; rl: THREE.Object3D | null; rr: THREE.Object3D | null } = {
    fl: null,
    fr: null,
    rl: null,
    rr: null,
  };

  // Find wheel nodes and calibrate components safely
  gltfScene.traverse((child) => {
    const name = child.name;
    if (!wheelNodes.fl && (name.startsWith('WHEEL_LF') || name === 'Wheel_FL')) {
      wheelNodes.fl = child;
    } else if (!wheelNodes.fr && (name.startsWith('WHEEL_RF') || name === 'Wheel_FR')) {
      wheelNodes.fr = child;
    } else if (!wheelNodes.rl && (name.startsWith('WHEEL_LR') || name === 'Wheel_RL')) {
      wheelNodes.rl = child;
    } else if (!wheelNodes.rr && (name.startsWith('WHEEL_RR') || name === 'Wheel_RR')) {
      wheelNodes.rr = child;
    }

    if ((child as THREE.Mesh).isMesh) {
      const mesh = child as THREE.Mesh;
      mesh.castShadow = true;
      mesh.receiveShadow = true;

      const lowerName = name.toLowerCase();
      const mat = mesh.material as THREE.MeshStandardMaterial;

      // Identify and calibrate brake discs / rotors (cloning material to avoid leaking glow)
      if (lowerName.includes('brake') || lowerName.includes('disc') || lowerName.includes('rotor')) {
        if (mat) {
          const discMat = mat.clone();
          mesh.material = discMat;
          discMat.roughness = 0.32;
          discMat.metalness = 0.88;
        }
        brakeDiscs.push(mesh);
      }

      // Identify front headlights for crisp xenon glow
      if (
        lowerName.includes('light_front') ||
        lowerName.includes('aux_light') ||
        lowerName.includes('headlight')
      ) {
        if (mat) {
          mat.emissive = new THREE.Color(0xdfe0ff);
          mat.emissiveIntensity = 2.2;
          headlightMaterials.push(mat);
        }
      }

      // Identify rear lights for dynamic braking flare
      if (
        lowerName.includes('tail') ||
        lowerName.includes('rearlight') ||
        lowerName.includes('lightbar') ||
        lowerName.includes('rain_lights') ||
        lowerName.includes('light_rear')
      ) {
        if (mat) {
          mat.emissive = new THREE.Color(0xff0022);
          mat.emissiveIntensity = 0.8;
          taillightMaterials.push(mat);
        }
      }

      // Calibrate exterior body paint for luxury GT3 R racing finish
      if (
        lowerName.includes('body') ||
        lowerName.includes('paint') ||
        lowerName.includes('exterior') ||
        lowerName.includes('hood') ||
        lowerName.includes('door') ||
        lowerName.includes('carpaint')
      ) {
        if (mat) {
          mat.roughness = 0.18;
          mat.metalness = 0.35; // Balanced metallic sheen with rich body color visibility
          paintMaterials.push(mat);
        }
      }
    }
  });

  const wheels: CalibratedWheels = {
    fl: wheelNodes.fl ? createWheelPivot(wheelNodes.fl) : null,
    fr: wheelNodes.fr ? createWheelPivot(wheelNodes.fr) : null,
    rl: wheelNodes.rl ? createWheelPivot(wheelNodes.rl) : null,
    rr: wheelNodes.rr ? createWheelPivot(wheelNodes.rr) : null,
  };

  return {
    root,
    wheels,
    brakeDiscs,
    headlightMaterials,
    taillightMaterials,
    paintMaterials,
  };
}
