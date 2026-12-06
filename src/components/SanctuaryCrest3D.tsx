import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const CrestEnvironment: React.FC = () => {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    const prev = scene.environment;
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.85;

    return () => {
      scene.environment = prev;
      envTarget.dispose();
      roomEnv.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  return null;
};

const CrestMeshGroup: React.FC<{
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}> = ({ pointerRef }) => {
  const groupRef = useRef<THREE.Group>(null);
  const ringsRef = useRef<THREE.Group>(null);

  const materials = useMemo(() => {
    return {
      gold: new THREE.MeshStandardMaterial({
        color: '#D5B596',
        metalness: 0.9,
        roughness: 0.22,
      }),
      bronze: new THREE.MeshStandardMaterial({
        color: '#8D6642',
        metalness: 0.85,
        roughness: 0.34,
      }),
      obsidian: new THREE.MeshStandardMaterial({
        color: '#19130E',
        metalness: 0.25,
        roughness: 0.65,
      }),
      amber: new THREE.MeshPhysicalMaterial({
        color: '#E8C597',
        metalness: 0.15,
        roughness: 0.1,
        transmission: 0.28,
        clearcoat: 1,
        clearcoatRoughness: 0.12,
      }),
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      const targetRotY = pointerRef.current.x * 0.42 + t * 0.18;
      const targetRotX = -pointerRef.current.y * 0.24 + 0.18;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        1 - Math.exp(-dt * 4)
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        1 - Math.exp(-dt * 4)
      );
    }

    if (ringsRef.current) {
      ringsRef.current.children.forEach((child, idx) => {
        const dir = idx % 2 === 0 ? 1 : -1;
        child.rotation.z += dt * (0.14 + idx * 0.035) * dir;
      });
    }
  });

  const ringRadii = [1.05, 0.84, 0.64, 0.44];

  return (
    <group ref={groupRef} scale={0.95}>
      {/* Central Obsidian Seal Backing */}
      <mesh material={materials.obsidian} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.08]}>
        <cylinderGeometry args={[0.92, 0.92, 0.05, 48]} />
      </mesh>

      {/* Concentric Brushed Gold & Bronze Fingerprint Arcs */}
      <group ref={ringsRef}>
        {ringRadii.map((radius, idx) => (
          <mesh
            key={radius}
            material={idx % 2 === 0 ? materials.gold : materials.bronze}
            position={[0, 0, idx * 0.02]}
            rotation={[0, 0, idx * 0.7]}
          >
            <torusGeometry args={[radius, 0.022 - idx * 0.002, 18, 64, Math.PI * 1.52]} />
          </mesh>
        ))}
      </group>

      {/* Ambient Warm Crystal Core */}
      <mesh material={materials.amber} position={[0, 0, 0.1]}>
        <sphereGeometry args={[0.16, 32, 32]} />
      </mesh>
    </group>
  );
};

class CrestErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export const SanctuaryCrest3D: React.FC = () => {
  const [supported, setSupported] = useState(true);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (reduced || coarse) {
      setSupported(false);
      return;
    }

    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) setSupported(false);
    } catch {
      setSupported(false);
    }
  }, []);

  const fallbackEmblem = (
    <div className="w-full h-full flex items-center justify-center">
      <svg
        viewBox="0 0 120 120"
        aria-hidden="true"
        className="w-28 h-28 text-[#C49B66]/70"
        fill="none"
      >
        <circle cx="60" cy="60" r="46" stroke="currentColor" strokeWidth="1.2" strokeDasharray="210 70" />
        <circle cx="60" cy="60" r="34" stroke="currentColor" strokeWidth="1.1" strokeDasharray="160 55" />
        <circle cx="60" cy="60" r="22" stroke="currentColor" strokeWidth="1" strokeDasharray="100 40" />
        <circle cx="60" cy="60" r="6" fill="currentColor" />
      </svg>
    </div>
  );

  if (!supported) {
    return (
      <div className="w-40 h-40 sm:w-48 sm:h-48 border border-[#C49B66]/20 bg-[#14100C]/60 flex items-center justify-center">
        {fallbackEmblem}
      </div>
    );
  }

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerRef.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      }}
      onMouseLeave={() => {
        pointerRef.current.x = 0;
        pointerRef.current.y = 0;
      }}
      aria-label="Interactive brushed champagne architectural emblem"
      className="w-44 h-44 sm:w-52 sm:h-52 border border-[#C49B66]/20 bg-[#0F0C09]/70 backdrop-blur-xs overflow-hidden"
    >
      <CrestErrorBoundary fallback={fallbackEmblem}>
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 3.1], fov: 36 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener(
              'webglcontextlost',
              (event) => {
                event.preventDefault();
                setSupported(false);
              },
              false
            );
          }}
        >
          <CrestEnvironment />
          <ambientLight intensity={0.45} color="#FFE7C7" />
          <directionalLight position={[3, 4, 4]} intensity={1.8} color="#FFE5BF" />
          <pointLight position={[-3, -2, 2]} intensity={1.1} color="#C49B66" />
          <CrestMeshGroup pointerRef={pointerRef} />
        </Canvas>
      </CrestErrorBoundary>
    </div>
  );
};
