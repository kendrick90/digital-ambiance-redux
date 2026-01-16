'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const COLORS = {
  purple: '#2516db',
  magenta: '#b638f6',
  orange: '#f76a0c',
};

// Animated grid of points
function GridPoints() {
  const pointsRef = useRef<THREE.Points>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  const gridSize = 30;
  const spacing = 0.5;

  const { positions, originalPositions } = useMemo(() => {
    const positions = new Float32Array(gridSize * gridSize * 3);
    const originalPositions = new Float32Array(gridSize * gridSize * 3);

    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const index = (i * gridSize + j) * 3;
        const x = (i - gridSize / 2) * spacing;
        const y = (j - gridSize / 2) * spacing;

        positions[index] = x;
        positions[index + 1] = y;
        positions[index + 2] = 0;

        originalPositions[index] = x;
        originalPositions[index + 1] = y;
        originalPositions[index + 2] = 0;
      }
    }

    return { positions, originalPositions };
  }, []);

  useFrame(({ clock, mouse }) => {
    mouseRef.current.x += (mouse.x - mouseRef.current.x) * 0.1;
    mouseRef.current.y += (mouse.y - mouseRef.current.y) * 0.1;

    if (pointsRef.current) {
      const posArray = pointsRef.current.geometry.attributes.position.array as Float32Array;

      for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
          const index = (i * gridSize + j) * 3;
          const x = originalPositions[index];
          const y = originalPositions[index + 1];

          // Wave effect
          const wave = Math.sin(x * 0.5 + clock.elapsedTime) * Math.cos(y * 0.5 + clock.elapsedTime * 0.8) * 0.5;

          // Mouse ripple
          const mouseX = mouseRef.current.x * 8;
          const mouseY = mouseRef.current.y * 8;
          const dist = Math.sqrt((x - mouseX) ** 2 + (y - mouseY) ** 2);
          const ripple = Math.sin(dist * 2 - clock.elapsedTime * 4) * Math.exp(-dist * 0.3) * 0.8;

          posArray[index + 2] = wave + ripple;
        }
      }

      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <Points ref={pointsRef} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <PointMaterial
        transparent
        color={COLORS.magenta}
        size={0.08}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.8}
      />
    </Points>
  );
}

// Connecting lines
function GridLines() {
  const linesRef = useRef<THREE.Group>(null);

  const gridSize = 15;
  const spacing = 1;

  useFrame(({ clock, mouse }) => {
    if (linesRef.current) {
      linesRef.current.rotation.x = Math.sin(clock.elapsedTime * 0.2) * 0.1 + mouse.y * 0.2;
      linesRef.current.rotation.y = Math.cos(clock.elapsedTime * 0.15) * 0.1 + mouse.x * 0.2;
    }
  });

  const lines = useMemo(() => {
    const result = [];

    // Horizontal lines
    for (let i = 0; i < gridSize; i++) {
      const y = (i - gridSize / 2) * spacing;
      result.push({
        points: [
          new THREE.Vector3(-gridSize * spacing / 2, y, 0),
          new THREE.Vector3(gridSize * spacing / 2, y, 0),
        ],
        color: i % 2 === 0 ? COLORS.purple : COLORS.magenta,
        opacity: 0.15,
      });
    }

    // Vertical lines
    for (let i = 0; i < gridSize; i++) {
      const x = (i - gridSize / 2) * spacing;
      result.push({
        points: [
          new THREE.Vector3(x, -gridSize * spacing / 2, 0),
          new THREE.Vector3(x, gridSize * spacing / 2, 0),
        ],
        color: i % 2 === 0 ? COLORS.magenta : COLORS.purple,
        opacity: 0.1,
      });
    }

    return result;
  }, []);

  return (
    <group ref={linesRef} position={[0, 0, -3]}>
      {lines.map((line, index) => (
        <line key={index}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[new Float32Array(line.points.flatMap(p => [p.x, p.y, p.z])), 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial color={line.color} transparent opacity={line.opacity} />
        </line>
      ))}
    </group>
  );
}

// Floating accent particles
function AccentParticles({ count = 200 }) {
  const points = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return positions;
  }, [count]);

  useFrame(({ clock }) => {
    if (points.current) {
      points.current.rotation.z = clock.elapsedTime * 0.03;
    }
  });

  return (
    <Points ref={points} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color={COLORS.orange}
        size={0.04}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.6}
      />
    </Points>
  );
}

export default function GridScene() {
  const mainLight = useRef<THREE.PointLight>(null);

  useFrame(({ mouse }) => {
    if (mainLight.current) {
      mainLight.current.position.lerp(
        new THREE.Vector3(mouse.x * 6, mouse.y * 4, 8),
        0.05
      );
    }
  });

  return (
    <group>
      <ambientLight intensity={0.05} />
      <pointLight
        ref={mainLight}
        position={[0, 0, 8]}
        intensity={12}
        color={COLORS.magenta}
        decay={2}
      />
      <pointLight position={[-8, 8, -5]} intensity={8} color={COLORS.purple} decay={2} />
      <pointLight position={[8, -8, -5]} intensity={6} color={COLORS.orange} decay={2} />

      <GridPoints />
      <GridLines />
      <AccentParticles count={200} />
    </group>
  );
}
