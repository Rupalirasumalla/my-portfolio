
"use client";

import { Canvas } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  ContactShadows,
  Environment,
  OrbitControls,
} from "@react-three/drei";

function Sculpture() {
  return (
    <Float speed={2} rotationIntensity={0.7} floatIntensity={1.5}>
      <mesh scale={1.15}>
        <torusKnotGeometry args={[0.85, 0.25, 180, 32, 2, 5]} />
        <MeshDistortMaterial
          color="#EDE3C8"
          metalness={0.85}
          roughness={0.18}
          distort={0.28}
          speed={2}
        />
      </mesh>
    </Float>
  );
}

export default function Scene() {
  return (
    <div className="h-[360px] w-full md:h-[550px]">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.8} />

        <spotLight
          position={[5, 6, 5]}
          intensity={90}
          color="#EDE3C8"
        />

        <pointLight
          position={[-5, -3, 2]}
          intensity={35}
          color="#5C1F2E"
        />

        <Sculpture />

        <ContactShadows
          position={[0, -1.8, 0]}
          opacity={0.4}
          scale={5}
          blur={2.5}
        />

        <Environment preset="studio" />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}
