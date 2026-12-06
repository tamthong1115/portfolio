import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { createMoonTexture } from '../../utils/minecraftTextures';

export function MinecraftSky() {
  const cloudsRef = useRef([]);

  // Procedural square moon texture
  const moonTexture = useMemo(() => createMoonTexture(), []);

  // Initial cloud positions and speeds
  const cloudsData = useMemo(
    () => [
      { x: -7, y: 3.8, z: -5.5, sx: 2.4, sz: 1.6, speed: 0.15 },
      { x: -1, y: 4.3, z: -4.8, sx: 3.2, sz: 1.8, speed: 0.18 },
      { x: 5, y: 3.6, z: -6.2, sx: 2.8, sz: 2.0, speed: 0.14 },
      { x: 10, y: 4.1, z: -5.0, sx: 2.2, sz: 1.4, speed: 0.2 },
    ],
    []
  );

  useFrame((_, delta) => {
    cloudsRef.current.forEach((cloudMesh, i) => {
      if (!cloudMesh) return;
      cloudMesh.position.x += delta * cloudsData[i].speed;
      // Seamless wrap-around
      if (cloudMesh.position.x > 12) {
        cloudMesh.position.x = -12;
      }
    });
  });

  return (
    <group>
      {/* ======================================================== */}
      {/* 1. MINECRAFT SQUARE NIGHT MOON                          */}
      {/* ======================================================== */}
      <group position={[3.8, 4.6, -7]}>
        {/* Flat Square Moon Mesh */}
        <mesh rotation={[0.1, -0.2, 0]}>
          <planeGeometry args={[1.5, 1.5]} />
          <meshBasicMaterial
            map={moonTexture}
            transparent
            toneMapped={false}
          />
        </mesh>

        {/* Soft Moon Ambient Glow */}
        <pointLight color="#cbd5e1" intensity={1.8} distance={15} decay={2} />
      </group>

      {/* ======================================================== */}
      {/* 2. DRIFTING BLOCKY VOXEL CLOUDS                         */}
      {/* ======================================================== */}
      <group>
        {cloudsData.map((c, i) => (
          <mesh
            key={i}
            ref={(el) => (cloudsRef.current[i] = el)}
            position={[c.x, c.y, c.z]}
          >
            <boxGeometry args={[c.sx, 0.2, c.sz]} />
            <meshBasicMaterial
              color="#e2e8f0"
              transparent
              opacity={0.32}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default MinecraftSky;
