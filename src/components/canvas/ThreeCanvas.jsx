import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerformanceMonitor, Sparkles, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { useWorkspace } from '../../hooks/useWorkspace';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import MinecraftDiorama from './MinecraftDiorama';
import Desk from './Desk';
import CameraRig from './CameraRig';

export function ThreeCanvas({ isHighTier, onDegrade, showDevControls }) {
  const {
    lampOn,
    currentTheme,
    interactWithObject,
    setHoveredObject,
    sceneMode,
    activeModal,
  } = useWorkspace();
  const prefersReducedMotion = useReducedMotion();

  const isMinecraftMode = sceneMode === 'minecraft';

  return (
    <Canvas
      frameloop="always"
      shadows={isHighTier ? 'percentage' : false}
      dpr={isHighTier ? [1, 1.5] : [1, 1]}
      style={{ touchAction: 'pan-y' }}
      gl={{
        antialias: isHighTier,
        powerPreference: isHighTier ? 'high-performance' : 'default',
        stencil: false,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
    >
      {/* Deep Minecraft night sky background & distance fog */}
      <color attach="background" args={['#0e0b26']} />
      <fog attach="fog" args={['#0e0b26', 10, 32]} />

      {/* Live performance monitor: downgrade tier if sustained FPS drops below 28-30 */}
      <PerformanceMonitor
        bounds={() => [28, 52]}
        onDecline={() => {
          if (onDegrade) onDegrade('decline');
        }}
        onFallback={() => {
          if (onDegrade) onDegrade('fallback');
        }}
      />

      {/* Ambient & fill lighting: balanced for deep Minecraft night sky */}
      <ambientLight intensity={isHighTier ? (lampOn ? 0.55 : 0.65) : 0.75} />
      <hemisphereLight
        args={['#3b3663', '#0e0b26', isHighTier ? 0.65 : 0.75]}
        position={[0, 6, 0]}
      />

      {/* Directional Sun/Moon light for Minecraft block shadows */}
      <directionalLight
        position={[4, 9, 3]}
        intensity={isHighTier ? 1.2 : 0.95}
        castShadow={isHighTier}
        shadow-mapSize={isHighTier ? [1024, 1024] : [512, 512]}
        shadow-bias={-0.0003}
      />

      {/* Primary 3D Workspace Scene */}
      {isMinecraftMode ? (
        <>
          <PerspectiveCamera makeDefault position={[0, 1.6, 4.4]} fov={45} />
          <OrbitControls
            makeDefault
            enabled={activeModal === 'none'}
            enableDamping
            dampingFactor={0.06}
            minDistance={2.2}
            maxDistance={7.5}
            maxPolarAngle={Math.PI / 2 + 0.05}
            minPolarAngle={0.2}
            target={[0, 0, 0]}
          />
          <Suspense fallback={null}>
            <MinecraftDiorama />
          </Suspense>
        </>
      ) : (
        <>
          {/* Scroll-driven Camera Rig with Additive Idle Motion & Mouse Parallax */}
          <CameraRig />

          {/* Warm lamp light - dynamically toggled for classic desk */}
          <pointLight
            castShadow={isHighTier && lampOn}
            position={[-1.2, 0.9, 0.4]}
            color="#ffb366"
            intensity={lampOn ? (isHighTier ? 14 : 12) : 0.25}
            distance={7}
            decay={2}
          />

          {/* Cool monitor glow synced with active CRT theme */}
          <pointLight
            position={[-0.05, 0.25, -0.05]}
            color={currentTheme.glow}
            intensity={isHighTier ? 6 : 5}
            distance={4}
            decay={2}
          />

          {lampOn && !prefersReducedMotion && (
            <Sparkles
              count={isHighTier ? 32 : 14}
              scale={[1.8, 1.8, 1.8]}
              position={[-0.8, 0.6, 0.2]}
              size={isHighTier ? 2.5 : 2.0}
              speed={0.35}
              opacity={isHighTier ? 0.65 : 0.45}
              color="#ffd499"
            />
          )}

          {/* Interactive 3D Hit Proxy: Desk Lamp */}
          <mesh
            position={[-1.2, 0.9, 0.4]}
            onClick={(e) => {
              e.stopPropagation();
              interactWithObject({
                id: 'lamp',
                label: 'Desk Lamp',
                action: lampOn ? 'Turn Off' : 'Turn On',
                icon: '💡',
              });
            }}
            onPointerOver={() => {
              document.body.style.cursor = 'pointer';
              setHoveredObject({
                id: 'lamp',
                label: 'Desk Lamp',
                action: lampOn ? 'Turn Off' : 'Turn On',
                icon: '💡',
              });
            }}
            onPointerOut={() => {
              document.body.style.cursor = 'auto';
              setHoveredObject(null);
            }}
          >
            <sphereGeometry args={[0.38, 16, 16]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>

          <Suspense fallback={null}>
            <Desk />
          </Suspense>
        </>
      )}

      {/* Dev-only OrbitControls for classic desk: strictly hidden unless DEV mode + #controls hash */}
      {import.meta.env.DEV && showDevControls && !isMinecraftMode && (
        <OrbitControls makeDefault enableDamping dampingFactor={0.05} />
      )}
    </Canvas>
  );
}

export default ThreeCanvas;
