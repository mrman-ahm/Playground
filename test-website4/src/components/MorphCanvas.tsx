"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export interface MorphControlsState {
  intensity: number; // 0.0 to 1.0 (default 0.85)
  temperature: number; // 2700 to 6500 Kelvin (default 3200)
  environment: "studio" | "concrete" | "cedar" | "gallery";
}

interface MorphCanvasProps {
  scrollProgress: number; // 0.0 to 1.0
  controlsState: MorphControlsState;
}

// Convert Kelvin temperature to approximate RGB Color
function kelvinToRGB(kelvin: number): THREE.Color {
  const temp = kelvin / 100;
  let red = 0;
  let green = 0;
  let blue = 0;

  // Red
  if (temp <= 66) {
    red = 255;
  } else {
    red = temp - 60;
    red = 329.698727446 * Math.pow(red, -0.1332047592);
    red = Math.max(0, Math.min(255, red));
  }

  // Green
  if (temp <= 66) {
    green = temp;
    green = 99.4708025861 * Math.log(green) - 161.1195681661;
    green = Math.max(0, Math.min(255, green));
  } else {
    green = temp - 60;
    green = 288.1221695283 * Math.pow(green, -0.0755148492);
    green = Math.max(0, Math.min(255, green));
  }

  // Blue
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
}: MorphCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({ scrollProgress, controlsState });

  // Keep stateRef synced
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
      alpha: true,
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
    scene.background = new THREE.Color(0x080808);
    scene.fog = new THREE.FogExp2(0x080808, 0.07);

    const camera = new THREE.PerspectiveCamera(
      40,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.5, 5.4);

    // --- 3. MATERIALS ---
    // Milled Aluminium Material (CNC 6063-T6 Bead-Blasted)
    const aluminiumMat = new THREE.MeshStandardMaterial({
      color: 0xa6a19a,
      metalness: 0.94,
      roughness: 0.2,
    });

    const darkAnodizedMat = new THREE.MeshStandardMaterial({
      color: 0x1c1c1c,
      metalness: 0.88,
      roughness: 0.32,
    });

    const brassAccentMat = new THREE.MeshStandardMaterial({
      color: 0xc8aa66,
      metalness: 0.95,
      roughness: 0.16,
    });

    // Smoked Borosilicate Glass (High transparency so inner mechanical core shines through)
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x22201d,
      metalness: 0.04,
      roughness: 0.05,
      transmission: 0.92,
      thickness: 1.1,
      ior: 1.5,
      transparent: true,
      opacity: 0.9,
      reflectivity: 0.7,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
    });

    // Optical Core Light Emitter Materials
    const initialLightRGB = kelvinToRGB(controlsState.temperature);
    const emitterCoreMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
    });

    const emitterGlowMat = new THREE.MeshBasicMaterial({
      color: initialLightRGB,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    });

    // Internal Light Blade Material
    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0x2a2a2a,
      metalness: 0.92,
      roughness: 0.22,
    });

    // --- 4. GEOMETRY & SCULPTURE ASSEMBLY ---
    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    // 4.1 Base Monolith (CNC Machined Aluminium Base)
    const baseGeo = new THREE.CylinderGeometry(0.85, 0.92, 0.42, 64);
    const baseMesh = new THREE.Mesh(baseGeo, aluminiumMat);
    baseMesh.position.y = -1.25;
    baseMesh.receiveShadow = true;
    baseMesh.castShadow = true;
    sculptureGroup.add(baseMesh);

    // Base Chamfered Foot
    const footGeo = new THREE.CylinderGeometry(0.92, 0.98, 0.16, 64);
    const footMesh = new THREE.Mesh(footGeo, darkAnodizedMat);
    footMesh.position.y = -1.5;
    footMesh.receiveShadow = true;
    sculptureGroup.add(footMesh);

    // Knurled Dial Ring on Base
    const dialRingGeo = new THREE.TorusGeometry(0.87, 0.03, 16, 64);
    dialRingGeo.rotateX(Math.PI / 2);
    const dialRingMesh = new THREE.Mesh(dialRingGeo, brassAccentMat);
    dialRingMesh.position.y = -1.06;
    sculptureGroup.add(dialRingMesh);

    // Calibration Tick Ring (discrete milled notches)
    const notchCount = 36;
    const notchGeo = new THREE.BoxGeometry(0.015, 0.04, 0.06);
    for (let i = 0; i < notchCount; i++) {
      const angle = (i / notchCount) * Math.PI * 2;
      const notch = new THREE.Mesh(notchGeo, darkAnodizedMat);
      notch.position.set(Math.sin(angle) * 0.88, -1.18, Math.cos(angle) * 0.88);
      notch.rotation.y = angle;
      sculptureGroup.add(notch);
    }

    // 4.2 Top Monolith Cap
    const topCapGeo = new THREE.CylinderGeometry(0.86, 0.84, 0.32, 64);
    const topCapMesh = new THREE.Mesh(topCapGeo, aluminiumMat);
    topCapMesh.position.y = 1.48;
    topCapMesh.castShadow = true;
    sculptureGroup.add(topCapMesh);

    // Top Aperture Bezel
    const topRingGeo = new THREE.TorusGeometry(0.85, 0.025, 16, 64);
    topRingGeo.rotateX(Math.PI / 2);
    const topRingMesh = new THREE.Mesh(topRingGeo, brassAccentMat);
    topRingMesh.position.y = 1.34;
    sculptureGroup.add(topRingMesh);

    // 4.3 Central Thermal Spine (Finned vertical heat sink)
    const spineGroup = new THREE.Group();
    const centralRodGeo = new THREE.CylinderGeometry(0.16, 0.16, 2.45, 32);
    const centralRodMesh = new THREE.Mesh(centralRodGeo, darkAnodizedMat);
    centralRodMesh.castShadow = true;
    spineGroup.add(centralRodMesh);

    // Radial Cooling Fins along spine
    const finCount = 8;
    const finGeo = new THREE.BoxGeometry(0.018, 2.2, 0.52);
    for (let i = 0; i < finCount; i++) {
      const angle = (i / finCount) * Math.PI;
      const finMesh = new THREE.Mesh(finGeo, darkAnodizedMat);
      finMesh.rotation.y = angle;
      finMesh.castShadow = true;
      spineGroup.add(finMesh);
    }
    sculptureGroup.add(spineGroup);

    // 4.4 Glowing Optoelectronic Light Core (Linear Nichia Array)
    const coreGroup = new THREE.Group();
    const innerCoreGeo = new THREE.CylinderGeometry(0.06, 0.06, 2.15, 32);
    const innerCoreMesh = new THREE.Mesh(innerCoreGeo, emitterCoreMat);
    coreGroup.add(innerCoreMesh);

    const glowOuterGeo = new THREE.CylinderGeometry(0.12, 0.12, 2.2, 32);
    const glowOuterMesh = new THREE.Mesh(glowOuterGeo, emitterGlowMat);
    coreGroup.add(glowOuterMesh);
    sculptureGroup.add(coreGroup);

    // Primary High-Lumen Internal Point Lights
    const internalPointLight = new THREE.PointLight(
      initialLightRGB,
      controlsState.intensity * 45,
      10,
      1.6
    );
    internalPointLight.position.set(0, 0, 0);
    internalPointLight.castShadow = true;
    internalPointLight.shadow.bias = -0.001;
    sculptureGroup.add(internalPointLight);

    const internalUpperLight = new THREE.PointLight(
      initialLightRGB,
      controlsState.intensity * 28,
      7,
      1.8
    );
    internalUpperLight.position.set(0, 0.75, 0);
    sculptureGroup.add(internalUpperLight);

    const internalLowerLight = new THREE.PointLight(
      initialLightRGB,
      controlsState.intensity * 28,
      7,
      1.8
    );
    internalLowerLight.position.set(0, -0.75, 0);
    sculptureGroup.add(internalLowerLight);

    // 4.5 Kinetic Light Blades (18 Articulating Louvers)
    const bladesGroup = new THREE.Group();
    const bladeCount = 18;
    const bladeMeshes: {
      mesh: THREE.Mesh;
      baseAngle: number;
      baseY: number;
      pivot: THREE.Group;
    }[] = [];

    const bladeGeo = new THREE.BoxGeometry(0.26, 0.065, 0.01);

    for (let i = 0; i < bladeCount; i++) {
      const t = i / (bladeCount - 1);
      const y = -0.92 + t * 1.84;
      const angle = (i * 0.35) % (Math.PI * 2);

      const pivot = new THREE.Group();
      pivot.position.set(0, y, 0);
      pivot.rotation.y = angle;

      const bladeMesh = new THREE.Mesh(bladeGeo, bladeMat);
      bladeMesh.position.set(0.42, 0, 0);
      bladeMesh.rotation.z = 0.12;
      bladeMesh.castShadow = true;
      bladeMesh.receiveShadow = true;

      pivot.add(bladeMesh);
      bladesGroup.add(pivot);

      bladeMeshes.push({
        mesh: bladeMesh,
        baseAngle: angle,
        baseY: y,
        pivot,
      });
    }
    sculptureGroup.add(bladesGroup);

    // 4.6 Smoked Borosilicate Glass Sleeve (Separates dramatically in Chapter 3)
    const glassGroup = new THREE.Group();
    const glassSleeveGeo = new THREE.CylinderGeometry(0.8, 0.8, 2.55, 64, 1, true);
    const glassMesh = new THREE.Mesh(glassSleeveGeo, glassMat);
    glassMesh.castShadow = true;
    glassMesh.receiveShadow = true;
    glassGroup.add(glassMesh);

    // Smoked Glass Top & Bottom Trim Rings
    const glassTrimTopGeo = new THREE.TorusGeometry(0.8, 0.015, 16, 64);
    glassTrimTopGeo.rotateX(Math.PI / 2);
    const glassTrimTop = new THREE.Mesh(glassTrimTopGeo, brassAccentMat);
    glassTrimTop.position.y = 1.27;
    glassGroup.add(glassTrimTop);

    const glassTrimBot = new THREE.Mesh(glassTrimTopGeo, brassAccentMat);
    glassTrimBot.position.y = -1.27;
    glassGroup.add(glassTrimBot);

    sculptureGroup.add(glassGroup);

    // --- 5. SURROUNDING ARCHITECTURAL ENVIRONMENT ---
    const envGroup = new THREE.Group();
    scene.add(envGroup);

    // Architectural Floor Plane
    const floorGeo = new THREE.PlaneGeometry(40, 40);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x090909,
      metalness: 0.35,
      roughness: 0.6,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.position.y = -1.58;
    floorMesh.receiveShadow = true;
    envGroup.add(floorMesh);

    // Architectural Back Wall
    const backWallGeo = new THREE.PlaneGeometry(40, 24);
    const backWallMat = new THREE.MeshStandardMaterial({
      color: 0x080808,
      metalness: 0.15,
      roughness: 0.85,
    });
    const backWallMesh = new THREE.Mesh(backWallGeo, backWallMat);
    backWallMesh.position.set(0, 4, -4.5);
    backWallMesh.receiveShadow = true;
    envGroup.add(backWallMesh);

    // Studio External Rim & Key Lights
    const studioKeyLight = new THREE.DirectionalLight(0xfaf6ee, 1.8);
    studioKeyLight.position.set(5, 7, 6);
    studioKeyLight.castShadow = true;
    studioKeyLight.shadow.mapSize.width = 2048;
    studioKeyLight.shadow.mapSize.height = 2048;
    scene.add(studioKeyLight);

    const grazingRimLight = new THREE.DirectionalLight(0xe9e5dc, 1.1);
    grazingRimLight.position.set(-6, 3, -2);
    scene.add(grazingRimLight);

    const ambientLight = new THREE.AmbientLight(0x121212, 1.1);
    scene.add(ambientLight);

    // --- 6. INTERACTIVE PARALLAX & LISTENERS ---
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onMouseMove = (e: MouseEvent) => {
      mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouseMove);

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };
    window.addEventListener("resize", onResize);

    // --- 7. ANIMATION & CHOREOGRAPHY LOOP ---
    let animationFrameId: number;
    let clock = new THREE.Clock();

    let currentProgress = 0;
    let currentCamPos = new THREE.Vector3(0, 0.5, 5.4);
    let currentCamTarget = new THREE.Vector3(0, 0, 0);

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();
      const { scrollProgress: targetProgress, controlsState: currentCtrl } =
        stateRef.current;

      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      currentProgress += (targetProgress - currentProgress) * 0.08;

      // Update Light Colors & Intensity from Controls
      const lightRGB = kelvinToRGB(currentCtrl.temperature);
      emitterGlowMat.color.copy(lightRGB);
      internalPointLight.color.copy(lightRGB);
      internalUpperLight.color.copy(lightRGB);
      internalLowerLight.color.copy(lightRGB);

      // Environment Material switching based on Chapter Space
      if (currentCtrl.environment === "concrete") {
        floorMat.color.setHex(0x1a1815);
        floorMat.roughness = 0.85;
        floorMat.metalness = 0.12;
        backWallMat.color.setHex(0x161412);
        ambientLight.color.setHex(0x1a1815);
      } else if (currentCtrl.environment === "cedar") {
        floorMat.color.setHex(0x28190e);
        floorMat.roughness = 0.4;
        floorMat.metalness = 0.18;
        backWallMat.color.setHex(0x20120a);
        ambientLight.color.setHex(0x25140b);
      } else if (currentCtrl.environment === "gallery") {
        floorMat.color.setHex(0x1c1c1c);
        floorMat.roughness = 0.32;
        floorMat.metalness = 0.28;
        backWallMat.color.setHex(0x161616);
        ambientLight.color.setHex(0x202020);
      } else {
        // default obsidian studio
        floorMat.color.setHex(0x090909);
        floorMat.roughness = 0.6;
        floorMat.metalness = 0.35;
        backWallMat.color.setHex(0x080808);
        ambientLight.color.setHex(0x121212);
      }

      // --- CAMERA CHOREOGRAPHY ACROSS 7 CHAPTERS ---
      const targetCamPos = new THREE.Vector3();
      const targetLookAt = new THREE.Vector3();
      let targetGlassY = 0;
      let targetBladeAperture = 0;
      let targetSculptureRotY = 0;
      let activeLightPower = currentCtrl.intensity;

      if (currentProgress < 0.14) {
        // 01 — ARRIVAL (Low heroic angle, dark void, rim highlights)
        const localT = currentProgress / 0.14;
        targetCamPos.set(
          0.85 + mouse.x * 0.2,
          -0.1 + localT * 0.3,
          5.0 - localT * 0.5
        );
        targetLookAt.set(0, -0.15, 0);
        targetGlassY = 0;
        targetBladeAperture = 0.15;
        targetSculptureRotY = localT * 0.4;
        activeLightPower = currentCtrl.intensity * (0.6 + localT * 0.4);
      } else if (currentProgress < 0.32) {
        // 02 — FORM (3/4 orbital study of silhouette and proportions)
        const localT = (currentProgress - 0.14) / 0.18;
        const orbitAngle = 0.4 + localT * 1.35;
        targetCamPos.set(
          Math.sin(orbitAngle) * 4.4 + mouse.x * 0.25,
          0.35 + Math.sin(localT * Math.PI) * 0.35,
          Math.cos(orbitAngle) * 4.4 + mouse.y * 0.2
        );
        targetLookAt.set(0, 0, 0);
        targetGlassY = 0;
        targetBladeAperture = 0.25;
        targetSculptureRotY = 0.4 + localT * 0.65;
      } else if (currentProgress < 0.50) {
        // 03 — LIGHT ENGINE (DRAMATIC EXPLODED VIEW)
        // Glass sleeve pulls upward by 2.6 units, exposing the articulating blades & glowing core!
        const localT = (currentProgress - 0.32) / 0.18;
        targetCamPos.set(
          2.8 + mouse.x * 0.2,
          0.25 + localT * 0.3,
          3.5 - localT * 0.3
        );
        targetLookAt.set(0, 0.2, 0);
        targetGlassY = localT * 2.5; // Dramatic separation!
        targetBladeAperture = 0.3 + localT * 0.7; // Blades fan open
        targetSculptureRotY = 1.05 + localT * 0.9;
        activeLightPower = currentCtrl.intensity * 1.35;
      } else if (currentProgress < 0.68) {
        // 04 — MATERIAL (EXTREME MACRO ZOOM ON MILLED BASE & GLASS BEVEL)
        const localT = (currentProgress - 0.50) / 0.18;
        targetCamPos.set(
          0.82 + mouse.x * 0.08,
          -0.82 + localT * 0.2,
          1.55 + mouse.y * 0.08
        );
        targetLookAt.set(0.35, -0.9 + localT * 0.2, 0);
        targetGlassY = 0.3 * (1 - localT);
        targetBladeAperture = 0.6;
        targetSculptureRotY = 1.95 + localT * 0.4;
      } else if (currentProgress < 0.82) {
        // 05 — SPACE (Architectural spatial wash)
        const localT = (currentProgress - 0.68) / 0.14;
        targetCamPos.set(
          -3.2 + mouse.x * 0.35,
          1.1 + mouse.y * 0.2,
          5.4 - localT * 0.3
        );
        targetLookAt.set(0, 0.1, 0);
        targetGlassY = 0;
        targetBladeAperture = 0.85;
        targetSculptureRotY = 2.35 + localT * 0.6;
        activeLightPower = currentCtrl.intensity * 1.4;
      } else if (currentProgress < 0.94) {
        // 06 — CONTROL (Calibrated interaction eye-level)
        const localT = (currentProgress - 0.82) / 0.12;
        targetCamPos.set(
          1.6 + mouse.x * 0.2,
          0.2 + mouse.y * 0.15,
          3.9 - localT * 0.2
        );
        targetLookAt.set(0, 0, 0);
        targetGlassY = 0;
        targetBladeAperture = currentCtrl.intensity;
        targetSculptureRotY = 2.95 + localT * 0.3;
      } else {
        // 07 — FINALE (Heroic centered portrait elevation)
        const localT = (currentProgress - 0.94) / 0.06;
        targetCamPos.set(0 + mouse.x * 0.12, 0.15 + mouse.y * 0.1, 4.3);
        targetLookAt.set(0, 0, 0);
        targetGlassY = 0;
        targetBladeAperture = 0.45;
        targetSculptureRotY = 3.25 + localT * 0.2;
        activeLightPower = currentCtrl.intensity * 1.1;
      }

      // Smooth camera interpolation
      currentCamPos.lerp(targetCamPos, 0.06);
      currentCamTarget.lerp(targetLookAt, 0.06);
      camera.position.copy(currentCamPos);
      camera.lookAt(currentCamTarget);

      // Smooth glass sleeve elevation
      glassGroup.position.y += (targetGlassY - glassGroup.position.y) * 0.08;

      // Smooth blade louver articulation
      bladeMeshes.forEach((item, index) => {
        const offset = Math.sin(index * 0.4 + elapsedTime * 1.2) * 0.06;
        const targetRot =
          targetBladeAperture * (Math.PI * 0.48) + offset * targetBladeAperture;
        item.mesh.rotation.y += (targetRot - item.mesh.rotation.y) * 0.08;
        item.mesh.position.x = 0.42 + targetBladeAperture * 0.1;
      });

      // Subtle rotation
      sculptureGroup.rotation.y +=
        (targetSculptureRotY - sculptureGroup.rotation.y) * 0.06;

      // Dynamic light intensity update
      const pulse = Math.sin(elapsedTime * 1.8) * 0.04 + 1.0;
      const finalPower = activeLightPower * pulse;
      internalPointLight.intensity = finalPower * 48;
      internalUpperLight.intensity = finalPower * 30;
      internalLowerLight.intensity = finalPower * 30;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", onMouseMove);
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
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
