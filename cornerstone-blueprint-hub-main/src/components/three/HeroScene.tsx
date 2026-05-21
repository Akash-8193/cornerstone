import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Environment } from "@react-three/drei";
import { useRef, Suspense } from "react";
import type { Mesh, Group } from "three";

function GoldenTower({ position, height = 2, delay = 0 }: { position: [number, number, number]; height?: number; delay?: number }) {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.15 + delay;
    }
  });
  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.6}>
      <mesh ref={ref} position={position} castShadow>
        <boxGeometry args={[0.6, height, 0.6]} />
        <meshStandardMaterial
          color="#d4a449"
          metalness={0.9}
          roughness={0.15}
          emissive="#8c6520"
          emissiveIntensity={0.15}
        />
      </mesh>
    </Float>
  );
}

function FloatingOrb() {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.2;
      ref.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });
  return (
    <mesh ref={ref} position={[2.5, 0.5, -1]}>
      <icosahedronGeometry args={[0.9, 1]} />
      <MeshDistortMaterial
        color="#d4a449"
        metalness={1}
        roughness={0.1}
        distort={0.35}
        speed={1.5}
      />
    </mesh>
  );
}

function Skyline() {
  const group = useRef<Group>(null);
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.1;
    }
  });
  return (
    <group ref={group}>
      <GoldenTower position={[-2.5, 0, 0]} height={2.4} delay={0} />
      <GoldenTower position={[-1.4, -0.3, 0.3]} height={1.6} delay={1} />
      <GoldenTower position={[0, 0.2, -0.5]} height={2.8} delay={2} />
      <GoldenTower position={[1.2, -0.2, 0.2]} height={1.8} delay={3} />
      <FloatingOrb />
      {/* Ground reflection plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#f5f0e8" metalness={0.3} roughness={0.5} />
      </mesh>
    </group>
  );
}

export function HeroScene() {
  return (
    <div className="absolute inset-0 -z-0">
      <Canvas
        camera={{ position: [0, 0.5, 6], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.8} />
          <directionalLight position={[5, 5, 5]} intensity={2} color="#fff5e0" />
          <pointLight position={[-5, 2, 3]} intensity={1} color="#d4a449" />
          <Skyline />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
