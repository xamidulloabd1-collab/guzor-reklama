"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Center, Environment, ContactShadows } from "@react-three/drei";
import { Suspense, useMemo } from "react";

export interface LetterConfig {
  text: string;
  color: string;
  thickness: number;
  illuminated: boolean;
  size: number;
}

function LetterMesh({ config }: { config: LetterConfig }) {
  const chars = useMemo(() => config.text.split("").slice(0, 12), [config.text]);
  const totalWidth = chars.length * (config.size * 0.8);
  const offset = -totalWidth / 2;

  return (
    <group>
      {chars.map((_, idx) => (
        <mesh
          key={idx}
          position={[offset + idx * config.size * 0.8 + config.size * 0.4, 0, 0]}
          castShadow
        >
          <boxGeometry args={[config.size * 0.6, config.size, config.thickness]} />
          <meshStandardMaterial
            color={config.color}
            metalness={0.6}
            roughness={0.3}
            emissive={config.illuminated ? config.color : "#000000"}
            emissiveIntensity={config.illuminated ? 1.2 : 0}
          />
        </mesh>
      ))}
    </group>
  );
}

export function ChannelLetterScene({ config }: { config: LetterConfig }) {
  return (
    <Canvas shadows camera={{ position: [0, 1.5, 6], fov: 45 }}>
      <color attach="background" args={["#0A0A0A"]} />
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 8, 5]} intensity={1.5} castShadow />
      {config.illuminated && (
        <pointLight position={[0, 0, 2]} color={config.color} intensity={2.5} />
      )}
      <Suspense fallback={null}>
        <Center>
          <LetterMesh config={config} />
        </Center>
        <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={12} blur={2} />
        <Environment preset="studio" />
      </Suspense>
      <OrbitControls enablePan={false} minDistance={3} maxDistance={12} />
    </Canvas>
  );
}
