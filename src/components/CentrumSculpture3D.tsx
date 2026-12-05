import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';

export type SculptureViewPreset = 'courtyard' | 'emblem' | 'colonnade';

interface CentrumSculpture3DProps {
  preset: SculptureViewPreset;
  scrollProgress: number;
  reducedMotion: boolean;
  onContextLost?: () => void;
}

const PRESET_VIEWS: Record<
  SculptureViewPreset,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  courtyard: { pos: [4.6, 2.35, 5.1], target: [0, 0.35, 0] },
  emblem: { pos: [0.35, 1.35, 3.85], target: [0, 0.65, 0] },
  colonnade: { pos: [-3.9, 1.05, 4.15], target: [0, 0.55, 0] },
};

const StudioEnvironment: React.FC = () => {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    const previousEnv = scene.environment;
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.72;

    return () => {
      scene.environment = previousEnv;
      envTarget.dispose();
      roomEnv.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  return null;
};

const CameraRig: React.FC<{
  preset: SculptureViewPreset;
  reducedMotion: boolean;
}> = ({ preset, reducedMotion }) => {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();
  const isTransitioning = useRef(false);
  const desiredPos = useRef(new THREE.Vector3(...PRESET_VIEWS[preset].pos));
  const desiredTarget = useRef(new THREE.Vector3(...PRESET_VIEWS[preset].target));

  useEffect(() => {
    const view = PRESET_VIEWS[preset];
    desiredPos.current.set(...view.pos);
    desiredTarget.current.set(...view.target);
    isTransitioning.current = true;

    if (reducedMotion) {
      camera.position.copy(desiredPos.current);
      if (controlsRef.current) {
        controlsRef.current.target.copy(desiredTarget.current);
        controlsRef.current.update();
      }
      isTransitioning.current = false;
    }
  }, [preset, camera, reducedMotion]);

  useFrame((_, delta) => {
    if (!isTransitioning.current || !controlsRef.current) return;
    const step = 1 - Math.exp(-delta * 4.2);
    camera.position.lerp(desiredPos.current, step);
    controlsRef.current.target.lerp(desiredTarget.current, step);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(desiredPos.current) < 0.025 &&
      controlsRef.current.target.distanceTo(desiredTarget.current) < 0.025
    ) {
      isTransitioning.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableZoom={false}
      enablePan={false}
      enableDamping
      dampingFactor={0.055}
      autoRotate={!reducedMotion}
      autoRotateSpeed={0.45}
      minPolarAngle={Math.PI * 0.18}
      maxPolarAngle={Math.PI * 0.48}
      onStart={() => {
        isTransitioning.current = false;
      }}
    />
  );
};

const ArchitecturalSculptureMesh: React.FC<{
  scrollProgress: number;
  reducedMotion: boolean;
}> = ({ scrollProgress, reducedMotion }) => {
  const rootRef = useRef<THREE.Group>(null);
  const ringsRef = useRef<THREE.Group>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const pointerSmooth = useRef({ x: 0, y: 0 });

  // Materials calibrated with explicit metallic/roughness separation (no flat solid surfaces)
  const materials = useMemo(() => {
    return {
      travertine: new THREE.MeshStandardMaterial({
        color: '#E5DACB',
        roughness: 0.78,
        metalness: 0.04,
      }),
      espressoStone: new THREE.MeshStandardMaterial({
        color: '#2A180D',
        roughness: 0.68,
        metalness: 0.08,
      }),
      waterBasin: new THREE.MeshPhysicalMaterial({
        color: '#170E08',
        roughness: 0.09,
        metalness: 0.06,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        reflectivity: 0.9,
      }),
      sandstoneColonnade: new THREE.MeshStandardMaterial({
        color: '#CBB8A2',
        roughness: 0.74,
        metalness: 0.05,
      }),
      teakBronzeRib: new THREE.MeshStandardMaterial({
        color: '#7B5438',
        roughness: 0.42,
        metalness: 0.45,
      }),
      champagneGold: new THREE.MeshStandardMaterial({
        color: '#D5B596',
        roughness: 0.22,
        metalness: 0.92,
      }),
      burnishedBronze: new THREE.MeshStandardMaterial({
        color: '#A5754A',
        roughness: 0.31,
        metalness: 0.84,
      }),
      amberCrystal: new THREE.MeshPhysicalMaterial({
        color: '#E7C59E',
        emissive: '#70421C',
        emissiveIntensity: 0.35,
        roughness: 0.14,
        metalness: 0.15,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
      }),
    };
  }, []);

  // Reusable architectural geometries disposed cleanly on unmount
  const geometries = useMemo(() => {
    const colonnadeAngles: number[] = [];
    const pillarCount = 18;
    for (let i = 0; i < pillarCount; i++) {
      // Leave a welcoming gallery aperture facing the front viewer
      const angle = (i / pillarCount) * Math.PI * 2;
      if (angle > 0.45 && angle < Math.PI * 2 - 0.45) {
        colonnadeAngles.push(angle);
      }
    }

    const fingerprintArcs = [
      { radius: 0.46, tube: 0.022, arc: Math.PI * 1.48, rotZ: 0.25, tiltX: 0.16, tiltY: 0.2 },
      { radius: 0.64, tube: 0.02, arc: Math.PI * 1.62, rotZ: 1.05, tiltX: -0.22, tiltY: -0.18 },
      { radius: 0.83, tube: 0.021, arc: Math.PI * 1.44, rotZ: 2.1, tiltX: 0.18, tiltY: 0.32 },
      { radius: 1.02, tube: 0.019, arc: Math.PI * 1.56, rotZ: 0.6, tiltX: -0.14, tiltY: -0.28 },
      { radius: 1.21, tube: 0.022, arc: Math.PI * 1.38, rotZ: 2.7, tiltX: 0.24, tiltY: 0.12 },
    ];

    return {
      outerBase: new THREE.CylinderGeometry(2.55, 2.7, 0.22, 64),
      middleStep: new THREE.CylinderGeometry(2.22, 2.34, 0.18, 64),
      inlayTrim: new THREE.TorusGeometry(2.24, 0.02, 16, 80),
      basinRim: new THREE.TorusGeometry(1.88, 0.055, 20, 72),
      waterDisc: new THREE.CircleGeometry(1.86, 64),
      centerPedestal: new THREE.CylinderGeometry(0.28, 0.36, 0.36, 32),
      pillarBox: new THREE.BoxGeometry(0.085, 1.58, 0.16),
      pillarAccent: new THREE.BoxGeometry(0.03, 1.44, 0.04),
      topCanopyArc: new THREE.TorusGeometry(2.02, 0.045, 16, 72, Math.PI * 1.42),
      coreSphere: new THREE.SphereGeometry(0.22, 32, 32),
      arcGeos: fingerprintArcs.map((cfg) => ({
        ...cfg,
        geo: new THREE.TorusGeometry(cfg.radius, cfg.tube, 20, 76, cfg.arc),
      })),
      colonnadeAngles,
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
      geometries.outerBase.dispose();
      geometries.middleStep.dispose();
      geometries.inlayTrim.dispose();
      geometries.basinRim.dispose();
      geometries.waterDisc.dispose();
      geometries.centerPedestal.dispose();
      geometries.pillarBox.dispose();
      geometries.pillarAccent.dispose();
      geometries.topCanopyArc.dispose();
      geometries.coreSphere.dispose();
      geometries.arcGeos.forEach((a) => a.geo.dispose());
    };
  }, [materials, geometries]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      if (reducedMotion) {
        rootRef.current.rotation.y = (scrollProgress - 0.5) * 0.25;
        rootRef.current.rotation.x = 0;
      } else {
        pointerSmooth.current.x = THREE.MathUtils.lerp(
          pointerSmooth.current.x,
          state.pointer.x * 0.14,
          1 - Math.exp(-delta * 4)
        );
        pointerSmooth.current.y = THREE.MathUtils.lerp(
          pointerSmooth.current.y,
          state.pointer.y * 0.08,
          1 - Math.exp(-delta * 4)
        );

        const targetRotY = (scrollProgress - 0.5) * 0.65 + pointerSmooth.current.x;
        const targetRotX = pointerSmooth.current.y;
        rootRef.current.rotation.y = THREE.MathUtils.lerp(
          rootRef.current.rotation.y,
          targetRotY,
          1 - Math.exp(-delta * 3.5)
        );
        rootRef.current.rotation.x = THREE.MathUtils.lerp(
          rootRef.current.rotation.x,
          targetRotX,
          1 - Math.exp(-delta * 3.5)
        );
      }
    }

    if (ringsRef.current && !reducedMotion) {
      ringsRef.current.children.forEach((child, index) => {
        const direction = index % 2 === 0 ? 1 : -1;
        child.rotation.z += delta * 0.08 * direction * (1 + index * 0.14);
        child.rotation.y = Math.sin(t * 0.42 + index * 0.9) * 0.22;
      });
    }

    if (innerCoreRef.current && !reducedMotion) {
      innerCoreRef.current.position.y = 0.78 + Math.sin(t * 1.15) * 0.045;
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.58, 0]}>
      {/* Stepped Travertine & Espresso Plinth */}
      <mesh
        geometry={geometries.outerBase}
        material={materials.espressoStone}
        position={[0, 0.11, 0]}
        receiveShadow
        castShadow
      />
      <mesh
        geometry={geometries.middleStep}
        material={materials.travertine}
        position={[0, 0.31, 0]}
        receiveShadow
        castShadow
      />
      <mesh
        geometry={geometries.inlayTrim}
        material={materials.champagneGold}
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0.4, 0]}
      />

      {/* Reflective Courtyard Water Basin */}
      <mesh
        geometry={geometries.basinRim}
        material={materials.burnishedBronze}
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0.42, 0]}
        castShadow
      />
      <mesh
        geometry={geometries.waterDisc}
        material={materials.waterBasin}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.405, 0]}
        receiveShadow
      />

      {/* Center Pedestal */}
      <mesh
        geometry={geometries.centerPedestal}
        material={materials.travertine}
        position={[0, 0.56, 0]}
        castShadow
        receiveShadow
      />

      {/* Architectural Colonnade Louvers (Inspired by Courtyard & Sandstone Facade) */}
      <group rotation={[0, Math.PI, 0]}>
        {geometries.colonnadeAngles.map((angle, idx) => {
          const radius = 2.02;
          const x = Math.sin(angle) * radius;
          const z = Math.cos(angle) * radius;
          return (
            <group
              key={idx}
              position={[x, 1.18, z]}
              rotation={[0, angle + 0.18, 0]}
            >
              <mesh
                geometry={geometries.pillarBox}
                material={materials.sandstoneColonnade}
                castShadow
                receiveShadow
              />
              <mesh
                geometry={geometries.pillarAccent}
                material={materials.teakBronzeRib}
                position={[0, 0, 0.095]}
                castShadow
              />
            </group>
          );
        })}

        {/* Upper Courtyard Sandstone Ring Arch */}
        <mesh
          geometry={geometries.topCanopyArc}
          material={materials.burnishedBronze}
          rotation={[Math.PI / 2, 0, 0.45]}
          position={[0, 1.98, 0]}
          castShadow
        />
      </group>

      {/* Kinetic Concentric Fingerprint Emblem Arcs */}
      <group ref={ringsRef} position={[0, 1.24, 0]}>
        {geometries.arcGeos.map((arc, index) => (
          <mesh
            key={index}
            geometry={arc.geo}
            material={index % 2 === 0 ? materials.champagneGold : materials.burnishedBronze}
            rotation={[arc.tiltX, arc.tiltY, arc.rotZ]}
            castShadow
          />
        ))}
      </group>

      {/* Luminous Warm Focal Core */}
      <mesh
        ref={innerCoreRef}
        geometry={geometries.coreSphere}
        material={materials.amberCrystal}
        position={[0, 0.78, 0]}
        castShadow
      />
    </group>
  );
};

