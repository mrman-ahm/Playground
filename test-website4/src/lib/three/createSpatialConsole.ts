import * as THREE from 'three';

export interface LightingState {
  kelvin: number;
  lumens: number;
  bladeAperture: number;
}

export interface SpatialConsoleInstance {
  group: THREE.Group;
  update: (state: LightingState) => void;
  handlePointer: (
    eventType: 'pointerdown' | 'pointermove' | 'pointerup',
    raycaster: THREE.Raycaster,
    pointerScreen?: { x: number; y: number }
  ) => boolean;
}

function kelvinToHexColor(kelvin: number): number {
  const t = Math.max(1800, Math.min(6500, kelvin));
  const norm = (t - 1800) / (6500 - 1800);
  // Interpolate from deep amber (0xff7a18) to warm platinum white (0xeef4ff)
  const r = Math.round(255);
  const g = Math.round(120 + norm * 125);
  const b = Math.round(24 + norm * 231);
  return (r << 16) | (g << 8) | b;
}

export function createSpatialConsole(
  initialState: LightingState,
  onChange: (update: Partial<LightingState>) => void
): SpatialConsoleInstance {
  const group = new THREE.Group();
  group.name = 'SpatialControlConsole';

  let currentState = { ...initialState };
  let isDraggingDial = false;
  let dragStartY = 0;
  let dragStartKelvin = initialState.kelvin;

  // Materials
  const metalMat = new THREE.MeshStandardMaterial({
    color: 0x181a1f,
    roughness: 0.32,
    metalness: 0.88,
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xc8963e,
    roughness: 0.28,
    metalness: 0.85,
  });

  const indicatorMat = new THREE.MeshStandardMaterial({
    color: kelvinToHexColor(initialState.kelvin),
    emissive: kelvinToHexColor(initialState.kelvin),
    emissiveIntensity: 2.5,
    roughness: 0.2,
  });

  // 1. Pedestal Column
  const pedestalGeo = new THREE.CylinderGeometry(0.32, 0.42, 1.1, 32);
  const pedestalMesh = new THREE.Mesh(pedestalGeo, metalMat);
  pedestalMesh.position.y = -0.55;
  pedestalMesh.castShadow = true;
  pedestalMesh.receiveShadow = true;
  group.add(pedestalMesh);

  // 2. Angled Console Deck
  const deckGroup = new THREE.Group();
  deckGroup.position.set(0, 0.05, 0);
  deckGroup.rotation.x = 0.25; // Angled for ergonomic inspection
  group.add(deckGroup);

  const deckGeo = new THREE.BoxGeometry(0.75, 0.06, 0.52);
  const deckMesh = new THREE.Mesh(deckGeo, metalMat);
  deckMesh.castShadow = true;
  deckMesh.receiveShadow = true;
  deckGroup.add(deckMesh);

  // 3. Rotary Kelvin Dial
  const dialGroup = new THREE.Group();
  dialGroup.position.set(-0.18, 0.04, 0);
  deckGroup.add(dialGroup);

  const collarGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.02, 32);
  const collarMesh = new THREE.Mesh(collarGeo, brassMat);
  dialGroup.add(collarMesh);

  const dialGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.05, 32);
  const dialMat = new THREE.MeshStandardMaterial({
    color: 0x242830,
    roughness: 0.25,
    metalness: 0.85,
  });
  const dialMesh = new THREE.Mesh(dialGeo, dialMat);
  dialMesh.name = 'kelvinDial';
  dialMesh.castShadow = true;
  dialMesh.position.y = 0.025;
  dialGroup.add(dialMesh);

  // Dial Index Notch (Indicator pip)
  const pipGeo = new THREE.BoxGeometry(0.015, 0.015, 0.04);
  const pipMesh = new THREE.Mesh(pipGeo, brassMat);
  pipMesh.position.set(0, 0.026, -0.09);
  dialMesh.add(pipMesh);

  // Glowing Kelvin Indicator Halo
  const ringGeo = new THREE.TorusGeometry(0.145, 0.008, 16, 48);
  const ringMesh = new THREE.Mesh(ringGeo, indicatorMat);
  ringMesh.rotation.x = Math.PI / 2;
  ringMesh.position.y = 0.015;
  dialGroup.add(ringMesh);

  // 4. Luminous Flux Slider Bar
  const fluxGroup = new THREE.Group();
  fluxGroup.position.set(0.18, 0.04, 0);
  deckGroup.add(fluxGroup);

  const trackGeo = new THREE.BoxGeometry(0.04, 0.01, 0.32);
  const trackMat = new THREE.MeshStandardMaterial({
    color: 0x0f1115,
    roughness: 0.6,
    metalness: 0.5,
  });
  const trackMesh = new THREE.Mesh(trackGeo, trackMat);
  fluxGroup.add(trackMesh);

  const fluxKnobGeo = new THREE.BoxGeometry(0.06, 0.03, 0.04);
  const fluxKnobMesh = new THREE.Mesh(fluxKnobGeo, brassMat);
  fluxKnobMesh.name = 'fluxKnob';
  fluxKnobMesh.position.y = 0.015;
  fluxKnobMesh.castShadow = true;
  fluxGroup.add(fluxKnobMesh);

  // Update visual state
  const update = (state: LightingState) => {
    currentState = { ...state };

    // Dial rotation: 1800K to 6500K -> 0 to 1.5 * PI
    const normK = Math.max(0, Math.min(1, (state.kelvin - 1800) / (6500 - 1800)));
    dialMesh.rotation.y = (normK - 0.5) * Math.PI * 1.5;

    // Indicator color
    const hex = kelvinToHexColor(state.kelvin);
    indicatorMat.color.setHex(hex);
    indicatorMat.emissive.setHex(hex);

    // Flux knob position: 0 to 2400lm -> -0.12 to 0.12 z
    const normL = Math.max(0, Math.min(1, state.lumens / 2400));
    fluxKnobMesh.position.z = (normL - 0.5) * 0.24;
  };

  // Initial position sync
  update(initialState);

  // Pointer Interaction
  const handlePointer = (
    eventType: 'pointerdown' | 'pointermove' | 'pointerup',
    raycaster: THREE.Raycaster,
    pointerScreen?: { x: number; y: number }
  ): boolean => {
    if (eventType === 'pointerup') {
      const wasDragging = isDraggingDial;
      isDraggingDial = false;
      return wasDragging;
    }

    if (eventType === 'pointerdown' && pointerScreen) {
      const intersects = raycaster.intersectObjects([dialMesh, fluxKnobMesh], true);
      if (intersects.length > 0) {
        const hit = intersects[0].object;
        if (hit === dialMesh || hit.parent === dialMesh) {
          isDraggingDial = true;
          dragStartY = pointerScreen.y;
          dragStartKelvin = currentState.kelvin;
          return true;
        }
      }
    }

    if (eventType === 'pointermove' && isDraggingDial && pointerScreen) {
      const deltaY = dragStartY - pointerScreen.y;
      const newKelvin = Math.round(
        Math.max(1800, Math.min(6500, dragStartKelvin + deltaY * 3000))
      );
      onChange({ kelvin: newKelvin });
      return true;
    }

    return isDraggingDial;
  };

  return {
    group,
    update,
    handlePointer,
  };
}
