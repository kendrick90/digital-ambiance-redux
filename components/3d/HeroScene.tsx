'use client';

import { useState, useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import OrbsScene from './scenes/OrbsScene';
import WavesScene from './scenes/WavesScene';
import GridScene from './scenes/GridScene';
import * as THREE from 'three';

const scenes = [
  { component: OrbsScene, name: 'orbs' },
  { component: WavesScene, name: 'waves' },
  { component: GridScene, name: 'grid' },
];

// Fade transition wrapper
function SceneWrapper({
  children,
  isActive,
  isTransitioning
}: {
  children: React.ReactNode;
  isActive: boolean;
  isTransitioning: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const targetOpacity = isActive ? 1 : 0;

  useFrame(() => {
    if (groupRef.current) {
      // Traverse and update opacity of all materials
      groupRef.current.traverse((child) => {
        if ((child as THREE.Mesh).material) {
          const material = (child as THREE.Mesh).material as THREE.Material;
          if ('opacity' in material) {
            const mat = material as THREE.MeshBasicMaterial;
            mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetOpacity * (mat.userData.originalOpacity || 1), 0.05);
          }
        }
      });
    }
  });

  if (!isActive && !isTransitioning) return null;

  return (
    <group ref={groupRef} visible={isActive || isTransitioning}>
      {children}
    </group>
  );
}

export default function HeroScene() {
  const [currentScene, setCurrentScene] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [prevScene, setPrevScene] = useState<number | null>(null);

  // Auto-rotate scenes every 15 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setPrevScene(currentScene);

      setTimeout(() => {
        setCurrentScene((prev) => (prev + 1) % scenes.length);
        setTimeout(() => {
          setIsTransitioning(false);
          setPrevScene(null);
        }, 1500);
      }, 500);
    }, 15000);

    return () => clearInterval(interval);
  }, [currentScene]);

  return (
    <>
      <color attach="background" args={['#0a0a0c']} />
      <fog attach="fog" args={['#0a0a0c', 5, 30]} />

      {/* Render scenes */}
      {scenes.map((scene, index) => {
        const SceneComponent = scene.component;
        const isActive = index === currentScene;
        const wasActive = index === prevScene;

        return (
          <group
            key={scene.name}
            visible={isActive || wasActive}
          >
            <SceneComponent />
          </group>
        );
      })}

      {/* Post-processing */}
      <EffectComposer>
        <Bloom
          intensity={1}
          luminanceThreshold={0.2}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
        <Vignette eskil={false} offset={0.1} darkness={0.5} />
      </EffectComposer>
    </>
  );
}
