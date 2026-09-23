import { ParticleCanvas } from './components/ParticleCanvas';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { GenerationLab } from './components/GenerationLab';
import { MultimodalMatrix } from './components/MultimodalMatrix';
import { BenchmarkSuite } from './components/BenchmarkSuite';
import { DeveloperStudio } from './components/DeveloperStudio';
import { EnterpriseCalculator } from './components/EnterpriseCalculator';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-[#030508] text-slate-100 relative selection:bg-cyan-500/20 selection:text-cyan-300">
      {/* Skip to Content for Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-cyan-400 text-black font-semibold rounded-lg shadow-lg focus:outline-none"
      >
        Skip to main content
      </a>

      {/* Ambient Neural Particle Canvas */}
      <ParticleCanvas />

      {/* Sticky Global Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main id="main-content" className="relative z-10">
        <Hero />
        <GenerationLab />
        <MultimodalMatrix />
        <BenchmarkSuite />
        <DeveloperStudio />
        <EnterpriseCalculator />
      </main>

      {/* Global Ecosystem Footer */}
      <Footer />
    </div>
  );
}

export default App;
