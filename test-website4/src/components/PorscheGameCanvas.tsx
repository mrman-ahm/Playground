'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

import { VehiclePhysics, type VehicleInputs } from '@/lib/game/VehiclePhysics';
import { calibratePorscheModel, PORSCHE_CONSTANTS, type CalibratedCar } from '@/lib/game/carModelCalibration';
import { createRacetrack, type RacetrackInstance } from '@/lib/game/Racetrack';
import { LightingSystem } from '@/lib/game/LightingSystem';
import { TireSmokeEmitter } from '@/lib/game/TireSmokeEmitter';
import { GameCamera, type CameraMode } from '@/lib/game/GameCamera';
import { AudioEngine } from '@/lib/game/AudioEngine';
import { RacingHud, type HudData } from './RacingHud';

export const PorscheGameCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const [loadingProgress, setLoadingProgress] = useState<number | null>(0);
  const [hudData, setHudData] = useState<HudData>({
    speedKmh: 0,
    rpm: 950,
    gear: 1,
    isDrifting: false,
    driftScore: 0,
    brakeHeat: 0,
    cameraMode: 'chase',
    isMuted: false,
  });

  // Keep references across renders for UI callbacks
  const cameraControllerRef = useRef<GameCamera | null>(null);
  const audioEngineRef = useRef<AudioEngine | null>(null);
  const physicsRef = useRef<VehiclePhysics | null>(null);
  const racetrackRef = useRef<RacetrackInstance | null>(null);

  const toggleCamera = useCallback(() => {
    if (cameraControllerRef.current) {
      const mode = cameraControllerRef.current.toggleMode();
      setHudData((prev) => ({ ...prev, cameraMode: mode }));
    }
  }, []);

  const toggleMute = useCallback(() => {
    if (audioEngineRef.current) {
      const muted = audioEngineRef.current.toggleMute();
      setHudData((prev) => ({ ...prev, isMuted: muted }));
    }
  }, []);

  const resetCar = useCallback(() => {
    if (physicsRef.current && racetrackRef.current) {
      const start = racetrackRef.current.getStartPosition();
      physicsRef.current.setPosition(start.position, start.rotationY);
    }
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let isDisposed = false;
    let animationFrameId: number;

    // 1. Scene & Environment
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050912);
    scene.fog = new THREE.FogExp2(0x050912, 0.0035);

    // Midnight sky starfield
    const starGeom = new THREE.BufferGeometry();
    const starCount = 800;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 0.88); // upper dome
      const dist = 450 + Math.random() * 50;
      starPositions[i * 3] = dist * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = dist * Math.cos(phi) + 10;
      starPositions[i * 3 + 2] = dist * Math.sin(phi) * Math.sin(theta);
    }
    starGeom.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0x9bc2e6,
      size: 1.5,
      transparent: true,
      opacity: 0.75,
      sizeAttenuation: false,
    });
    const starPoints = new THREE.Points(starGeom, starMat);
    scene.add(starPoints);

    // Midnight Ambient & Moonlight
    const ambientLight = new THREE.AmbientLight(0x182436, 1.8);
    scene.add(ambientLight);

    const moonLight = new THREE.DirectionalLight(0x4a6a92, 2.5);
    moonLight.position.set(80, 120, 60);
    moonLight.castShadow = true;
    moonLight.shadow.mapSize.width = 2048;
    moonLight.shadow.mapSize.height = 2048;
    moonLight.shadow.camera.near = 10;
    moonLight.shadow.camera.far = 500;
    const shadowDist = 120;
    moonLight.shadow.camera.left = -shadowDist;
    moonLight.shadow.camera.right = shadowDist;
    moonLight.shadow.camera.top = shadowDist;
    moonLight.shadow.camera.bottom = -shadowDist;
    scene.add(moonLight);

    // 2. Camera & Renderer
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.05, 1000);
    const cameraController = new GameCamera(camera);
    cameraControllerRef.current = cameraController;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Generate Procedural Midnight Environment Map for PBR Car Reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();

    const envScene = new THREE.Scene();
    const envGeom = new THREE.SphereGeometry(200, 16, 16);
    const envMat = new THREE.MeshBasicMaterial({
      side: THREE.BackSide,
      color: 0x1e2c3d,
    });
    envScene.add(new THREE.Mesh(envGeom, envMat));

    // Studio softbox light cards in environment for gorgeous car curve reflections
    const stripMat = new THREE.MeshBasicMaterial({ color: 0x9ec5f7 });
    const strip1 = new THREE.Mesh(new THREE.PlaneGeometry(80, 20), stripMat);
    strip1.position.set(0, 60, -40);
    strip1.rotation.x = Math.PI / 3;
    envScene.add(strip1);

    const strip2 = new THREE.Mesh(new THREE.PlaneGeometry(80, 20), stripMat);
    strip2.position.set(0, 60, 40);
    strip2.rotation.x = -Math.PI / 3;
    envScene.add(strip2);

    const envMap = pmremGenerator.fromScene(envScene).texture;
    scene.environment = envMap;

    // Dedicated Chase-Cam Fill Light (illuminates car rear and spoiler in chase view)
    const rearFillLight = new THREE.DirectionalLight(0x6085a8, 2.2);
    rearFillLight.position.set(0, 25, 40);
    scene.add(rearFillLight);

    // 3. Postprocessing ("Peak Lightning" Bloom)
    const composer = new EffectComposer(renderer);
    const renderPass = new RenderPass(scene, camera);
    composer.addPass(renderPass);

    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.65, // bloom strength
      0.35, // bloom radius
      0.82  // bloom threshold
    );
    composer.addPass(bloomPass);

    const outputPass = new OutputPass();
    composer.addPass(outputPass);

    // 4. Racetrack Circuit
    const racetrack = createRacetrack();
    scene.add(racetrack.group);
    racetrackRef.current = racetrack;

    // 5. Vehicle Physics
    const physics = new VehiclePhysics();
    const startPose = racetrack.getStartPosition();
    physics.setPosition(startPose.position, startPose.rotationY);
    physicsRef.current = physics;

    // 6. Audio Engine
    const audioEngine = new AudioEngine();
    audioEngineRef.current = audioEngine;

    // 7. Visual FX & Lighting
    const tireSmoke = new TireSmokeEmitter(scene);
    let lightingSystem: LightingSystem | null = null;
    let calibratedCar: CalibratedCar | null = null;

    // Key input tracking
    const keys: Record<string, boolean> = {};
    const handleKeyDown = (e: KeyboardEvent) => {
      // Unlock audio on first user key interaction
      audioEngine.start();

      keys[e.key.toLowerCase()] = true;
      if (e.key === 'c' || e.key === 'C') {
        toggleCamera();
      } else if (e.key === 'm' || e.key === 'M') {
        toggleMute();
      } else if (e.key === 'r' || e.key === 'R') {
        resetCar();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keys[e.key.toLowerCase()] = false;
    };

    const handlePointerDown = () => {
      audioEngine.start();
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('pointerdown', handlePointerDown);

    (window as any).__SCENE__ = scene;
    (window as any).__CAMERA__ = camera;

    // 8. Load Porsche 992 GT3 R Model
    const loader = new GLTFLoader();
    loader.load(
      '/models/porsche-992-gt3-r.glb',
      (gltf) => {
        if (isDisposed) return;
        calibratedCar = calibratePorscheModel(gltf.scene);
        (window as any).__CAR__ = calibratedCar;
        scene.add(calibratedCar.root);

        // Attach lighting system with calibrated brake discs and taillight materials
        lightingSystem = new LightingSystem(
          calibratedCar.root,
          calibratedCar.brakeDiscs,
          calibratedCar.taillightMaterials
        );

        setLoadingProgress(null); // Fully loaded!
      },
      (progress) => {
        if (progress.total > 0) {
          const pct = Math.round((progress.loaded / progress.total) * 100);
          setLoadingProgress(pct);
        }
      },
      (error) => {
        console.error('Error loading Porsche GT3 R model:', error);
        // Fallback: create placeholder chassis so game remains playable
        const fallback = new THREE.Group();
        const placeholderMesh = new THREE.Mesh(
          new THREE.BoxGeometry(2.05, 0.8, 4.77),
          new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.9, roughness: 0.2 })
        );
        placeholderMesh.position.y = 0.5;
        fallback.add(placeholderMesh);
        scene.add(fallback);
        calibratedCar = {
          root: fallback,
          wheels: { fl: null, fr: null, rl: null, rr: null },
          brakeDiscs: [],
          bodyMeshes: [placeholderMesh],
        };
        lightingSystem = new LightingSystem(fallback, []);
        setLoadingProgress(null);
      }
    );

    // 9. Resize handler
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth || window.innerWidth;
      const newH = container.clientHeight || window.innerHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
      composer.setSize(newW, newH);
    };
    window.addEventListener('resize', handleResize);

    // 10. Main Game Loop
    let lastTime = performance.now();
    let wheelSpinAngle = 0;
    let accumulatedDriftScore = 0;
    let hudThrottleTimer = 0;

    const gameLoop = (time: number) => {
      if (isDisposed) return;
      animationFrameId = requestAnimationFrame(gameLoop);

      const delta = Math.min(0.05, (time - lastTime) / 1000);
      lastTime = time;

      // Extract player inputs
      const throttle = keys['w'] || keys['arrowup'] ? 1 : 0;
      const brake = keys['s'] || keys['arrowdown'] ? 1 : 0;
      let steer = 0;
      if (keys['a'] || keys['arrowleft']) steer -= 1;
      if (keys['d'] || keys['arrowright']) steer += 1;
      const handbrake = !!keys[' '];

      const inputs: VehicleInputs = { throttle, brake, steer, handbrake };

      // Track boundary & collision check
      const currentState = physics.getState();
      const bounds = racetrack.checkBounds(currentState.position);

      // Handle barrier collisions
      if (bounds.barrierCollision) {
        // Push slightly inward
        physics.setPosition(
          currentState.position.clone().addScaledVector(bounds.normalToCenter, 0.2),
          currentState.heading
        );
      }

      // Physics update
      physics.update(inputs, delta, bounds.surfaceGrip);
      const state = physics.getState();

      // Accumulate drift score
      if (state.isDrifting) {
        accumulatedDriftScore += Math.round(state.speedKmh * Math.abs(state.slipAngle) * delta * 15);
      }

      // Sync 3D Porsche representation
      if (calibratedCar) {
        const root = calibratedCar.root;
        root.position.set(
          state.position.x,
          state.position.y + PORSCHE_CONSTANTS.GROUND_OFFSET_Y,
          state.position.z
        );
        root.rotation.y = state.heading;

        // Dynamic suspension lean (chassis roll & pitch)
        const forwardSpeed = state.velocity.length() * (state.gear === -1 ? -1 : 1);
        const pitch = (inputs.throttle - inputs.brake) * 0.025;
        const roll = -state.steerAngle * 0.04 - (state.isDrifting ? state.slipAngle * 0.08 : 0);
        root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, pitch, delta * 10);
        root.rotation.z = THREE.MathUtils.lerp(root.rotation.z, roll, delta * 10);

        // Wheel animation
        wheelSpinAngle += (forwardSpeed / 0.34) * delta;

        // Animate front wheel steering
        if (calibratedCar.wheels.fl) {
          calibratedCar.wheels.fl.rotation.y = state.steerAngle;
          calibratedCar.wheels.fl.rotation.x = wheelSpinAngle;
        }
        if (calibratedCar.wheels.fr) {
          calibratedCar.wheels.fr.rotation.y = state.steerAngle;
          calibratedCar.wheels.fr.rotation.x = wheelSpinAngle;
        }
        if (calibratedCar.wheels.rl) {
          calibratedCar.wheels.rl.rotation.x = wheelSpinAngle;
        }
        if (calibratedCar.wheels.rr) {
          calibratedCar.wheels.rr.rotation.x = wheelSpinAngle;
        }
      }

      // Update Subsystems
      if (lightingSystem) {
        lightingSystem.update(state, delta);
      }
      tireSmoke.update(state, delta);
      cameraController.update(state, delta);
      audioEngine.update(state);

      // Throttled HUD update (30 FPS UI refresh for max render thread performance)
      hudThrottleTimer += delta;
      if (hudThrottleTimer >= 0.033) {
        hudThrottleTimer = 0;
        setHudData({
          speedKmh: state.speedKmh,
          rpm: state.rpm,
          gear: state.gear,
          isDrifting: state.isDrifting,
          driftScore: accumulatedDriftScore,
          brakeHeat: state.brakeHeat,
          cameraMode: cameraController.getMode(),
          isMuted: audioEngine.isMuted(),
        });
      }

      // Render with postprocessing bloom
      composer.render();
    };

    animationFrameId = requestAnimationFrame(gameLoop);

    // Cleanup
    return () => {
      isDisposed = true;
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', handleResize);

      starGeom.dispose();
      starMat.dispose();
      tireSmoke.dispose();
      if (lightingSystem) lightingSystem.dispose();
      audioEngine.stop();

      composer.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [toggleCamera, toggleMute, resetCar]);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black select-none">
      <div ref={containerRef} className="w-full h-full" />
      <RacingHud
        data={hudData}
        onToggleCamera={toggleCamera}
        onToggleMute={toggleMute}
        onResetCar={resetCar}
        loadingProgress={loadingProgress}
      />
    </div>
  );
};
