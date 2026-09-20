'use client';

import React from 'react';
import dynamic from 'next/dynamic';

// Dynamic import with SSR disabled for Three.js WebGL canvas
const PorscheGameCanvas = dynamic(
  () => import('@/components/PorscheGameCanvas').then((mod) => mod.PorscheGameCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-screen bg-black flex flex-col items-center justify-center text-white font-mono text-xs tracking-widest">
        INITIALIZING PORSCHE MOTORSPORT VIRTUAL SIMULATOR...
      </div>
    ),
  }
);

export default function Home() {
  return (
    <main className="relative w-full h-screen overflow-hidden bg-black select-none">
      <PorscheGameCanvas />
    </main>
  );
}
