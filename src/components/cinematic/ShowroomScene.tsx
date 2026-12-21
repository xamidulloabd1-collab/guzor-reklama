"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import { useTheme } from "@/components/theme/ThemeProvider";

/* ─── Kamera harakati ─── */
function CameraRig({ progress }: { progress: number }) {
  const { camera } = useThree();
  const current = useRef(new THREE.Vector3(0, 0.5, 5));

  useFrame((_, delta) => {
    const p = progress;
    const seg = Math.min(7, Math.floor(p * 8));
    const t = p * 8 - seg;

    const paths: Record<number, [number, number, number]> = {
      0: [0, 0.5, 5],
      1: [3.5, 1, 4.5],
      2: [0, 2.5, 4],
      3: [-3.5, 1, 4.5],
      4: [0, 0.5, 3.2],
      5: [3.5, 2, 4.5],
      6: [-3.5, 1.5, 4.5],
      7: [0, 1.2, 6],
    };

    const from = paths[seg];
    const to = paths[Math.min(seg + 1, 7)];

    const px = THREE.MathUtils.lerp(from[0], to[0], t);
    const py = THREE.MathUtils.lerp(from[1], to[1], t);
    const pz = THREE.MathUtils.lerp(from[2], to[2], t);

    const smooth = Math.min(1, delta * 5);
    current.current.lerp(new THREE.Vector3(px, py, pz), smooth);
    camera.position.copy(current.current);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

/* ─── SVG rasmli 3D panel (Html orqali) ─── */
function ImagePanel({
  image,
  position,
  rotation = [0, 0, 0],
}: {
  image: string;
  position: [number, number, number];
  rotation?: [number, number, number];
}) {
  return (
    <group position={position} rotation={rotation}>
      {/* Frame */}
      <mesh castShadow>
        <boxGeometry args={[3.5, 2.6, 0.12]} />
        <meshStandardMaterial color="#151515" metalness={0.8} roughness={0.25} />
      </mesh>
      {/* SVG rasm Html orqali */}
      <Html
        transform
        occlude
        distanceFactor={6}
        position={[0, 0, 0.07]}
        style={{
          width: "330px",
          height: "240px",
          pointerEvents: "none",
        }}
      >
        <img
          src={image}
          alt=""
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            borderRadius: "4px",
          }}
        />
      </Html>
    </group>
  );
}

/* ─── 3D harflar ─── */
function ChannelLetters({
  color = "#FF6B24",
  illuminated = true,
}: {
  color?: string;
  illuminated?: boolean;
}) {
  const letters = ["G", "U", "Z", "O", "R"];
  return (
    <group>
      {letters.map((_, i) => (
        <group key={i} position={[(i - 2) * 0.85, 0, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.65, 1.5, 0.3]} />
            <meshStandardMaterial
              color={color}
              metalness={0.75}
              roughness={0.2}
              emissive={color}
              emissiveIntensity={illuminated ? 1 : 0.15}
            />
          </mesh>
          <mesh position={[0, 0, -0.18]}>
            <boxGeometry args={[0.7, 1.55, 0.08]} />
            <meshStandardMaterial color="#151515" metalness={0.9} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.78, 0]}>
            <boxGeometry args={[0.65, 0.05, 0.32]} />
            <meshStandardMaterial
              color="#FFAA45"
              emissive="#FFAA45"
              emissiveIntensity={illuminated ? 2 : 0.2}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ─── Chapter-specific rasmlar ─── */
function ChapterImages({ images }: { images: [string, string] }) {
  return (
    <group>
      <ImagePanel image={images[0]} position={[-2.5, 0.5, 0]} rotation={[0, 0.25, 0]} />
      <ImagePanel image={images[1]} position={[2.5, 0.5, 0]} rotation={[0, -0.25, 0]} />
    </group>
  );
}

/* ─── Asosiy sahna ─── */
export function ShowroomScene({ progress }: { progress: number }) {
  const { theme } = useTheme();
  const seg = Math.min(7, Math.floor(progress * 8));
  const illuminated = progress > 0.15 && progress < 0.85;
  const bg = theme === "dark" ? "#0A0A0A" : "#F5F5F5";

  const chapterImages: Record<number, [string, string] | null> = {
    0: null,
    1: ["/images/projects/parda-bobo.svg", "/images/projects/juma-bobo.svg"],
    2: null,
    3: ["/images/projects/lego-metal.svg", "/images/projects/sabrina.svg"],
    4: ["/images/projects/sas-telefon.svg", "/images/projects/mira-gold.svg"],
    5: ["/images/projects/mubina-shoes.svg", "/images/projects/feruz-market.svg"],
    6: ["/images/projects/kitoblar-prezident.svg", "/images/projects/pearson-btec.svg"],
    7: null,
  };

  const currentImages = chapterImages[seg];

  return (
    <Canvas
      camera={{ position: [0, 0.5, 5], fov: 45 }}
      gl={{ antialias: true }}
      style={{ width: "100%", height: "100%" }}
    >
      <color attach="background" args={[bg]} />

      <ambientLight intensity={theme === "dark" ? 0.5 : 1} />
      <directionalLight position={[5, 5, 5]} intensity={2} />
      <pointLight position={[0, 0, 3]} color="#FF6B24" intensity={illuminated ? 3 : 1} distance={10} />
      <pointLight position={[3, 2, 3]} color="#FFAA45" intensity={1.8} />
      <pointLight position={[-3, -2, 2]} color="#FF6B24" intensity={1.2} />

      <Suspense fallback={null}>
        {seg === 0 && <ChannelLetters color="#FF6B24" illuminated />}
        {seg === 2 && <ChannelLetters color="#FFAA45" illuminated />}
        {seg === 7 && <ChannelLetters color="#FF6B24" illuminated />}

        {currentImages && <ChapterImages images={currentImages} />}
      </Suspense>

      <CameraRig progress={progress} />
    </Canvas>
  );
}
