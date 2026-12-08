"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Center,
  ContactShadows,
  Environment,
  Grid,
  OrbitControls,
  Text,
  useGLTF,
} from "@react-three/drei";
import {
  DoubleSide,
  type Group,
  type Mesh,
  type MeshStandardMaterial,
} from "three";

// Public-domain (CC0) trophy model by CreativeTrio, via poly.pizza.
const MODEL_URL = "/models/trophy.glb";
const DISPLAY_SCALE = 8.2;
const MODEL_HEIGHT = 2.4;

function Trophy() {
  const group = useRef<Group>(null);
  const [interacting, setInteracting] = useState(false);
  const { scene } = useGLTF(MODEL_URL);

  useEffect(() => {
    scene.traverse((obj) => {
      if ((obj as Mesh).isMesh) {
        const mesh = obj as Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        const material = mesh.material as MeshStandardMaterial;
        if (material) material.side = DoubleSide;
      }
    });
  }, [scene]);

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
      {/* The mesh's own local origin already sits at its base, so only
          X/Z need recentering — `bottom` would re-anchor the TOP instead. */}
      <Center disableY>
        <primitive object={scene} scale={DISPLAY_SCALE} />
      </Center>
    </group>
  );
}

useGLTF.preload(MODEL_URL);

function ScaleMarker() {
  return (
    <group position={[1.3, 0, 0]}>
      <mesh position={[0, MODEL_HEIGHT / 2, 0]}>
        <boxGeometry args={[0.012, MODEL_HEIGHT, 0.012]} />
        <meshStandardMaterial color="#9a8a6a" />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.1, 0.012, 0.012]} />
        <meshStandardMaterial color="#9a8a6a" />
      </mesh>
      <mesh position={[0, MODEL_HEIGHT, 0]}>
        <boxGeometry args={[0.1, 0.012, 0.012]} />
        <meshStandardMaterial color="#9a8a6a" />
      </mesh>
      <Text
        position={[0.22, MODEL_HEIGHT / 2, 0]}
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
          <OrbitControls
            enablePan={false}
            target={[0, MODEL_HEIGHT / 2, 0]}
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
