'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sphere, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Digital Ambiance brand colors
const COLORS = {
  purple: '#2516db',
  magenta: '#b638f6',
  orange: '#f76a0c',
};

// Elegant particle field
function ParticleField({ count = 1500 }) {
  const points = useRef<THREE.Points>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  const positions = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 30;
      positions[i3 + 1] = (Math.random() - 0.5) * 20;
      positions[i3 + 2] = (Math.random() - 0.5) * 20 - 5;
    }
    return positions;
  }, [count]);

  useFrame(({ mouse, clock }) => {
    if (points.current) {
      mouseRef.current.x += (mouse.x * 0.3 - mouseRef.current.x) * 0.02;
      mouseRef.current.y += (mouse.y * 0.3 - mouseRef.current.y) * 0.02;
      points.current.rotation.y = mouseRef.current.x * 0.5 + clock.elapsedTime * 0.015;
      points.current.rotation.x = mouseRef.current.y * 0.3;
    }
  });

  return (
    <Points ref={points} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color={COLORS.magenta}
        size={0.03}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.8}
      />
    </Points>
  );
}

// Secondary particles
function SecondaryParticles({ count = 800 }) {
  const points = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 40;
      positions[i3 + 1] = (Math.random() - 0.5) * 25;
      positions[i3 + 2] = (Math.random() - 0.5) * 15 - 10;
    }
    return positions;
  }, [count]);

  useFrame(({ clock }) => {
    if (points.current) {
      points.current.rotation.y = clock.elapsedTime * 0.01;
    }
  });

  return (
    <Points ref={points} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color={COLORS.purple}
        size={0.02}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.5}
      />
    </Points>
  );
}

// Light orbs
function LightOrbs() {
  const group = useRef<THREE.Group>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useFrame(({ mouse, clock }) => {
    mouseRef.current.x += (mouse.x - mouseRef.current.x) * 0.03;
    mouseRef.current.y += (mouse.y - mouseRef.current.y) * 0.03;

    if (group.current) {
      group.current.rotation.y = mouseRef.current.x * 0.3 + clock.elapsedTime * 0.05;
      group.current.rotation.x = mouseRef.current.y * 0.15;
    }
  });

  return (
    <group ref={group}>
      <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.4}>
        <Sphere args={[0.8, 64, 64]} position={[0, 0, 0]}>
          <meshStandardMaterial
            color={COLORS.purple}
            emissive={COLORS.purple}
            emissiveIntensity={2}
            toneMapped={false}
            transparent
            opacity={0.9}
          />
        </Sphere>
      </Float>

      <Float speed={1.8} rotationIntensity={0.5} floatIntensity={0.6}>
        <Sphere args={[0.25, 32, 32]} position={[2.5, 0.8, 0]}>
          <meshStandardMaterial
            color={COLORS.magenta}
            emissive={COLORS.magenta}
            emissiveIntensity={3}
            toneMapped={false}
          />
        </Sphere>
      </Float>

      <Float speed={1.5} rotationIntensity={0.6} floatIntensity={0.5}>
        <Sphere args={[0.15, 32, 32]} position={[-2, -0.5, 0.5]}>
          <meshStandardMaterial
            color={COLORS.orange}
            emissive={COLORS.orange}
            emissiveIntensity={2.5}
            toneMapped={false}
          />
        </Sphere>
      </Float>

      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.7}>
        <Sphere args={[0.12, 32, 32]} position={[1.5, -1.2, -0.5]}>
          <meshStandardMaterial
            color={COLORS.magenta}
            emissive={COLORS.magenta}
            emissiveIntensity={2}
            toneMapped={false}
          />
        </Sphere>
      </Float>

      <Float speed={1.3} rotationIntensity={0.5} floatIntensity={0.4}>
        <Sphere args={[0.18, 32, 32]} position={[-1.8, 1.2, 0.3]}>
          <meshStandardMaterial
            color={COLORS.purple}
            emissive={COLORS.purple}
            emissiveIntensity={2.5}
            toneMapped={false}
          />
        </Sphere>
      </Float>

      <Float speed={0.8} rotationIntensity={0.2} floatIntensity={0.3}>
        <Sphere args={[0.08, 16, 16]} position={[4, 2, -3]}>
          <meshStandardMaterial
            color={COLORS.orange}
            emissive={COLORS.orange}
            emissiveIntensity={2}
            toneMapped={false}
          />
        </Sphere>
      </Float>

      <Float speed={0.9} rotationIntensity={0.3} floatIntensity={0.2}>
        <Sphere args={[0.06, 16, 16]} position={[-3.5, -1.8, -2]}>
          <meshStandardMaterial
            color={COLORS.magenta}
            emissive={COLORS.magenta}
            emissiveIntensity={1.8}
            toneMapped={false}
          />
        </Sphere>
      </Float>

      {/* Orbital rings */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3, 0.005, 16, 100]} />
        <meshBasicMaterial color={COLORS.purple} transparent opacity={0.15} />
      </mesh>
      <mesh rotation={[Math.PI / 2.5, Math.PI / 6, 0]}>
        <torusGeometry args={[2.2, 0.003, 16, 100]} />
        <meshBasicMaterial color={COLORS.magenta} transparent opacity={0.1} />
      </mesh>
    </group>
  );
}

export default function OrbsScene() {
  const mainLight = useRef<THREE.PointLight>(null);

  useFrame(({ mouse }) => {
    if (mainLight.current) {
      const x = mouse.x * 4;
      const y = mouse.y * 3;
      mainLight.current.position.lerp(new THREE.Vector3(x, y, 6), 0.08);
    }
  });

  return (
    <group>
      <ambientLight intensity={0.05} />
      <pointLight
        ref={mainLight}
        position={[0, 0, 6]}
        intensity={15}
        color={COLORS.magenta}
        decay={2}
      />
      <pointLight position={[-8, 5, -5]} intensity={10} color={COLORS.purple} decay={2} />
      <pointLight position={[8, -3, -5]} intensity={8} color={COLORS.orange} decay={2} />
      <pointLight position={[0, -8, 0]} intensity={5} color={COLORS.purple} decay={2} />

      <ParticleField count={1500} />
      <SecondaryParticles count={800} />
      <LightOrbs />
    </group>
  );
}
