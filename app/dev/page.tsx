'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import HeroScene from '@/components/3d/HeroScene';
import OrbsScene from '@/components/3d/scenes/OrbsScene';
import WavesScene from '@/components/3d/scenes/WavesScene';
import GridScene from '@/components/3d/scenes/GridScene';
import WavesBackground from '@/components/ui/WavesBackground';
import RibbonGenerator from '@/components/ui/RibbonGenerator';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import Link from 'next/link';

const scenes = [
  { component: OrbsScene, name: 'Orbs', description: 'Floating luminescent orbs with subtle animations', type: '3d' },
  { component: WavesScene, name: '3D Waves', description: 'Dynamic wave patterns with gradient colors', type: '3d' },
  { component: GridScene, name: 'Grid', description: 'Geometric grid with depth and perspective', type: '3d' },
];

const canvasBackgrounds = [
  { component: WavesBackground, name: 'Flowing Lines', description: 'Animated wavy lines inspired by Digital Ambiance branding', type: '2d' },
  { component: RibbonGenerator, name: 'Ribbon Generator', description: 'Generative ribbon art with sunset gradients and neon glow', type: '2d' },
];

function SceneCanvas({ SceneComponent }: { SceneComponent: React.ComponentType }) {
  return (
    <Canvas shadows camera={{ position: [0, 0, 10], fov: 45 }}>
      <Suspense fallback={null}>
        <color attach="background" args={['#0a0a0c']} />
        <fog attach="fog" args={['#0a0a0c', 5, 30]} />
        <SceneComponent />
        <EffectComposer>
          <Bloom
            intensity={1}
            luminanceThreshold={0.2}
            luminanceSmoothing={0.9}
            mipmapBlur
          />
          <Vignette eskil={false} offset={0.1} darkness={0.5} />
        </EffectComposer>
      </Suspense>
    </Canvas>
  );
}

export default function DevPage() {
  const [activeScene, setActiveScene] = useState<number | null>(null);
  const [active2DScene, setActive2DScene] = useState<number | null>(null);

  return (
    <main className="relative w-full min-h-screen bg-[#0a0a0c] text-white">
      {/* Full screen 3D scene view */}
      {activeScene !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50"
        >
          <SceneCanvas SceneComponent={scenes[activeScene].component} />
          <button
            onClick={() => setActiveScene(null)}
            className="absolute top-6 right-6 px-4 py-2 text-xs tracking-widest uppercase border border-white/20 rounded-full hover:bg-white/10 transition-colors"
          >
            Close
          </button>
          <div className="absolute bottom-6 left-6">
            <p className="text-2xl font-light">{scenes[activeScene].name}</p>
            <p className="text-sm text-gray-400">{scenes[activeScene].description}</p>
          </div>
        </motion.div>
      )}

      {/* Full screen 2D canvas view */}
      {active2DScene !== null && (() => {
        const Active2DComponent = canvasBackgrounds[active2DScene].component;
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0a0a0c]"
          >
            <Active2DComponent />
            <button
              onClick={() => setActive2DScene(null)}
              className="absolute top-6 right-6 z-10 px-4 py-2 text-xs tracking-widest uppercase border border-white/20 rounded-full hover:bg-white/10 transition-colors"
            >
              Close
            </button>
            <div className="absolute bottom-6 left-6 z-10">
              <p className="text-2xl font-light">{canvasBackgrounds[active2DScene].name}</p>
              <p className="text-sm text-gray-400">{canvasBackgrounds[active2DScene].description}</p>
            </div>
          </motion.div>
        );
      })()}

      {/* Header */}
      <div className="relative z-10 px-6 md:px-12 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-xl font-light tracking-wide text-white hover:text-[#b638f6] transition-colors">
            DIGITAL AMBIANCE
          </Link>
          <span className="text-xs tracking-[0.2em] uppercase text-[#b638f6]">Dev Playground</span>
        </div>
      </div>

      {/* Hero with rotating scenes */}
      <section className="relative h-[60vh] overflow-hidden">
        <div className="absolute inset-0">
          <Canvas shadows camera={{ position: [0, 0, 10], fov: 45 }}>
            <Suspense fallback={null}>
              <HeroScene />
            </Suspense>
          </Canvas>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-extralight tracking-tight mb-4"
            >
              3D Background<br />
              <span className="bg-gradient-to-r from-[#b638f6] to-[#2516db] bg-clip-text text-transparent">
                Playground
              </span>
            </motion.h1>
            <p className="text-gray-400 font-light">Auto-rotating every 15 seconds</p>
          </div>
        </div>
      </section>

      {/* 3D Scene Grid */}
      <section className="relative z-10 px-6 md:px-12 py-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-light tracking-wide mb-4">3D WebGL Scenes</h2>
          <p className="text-gray-500 text-sm mb-12">Three.js powered backgrounds with post-processing effects</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {scenes.map((scene, index) => (
              <motion.div
                key={scene.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative aspect-video rounded-xl overflow-hidden border border-white/10 hover:border-[#b638f6]/50 transition-colors cursor-pointer group"
                onClick={() => setActiveScene(index)}
              >
                <div className="absolute inset-0">
                  <SceneCanvas SceneComponent={scene.component} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform">
                  <h3 className="text-xl font-light mb-1">{scene.name}</h3>
                  <p className="text-sm text-gray-400">{scene.description}</p>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs tracking-widest uppercase px-3 py-1 border border-white/20 rounded-full">
                    Fullscreen
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2D Canvas Backgrounds */}
      <section className="relative z-10 px-6 md:px-12 py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-light tracking-wide mb-4">2D Canvas Animations</h2>
          <p className="text-gray-500 text-sm mb-12">Lightweight canvas-based backgrounds inspired by the DA brand</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {canvasBackgrounds.map((bg, index) => {
              const PreviewComponent = bg.component;
              return (
                <motion.div
                  key={bg.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative aspect-video rounded-xl overflow-hidden border border-white/10 hover:border-[#f76a0c]/50 transition-colors cursor-pointer group"
                  onClick={() => setActive2DScene(index)}
                >
                  <div className="absolute inset-0 bg-[#0a0a0c]">
                    <PreviewComponent showControls={false} />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform">
                    <h3 className="text-xl font-light mb-1">{bg.name}</h3>
                    <p className="text-sm text-gray-400">{bg.description}</p>
                  </div>
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-xs tracking-widest uppercase px-3 py-1 border border-white/20 rounded-full">
                      Fullscreen
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Back to Home */}
      <section className="relative z-10 px-6 md:px-12 py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-8 py-3 text-xs font-light tracking-[0.2em] uppercase text-white border border-white/20 rounded-full hover:bg-white/5 hover:border-[#b638f6]/50 transition-all duration-300"
          >
            Back to Main Site
          </Link>
        </div>
      </section>
    </main>
  );
}
