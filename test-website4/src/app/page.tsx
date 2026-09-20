"use client";

import React, { useState, useEffect } from "react";
import MorphCanvas, { MorphControlsState } from "@/components/MorphCanvas";
import NavigationEdge from "@/components/NavigationEdge";
import ReservationModal from "@/components/ReservationModal";
import DevelopmentHud from "@/components/DevelopmentHud";
import { ActiveChamber } from "@/lib/three/CameraSplineRail";

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeChamber, setActiveChamber] = useState<ActiveChamber>({
    index: 1,
    name: "ARRIVAL",
  });
  const [isReserveOpen, setIsReserveOpen] = useState(false);

  const [controlsState, setControlsState] = useState<MorphControlsState>({
    intensity: 0.85,
    temperature: 3200,
    beamAngle: 65,
    environment: "studio",
  });

  const handleControlsChange = (next: Partial<MorphControlsState>) => {
    setControlsState((prev) => ({ ...prev, ...next }));
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="relative bg-canvas text-bone selection:bg-bone selection:text-canvas min-h-screen">
      {/* 1. Cinematic Virtual Scroll Track (Guides Camera Spline Rail) */}
      <div className="h-[500vh] w-full pointer-events-none" aria-hidden="true" />

      {/* 2. Unified Spatial 3D Exhibition Universe (Volumetric Text, Monoliths, Sculpture, Bloom) */}
      <MorphCanvas
        scrollProgress={scrollProgress}
        controlsState={controlsState}
        onControlsChange={handleControlsChange}
        onChamberChange={setActiveChamber}
        onReserveClick={() => setIsReserveOpen(true)}
      />

      {/* 3. Minimal Spatial Navigation HUD */}
      <NavigationEdge
        activeChamber={activeChamber}
        controlsState={controlsState}
        onReserveClick={() => setIsReserveOpen(true)}
      />

      {/* 4. Spatial Numbered Allocation Modal */}
      <ReservationModal
        isOpen={isReserveOpen}
        onClose={() => setIsReserveOpen(false)}
      />

      {/* 5. Development Reward Loop HUD (Ctrl+Shift+R) */}
      <DevelopmentHud />
    </main>
  );
}
