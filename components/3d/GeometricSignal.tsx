"use client";

import React, { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Float } from "@react-three/drei";

export function GeometricSignal() {
  const meshRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const torusRef1 = useRef<THREE.Mesh>(null);
  const torusRef2 = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const { pointer } = useThree();

  // Create ambient crimson particle constellation
  const [particlePositions, particleColors, particleCount] = useMemo(() => {
    const count = 120;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const crimson = new THREE.Color("#FF1E44");
    const rose = new THREE.Color("#FB7185");

    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.4 + Math.random() * 0.9;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const mixed = Math.random() > 0.5 ? crimson : rose;
      colors[i * 3] = mixed.r;
      colors[i * 3 + 1] = mixed.g;
      colors[i * 3 + 2] = mixed.b;
    }
    return [positions, colors, count];
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Controlled reactive pointer parallax
    const targetX = pointer.x * 0.3;
    const targetY = pointer.y * 0.2;

    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      targetX + state.clock.getElapsedTime() * 0.12,
      0.05
    );
    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      -targetY + Math.sin(state.clock.getElapsedTime() * 0.18) * 0.05,
      0.05
    );

    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.22;
      coreRef.current.rotation.z += delta * 0.12;
    }

    if (wireRef.current) {
      wireRef.current.rotation.y += delta * 0.18;
      wireRef.current.rotation.x -= delta * 0.08;
    }

    if (torusRef1.current) {
      torusRef1.current.rotation.z += delta * 0.15;
      torusRef1.current.rotation.x += delta * 0.04;
    }
    if (torusRef2.current) {
      torusRef2.current.rotation.z -= delta * 0.12;
      torusRef2.current.rotation.y += delta * 0.06;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.04;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.15} floatIntensity={0.25}>
      <group ref={meshRef} position={[0, 0, 0]} scale={0.88}>
        
        {/* Obsidian Core */}
        <mesh ref={coreRef}>
          <octahedronGeometry args={[1.0, 2]} />
          <meshStandardMaterial
            color="#0E0C10"
            metalness={0.96}
            roughness={0.15}
            envMapIntensity={2.0}
          />
        </mesh>

        {/* Crimson Red Wireframe Cage */}
        <mesh ref={wireRef} scale={1.2}>
          <octahedronGeometry args={[1.0, 2]} />
          <meshStandardMaterial
            color="#FF1E44"
            emissive="#FF1E44"
            emissiveIntensity={0.65}
            wireframe
            wireframeLinewidth={1.5}
            transparent
            opacity={0.85}
          />
        </mesh>

        {/* Inner Crimson Torus Ring */}
        <mesh ref={torusRef1} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[1.6, 0.013, 16, 120]} />
          <meshStandardMaterial
            color="#FF1E44"
            emissive="#FF1E44"
            emissiveIntensity={0.95}
            transparent
            opacity={0.8}
          />
        </mesh>

        {/* Outer Rose Torus Ring */}
        <mesh ref={torusRef2} rotation={[-Math.PI / 3.5, Math.PI / 4, 0]}>
          <torusGeometry args={[1.85, 0.011, 16, 120]} />
          <meshStandardMaterial
            color="#FB7185"
            emissive="#FB7185"
            emissiveIntensity={0.8}
            transparent
            opacity={0.7}
          />
        </mesh>

        {/* Crimson Particle Constellation */}
        <points ref={particlesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[particlePositions, 3]}
            />
            <bufferAttribute
              attach="attributes-color"
              args={[particleColors, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.032}
            vertexColors
            transparent
            opacity={0.85}
            blending={THREE.AdditiveBlending}
            sizeAttenuation
          />
        </points>
      </group>
    </Float>
  );
}
