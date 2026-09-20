"use client";

import React, { useState, useEffect } from "react";
import MorphCanvas, { MorphControlsState } from "@/components/MorphCanvas";
import NavigationEdge from "@/components/NavigationEdge";
import ChapterArrival from "@/components/ChapterArrival";
import ChapterForm from "@/components/ChapterForm";
import ChapterLightEngine from "@/components/ChapterLightEngine";
import ChapterMaterial from "@/components/ChapterMaterial";
import ChapterSpace from "@/components/ChapterSpace";
import ChapterControl from "@/components/ChapterControl";
import ChapterFinale from "@/components/ChapterFinale";
import DevelopmentHud from "@/components/DevelopmentHud";

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);

  const [controlsState, setControlsState] = useState<MorphControlsState>({
    intensity: 0.85,
    temperature: 3200,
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

      // Map progress to active chapter index with distinct threshold windows
      if (progress < 0.14) {
        setCurrentChapterIndex(0); // Arrival
      } else if (progress < 0.32) {
        setCurrentChapterIndex(1); // Form
      } else if (progress < 0.50) {
        setCurrentChapterIndex(2); // Light Engine
      } else if (progress < 0.68) {
        setCurrentChapterIndex(3); // Material
      } else if (progress < 0.82) {
        setCurrentChapterIndex(4); // Space
      } else if (progress < 0.94) {
        setCurrentChapterIndex(5); // Control
      } else {
        setCurrentChapterIndex(6); // Finale
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToReserve = () => {
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: maxScroll, behavior: "smooth" });
  };

  return (
    <main className="relative bg-canvas text-bone selection:bg-bone selection:text-canvas">
      {/* 1. Virtual Scroll Track (700vh) driving cinematic journey */}
      <div className="h-[750vh] w-full pointer-events-none" aria-hidden="true" />

      {/* 2. Persistent Single 3D WebGL World */}
      <MorphCanvas
        scrollProgress={scrollProgress}
        controlsState={controlsState}
      />

      {/* 3. Minimal Navigation Edge UI */}
      <NavigationEdge
        currentChapterIndex={currentChapterIndex}
        onReserveClick={scrollToReserve}
      />

      {/* 4. Fixed Cinematic Editorial Stage */}
      <div className="fixed inset-0 pointer-events-none z-10 flex items-center justify-center overflow-hidden">
        <ChapterArrival isActive={currentChapterIndex === 0} />
        <ChapterForm isActive={currentChapterIndex === 1} />
        <ChapterLightEngine isActive={currentChapterIndex === 2} />
        <ChapterMaterial isActive={currentChapterIndex === 3} />
        <ChapterSpace
          isActive={currentChapterIndex === 4}
          currentEnv={controlsState.environment}
          onSelectEnv={(env) => handleControlsChange({ environment: env })}
        />
        <ChapterControl
          isActive={currentChapterIndex === 5}
          state={controlsState}
          onChange={handleControlsChange}
        />
        <ChapterFinale isActive={currentChapterIndex === 6} />
      </div>

      {/* 5. Development Reward Loop HUD */}
      <DevelopmentHud />
    </main>
  );
}
