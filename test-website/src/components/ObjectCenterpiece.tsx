// src/components/ObjectCenterpiece.tsx
import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useStore } from '../context/StoreContext';
import { Eye, Sun, Layers, Maximize2, RotateCcw } from 'lucide-react';

type InspectionMode = 'silhouette' | 'grazing' | 'construction' | 'exploded';

export const ObjectCenterpiece: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const { playMechanicalSound } = useStore();
  const [activeMode, setActiveMode] = useState<InspectionMode>('grazing');
  const [rotationCoords, setRotationCoords] = useState({ x: 0, y: 0 });
  const [isInteracting, setIsInteracting] = useState(false);

  // References for Three.js state
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const groupRef = useRef<THREE.Group | null>(null);
  const platesRef = useRef<THREE.Mesh[]>([]);
  const jointsRef = useRef<THREE.Mesh[]>([]);
  const wiresRef = useRef<THREE.LineSegments[]>([]);
  const grazingLightRef = useRef<THREE.DirectionalLight | null>(null);
  const rimLightRef = useRef<THREE.DirectionalLight | null>(null);
  const ambientLightRef = useRef<THREE.AmbientLight | null>(null);

  // Inertial drag state
  const targetRotation = useRef({ x: 0.2, y: -0.4 });
  const currentRotation = useRef({ x: 0.2, y: -0.4 });
  const isDragging = useRef(false);
  const previousMouse = useRef({ x: 0, y: 0 });
  const pointerPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!mountRef.current) return;
    const container = mountRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. Scene & Renderer setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    rendererRef.current = renderer;
    container.appendChild(renderer.domElement);

    // 2. Master Sculptural Group
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);
    groupRef.current = masterGroup;

    // Materials: Architectural Full-Grain Leather & Cold Titanium
    const leatherMaterial = new THREE.MeshStandardMaterial({
      color: 0x111114,
      roughness: 0.72,
      metalness: 0.15,
      bumpScale: 0.05
    });

    const titaniumMaterial = new THREE.MeshStandardMaterial({
      color: 0x888a94,
      roughness: 0.28,
      metalness: 0.85
    });

    const wireframeMaterial = new THREE.LineBasicMaterial({
      color: 0xe6e4df,
      transparent: true,
      opacity: 0.15
    });

    const plates: THREE.Mesh[] = [];
    const joints: THREE.Mesh[] = [];
    const wires: THREE.LineSegments[] = [];

    // Construct the Sculptural Centerpiece: "THE LOAD OBJECT 01"
    // An architectural cantilevered leather torso & titanium hinge structure
    // Primary Cantilever Plate 1 (Upper Torso Shell)
    const shape1 = new THREE.BoxGeometry(2.4, 1.8, 0.22);
    const plate1 = new THREE.Mesh(shape1, leatherMaterial.clone());
    plate1.position.set(0, 0.6, 0);
    masterGroup.add(plate1);
    plates.push(plate1);

    const wire1 = new THREE.LineSegments(new THREE.EdgesGeometry(shape1), wireframeMaterial.clone());
    plate1.add(wire1);
    wires.push(wire1);

    // Cantilever Wing Left (Structural Shoulder Extender)
    const shapeLeft = new THREE.BoxGeometry(1.2, 0.65, 0.3);
    const plateLeft = new THREE.Mesh(shapeLeft, leatherMaterial.clone());
    plateLeft.position.set(-1.6, 1.1, 0.15);
    plateLeft.rotation.z = 0.18;
    masterGroup.add(plateLeft);
    plates.push(plateLeft);

    const wireLeft = new THREE.LineSegments(new THREE.EdgesGeometry(shapeLeft), wireframeMaterial.clone());
    plateLeft.add(wireLeft);
    wires.push(wireLeft);

    // Cantilever Wing Right (Structural Shoulder Extender)
    const shapeRight = new THREE.BoxGeometry(1.2, 0.65, 0.3);
    const plateRight = new THREE.Mesh(shapeRight, leatherMaterial.clone());
    plateRight.position.set(1.6, 1.1, 0.15);
    plateRight.rotation.z = -0.18;
    masterGroup.add(plateRight);
    plates.push(plateRight);

    const wireRight = new THREE.LineSegments(new THREE.EdgesGeometry(shapeRight), wireframeMaterial.clone());
    plateRight.add(wireRight);
    wires.push(wireRight);

    // Lower Lumbar Compression Shield
    const shapeLower = new THREE.BoxGeometry(1.9, 1.4, 0.2);
    const plateLower = new THREE.Mesh(shapeLower, leatherMaterial.clone());
    plateLower.position.set(0, -1.0, -0.1);
    masterGroup.add(plateLower);
    plates.push(plateLower);

    const wireLower = new THREE.LineSegments(new THREE.EdgesGeometry(shapeLower), wireframeMaterial.clone());
    plateLower.add(wireLower);
    wires.push(wireLower);

    // Titanium Central Spine & Load Bearing Pins
    const spineGeom = new THREE.CylinderGeometry(0.08, 0.08, 3.4, 24);
    const spine = new THREE.Mesh(spineGeom, titaniumMaterial);
    spine.position.set(0, 0, 0.18);
    masterGroup.add(spine);
    joints.push(spine);

    // Hinge Joint Clevis 1 (Shoulder Pivot Left)
    const clevisGeom = new THREE.CylinderGeometry(0.16, 0.16, 0.4, 16);
    const clevisLeft = new THREE.Mesh(clevisGeom, titaniumMaterial);
    clevisLeft.rotation.x = Math.PI / 2;
    clevisLeft.position.set(-1.0, 0.9, 0.2);
    masterGroup.add(clevisLeft);
    joints.push(clevisLeft);

    // Hinge Joint Clevis 2 (Shoulder Pivot Right)
    const clevisRight = new THREE.Mesh(clevisGeom, titaniumMaterial);
    clevisRight.rotation.x = Math.PI / 2;
    clevisRight.position.set(1.0, 0.9, 0.2);
    masterGroup.add(clevisRight);
    joints.push(clevisRight);

    // Center Load Metric Plate
    const badgeGeom = new THREE.BoxGeometry(0.7, 0.25, 0.06);
    const badge = new THREE.Mesh(badgeGeom, titaniumMaterial);
    badge.position.set(0, 0.2, 0.22);
    masterGroup.add(badge);
    joints.push(badge);

    platesRef.current = plates;
    jointsRef.current = joints;
    wiresRef.current = wires;

    // 3. Lighting Rig: Museum Exhibition Setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
    scene.add(ambientLight);
    ambientLightRef.current = ambientLight;

    // Razor-sharp grazing light from high top-left
    const grazingLight = new THREE.DirectionalLight(0xf5f3ee, 2.2);
    grazingLight.position.set(4, 5, 4);
    scene.add(grazingLight);
    grazingLightRef.current = grazingLight;

    // Cold rim light from behind for razor silhouette definition
    const rimLight = new THREE.DirectionalLight(0xc2c3cb, 1.8);
    rimLight.position.set(-5, -2, -4);
    scene.add(rimLight);
    rimLightRef.current = rimLight;

    // 4. Mouse / Touch interaction handlers with heavy physical inertia
    const onMouseDown = (e: MouseEvent) => {
      isDragging.current = true;
      setIsInteracting(true);
      previousMouse.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      // Calculate normalized coordinates for grazing light tracker
      const rect = container.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const normY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointerPos.current = { x: normX, y: normY };

      if (isDragging.current) {
        const deltaX = e.clientX - previousMouse.current.x;
        const deltaY = e.clientY - previousMouse.current.y;
        targetRotation.current.y += deltaX * 0.006;
        targetRotation.current.x += deltaY * 0.006;
        // Clamp vertical tilt to museum display range
        targetRotation.current.x = Math.max(-0.6, Math.min(0.6, targetRotation.current.x));
        previousMouse.current = { x: e.clientX, y: e.clientY };
      }
    };

    const onMouseUp = () => {
      isDragging.current = false;
      setIsInteracting(false);
    };

    // Touch support for mobile devices
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDragging.current = true;
        setIsInteracting(true);
        previousMouse.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (isDragging.current && e.touches.length === 1) {
        const deltaX = e.touches[0].clientX - previousMouse.current.x;
        const deltaY = e.touches[0].clientY - previousMouse.current.y;
        targetRotation.current.y += deltaX * 0.008;
        targetRotation.current.x += deltaY * 0.008;
        targetRotation.current.x = Math.max(-0.6, Math.min(0.6, targetRotation.current.x));
        previousMouse.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    const onTouchEnd = () => {
      isDragging.current = false;
      setIsInteracting(false);
    };

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    container.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);

    // Resize observer
    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };
    window.addEventListener('resize', handleResize);

    // 5. Animation Loop with Heavy Inertial Physics
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // Mass has inertia: slow, weighted damping (0.04 factor)
      currentRotation.current.x += (targetRotation.current.x - currentRotation.current.x) * 0.04;
      currentRotation.current.y += (targetRotation.current.y - currentRotation.current.y) * 0.04;

      if (masterGroup) {
        // Slow autonomous architectural drift when not dragging
        if (!isDragging.current) {
          targetRotation.current.y += 0.0008;
        }
        masterGroup.rotation.x = currentRotation.current.x;
        masterGroup.rotation.y = currentRotation.current.y;

        // Update technical telemetry state for HUD display
        setRotationCoords({
          x: Math.round(masterGroup.rotation.x * 57.2958),
          y: Math.round(masterGroup.rotation.y * 57.2958) % 360
        });
      }

      // Dynamic grazing light track in grazing mode
      if (grazingLightRef.current) {
        grazingLightRef.current.position.x = 4 + pointerPos.current.x * 3;
        grazingLightRef.current.position.y = 5 + pointerPos.current.y * 3;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      container.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // Update inspection modes (Silhouette, Grazing, Construction, Exploded)
  const setMode = (mode: InspectionMode) => {
    playMechanicalSound('click');
    setActiveMode(mode);

    if (!ambientLightRef.current || !grazingLightRef.current || !rimLightRef.current) return;

    if (mode === 'silhouette') {
      // Silhouette: high-contrast rim light, zero ambient
      ambientLightRef.current.intensity = 0.05;
      grazingLightRef.current.intensity = 0.4;
      rimLightRef.current.intensity = 4.5;
      wiresRef.current.forEach((w) => {
        (w.material as THREE.LineBasicMaterial).opacity = 0.04;
      });
      resetExplode(false);
    } else if (mode === 'grazing') {
      // Grazing light: rich surface raking light
      ambientLightRef.current.intensity = 0.4;
      grazingLightRef.current.intensity = 2.4;
      rimLightRef.current.intensity = 1.8;
      wiresRef.current.forEach((w) => {
        (w.material as THREE.LineBasicMaterial).opacity = 0.12;
      });
      resetExplode(false);
    } else if (mode === 'construction') {
      // Construction: bright wireframe stress lines
      ambientLightRef.current.intensity = 0.8;
      grazingLightRef.current.intensity = 1.2;
      rimLightRef.current.intensity = 1.5;
      wiresRef.current.forEach((w) => {
        (w.material as THREE.LineBasicMaterial).opacity = 0.85;
      });
      resetExplode(false);
    } else if (mode === 'exploded') {
      // Exploded: separate plates along normal axes
      ambientLightRef.current.intensity = 0.6;
      grazingLightRef.current.intensity = 2.0;
      rimLightRef.current.intensity = 2.0;
      wiresRef.current.forEach((w) => {
        (w.material as THREE.LineBasicMaterial).opacity = 0.4;
      });
      resetExplode(true);
    }
  };

  const resetExplode = (exploded: boolean) => {
    const plates = platesRef.current;
    if (plates.length < 4) return;

    if (exploded) {
      plates[0].position.set(0, 0.9, 0.4);
      plates[1].position.set(-2.2, 1.4, 0.5);
      plates[2].position.set(2.2, 1.4, 0.5);
      plates[3].position.set(0, -1.6, -0.5);
    } else {
      plates[0].position.set(0, 0.6, 0);
      plates[1].position.set(-1.6, 1.1, 0.15);
      plates[2].position.set(1.6, 1.1, 0.15);
      plates[3].position.set(0, -1.0, -0.1);
    }
  };

  const resetOrientation = () => {
    playMechanicalSound('snap');
    targetRotation.current = { x: 0.2, y: -0.4 };
  };

  return (
    <section
      id="the-object"
      className="relative min-h-screen bg-soot-deep text-bone py-24 px-6 sm:px-10 max-w-[1880px] mx-auto border-b border-hairline overflow-hidden flex flex-col justify-between"
    >
      {/* Museum Header Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-hairline pb-6 gap-4 z-10">
        <div>
          <div className="font-mono text-[11px] tracking-[0.25em] text-concrete mb-1">
            EXHIBITION PIECE // 02
          </div>
          <h2 className="font-display font-bold text-2xl sm:text-4xl tracking-wider text-bone">
            THE LOAD OBJECT 01
          </h2>
          <p className="font-serif italic text-concrete-light text-sm sm:text-base mt-1">
            Cantilevered Torso Shell & Machined Titanium Joint Assembly
          </p>
        </div>

        {/* Inspection Mode Toggles */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-wider">
          <button
            type="button"
            onClick={() => setMode('silhouette')}
            className={`px-3 py-1.5 border transition-all flex items-center space-x-2 ${
              activeMode === 'silhouette'
                ? 'bg-bone text-soot border-bone font-medium'
                : 'bg-[#121215] text-concrete border-hairline hover:border-bone/40'
            }`}
          >
            <Eye size={12} />
            <span>01 SILHOUETTE</span>
          </button>

          <button
            type="button"
            onClick={() => setMode('grazing')}
            className={`px-3 py-1.5 border transition-all flex items-center space-x-2 ${
              activeMode === 'grazing'
                ? 'bg-bone text-soot border-bone font-medium'
                : 'bg-[#121215] text-concrete border-hairline hover:border-bone/40'
            }`}
          >
            <Sun size={12} />
            <span>02 GRAZING LIGHT</span>
          </button>

          <button
            type="button"
            onClick={() => setMode('construction')}
            className={`px-3 py-1.5 border transition-all flex items-center space-x-2 ${
              activeMode === 'construction'
                ? 'bg-bone text-soot border-bone font-medium'
                : 'bg-[#121215] text-concrete border-hairline hover:border-bone/40'
            }`}
          >
            <Layers size={12} />
            <span>03 JOINTS</span>
          </button>

          <button
            type="button"
            onClick={() => setMode('exploded')}
            className={`px-3 py-1.5 border transition-all flex items-center space-x-2 ${
              activeMode === 'exploded'
                ? 'bg-bone text-soot border-bone font-medium'
                : 'bg-[#121215] text-concrete border-hairline hover:border-bone/40'
            }`}
          >
            <Maximize2 size={12} />
            <span>04 EXPLODED</span>
          </button>

          <button
            type="button"
            onClick={resetOrientation}
            aria-label="Reset 3D object rotation"
            className="p-1.5 bg-[#121215] text-concrete hover:text-bone border border-hairline hover:border-bone/40 transition-colors"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      {/* Centerpiece 3D Canvas Viewport */}
      <div className="relative w-full h-[580px] sm:h-[680px] my-6 flex items-center justify-center cursor-grab active:cursor-grabbing select-none">
        <div ref={mountRef} className="w-full h-full" />

        {/* Architectural Calibration Crosshairs */}
        <div className="absolute top-6 left-6 font-mono text-[10px] tracking-widest text-concrete pointer-events-none">
          <div>SCALE: 1:1 STATUARY</div>
          <div>SURFACE: 2.2MM OILED LEATHER</div>
          <div>JOINTS: CNC TITANIUM GRADE 5</div>
        </div>

        {/* Live Rotation & Physical Telemetry Overlay */}
        <div className="absolute bottom-6 left-6 font-mono text-[10px] tracking-widest text-concrete pointer-events-none space-y-1">
          <div className="flex items-center space-x-3">
            <span className="w-2 h-2 rounded-full bg-bone animate-ping" />
            <span className="text-bone">MASS: 1.84 KG</span>
          </div>
          <div>ORIENTATION: PITCH {rotationCoords.x}° / YAW {rotationCoords.y}°</div>
          <div>COMPRESSION RATING: 480 N</div>
        </div>

        {/* Pointer Drag Prompt */}
        <div
          className={`absolute bottom-6 right-6 font-mono text-[10px] tracking-widest text-concrete/80 border border-hairline px-3 py-1.5 bg-soot/80 backdrop-blur-sm transition-opacity duration-300 pointer-events-none ${
            isInteracting ? 'opacity-20' : 'opacity-100'
          }`}
        >
          [ DRAG TO ROTATE MONOLITH ]
        </div>
      </div>

      {/* Museum Plaque Spec Footer */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-6 border-t border-hairline font-mono text-[11px] text-concrete">
        <div>
          <span className="text-bone block mb-1">01 / STRUCTURAL THESIS</span>
          <p className="text-concrete leading-relaxed font-sans text-xs">
            Cantilevered torso box distributing garment weight directly to skeletal spine rather than muscular trapezius.
          </p>
        </div>
        <div>
          <span className="text-bone block mb-1">02 / MATERIAL COMPOSITION</span>
          <p className="text-concrete leading-relaxed font-sans text-xs">
            Vegetable-tanned French calfskin treated with dense wax saturation over bead-blasted aircraft titanium.
          </p>
        </div>
        <div>
          <span className="text-bone block mb-1">03 / FABRICATION TOLERANCE</span>
          <p className="text-concrete leading-relaxed font-sans text-xs">
            Continuous saddle-stitched margins holding ±0.15mm tension variance along 360° curvature.
          </p>
        </div>
        <div className="text-right flex flex-col justify-end">
          <span className="text-bone">ATELIER LITH DEPT. 04</span>
          <span className="text-concrete">ARCHIVE PIECE: OB-FW26-001</span>
        </div>
      </div>
    </section>
  );
};
