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

// Flowing wave mesh with shader
function WaveMesh() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uColorA: { value: new THREE.Color(COLORS.purple) },
    uColorB: { value: new THREE.Color(COLORS.magenta) },
  }), []);

  const vertexShader = `
    uniform float uTime;
    uniform vec2 uMouse;
    varying vec2 vUv;
    varying float vElevation;

    void main() {
      vUv = uv;
      vec3 pos = position;

      float wave1 = sin(pos.x * 2.0 + uTime * 0.5) * 0.3;
      float wave2 = sin(pos.x * 3.0 - uTime * 0.3) * 0.2;
      float wave3 = cos(pos.y * 2.5 + uTime * 0.4) * 0.15;
      float wave4 = sin((pos.x + pos.y) * 1.5 + uTime * 0.6) * 0.25;

      float dist = distance(pos.xy, uMouse * 5.0);
      float mouseWave = sin(dist * 2.0 - uTime * 2.0) * exp(-dist * 0.3) * 0.5;

      pos.z = wave1 + wave2 + wave3 + wave4 + mouseWave;
      vElevation = pos.z;

      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `;

  const fragmentShader = `
    uniform vec3 uColorA;
    uniform vec3 uColorB;
    uniform float uTime;
    varying vec2 vUv;
    varying float vElevation;

    void main() {
      float mixStrength = (vElevation + 1.0) * 0.5;
      mixStrength += sin(vUv.x * 10.0 + uTime * 0.5) * 0.1;

      vec3 color = mix(uColorA, uColorB, mixStrength);
      float glow = smoothstep(0.3, 0.8, vElevation) * 0.3;
      color += glow;

      float alpha = smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x);
      alpha *= smoothstep(0.0, 0.2, vUv.y) * smoothstep(1.0, 0.8, vUv.y);
      alpha *= 0.6;

      gl_FragColor = vec4(color, alpha);
    }
  `;

  useFrame(({ clock, mouse }) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = clock.elapsedTime;
      materialRef.current.uniforms.uMouse.value.lerp(
        new THREE.Vector2(mouse.x, mouse.y),
        0.05
      );
    }
  });

  return (
    <mesh rotation={[-Math.PI / 4, 0, 0]} position={[0, -1, -2]}>
      <planeGeometry args={[20, 12, 128, 128]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
}

// Animated wave lines
function WaveLines() {
  const linesRef = useRef<THREE.Group>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  const lineCount = 8;
  const pointsPerLine = 100;

  const lines = useMemo(() => {
    const result = [];
    for (let i = 0; i < lineCount; i++) {
      const points = [];
      for (let j = 0; j < pointsPerLine; j++) {
        const x = (j / pointsPerLine) * 20 - 10;
        const y = (i - lineCount / 2) * 0.8;
        points.push(new THREE.Vector3(x, y, 0));
      }
      result.push(points);
    }
    return result;
  }, []);

  useFrame(({ clock, mouse }) => {
    mouseRef.current.x += (mouse.x - mouseRef.current.x) * 0.05;
    mouseRef.current.y += (mouse.y - mouseRef.current.y) * 0.05;

    if (linesRef.current) {
      linesRef.current.children.forEach((line, lineIndex) => {
        const geometry = (line as THREE.Line).geometry as THREE.BufferGeometry;
        const positions = geometry.attributes.position.array as Float32Array;

        for (let i = 0; i < pointsPerLine; i++) {
          const x = (i / pointsPerLine) * 20 - 10;
          const baseY = (lineIndex - lineCount / 2) * 0.8;

          const wave1 = Math.sin(x * 0.5 + clock.elapsedTime * 0.8 + lineIndex * 0.5) * 0.3;
          const wave2 = Math.sin(x * 0.3 - clock.elapsedTime * 0.5 + lineIndex * 0.3) * 0.2;
          const wave3 = Math.cos(x * 0.8 + clock.elapsedTime * 0.3) * 0.15;

          const distToMouse = Math.abs(x - mouseRef.current.x * 10);
          const mouseInfluence = Math.exp(-distToMouse * 0.2) * mouseRef.current.y * 0.5;

          positions[i * 3 + 1] = baseY + wave1 + wave2 + wave3 + mouseInfluence;
          positions[i * 3 + 2] = Math.sin(x * 0.2 + clock.elapsedTime * 0.4) * 0.5;
        }

        geometry.attributes.position.needsUpdate = true;
      });
    }
  });

  return (
    <group ref={linesRef} position={[0, 0, 0]}>
      {lines.map((points, index) => (
        <line key={index}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[new Float32Array(points.flatMap(p => [p.x, p.y, p.z])), 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color={index % 2 === 0 ? COLORS.purple : COLORS.magenta}
            transparent
            opacity={0.4 - index * 0.03}
            linewidth={1}
          />
        </line>
      ))}
    </group>
  );
}

// Ambient particles
function AmbientParticles({ count = 500 }) {
  const points = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 15;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 5;
    }
    return positions;
  }, [count]);

  useFrame(({ clock }) => {
    if (points.current) {
      points.current.rotation.y = clock.elapsedTime * 0.02;
    }
  });

  return (
    <Points ref={points} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color={COLORS.magenta}
        size={0.02}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.4}
      />
    </Points>
  );
}

export default function WavesScene() {
  const mainLight = useRef<THREE.PointLight>(null);

  useFrame(({ mouse }) => {
    if (mainLight.current) {
      mainLight.current.position.lerp(
        new THREE.Vector3(mouse.x * 5, mouse.y * 3, 5),
        0.05
      );
    }
  });

  return (
    <group>
      <ambientLight intensity={0.1} />
      <pointLight
        ref={mainLight}
        position={[0, 0, 5]}
        intensity={10}
        color={COLORS.magenta}
        decay={2}
      />
      <pointLight position={[-10, 5, -5]} intensity={8} color={COLORS.purple} decay={2} />

      <WaveMesh />
      <WaveLines />
      <AmbientParticles count={400} />
    </group>
  );
}
