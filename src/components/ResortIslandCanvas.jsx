"use client";

import React, { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";

// Custom Luxury Ocean Shader Material
const WaterShader = {
  uniforms: {
    uTime: { value: 0 },
    uColorWater: { value: new THREE.Color("#020813") },
    uColorGlow: { value: new THREE.Color("#d4af37") },
  },
  vertexShader: `
    uniform float uTime;
    varying vec2 vUv;
    varying float vElevation;
    
    void main() {
      vUv = uv;
      vec3 modelPosition = (modelMatrix * vec4(position, 1.0)).xyz;
      
      // Calculate dynamic waves using sine/cosine noise
      float elevation = sin(modelPosition.x * 0.4 + uTime * 0.8) * 
                        cos(modelPosition.z * 0.4 + uTime * 0.8) * 0.15;
      
      modelPosition.y += elevation;
      vElevation = elevation;
      
      vec4 viewPosition = viewMatrix * vec4(modelPosition, 1.0);
      vec4 projectedPosition = projectionMatrix * viewPosition;
      gl_Position = projectedPosition;
    }
  `,
  fragmentShader: `
    uniform vec3 uColorWater;
    uniform vec3 uColorGlow;
    varying vec2 vUv;
    varying float vElevation;
    
    void main() {
      // Create a luxury sunset ocean color blend
      float mixStrength = (vElevation + 0.15) / 0.3;
      vec3 color = mix(uColorWater, uColorGlow, mixStrength * 0.45);
      
      // Add subtle lighting reflection highlight
      color += vec3(pow(mixStrength, 5.0) * 0.2);
      
      gl_FragColor = vec4(color, 0.88);
    }
  `
};

function Ocean() {
  const meshRef = useRef();
  
  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    meshRef.current.material.uniforms.uTime.value = elapsed;
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
      <planeGeometry args={[60, 60, 128, 128]} />
      <shaderMaterial
        vertexShader={WaterShader.vertexShader}
        fragmentShader={WaterShader.fragmentShader}
        uniforms={WaterShader.uniforms}
        transparent={true}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

// Low-Poly Stylized Luxury Floating Island Resort
function FloatingIsland() {
  const groupRef = useRef();

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    // Subtle rotation and float bobbing
    groupRef.current.rotation.y = elapsed * 0.04;
    groupRef.current.position.y = Math.sin(elapsed * 0.8) * 0.08;
  });

  return (
    <group ref={groupRef} position={[0, -0.1, 0]}>
      {/* Island base (sand rock) */}
      <mesh receiveShadow castShadow position={[0, -0.4, 0]}>
        <cylinderGeometry args={[4, 5, 0.8, 8]} />
        <meshStandardMaterial color="#f0d5a6" roughness={0.8} flatShading />
      </mesh>

      {/* Luxury Bungalow Foundation (Dark wood deck) */}
      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[3, 0.1, 3]} />
        <meshStandardMaterial color="#211510" roughness={0.9} />
      </mesh>

      {/* Villa Glass Walls */}
      <mesh position={[0, 0.6, 0]}>
        <boxGeometry args={[2.2, 1, 2.2]} />
        <meshPhysicalMaterial 
          color="#aae5ff" 
          transmission={0.9} 
          opacity={1} 
          transparent 
          roughness={0.1} 
          metalness={0.1}
        />
      </mesh>

      {/* Roof (Golden-hued luxury thatch look) */}
      <mesh position={[0, 1.35, 0]}>
        <coneGeometry args={[2, 0.6, 4]} />
        <meshStandardMaterial color="#d4af37" roughness={0.7} flatShading />
      </mesh>

      {/* Small stylized palm trees */}
      <group position={[2.5, 0, 1.8]}>
        {/* Trunk */}
        <mesh position={[0, 0.5, 0]} rotation={[0.1, 0, -0.1]}>
          <cylinderGeometry args={[0.08, 0.14, 1.2, 6]} />
          <meshStandardMaterial color="#6e5042" roughness={0.9} />
        </mesh>
        {/* Leaves */}
        <mesh position={[-0.05, 1.1, 0.05]}>
          <dodecahedronGeometry args={[0.4, 0]} />
          <meshStandardMaterial color="#1a4d2e" roughness={0.6} flatShading />
        </mesh>
      </group>

      <group position={[-2.4, 0, -1.8]}>
        <mesh position={[0, 0.6, 0]} rotation={[-0.1, 0, 0.15]}>
          <cylinderGeometry args={[0.08, 0.14, 1.4, 6]} />
          <meshStandardMaterial color="#6e5042" roughness={0.9} />
        </mesh>
        <mesh position={[0.05, 1.3, -0.05]}>
          <dodecahedronGeometry args={[0.45, 0]} />
          <meshStandardMaterial color="#2d6a4f" roughness={0.6} flatShading />
        </mesh>
      </group>
    </group>
  );
}

// Camera controller bound to scroll (pulled back for majestic wide-angle perspective)
function ScrollCameraController({ scrollProgress }) {
  const { camera } = useThree();

  useFrame(() => {
    // Camera starts at high wide-angle view, rotating around the island in the distance
    const angle = scrollProgress * Math.PI * 1.2;
    const radius = 13 - scrollProgress * 2.5;
    camera.position.x = Math.sin(angle + 0.4) * radius;
    camera.position.z = Math.cos(angle + 0.4) * radius;
    camera.position.y = 3.2 - scrollProgress * 1.0;
    camera.lookAt(0, 0.1, 0);
  });

  return null;
}

export default function ResortIslandCanvas({ scrollProgress = 0 }) {
  return (
    <div className="w-full h-full">
      <Canvas
        shadows
        camera={{ position: [0, 3.2, 13], fov: 36 }}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={["transparent"]} />
        <ambientLight intensity={0.5} />
        
        {/* Cinematic Sunlight (warm gold tone) */}
        <directionalLight
          castShadow
          position={[5, 8, 5]}
          intensity={1.8}
          color="#ffebad"
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />

        {/* Ambient star particles for midnight aesthetic */}
        <Stars radius={100} depth={50} count={2000} factor={4} saturation={0.5} fade speed={1} />

        <Ocean />
        <FloatingIsland />

        <ScrollCameraController scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
