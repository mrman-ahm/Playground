import { useState, useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

type MaterialMode = 'monolith' | 'refractive' | 'wireframe'

function MonolithSculpture({ mode }: { mode: MaterialMode }) {
  const groupRef = useRef<THREE.Group>(null)

  // Procedural geometric slabs that shear and shift
  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.getElapsedTime()
    // Slow hypnotic breathing and subtle axial twisting
    groupRef.current.rotation.y = t * 0.12
    groupRef.current.children.forEach((child, idx) => {
      if (child instanceof THREE.Mesh) {
        child.rotation.z = Math.sin(t * 0.4 + idx * 0.8) * 0.08
        child.position.y = (idx - 2) * 0.75 + Math.sin(t * 0.6 + idx) * 0.05
      }
    })
  })

  // Slabs geometry
  const slabs = useMemo(() => [
    { size: [2.6, 0.45, 1.4] as [number, number, number], rot: 0 },
    { size: [2.1, 0.5, 1.8] as [number, number, number], rot: 0.2 },
    { size: [2.8, 0.4, 1.2] as [number, number, number], rot: -0.3 },
    { size: [1.8, 0.55, 1.6] as [number, number, number], rot: 0.4 },
    { size: [2.4, 0.45, 1.3] as [number, number, number], rot: -0.15 },
  ], [])

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {slabs.map((slab, i) => (
        <mesh key={i} rotation={[0, slab.rot, 0]} castShadow receiveShadow>
          <boxGeometry args={slab.size} />
          {mode === 'monolith' && (
            <meshStandardMaterial
              color="#1a1a1c"
              roughness={0.25}
              metalness={0.85}
              envMapIntensity={1.2}
            />
          )}
          {mode === 'refractive' && (
            <meshPhysicalMaterial
              color="#F3F1EC"
              transmission={0.92}
              opacity={1}
              transparent
              roughness={0.08}
              ior={1.6}
              thickness={1.5}
              specularIntensity={1}
              attenuationColor="#FF3815"
              attenuationDistance={1.2}
            />
          )}
          {mode === 'wireframe' && (
            <meshBasicMaterial
              color="#FF3815"
              wireframe
              wireframeLinewidth={2}
            />
          )}
        </mesh>
      ))}

      {/* Internal kinetic core beacon */}
      <mesh position={[0, 0, 0]}>
        <octahedronGeometry args={[0.45, 0]} />
        <meshBasicMaterial color="#FF3815" />
      </mesh>
    </group>
  )
}

export default function Installation() {
  const [mode, setMode] = useState<MaterialMode>('refractive')

  return (
    <section id="installation" className="relative w-full h-[90vh] min-h-[750px] bg-[#070708] border-b border-carbon-border overflow-hidden select-none">
      
      {/* 3D Canvas Viewport */}
      <div className="absolute inset-0 z-0 cursor-grab active:cursor-grabbing">
        <Canvas 
          camera={{ position: [0, 0.5, 5.2], fov: 42 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: false }}
        >
          <color attach="background" args={['#070708']} />
          <ambientLight intensity={0.6} />
          <directionalLight position={[6, 8, 5]} intensity={1.8} color="#ffffff" />
          <directionalLight position={[-6, -4, -4]} intensity={0.9} color="#FF3815" />
          <pointLight position={[0, 0, 0]} intensity={2.5} color="#FF3815" distance={4} />
          
          <MonolithSculpture mode={mode} />

          <OrbitControls 
            enableZoom={false}
            enablePan={false}
            maxPolarAngle={Math.PI / 1.7}
            minPolarAngle={Math.PI / 2.6}
            rotateSpeed={0.6}
            dampingFactor={0.05}
          />
        </Canvas>
      </div>

      {/* Blueprint Grid Lines */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-carbon-border/40"></div>
        <div className="absolute right-6 md:right-12 top-0 bottom-0 w-[1px] bg-carbon-border/40"></div>
        <div className="absolute top-20 left-0 right-0 h-[1px] bg-carbon-border/30"></div>
        <div className="absolute bottom-20 left-0 right-0 h-[1px] bg-carbon-border/30"></div>
      </div>

      {/* Top Header Information */}
      <div className="absolute top-8 left-6 md:left-12 right-6 md:right-12 z-20 flex flex-col sm:flex-row justify-between sm:items-start gap-4 pointer-events-none">
        <div>
          <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-vermilion font-bold mb-2">
            <span className="w-2 h-2 bg-vermilion"></span>
            <span>04 // Featured Spatial Work</span>
          </div>
          <h2 
            className="text-3xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-paper"
            style={{ fontVariationSettings: '"wdth" 115, "wght" 850' }}
          >
            THE MONOLITH VOID
          </h2>
          <p className="text-xs font-mono uppercase tracking-widest text-paper-muted mt-1">
            Site-Specific Commission // 22-Meter Turbine Shaft
          </p>
        </div>

        {/* Spatial specs */}
        <div className="hidden lg:flex flex-col gap-1 text-right text-[11px] font-mono text-paper-dim">
          <span>DIMENSIONS: 22.4M × 4.2M</span>
          <span>MATERIAL: TITANIUM ALLOY & BOROSILICATE</span>
          <span>AUDIO: 48-CHANNEL VOLUMETRIC DISPERSION</span>
        </div>
      </div>

      {/* Bottom Controls & Interaction Cues */}
      <div className="absolute bottom-8 left-6 md:left-12 right-6 md:right-12 z-20 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        
        {/* Material Mode Selector */}
        <div className="flex items-center gap-2 bg-carbon/90 backdrop-blur-md border border-carbon-border p-1.5 pointer-events-auto">
          <span className="text-[10px] font-mono uppercase tracking-wider text-paper-muted px-2 hidden sm:inline">
            Material State:
          </span>
          {(['refractive', 'monolith', 'wireframe'] as MaterialMode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider transition-all ${
                mode === m
                  ? 'bg-vermilion text-paper font-bold'
                  : 'text-paper-dim hover:text-paper hover:bg-carbon-surface'
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        {/* Interaction instruction */}
        <div className="text-xs font-mono uppercase tracking-widest text-paper-muted flex items-center gap-2 pointer-events-none">
          <span className="w-1.5 h-1.5 rounded-full bg-vermilion animate-pulse"></span>
          <span>[ Click & Drag to Orbit Spatial Geometry ]</span>
        </div>

      </div>
    </section>
  )
}
