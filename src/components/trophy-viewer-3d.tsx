"use client";

import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Grid,
  OrbitControls,
  Text,
} from "@react-three/drei";
import type { Group } from "three";

const GOLD = "#d4a24c";
const NAVY = "#1b2440";

function Trophy() {
  const group = useRef<Group>(null);
  const [interacting, setInteracting] = useState(false);

  useFrame((_, delta) => {
    if (!interacting && group.current) {
      group.current.rotation.y += delta * 0.25;
    }
  });

  return (
    <group
      ref={group}
      onPointerDown={() => setInteracting(true)}
      onPointerUp={() => setInteracting(false)}
      onPointerLeave={() => setInteracting(false)}
    >
      {/* Base */}
      <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.5, 0.24, 1]} />
        <meshStandardMaterial color={NAVY} roughness={0.35} metalness={0.2} />
      </mesh>

      {/* Riser disc */}
      <mesh position={[0, 0.28, 0]} castShadow>
        <cylinderGeometry args={[0.5, 0.55, 0.08, 32]} />
        <meshStandardMaterial color={GOLD} roughness={0.25} metalness={0.85} />
      </mesh>

      {/* Column */}
      <mesh position={[0, 0.85, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.14, 1.1, 24]} />
        <meshStandardMaterial color={GOLD} roughness={0.2} metalness={0.9} />
      </mesh>

      {/* Cup */}
      <mesh position={[0, 1.7, 0]} castShadow>
        <cylinderGeometry args={[0.55, 0.28, 0.9, 32, 1, true]} />
        <meshStandardMaterial
          color={GOLD}
          roughness={0.15}
          metalness={0.95}
          side={2}
        />
      </mesh>
      <mesh position={[0, 2.14, 0]} castShadow>
        <torusGeometry args={[0.55, 0.035, 16, 48]} />
        <meshStandardMaterial color={GOLD} roughness={0.15} metalness={0.95} />
      </mesh>

      {/* Handles */}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * 0.68, 1.85, 0]}
          rotation={[0, 0, Math.PI / 2]}
          castShadow
        >
          <torusGeometry args={[0.22, 0.04, 16, 32, Math.PI]} />
          <meshStandardMaterial color={GOLD} roughness={0.2} metalness={0.9} />
        </mesh>
      ))}

      {/* Finial */}
      <mesh position={[0, 2.35, 0]} castShadow>
        <sphereGeometry args={[0.1, 24, 24]} />
        <meshStandardMaterial color={GOLD} roughness={0.1} metalness={1} />
      </mesh>

      {/* Engraving plate */}
      <mesh position={[0, 0.12, 0.505]}>
        <planeGeometry args={[1.1, 0.14]} />
        <meshStandardMaterial color="#f4ecd8" roughness={0.6} metalness={0.1} />
      </mesh>
    </group>
  );
}

function ScaleMarker() {
  return (
    <group position={[1.3, 0, 0]}>
      <mesh position={[0, 1.2, 0]}>
        <boxGeometry args={[0.012, 2.4, 0.012]} />
        <meshStandardMaterial color="#9a8a6a" />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.1, 0.012, 0.012]} />
        <meshStandardMaterial color="#9a8a6a" />
      </mesh>
      <mesh position={[0, 2.4, 0]}>
        <boxGeometry args={[0.1, 0.012, 0.012]} />
        <meshStandardMaterial color="#9a8a6a" />
      </mesh>
      <Text
        position={[0.22, 1.2, 0]}
        rotation={[0, 0, -Math.PI / 2]}
        fontSize={0.16}
        color="#6b5d42"
        anchorX="center"
        anchorY="bottom"
      >
        24&Prime; tall (life-size)
      </Text>
    </group>
  );
}

export function TrophyViewer3D() {
  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-secondary/60 to-secondary/20">
      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{ position: [2.6, 1.8, 3.2], fov: 40 }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <directionalLight
            position={[3, 5, 2]}
            intensity={1.4}
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <Environment preset="studio" />
          <group position={[0, -0.4, 0]}>
            <Trophy />
            <ScaleMarker />
            <Grid
              args={[10, 10]}
              cellSize={0.25}
              cellThickness={0.5}
              sectionSize={1}
              sectionThickness={1}
              sectionColor="#c9b588"
              cellColor="#e4dac0"
              fadeDistance={8}
              position={[0, 0, 0]}
            />
            <ContactShadows
              position={[0, 0.001, 0]}
              opacity={0.45}
              scale={6}
              blur={2}
              far={2}
            />
          </group>
          <OrbitControls
            enablePan={false}
            minDistance={2.2}
            maxDistance={6}
            minPolarAngle={Math.PI / 6}
            maxPolarAngle={Math.PI / 2.1}
          />
        </Suspense>
      </Canvas>
      <p className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-background/80 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
        Drag to rotate &middot; scroll to zoom
      </p>
    </div>
  );
}
