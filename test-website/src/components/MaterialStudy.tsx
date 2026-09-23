// src/components/MaterialStudy.tsx
import React, { useState, useRef, useEffect } from 'react';
import { MATERIAL_SPECS } from '../data/mockData';
import type { MaterialSpec } from '../types';
import { useStore } from '../context/StoreContext';
import { Crosshair, Zap } from 'lucide-react';

export const MaterialStudy: React.FC = () => {
  const [activeMaterial, setActiveMaterial] = useState<MaterialSpec>(MATERIAL_SPECS[0]);
  const { playMechanicalSound } = useStore();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.5 });
  const [isHovered, setIsHovered] = useState(false);
  const [showLoupe, setShowLoupe] = useState(false);

  // Surface light response shader / canvas rendering loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 500);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    const render = () => {
      animId = requestAnimationFrame(render);
      ctx.clearRect(0, 0, width, height);

      // Draw subtle specular grazing light spotlight tracking pointer
      const targetX = pointer.x * width;
      const targetY = pointer.y * height;

      const gradient = ctx.createRadialGradient(
        targetX,
        targetY,
        10,
        targetX,
        targetY,
        width * 0.45
      );

      // Specular highlight tone depending on material type
      if (activeMaterial.id === 'steel') {
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0.45)');
        gradient.addColorStop(0.3, 'rgba(200, 210, 230, 0.15)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else if (activeMaterial.id === 'leather') {
        gradient.addColorStop(0, 'rgba(230, 220, 205, 0.28)');
        gradient.addColorStop(0.4, 'rgba(100, 80, 60, 0.08)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        gradient.addColorStop(0, 'rgba(240, 240, 245, 0.22)');
        gradient.addColorStop(0.5, 'rgba(80, 80, 90, 0.05)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      }

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [pointer, activeMaterial]);

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    setPointer({ x, y });
  };

  const handleSelectMaterial = (mat: MaterialSpec) => {
    playMechanicalSound('click');
    setActiveMaterial(mat);
  };

  return (
    <section id="materials" className="relative bg-soot text-bone py-32 border-b border-hairline">
      <div className="max-w-[1880px] mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-hairline pb-8 mb-12 gap-6">
          <div>
            <div className="font-mono text-[11px] tracking-[0.25em] text-concrete mb-1">
              PHYSICAL METALLURGY & SUBSTRATE // 05
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-bone">
              MATERIAL STUDY
            </h2>
            <p className="font-serif italic text-concrete-light text-base sm:text-lg mt-2">
              Investigating tensile membranes, cold-rolled alloys, and brutalist aggregates.
            </p>
          </div>

          <div className="flex items-center space-x-3 font-mono text-[11px] text-concrete">
            <Crosshair size={14} className="text-bone animate-spin" />
            <span>GRAZING LIGHT SPECULAR SHADER: ACTIVE</span>
          </div>
        </div>

        {/* Material Selection Menu Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 mb-10 font-mono text-[11px] tracking-wider">
          {MATERIAL_SPECS.map((mat) => (
            <button
              key={mat.id}
              type="button"
              onClick={() => handleSelectMaterial(mat)}
              className={`p-4 border text-left transition-all cursor-pointer ${
                activeMaterial.id === mat.id
                  ? 'bg-bone text-soot border-bone font-medium'
                  : 'bg-[#121215] text-concrete border-hairline hover:border-bone/50 hover:text-bone'
              }`}
            >
              <div className="text-[10px] opacity-70 mb-1">{mat.number} //</div>
              <div className="font-bold text-xs truncate">{mat.name}</div>
            </button>
          ))}
        </div>

        {/* Main Interactive Stage: Visualizer on Left, Specs on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Interactive Surface Canvas & Magnifier */}
          <div className="lg:col-span-7 relative">
            <div
              ref={containerRef}
              onMouseMove={handlePointerMove}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="relative aspect-[4/3] w-full bg-iron border border-hairline overflow-hidden cursor-crosshair select-none"
            >
              {/* High-Resolution Macro Base Photography */}
              <img
                src={activeMaterial.image}
                alt={activeMaterial.name}
                className="w-full h-full object-cover grayscale contrast-125 brightness-90 transition-opacity duration-500"
              />

              {/* Dynamic Surface Specular Highlight Canvas */}
              <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full pointer-events-none mix-blend-screen"
              />

              {/* Real-time Magnification Loupe on Hover */}
              {isHovered && showLoupe && (
                <div
                  className="absolute w-44 h-44 rounded-full border-2 border-bone/80 shadow-2xl pointer-events-none overflow-hidden bg-soot"
                  style={{
                    left: `${pointer.x * 100}%`,
                    top: `${pointer.y * 100}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  <div
                    className="w-[300%] h-[300%] absolute"
                    style={{
                      backgroundImage: `url(${activeMaterial.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: `${pointer.x * 100}% ${pointer.y * 100}%`,
                      filter: 'grayscale(100%) contrast(150%) brightness(1.1)',
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full border border-bone" />
                  </div>
                  <div className="absolute bottom-2 inset-x-0 text-center font-mono text-[9px] text-bone bg-soot/80">
                    2.5X MACRO
                  </div>
                </div>
              )}

              {/* Calibration Watermarks */}
              <div className="absolute top-4 left-4 font-mono text-[10px] tracking-widest text-bone bg-soot/80 px-2.5 py-1 border border-hairline">
                SAMPLE: {activeMaterial.number} // {activeMaterial.name}
              </div>

              <div className="absolute bottom-4 left-4 font-mono text-[10px] text-concrete bg-soot/80 px-2.5 py-1 border border-hairline">
                POINTER COORD: [X: {(pointer.x * 100).toFixed(1)}%, Y: {(pointer.y * 100).toFixed(1)}%]
              </div>

              <button
                type="button"
                onClick={() => {
                  playMechanicalSound('click');
                  setShowLoupe(!showLoupe);
                }}
                className="absolute bottom-4 right-4 font-mono text-[10px] tracking-wider text-bone bg-soot/90 px-3 py-1.5 border border-hairline hover:bg-bone hover:text-soot transition-colors"
              >
                {showLoupe ? '[ DISABLE LOUPE ]' : '[ ACTIVATE 2.5X LOUPE ]'}
              </button>
            </div>

            <div className="flex justify-between items-center font-mono text-[10px] text-concrete pt-3">
              <span>MOVE POINTER ACROSS SURFACE TO RAKE GRAZING SPECULAR HIGHLIGHT</span>
              <span>SPECTRAL ANALYSIS: MONOCHROME</span>
            </div>
          </div>

          {/* Right Column: Physical Laboratory Specification Sheet */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="border border-hairline p-8 bg-[#121215]">
              <div className="flex items-center justify-between border-b border-hairline pb-4 mb-6">
                <div>
                  <div className="font-mono text-[10px] tracking-widest text-concrete">
                    TECHNICAL DATA SHEET
                  </div>
                  <h3 className="font-display font-bold text-2xl text-bone mt-1">
                    {activeMaterial.name}
                  </h3>
                </div>
                <div className="font-mono text-xs text-bone border border-hairline px-2.5 py-1">
                  REF-{activeMaterial.number}
                </div>
              </div>

              <div className="font-mono text-xs tracking-wider text-concrete mb-4">
                {activeMaterial.subtitle}
              </div>

              <p className="font-serif italic text-base text-bone/90 leading-relaxed mb-8">
                {activeMaterial.description}
              </p>

              {/* Metric Table */}
              <div className="space-y-3 font-mono text-xs border-t border-hairline pt-6">
                <div className="flex justify-between py-2 border-b border-hairline/40">
                  <span className="text-concrete">CALIPER / GAUGE:</span>
                  <span className="text-bone">{activeMaterial.gauge}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-hairline/40">
                  <span className="text-concrete">DENSITY METRIC:</span>
                  <span className="text-bone">{activeMaterial.density}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-hairline/40">
                  <span className="text-concrete">TENSILE CAPACITY:</span>
                  <span className="text-bone">{activeMaterial.tensile}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-hairline/40">
                  <span className="text-concrete">SURFACE FINISH:</span>
                  <span className="text-bone">{activeMaterial.finish}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-concrete">MICRO-STRUCTURAL REF:</span>
                  <span className="text-bone">{activeMaterial.macroZoom}</span>
                </div>
              </div>
            </div>

            {/* Architectural Relevance Note */}
            <div className="p-6 border border-hairline bg-soot-deep font-mono text-[11px] text-concrete flex items-start space-x-4">
              <Zap size={16} className="text-bone shrink-0 mt-0.5" />
              <div>
                <span className="text-bone block mb-1">LOAD PRINCIPLE:</span>
                Garment longevity is achieved by aligning structural seams precisely along the grain angle of maximum tensile tolerance.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