export const CentrumSculpture3D: React.FC<CentrumSculpture3DProps> = ({
  preset,
  scrollProgress,
  reducedMotion,
  onContextLost,
}) => {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: PRESET_VIEWS.courtyard.pos, fov: 38, near: 0.1, far: 45 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.0,
      }}
      onCreated={({ gl }) => {
        const canvas = gl.domElement;
        canvas.addEventListener(
          'webglcontextlost',
          (event) => {
            event.preventDefault();
            onContextLost?.();
          },
          false
        );
      }}
    >
      <StudioEnvironment />

      {/* Three-Point Hospitality Lighting Rig */}
      <hemisphereLight args={['#DDE7F3', '#341F12', 0.55]} />
      <directionalLight
        position={[5.5, 7.5, 5.2]}
        intensity={2.1}
        color="#FFF3DF"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={22}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
        shadow-bias={-0.0002}
      />
      <directionalLight position={[-4.5, 3.8, -4.5]} intensity={1.15} color="#D9AE7E" />
      <pointLight position={[0, 1.25, 0]} intensity={1.25} distance={6} color="#FFE0B5" />

      <ArchitecturalSculptureMesh
        scrollProgress={scrollProgress}
        reducedMotion={reducedMotion}
      />

      <ContactShadows
        position={[0, -0.59, 0]}
        opacity={0.45}
        scale={7.5}
        blur={2.2}
        far={2.8}
        color="#1F1108"
      />

      <CameraRig preset={preset} reducedMotion={reducedMotion} />
    </Canvas>
  );
};

export default CentrumSculpture3D;
