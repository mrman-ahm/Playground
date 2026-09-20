"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { createVolumetricMesh } from "@/lib/three/createVolumetricText";
import { createBlueprintMonolith } from "@/lib/three/createBlueprintMonolith";
import { createSpatialConsole, LightingState } from "@/lib/three/createSpatialConsole";
import { CameraSplineRail, ActiveChamber } from "@/lib/three/CameraSplineRail";

export interface MorphControlsState {
  intensity: number; // 0.0 to 1.0
  temperature: number; // 1800 to 6500 Kelvin
  beamAngle: number; // 15 to 180 degrees
  environment: "studio" | "concrete" | "cedar" | "gallery";
}

interface MorphCanvasProps {
  scrollProgress: number; // 0.0 to 1.0
  controlsState: MorphControlsState;
  onControlsChange?: (state: Partial<MorphControlsState>) => void;
  onChamberChange?: (chamber: ActiveChamber) => void;
  onReserveClick?: () => void;
}

// Convert Kelvin temperature to physically accurate RGB Color
function kelvinToRGB(kelvin: number): THREE.Color {
  const temp = kelvin / 100;
  let red = 0;
  let green = 0;
  let blue = 0;

  if (temp <= 66) {
    red = 255;
  } else {
    red = temp - 60;
    red = 329.698727446 * Math.pow(red, -0.1332047592);
    red = Math.max(0, Math.min(255, red));
  }

  if (temp <= 66) {
    green = temp;
    green = 99.4708025861 * Math.log(green) - 161.1195681661;
    green = Math.max(0, Math.min(255, green));
  } else {
    green = temp - 60;
    green = 288.1221695283 * Math.pow(green, -0.0755148492);
    green = Math.max(0, Math.min(255, green));
  }

  if (temp >= 66) {
    blue = 255;
  } else if (temp <= 19) {
    blue = 0;
  } else {
    blue = temp - 10;
    blue = 138.5177312231 * Math.log(blue) - 305.0447927307;
    blue = Math.max(0, Math.min(255, blue));
  }

  return new THREE.Color(red / 255, green / 255, blue / 255);
}

