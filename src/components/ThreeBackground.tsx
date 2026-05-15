'use client';

import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Line, Sphere, Torus } from '@react-three/drei';
import * as THREE from 'three';

type Point = [number, number, number];

const NODE_POINTS: Point[] = [
  [-3.7, 1.6, -2.3],
  [-2.1, 2.4, -1.4],
  [-0.8, 0.7, -2.7],
  [0.8, 2.1, -1.9],
  [2.2, 0.8, -2.8],
  [3.6, 1.9, -1.7],
  [-3.1, -0.8, -2.1],
  [-1.4, -1.6, -1.2],
  [0.5, -0.7, -2.5],
  [2.8, -1.2, -1.8],
  [4.1, -0.2, -2.6],
];

const CONNECTIONS: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [0, 6],
  [2, 8],
  [3, 8],
  [4, 9],
  [5, 10],
  [6, 7],
  [7, 8],
  [8, 9],
  [9, 10],
];

const CORE_NODE_POINTS: Point[] = [
  [0, 0, 0],
  [-0.62, 0.42, 0.22],
  [0.58, 0.36, -0.18],
  [-0.46, -0.38, -0.28],
  [0.44, -0.44, 0.3],
  [0.06, 0.74, 0.18],
  [-0.08, -0.78, -0.12],
  [0.84, -0.02, 0.08],
  [-0.86, -0.04, -0.06],
];

const CORE_CONNECTIONS: Array<[number, number]> = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [1, 5],
  [2, 5],
  [3, 6],
  [4, 6],
  [1, 8],
  [2, 7],
  [3, 8],
  [4, 7],
  [5, 7],
  [6, 8],
];

function NeuralField() {
  return (
    <group position={[3.62, 0.1, -0.2]} rotation={[0.05, -0.2, 0.02]}>
      {CONNECTIONS.map(([from, to]) => (
        <Line
          key={`${from}-${to}`}
          points={[NODE_POINTS[from], NODE_POINTS[to]]}
          color="#0891b2"
          lineWidth={1}
          transparent
          opacity={0.18}
        />
      ))}
      {NODE_POINTS.map((point, index) => (
        <Float key={point.join('-')} speed={1.5 + index * 0.05} rotationIntensity={0.5} floatIntensity={0.45}>
          <Sphere args={[index % 3 === 0 ? 0.075 : 0.055, 20, 20]} position={point}>
            <meshStandardMaterial
              color={index % 2 === 0 ? '#7c3aed' : '#06b6d4'}
              emissive={index % 2 === 0 ? '#7c3aed' : '#06b6d4'}
              emissiveIntensity={0.7}
              roughness={0.35}
              metalness={0.15}
            />
          </Sphere>
        </Float>
      ))}
    </group>
  );
}

function CoreModel() {
  const group = useRef<THREE.Group>(null);
  const neuralCore = useRef<THREE.Group>(null);
  const ringOne = useRef<THREE.Mesh>(null);
  const ringTwo = useRef<THREE.Mesh>(null);
  const ringThree = useRef<THREE.Mesh>(null);

  const particles = useMemo(
    () =>
      Array.from({ length: 42 }, (_, index) => {
        const angle = index * 0.9;
        const radius = 1.58 + (index % 6) * 0.06;
        return {
          position: [
            Math.cos(angle) * radius,
            Math.sin(angle * 1.35) * 0.7,
            Math.sin(angle) * radius,
          ] as Point,
          scale: 0.016 + (index % 4) * 0.004,
        };
      }),
    [],
  );

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (group.current) {
      group.current.rotation.y = time * 0.08;
    }

    if (neuralCore.current) {
      neuralCore.current.rotation.y = -time * 0.14;
      neuralCore.current.rotation.z = Math.sin(time * 0.7) * 0.08;
    }

    if (ringOne.current) ringOne.current.rotation.z = time * 0.18;
    if (ringTwo.current) ringTwo.current.rotation.x = time * 0.16;
    if (ringThree.current) ringThree.current.rotation.y = time * 0.14;
  });

  return (
    <group ref={group} position={[3.36, 0.18, -0.4]} rotation={[0.05, -0.28, 0]}>
      <Float speed={1.8} rotationIntensity={0.35} floatIntensity={0.6}>
        <group ref={neuralCore}>
          <Sphere args={[1.06, 48, 48]}>
            <meshBasicMaterial color="#67e8f9" transparent opacity={0.055} depthWrite={false} />
          </Sphere>
          {CORE_CONNECTIONS.map(([from, to]) => (
            <Line
              key={`core-${from}-${to}`}
              points={[CORE_NODE_POINTS[from], CORE_NODE_POINTS[to]]}
              color={from % 2 === 0 ? '#22d3ee' : '#a78bfa'}
              lineWidth={2}
              transparent
              opacity={0.58}
            />
          ))}
          {CORE_NODE_POINTS.map((point, index) => (
            <Sphere key={`core-node-${index}`} args={[index === 0 ? 0.11 : 0.075, 24, 24]} position={point}>
              <meshStandardMaterial
                color={index === 0 ? '#f8fafc' : index % 2 === 0 ? '#22d3ee' : '#a78bfa'}
                emissive={index === 0 ? '#22d3ee' : index % 2 === 0 ? '#06b6d4' : '#7c3aed'}
                emissiveIntensity={index === 0 ? 1.3 : 0.9}
                roughness={0.2}
                metalness={0.25}
              />
            </Sphere>
          ))}
        </group>
        <Torus ref={ringOne} args={[1.42, 0.016, 16, 180]} rotation={[1.2, 0.2, 0.5]}>
          <meshStandardMaterial color="#22d3ee" emissive="#06b6d4" emissiveIntensity={0.9} roughness={0.18} metalness={0.34} />
        </Torus>
        <Torus ref={ringTwo} args={[1.5, 0.013, 16, 180]} rotation={[0.25, 1.15, 0.2]}>
          <meshStandardMaterial color="#a78bfa" emissive="#7c3aed" emissiveIntensity={0.55} roughness={0.24} metalness={0.26} transparent opacity={0.72} />
        </Torus>
        <Torus ref={ringThree} args={[1.62, 0.009, 16, 180]} rotation={[1.52, 0.45, 1.1]}>
          <meshStandardMaterial color="#34d399" emissive="#059669" emissiveIntensity={0.45} roughness={0.24} metalness={0.2} transparent opacity={0.52} />
        </Torus>
      </Float>

      {particles.map((particle, index) => (
        <Sphere key={index} args={[particle.scale, 10, 10]} position={particle.position}>
          <meshBasicMaterial color={index % 2 === 0 ? '#e11d8a' : '#059669'} transparent opacity={0.62} />
        </Sphere>
      ))}
    </group>
  );
}

export default function ThreeBackground() {
  return (
    <div className="canvas-container">
      <Canvas camera={{ position: [0, 0, 8.5], fov: 42 }} dpr={[1, 1.75]} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={1.25} />
        <directionalLight position={[4, 6, 6]} intensity={2.8} color="#ffffff" />
        <pointLight position={[4, 2, 4]} color="#7c3aed" intensity={7} distance={8} />
        <pointLight position={[-3, -2, 3]} color="#06b6d4" intensity={5} distance={9} />
        <pointLight position={[0, 4, 2]} color="#e11d8a" intensity={3.5} distance={8} />
        <NeuralField />
        <CoreModel />
      </Canvas>
    </div>
  );
}
