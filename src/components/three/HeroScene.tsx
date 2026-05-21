import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Environment, ContactShadows } from "@react-three/drei";
import { useRef, Suspense } from "react";
import type { Mesh, Group } from "three";
import { MathUtils } from "three";

function GoldenTower({ position, height = 2, delay = 0 }: { position: [number, number, number]; height?: number; delay?: number }) {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.12 + delay;
    }
  });
  return (
    <Float speed={1.1} rotationIntensity={0.18} floatIntensity={0.55}>
      <mesh ref={ref} position={position} castShadow receiveShadow>
        <boxGeometry args={[0.6, height, 0.6]} />
        <meshStandardMaterial
          color="#d8ad53"
          metalness={0.92}
          roughness={0.18}
          emissive="#7a5a1c"
          emissiveIntensity={0.12}
        />
      </mesh>
    </Float>
  );
}

function FloatingOrb() {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.18;
      ref.current.rotation.y = state.clock.elapsedTime * 0.26;
    }
  });
  return (
    <mesh ref={ref} position={[2.6, 0.6, -1]}>
      <icosahedronGeometry args={[0.95, 1]} />
      <MeshDistortMaterial
        color="#d8ad53"
        metalness={1}
        roughness={0.08}
        distort={0.32}
        speed={1.3}
      />
    </mesh>
  );
}

function ParallaxRig() {
  const { camera, mouse } = useThree();
  useFrame(() => {
    // Subtle cinematic parallax — eases toward mouse position
    camera.position.x = MathUtils.lerp(camera.position.x, mouse.x * 0.6, 0.04);
    camera.position.y = MathUtils.lerp(camera.position.y, 0.5 + mouse.y * 0.3, 0.04);
    camera.lookAt(0, 0.2, 0);
  });
  return null;
}

function Skyline() {
  const group = useRef<Group>(null);
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.12) * 0.08;
    }
  });
  return (
    <group ref={group}>
      <GoldenTower position={[-2.5, 0, 0]} height={2.4} delay={0} />
      <GoldenTower position={[-1.4, -0.3, 0.3]} height={1.6} delay={1} />
      <GoldenTower position={[0, 0.2, -0.5]} height={2.8} delay={2} />
      <GoldenTower position={[1.2, -0.2, 0.2]} height={1.8} delay={3} />
      <FloatingOrb />
      <ContactShadows position={[0, -1.45, 0]} opacity={0.35} scale={14} blur={2.6} far={4} color="#3a2a10" />
    </group>
  );
}

export function HeroScene() {
  return (
    <div className="absolute inset-0 -z-0">
      <Canvas
        camera={{ position: [0, 0.5, 6], fov: 42 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.7} />
          <directionalLight position={[5, 6, 5]} intensity={2.1} color="#fff3d6" castShadow />
          <pointLight position={[-5, 2, 3]} intensity={1.1} color="#d4a449" />
          <ParallaxRig />
          <Skyline />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