export default function MorphCanvas({
  scrollProgress,
  controlsState,
  onControlsChange,
  onChamberChange,
  onReserveClick,
}: MorphCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({ scrollProgress, controlsState });

  useEffect(() => {
    stateRef.current = { scrollProgress, controlsState };
  }, [scrollProgress, controlsState]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // --- 1. RENDERER SETUP ---
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
      alpha: false,
      stencil: false,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // --- 2. SCENE & CAMERA ---
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060608);
    scene.fog = new THREE.FogExp2(0x060608, 0.055);

    const camera = new THREE.PerspectiveCamera(
      38,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    const cameraRail = new CameraSplineRail(camera);

    // --- 3. POST-PROCESSING BLOOM PIPELINE ---
    const renderPass = new RenderPass(scene, camera);
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      1.15, // strength
      0.48, // radius
      0.80  // threshold
    );
    const outputPass = new OutputPass();

    const composer = new EffectComposer(renderer);
    composer.addPass(renderPass);
    composer.addPass(bloomPass);
    composer.addPass(outputPass);

    // --- 4. GALLERY ENVIRONMENT & FLOOR ---
    const floorGeo = new THREE.PlaneGeometry(60, 60, 64, 64);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x090a0d,
      roughness: 0.42,
      metalness: 0.65,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -0.01;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    // Radial floor calibration rings
    for (let r = 2; r <= 14; r += 3) {
      const ringGeo = new THREE.RingGeometry(r - 0.015, r + 0.015, 64);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x181c22,
        side: THREE.DoubleSide,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = -Math.PI / 2;
      ringMesh.position.y = 0.005;
      scene.add(ringMesh);
    }

    // Ground Caustic Dispersion Ring
    const causticGeo = new THREE.RingGeometry(0.7, 3.4, 64);
    const causticMat = new THREE.MeshBasicMaterial({
      color: 0xffeedd,
      transparent: true,
      opacity: 0.18,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const causticRing = new THREE.Mesh(causticGeo, causticMat);
    causticRing.rotation.x = -Math.PI / 2;
    causticRing.position.y = 0.01;
    scene.add(causticRing);

    // --- 5. STUDIO LIGHTING ---
    const ambientLight = new THREE.AmbientLight(0x0c0e12, 1.2);
    scene.add(ambientLight);

    const keyDirectional = new THREE.DirectionalLight(0xfff5ea, 2.4);
    keyDirectional.position.set(6, 12, 8);
    keyDirectional.castShadow = true;
    keyDirectional.shadow.mapSize.width = 2048;
    keyDirectional.shadow.mapSize.height = 2048;
    keyDirectional.shadow.camera.near = 0.5;
    keyDirectional.shadow.camera.far = 30;
    keyDirectional.shadow.camera.left = -8;
    keyDirectional.shadow.camera.right = 8;
    keyDirectional.shadow.camera.top = 8;
    keyDirectional.shadow.camera.bottom = -8;
    keyDirectional.shadow.bias = -0.0004;
    scene.add(keyDirectional);

    const rimLight = new THREE.DirectionalLight(0x4466aa, 1.4);
    rimLight.position.set(-6, 8, -6);
    scene.add(rimLight);

    // Internal optoelectronic point lights
    const internalCoreLight = new THREE.PointLight(0xffb573, 70, 8.5, 1.8);
    internalCoreLight.position.set(0, 1.5, 0);
    internalCoreLight.castShadow = true;
    internalCoreLight.shadow.bias = -0.001;
    scene.add(internalCoreLight);

    const internalTopLight = new THREE.PointLight(0xffb573, 40, 5, 2);
    internalTopLight.position.set(0, 2.6, 0);
    scene.add(internalTopLight);

    const internalBottomLight = new THREE.PointLight(0xffb573, 40, 5, 2);
    internalBottomLight.position.set(0, 0.4, 0);
    scene.add(internalBottomLight);

    // --- 6. MORPH 01 SCULPTURE ASSEMBLY ---
    const sculpture = new THREE.Group();
    sculpture.name = "MORPH_01_Sculpture";
    scene.add(sculpture);

    // Shared High-Craft PBR Materials
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0x22242a,
      roughness: 0.32,
      metalness: 0.88,
    });

    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc8963e,
      roughness: 0.28,
      metalness: 0.85,
    });

    const darkAluMat = new THREE.MeshStandardMaterial({
      color: 0x141518,
      roughness: 0.4,
      metalness: 0.9,
    });

    // 6A. Plinth Base
    const plinthGroup = new THREE.Group();
    sculpture.add(plinthGroup);

    const baseGeo = new THREE.CylinderGeometry(0.58, 0.68, 0.28, 64);
    const baseMesh = new THREE.Mesh(baseGeo, metalMat);
    baseMesh.position.y = 0.14;
    baseMesh.castShadow = true;
    baseMesh.receiveShadow = true;
    plinthGroup.add(baseMesh);

    // 72 Milled Calibration Teeth
    const numTeeth = 72;
    const toothGeo = new THREE.BoxGeometry(0.016, 0.14, 0.035);
    for (let i = 0; i < numTeeth; i++) {
      const angle = (i / numTeeth) * Math.PI * 2;
      const toothMesh = new THREE.Mesh(toothGeo, metalMat);
      toothMesh.position.set(
        Math.cos(angle) * 0.64,
        0.14,
        Math.sin(angle) * 0.64
      );
      toothMesh.rotation.y = -angle;
      plinthGroup.add(toothMesh);
    }

    // Dial Collar & Bevel Ring
    const collarGeo = new THREE.CylinderGeometry(0.54, 0.54, 0.06, 64);
    const collarMesh = new THREE.Mesh(collarGeo, brassMat);
    collarMesh.position.y = 0.31;
    plinthGroup.add(collarMesh);

    const bevelRingGeo = new THREE.TorusGeometry(0.53, 0.02, 16, 64);
    const bevelRing = new THREE.Mesh(bevelRingGeo, brassMat);
    bevelRing.rotation.x = Math.PI / 2;
    bevelRing.position.y = 0.34;
    plinthGroup.add(bevelRing);

    // 6B. Central Thermal Spine & Cooling Fins
    const spineGeo = new THREE.CylinderGeometry(0.12, 0.12, 2.2, 32);
    const spineMesh = new THREE.Mesh(spineGeo, darkAluMat);
    spineMesh.position.y = 1.48;
    spineMesh.castShadow = true;
    sculpture.add(spineMesh);

    const numFins = 8;
    const finGeo = new THREE.BoxGeometry(0.014, 2.0, 0.16);
    for (let i = 0; i < numFins; i++) {
      const angle = (i / numFins) * Math.PI;
      const finMesh = new THREE.Mesh(finGeo, darkAluMat);
      finMesh.position.y = 1.48;
      finMesh.rotation.y = angle;
      finMesh.castShadow = true;
      sculpture.add(finMesh);
    }

    // 6C. Nichia Dual Filament Ribbons (Emissive Light Core)
    const filamentGeo = new THREE.CylinderGeometry(0.018, 0.018, 1.9, 16);
    const filamentMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffb573,
      emissiveIntensity: 9.5,
      roughness: 0.1,
    });
    const filament1 = new THREE.Mesh(filamentGeo, filamentMat);
    filament1.position.set(0.04, 1.48, 0);
    sculpture.add(filament1);

    const filament2 = new THREE.Mesh(filamentGeo, filamentMat);
    filament2.position.set(-0.04, 1.48, 0);
    sculpture.add(filament2);

    // Radiant Additive Glow Cylinder
    const glowGeo = new THREE.CylinderGeometry(0.18, 0.18, 1.95, 16);
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0xffb573,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
    });
    const glowMesh = new THREE.Mesh(glowGeo, glowMat);
    glowMesh.position.y = 1.48;
    sculpture.add(glowMesh);

    // 6D. 18 Articulating Light Blades
    const bladeElements: { pivot: THREE.Group; mesh: THREE.Mesh }[] = [];
    const numBlades = 18;
    const bladeShapeGeo = new THREE.BoxGeometry(0.14, 1.85, 0.015);

    for (let i = 0; i < numBlades; i++) {
      const angle = (i / numBlades) * Math.PI * 2;
      const pivot = new THREE.Group();
      pivot.position.set(0, 1.48, 0);
      pivot.rotation.y = angle;

      const bladeMesh = new THREE.Mesh(bladeShapeGeo, metalMat);
      bladeMesh.position.set(0.44, 0, 0);
      bladeMesh.castShadow = true;
      bladeMesh.receiveShadow = true;
      pivot.add(bladeMesh);

      // Brass axle pin
      const pinGeo = new THREE.CylinderGeometry(0.01, 0.01, 0.04, 16);
      const pinMesh = new THREE.Mesh(pinGeo, brassMat);
      pinMesh.rotation.z = Math.PI / 2;
      pinMesh.position.set(0.37, 0, 0);
      pivot.add(pinMesh);

      sculpture.add(pivot);
      bladeElements.push({ pivot, mesh: bladeMesh });
    }

    // 6E. Crown with Convective Exhaust Louvers
    const crownGroup = new THREE.Group();
    crownGroup.position.y = 2.62;
    sculpture.add(crownGroup);

    const crownGeo = new THREE.CylinderGeometry(0.54, 0.52, 0.16, 64);
    const crownMesh = new THREE.Mesh(crownGeo, metalMat);
    crownMesh.castShadow = true;
    crownGroup.add(crownMesh);

    // 6F. Smoked Borosilicate Glass Sleeve (Separates in Chapter 2/3)
    const glassGroup = new THREE.Group();
    glassGroup.position.set(0, 0, 0);
    sculpture.add(glassGroup);

    const glassGeo = new THREE.CylinderGeometry(0.51, 0.51, 2.22, 64, 1, true);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x181512,
      roughness: 0.08,
      metalness: 0.15,
      transmission: 0.90,
      ior: 1.54,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const glassMesh = new THREE.Mesh(glassGeo, glassMat);
    glassMesh.position.y = 1.48;
    glassGroup.add(glassMesh);

    // Glass Polished Bevel Rims
    const glassRimGeo = new THREE.TorusGeometry(0.51, 0.012, 16, 64);
    const glassRimMat = new THREE.MeshStandardMaterial({
      color: 0x443c32,
      roughness: 0.15,
      metalness: 0.75,
    });
    const glassRimTop = new THREE.Mesh(glassRimGeo, glassRimMat);
    glassRimTop.rotation.x = Math.PI / 2;
    glassRimTop.position.y = 2.59;
    glassGroup.add(glassRimTop);

    const glassRimBottom = new THREE.Mesh(glassRimGeo, glassRimMat);
    glassRimBottom.rotation.x = Math.PI / 2;
    glassRimBottom.position.y = 0.37;
    glassGroup.add(glassRimBottom);

    // --- 7. VOLUMETRIC SCULPTURAL TYPOGRAPHY ---
    const typographyGroup = new THREE.Group();
    typographyGroup.name = "VolumetricSculpturalTypography";
    scene.add(typographyGroup);

    // Chamber 1: Monumental MORPH & 01
    const meshMorph = createVolumetricMesh("MORPH", {
      size: 2.2,
      depth: 0.38,
      bevelThickness: 0.04,
      bevelSize: 0.02,
      color: 0x242830,
      metalness: 0.85,
      roughness: 0.32,
    });
    meshMorph.position.set(0, 1.4, -3.2);
    typographyGroup.add(meshMorph);

    const mesh01 = createVolumetricMesh("01", {
      size: 1.8,
      depth: 0.38,
      bevelThickness: 0.04,
      bevelSize: 0.02,
      color: 0x2e323b,
      metalness: 0.88,
      roughness: 0.3,
    });
    mesh01.position.set(4.2, 1.1, -1.8);
    mesh01.rotation.y = -0.38;
    typographyGroup.add(mesh01);

    const meshTagline = createVolumetricMesh("LIGHT, GIVEN FORM.", {
      size: 0.38,
      depth: 0.12,
      bevelThickness: 0.02,
      color: 0x1f2227,
      metalness: 0.8,
      roughness: 0.4,
    });
    meshTagline.position.set(0, 0.08, 2.8);
    meshTagline.rotation.x = -Math.PI / 4;
    typographyGroup.add(meshTagline);

    // Chamber 2: 18 BLADES
    const mesh18Blades = createVolumetricMesh("18 BLADES", {
      size: 0.85,
      depth: 0.22,
      bevelThickness: 0.03,
      color: 0x242830,
      metalness: 0.85,
      roughness: 0.32,
    });
    mesh18Blades.position.set(-3.2, 2.4, 0.0);
    mesh18Blades.rotation.y = 0.52;
    typographyGroup.add(mesh18Blades);

    const meshSteer = createVolumetricMesh("0.02 DEG STEP", {
      size: 0.34,
      depth: 0.10,
      bevelThickness: 0.015,
      color: 0x1c1e24,
      metalness: 0.8,
      roughness: 0.35,
    });
    meshSteer.position.set(-3.2, 1.6, 0.0);
    meshSteer.rotation.y = 0.52;
    typographyGroup.add(meshSteer);

    // Chamber 3: BILLET 6063 & BOROSILICATE
    const meshBillet = createVolumetricMesh("BILLET 6063", {
      size: 0.82,
      depth: 0.22,
      bevelThickness: 0.03,
      color: 0x242830,
      metalness: 0.88,
      roughness: 0.3,
    });
    meshBillet.position.set(3.6, 2.4, -0.4);
    meshBillet.rotation.y = -0.52;
    typographyGroup.add(meshBillet);

    const meshGlass = createVolumetricMesh("BOROSILICATE", {
      size: 0.58,
      depth: 0.18,
      bevelThickness: 0.025,
      color: 0x1e2126,
      metalness: 0.82,
      roughness: 0.35,
    });
    meshGlass.position.set(3.6, 1.5, -0.4);
    meshGlass.rotation.y = -0.52;
    typographyGroup.add(meshGlass);

    // Chamber 4: 500 ALLOCATIONS
    const meshAlloc = createVolumetricMesh("500 ALLOCATIONS", {
      size: 0.68,
      depth: 0.20,
      bevelThickness: 0.025,
      color: 0x2a2e36,
      metalness: 0.88,
      roughness: 0.3,
    });
    meshAlloc.position.set(0.0, 2.6, -1.5);
    typographyGroup.add(meshAlloc);

    const meshMilano = createVolumetricMesh("ATELIER MILANO", {
      size: 0.36,
      depth: 0.12,
      bevelThickness: 0.018,
      color: 0x1f2227,
      metalness: 0.82,
      roughness: 0.35,
    });
    meshMilano.position.set(0.0, 1.9, -1.5);
    typographyGroup.add(meshMilano);

    // --- 8. IN-SCENE BLUEPRINT MONOLITHS ---
    const monolithGroup = new THREE.Group();
    monolithGroup.name = "SpatialBlueprintMonoliths";
    scene.add(monolithGroup);

    // Monolith 01: Kinetics (Chamber 2)
    const monolithKinetics = createBlueprintMonolith(
      "CHASSIS & KINETICS // 02",
      [
        ["ACTUATION", "18 INDEPENDENT MOTOR SERVOS"],
        ["STEP ANGLE", "0.02° HOROLOGICAL RESOLUTION"],
        ["THERMAL SPINE", "COPPER EXTRUDED HEAT SINK"],
        ["LUMINOUS FLUX", "2,400 DELIVERED LUMENS"],
      ],
      {
        width: 2.2,
        height: 1.5,
        themeColor: "#d4a373",
        anchorPoint: new THREE.Vector3(0, 1.8, 0),
      }
    );
    monolithKinetics.position.set(-4.4, 1.7, 1.2);
    monolithKinetics.rotation.y = 0.58;
    monolithGroup.add(monolithKinetics);

    // Monolith 02: Materiality (Chamber 3)
    const monolithMaterial = createBlueprintMonolith(
      "MATERIAL & OPTICS // 03",
      [
        ["ENCLOSURE", "BOROSILICATE SMOKED SLEEVE"],
        ["CHASSIS", "6063-T6 AEROSPACE BILLET"],
        ["TRANSMITTANCE", "92% OPTICAL EFFICIENCY"],
        ["MACHINING", "5-AXIS CNC MILLED ATELIER"],
      ],
      {
        width: 2.2,
        height: 1.5,
        themeColor: "#c8963e",
        anchorPoint: new THREE.Vector3(0, 2.2, 0),
      }
    );
    monolithMaterial.position.set(4.6, 1.7, 0.4);
    monolithMaterial.rotation.y = -0.58;
    monolithGroup.add(monolithMaterial);

    // --- 9. INTERACTIVE SPATIAL CONTROL CONSOLE ---
    const initialLighting: LightingState = {
      kelvin: controlsState.temperature,
      lumens: Math.round(controlsState.intensity * 2400),
      bladeAperture: controlsState.beamAngle,
    };

    const spatialConsole = createSpatialConsole(initialLighting, (update) => {
      if (onControlsChange) {
        const patch: Partial<MorphControlsState> = {};
        if (update.kelvin !== undefined) patch.temperature = update.kelvin;
        if (update.lumens !== undefined) patch.intensity = update.lumens / 2400;
        if (update.bladeAperture !== undefined) patch.beamAngle = update.bladeAperture;
        onControlsChange(patch);
      }
    });

    spatialConsole.group.position.set(0.0, 0.35, 1.9);
    scene.add(spatialConsole.group);

    // --- 10. DUAL-MODE INTERACTION & POINTER EVENTS ---
    const raycaster = new THREE.Raycaster();
    const mouse = { x: 0, y: 0 };
    const orbitAngles = { theta: 0, phi: 0 };
    let isOrbiting = false;
    let dragStartPos = { x: 0, y: 0 };

    const onPointerDown = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const pointerScreen = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );

      raycaster.setFromCamera(pointerScreen, camera);
      const consumed = spatialConsole.handlePointer("pointerdown", raycaster, { x: pointerScreen.x, y: pointerScreen.y });

      if (!consumed) {
        isOrbiting = true;
        dragStartPos = { x: e.clientX, y: e.clientY };
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const pointerScreen = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );

      mouse.x = pointerScreen.x;
      mouse.y = pointerScreen.y;

      raycaster.setFromCamera(pointerScreen, camera);
      const consumed = spatialConsole.handlePointer("pointermove", raycaster, { x: pointerScreen.x, y: pointerScreen.y });

      if (!consumed && isOrbiting) {
        const deltaX = (e.clientX - dragStartPos.x) * 0.005;
        const deltaY = (e.clientY - dragStartPos.y) * 0.004;

        orbitAngles.theta -= deltaX;
        orbitAngles.phi -= deltaY;

        dragStartPos = { x: e.clientX, y: e.clientY };
      }
    };

    const onPointerUp = () => {
      spatialConsole.handlePointer("pointerup", raycaster);
      isOrbiting = false;
    };

    const onDblClick = () => {
      // Smooth reset of orbit inspection
      orbitAngles.theta = 0;
      orbitAngles.phi = 0;
    };

    const domElement = renderer.domElement;
    domElement.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    domElement.addEventListener("dblclick", onDblClick);

    // Resize Handler
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      composer.setSize(window.innerWidth, window.innerHeight);
      bloomPass.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    // --- 11. ANIMATION & RENDER LOOP ---
    let animationFrameId: number;
    const clock = new THREE.Clock();
    let currentChamberIndex = -1;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();
      const { scrollProgress: currentProgress, controlsState: currentCtrl } =
        stateRef.current;

      // Update Spatial Console visual state
      spatialConsole.update({
        kelvin: currentCtrl.temperature,
        lumens: Math.round(currentCtrl.intensity * 2400),
        bladeAperture: currentCtrl.beamAngle,
      });

      // Update Camera along 3D Spline Rail
      cameraRail.update(currentProgress, orbitAngles, { x: mouse.x * 0.1, y: mouse.y * 0.1 });

      // Notify Chamber Change
      const activeChamber = cameraRail.getActiveChamber(currentProgress);
      if (activeChamber.index !== currentChamberIndex) {
        currentChamberIndex = activeChamber.index;
        onChamberChange?.(activeChamber);
      }

      // Dynamic Kelvin Light Coloring
      const activeColor = kelvinToRGB(currentCtrl.temperature);
      internalCoreLight.color.copy(activeColor);
      internalTopLight.color.copy(activeColor);
      internalBottomLight.color.copy(activeColor);
      filamentMat.emissive.copy(activeColor);
      glowMat.color.copy(activeColor);
      causticMat.color.copy(activeColor);

      // Glass Sleeve Elevation (lifts +2.7m in Chamber 2 & 3)
      let targetGlassY = 0;
      if (currentProgress > 0.28 && currentProgress < 0.76) {
        const peakT = Math.sin(((currentProgress - 0.28) / (0.76 - 0.28)) * Math.PI);
        targetGlassY = peakT * 2.7;
      }
      glassGroup.position.y += (targetGlassY - glassGroup.position.y) * 0.08;

      // Blade Louver Articulation
      const targetBladeAperture = currentCtrl.beamAngle / 180;
      bladeElements.forEach((item, index) => {
        const offset = Math.sin(index * 0.4 + elapsedTime * 1.4) * 0.04;
        const targetRot =
          targetBladeAperture * (Math.PI * 0.52) + offset * targetBladeAperture;
        item.mesh.rotation.y += (targetRot - item.mesh.rotation.y) * 0.08;
        item.mesh.position.x = 0.44 + targetBladeAperture * 0.12;
      });

      // Subtle base rotation
      sculpture.rotation.y += 0.0015;

      // Dynamic light intensity and ground caustic pulse
      const pulse = Math.sin(elapsedTime * 1.6) * 0.035 + 1.0;
      const finalPower = currentCtrl.intensity * pulse;
      internalCoreLight.intensity = finalPower * 70;
      internalTopLight.intensity = finalPower * 40;
      internalBottomLight.intensity = finalPower * 40;
      causticMat.opacity = 0.14 + finalPower * 0.18;

      composer.render();
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      domElement.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      domElement.removeEventListener("dblclick", onDblClick);
      window.removeEventListener("resize", onResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 overflow-hidden cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D Exhibition Canvas"
    />
  );
}
