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

function smoothChamberWeight(progress: number, start: number, peak: number, end: number): number {
  if (progress < start || progress > end) return 0;
  if (start === peak) {
    if (progress <= peak) return 1.0;
    const t = (end - progress) / (end - peak || 0.001);
    return Math.max(0, Math.min(1, t * t * (3 - 2 * t)));
  }
  if (peak === end) {
    if (progress >= peak) return 1.0;
    const t = (progress - start) / (peak - start || 0.001);
    return Math.max(0, Math.min(1, t * t * (3 - 2 * t)));
  }
  if (progress <= peak) {
    const t = (progress - start) / (peak - start);
    return Math.max(0, Math.min(1, t * t * (3 - 2 * t)));
  } else {
    const t = (end - progress) / (end - peak);
    return Math.max(0, Math.min(1, t * t * (3 - 2 * t)));
  }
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
    renderer.toneMappingExposure = 1.25;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // --- 2. SCENE & CAMERA ---
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050608);
    scene.fog = new THREE.FogExp2(0x050608, 0.045);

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
      0.35, // strength (balanced to preserve mechanical blade silhouette)
      0.35, // radius
      0.88  // threshold (only filament cores trigger specular glow)
    );
    const outputPass = new OutputPass();

    const composer = new EffectComposer(renderer);
    composer.addPass(renderPass);
    composer.addPass(bloomPass);
    composer.addPass(outputPass);

    // --- 4. GALLERY ENVIRONMENT & FLOOR ---
    const floorGeo = new THREE.PlaneGeometry(60, 60, 64, 64);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x08090b,
      roughness: 0.45,
      metalness: 0.60,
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
        color: 0x14181e,
        side: THREE.DoubleSide,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = -Math.PI / 2;
      ringMesh.position.y = 0.005;
      scene.add(ringMesh);
    }

    // Ground Caustic Dispersion Ring (subtle optical refraction)
    const causticGeo = new THREE.RingGeometry(0.7, 3.2, 64);
    const causticMat = new THREE.MeshBasicMaterial({
      color: 0xffeedd,
      transparent: true,
      opacity: 0.06,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const causticRing = new THREE.Mesh(causticGeo, causticMat);
    causticRing.rotation.x = -Math.PI / 2;
    causticRing.position.y = 0.01;
    scene.add(causticRing);

    // --- 5. STUDIO LIGHTING ---
    const ambientLight = new THREE.AmbientLight(0x0c0e12, 1.4);
    scene.add(ambientLight);

    const keyDirectional = new THREE.DirectionalLight(0xfff5ea, 1.8);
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

    const rimLight = new THREE.DirectionalLight(0x3a5075, 1.2);
    rimLight.position.set(-6, 8, -6);
    scene.add(rimLight);

    // Internal optoelectronic point lights
    const internalCoreLight = new THREE.PointLight(0xffb573, 14, 7.5, 1.8);
    internalCoreLight.position.set(0, 1.5, 0);
    internalCoreLight.castShadow = true;
    internalCoreLight.shadow.bias = -0.001;
    scene.add(internalCoreLight);

    const internalTopLight = new THREE.PointLight(0xffb573, 8, 4.5, 2);
    internalTopLight.position.set(0, 2.6, 0);
    scene.add(internalTopLight);

    const internalBottomLight = new THREE.PointLight(0xffb573, 8, 4.5, 2);
    internalBottomLight.position.set(0, 0.4, 0);
    scene.add(internalBottomLight);

    // --- 6. MORPH 01 SCULPTURE ASSEMBLY ---
    const sculpture = new THREE.Group();
    sculpture.name = "MORPH_01_Sculpture";
    scene.add(sculpture);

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

    // 6C. Nichia Dual Filament Ribbons
    const filamentGeo = new THREE.CylinderGeometry(0.018, 0.018, 1.9, 16);
    const filamentMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffb573,
      emissiveIntensity: 2.8,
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
      opacity: 0.18,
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

    // 6F. Smoked Borosilicate Glass Sleeve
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

    // --- 7. SPATIAL CHAMBERS HIERARCHY ---

    // CHAMBER 1: Arrival (Monumental MORPH & 01 in Background)
    const chamber1Group = new THREE.Group();
    chamber1Group.name = "Chamber1_Arrival";
    scene.add(chamber1Group);

    const meshMorph = createVolumetricMesh("MORPH", {
      size: 2.1,
      depth: 0.35,
      bevelThickness: 0.035,
      bevelSize: 0.018,
      color: 0x828b9a,
      metalness: 0.85,
      roughness: 0.28,
      emissive: 0x1a1e26,
      emissiveIntensity: 0.4,
    });
    meshMorph.position.set(0, 1.9, -4.5);
    chamber1Group.add(meshMorph);

    const mesh01 = createVolumetricMesh("01", {
      size: 1.6,
      depth: 0.35,
      bevelThickness: 0.035,
      bevelSize: 0.018,
      color: 0xc8963e,
      metalness: 0.88,
      roughness: 0.24,
      emissive: 0x2e1e08,
      emissiveIntensity: 0.45,
    });
    mesh01.position.set(4.6, 1.4, -3.2);
    mesh01.rotation.y = -0.35;
    chamber1Group.add(mesh01);

    const meshTagline = createVolumetricMesh("LIGHT, GIVEN FORM.", {
      size: 0.38,
      depth: 0.10,
      bevelThickness: 0.018,
      color: 0x9098a8,
      metalness: 0.8,
      roughness: 0.3,
      emissive: 0x141820,
      emissiveIntensity: 0.35,
    });
    meshTagline.position.set(0, 0.55, -3.2);
    chamber1Group.add(meshTagline);

    // CHAMBER 2: Kinetics & Horology (18 Blades + Blueprint Monolith)
    const chamber2Group = new THREE.Group();
    chamber2Group.name = "Chamber2_Kinetics";
    scene.add(chamber2Group);

    const mesh18Blades = createVolumetricMesh("18 BLADES", {
      size: 0.85,
      depth: 0.22,
      bevelThickness: 0.03,
      color: 0x828b9a,
      metalness: 0.85,
      roughness: 0.28,
      emissive: 0x1a1e26,
      emissiveIntensity: 0.4,
    });
    mesh18Blades.position.set(-3.4, 2.4, 0.2);
    mesh18Blades.rotation.y = 0.55;
    chamber2Group.add(mesh18Blades);

    const meshSteer = createVolumetricMesh("0.02 DEG STEP", {
      size: 0.34,
      depth: 0.10,
      bevelThickness: 0.015,
      color: 0xc8963e,
      metalness: 0.85,
      roughness: 0.28,
      emissive: 0x221606,
      emissiveIntensity: 0.35,
    });
    meshSteer.position.set(-3.4, 1.6, 0.2);
    meshSteer.rotation.y = 0.55;
    chamber2Group.add(meshSteer);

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
    monolithKinetics.position.set(-4.6, 1.8, 1.4);
    monolithKinetics.rotation.y = 0.58;
    chamber2Group.add(monolithKinetics);

    // CHAMBER 3: Material Lab (Billet 6063 + Borosilicate + Monolith)
    const chamber3Group = new THREE.Group();
    chamber3Group.name = "Chamber3_Material";
    scene.add(chamber3Group);

    const meshBillet = createVolumetricMesh("BILLET 6063", {
      size: 0.82,
      depth: 0.22,
      bevelThickness: 0.03,
      color: 0x828b9a,
      metalness: 0.88,
      roughness: 0.28,
      emissive: 0x1a1e26,
      emissiveIntensity: 0.4,
    });
    meshBillet.position.set(3.6, 2.4, -0.4);
    meshBillet.rotation.y = -0.55;
    chamber3Group.add(meshBillet);

    const meshGlass = createVolumetricMesh("BOROSILICATE", {
      size: 0.58,
      depth: 0.18,
      bevelThickness: 0.025,
      color: 0xc8963e,
      metalness: 0.85,
      roughness: 0.25,
      emissive: 0x221606,
      emissiveIntensity: 0.35,
    });
    meshGlass.position.set(3.6, 1.6, -0.4);
    meshGlass.rotation.y = -0.55;
    chamber3Group.add(meshGlass);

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
    monolithMaterial.position.set(4.8, 1.8, 0.4);
    monolithMaterial.rotation.y = -0.58;
    chamber3Group.add(monolithMaterial);

    // CHAMBER 4: Instrument Console & Numbered Allocation
    const chamber4Group = new THREE.Group();
    chamber4Group.name = "Chamber4_Allocation";
    scene.add(chamber4Group);

    const meshAlloc = createVolumetricMesh("500 ALLOCATIONS", {
      size: 0.68,
      depth: 0.20,
      bevelThickness: 0.025,
      color: 0xc8963e,
      metalness: 0.88,
      roughness: 0.24,
      emissive: 0x2e1e08,
      emissiveIntensity: 0.45,
    });
    meshAlloc.position.set(0.0, 2.4, -1.6);
    chamber4Group.add(meshAlloc);

    const meshMilano = createVolumetricMesh("ATELIER MILANO", {
      size: 0.36,
      depth: 0.12,
      bevelThickness: 0.018,
      color: 0x828b9a,
      metalness: 0.82,
      roughness: 0.3,
      emissive: 0x1a1e26,
      emissiveIntensity: 0.35,
    });
    meshMilano.position.set(0.0, 1.8, -1.6);
    chamber4Group.add(meshMilano);

    // Interactive 3D Control Console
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

    spatialConsole.group.position.set(0.0, 0.35, 1.8);
    chamber4Group.add(spatialConsole.group);

    // --- 8. DUAL-MODE INTERACTION & POINTER EVENTS ---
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
      orbitAngles.theta = 0;
      orbitAngles.phi = 0;
    };

    const domElement = renderer.domElement;
    domElement.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    domElement.addEventListener("dblclick", onDblClick);

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      composer.setSize(window.innerWidth, window.innerHeight);
      bloomPass.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    // --- 9. ANIMATION & RENDER LOOP ---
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

      // Smooth Chamber Weights (zero overlapping clutter)
      const w1 = smoothChamberWeight(currentProgress, 0.0, 0.0, 0.32);
      const w2 = smoothChamberWeight(currentProgress, 0.18, 0.38, 0.62);
      const w3 = smoothChamberWeight(currentProgress, 0.48, 0.66, 0.85);
      const w4 = smoothChamberWeight(currentProgress, 0.72, 1.0, 1.0);

      chamber1Group.visible = w1 > 0.01;
      if (chamber1Group.visible) {
        chamber1Group.position.y = (1 - w1) * -0.6;
        chamber1Group.scale.setScalar(0.85 + w1 * 0.15);
      }

      chamber2Group.visible = w2 > 0.01;
      if (chamber2Group.visible) {
        chamber2Group.position.y = (1 - w2) * -0.6;
        chamber2Group.scale.setScalar(0.85 + w2 * 0.15);
      }

      chamber3Group.visible = w3 > 0.01;
      if (chamber3Group.visible) {
        chamber3Group.position.y = (1 - w3) * -0.6;
        chamber3Group.scale.setScalar(0.85 + w3 * 0.15);
      }

      chamber4Group.visible = w4 > 0.01;
      if (chamber4Group.visible) {
        chamber4Group.position.y = (1 - w4) * -0.6;
        chamber4Group.scale.setScalar(0.85 + w4 * 0.15);
      }

      // Dynamic Kelvin Light Coloring
      const activeColor = kelvinToRGB(currentCtrl.temperature);
      internalCoreLight.color.copy(activeColor);
      internalTopLight.color.copy(activeColor);
      internalBottomLight.color.copy(activeColor);
      filamentMat.emissive.copy(activeColor);
      glowMat.color.copy(activeColor);
      causticMat.color.copy(activeColor);

      // Glass Sleeve Elevation (lifts +2.7m during Chamber 2 & 3)
      let targetGlassY = 0;
      if (currentProgress > 0.22 && currentProgress < 0.78) {
        const peakT = Math.sin(((currentProgress - 0.22) / (0.78 - 0.22)) * Math.PI);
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

      // Dynamic light intensity and subtle ground caustic pulse
      const pulse = Math.sin(elapsedTime * 1.6) * 0.035 + 1.0;
      const finalPower = currentCtrl.intensity * pulse;
      internalCoreLight.intensity = finalPower * 14;
      internalTopLight.intensity = finalPower * 8;
      internalBottomLight.intensity = finalPower * 8;
      causticMat.opacity = 0.05 + finalPower * 0.05;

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
