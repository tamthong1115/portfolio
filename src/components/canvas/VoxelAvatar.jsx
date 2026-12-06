import { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Sparkles, Html } from '@react-three/drei';
import { useWorkspace } from '../../hooks/useWorkspace';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { playVillagerSound, playXpOrbSound } from '../../utils/soundEffects';
import {
  createSteveFaceTexture,
  createSteveBodyTexture,
  createSteveSkinTexture,
  createPickaxeTexture,
} from '../../utils/minecraftTextures';

export function VoxelAvatar({ position = [-0.15, -0.05, 0.55], rotation = [0, 0.25, 0] }) {
  const groupRef = useRef(null);
  const headRef = useRef(null);
  const rightArmRef = useRef(null);
  const leftArmRef = useRef(null);

  const {
    soundEnabled,
    setHoveredObject,
    interactWithObject,
    openQuestModal,
    activeModal,
  } = useWorkspace();
  const prefersReducedMotion = useReducedMotion();

  const [jumpVelocity, setJumpVelocity] = useState(0);
  const [jumpY, setJumpY] = useState(0);
  const [showHearts, setShowHearts] = useState(false);

  // Procedural skin textures
  const textures = useMemo(() => {
    const face = createSteveFaceTexture();
    const body = createSteveBodyTexture();
    const skin = createSteveSkinTexture();
    const pickaxe = createPickaxeTexture();

    // Hair dark brown texture
    const hairCanvas = document.createElement('canvas');
    hairCanvas.width = 16;
    hairCanvas.height = 16;
    const hCtx = hairCanvas.getContext('2d');
    hCtx.fillStyle = '#3a2010';
    hCtx.fillRect(0, 0, 16, 16);
    hCtx.fillStyle = '#2d180b';
    hCtx.fillRect(2, 2, 4, 4);
    hCtx.fillRect(9, 8, 5, 4);
    const hair = new THREE.CanvasTexture(hairCanvas);
    hair.magFilter = THREE.NearestFilter;
    hair.minFilter = THREE.NearestFilter;

    // Pants dark blue texture
    const pantsCanvas = document.createElement('canvas');
    pantsCanvas.width = 16;
    pantsCanvas.height = 16;
    const pCtx = pantsCanvas.getContext('2d');
    pCtx.fillStyle = '#1e293b';
    pCtx.fillRect(0, 0, 16, 16);
    pCtx.fillStyle = '#0f172a';
    pCtx.fillRect(0, 12, 16, 4); // dark boots
    const pants = new THREE.CanvasTexture(pantsCanvas);
    pants.magFilter = THREE.NearestFilter;
    pants.minFilter = THREE.NearestFilter;

    return { face, body, skin, pickaxe, hair, pants };
  }, []);

  const materials = useMemo(() => {
    // Head: [right, left, top, bottom, front, back]
    const headMaterials = [
      new THREE.MeshStandardMaterial({ map: textures.hair, roughness: 0.8 }),
      new THREE.MeshStandardMaterial({ map: textures.hair, roughness: 0.8 }),
      new THREE.MeshStandardMaterial({ map: textures.hair, roughness: 0.8 }),
      new THREE.MeshStandardMaterial({ map: textures.skin, roughness: 0.8 }),
      new THREE.MeshStandardMaterial({ map: textures.face, roughness: 0.8 }),
      new THREE.MeshStandardMaterial({ map: textures.hair, roughness: 0.8 }),
    ];

    const bodyMaterial = new THREE.MeshStandardMaterial({
      map: textures.body,
      roughness: 0.75,
    });

    const armMaterial = new THREE.MeshStandardMaterial({
      map: textures.skin,
      roughness: 0.8,
    });

    const legMaterial = new THREE.MeshStandardMaterial({
      map: textures.pants,
      roughness: 0.85,
    });

    return { headMaterials, bodyMaterial, armMaterial, legMaterial };
  }, [textures]);

  const handleClick = (e) => {
    e.stopPropagation();
    if (soundEnabled) {
      playVillagerSound();
      setTimeout(playXpOrbSound, 160);
    }
    setJumpVelocity(0.12);
    setShowHearts(true);
    setTimeout(() => setShowHearts(false), 2400);

    openQuestModal();
    interactWithObject({
      id: 'avatar',
      label: 'Developer Thong (LVL 24)',
      action: 'Accept Quest / Hire Me',
      icon: '🧙‍♂️',
    });
  };

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    // 1. Jump Physics on Click
    if (jumpVelocity > 0 || jumpY > 0) {
      const nextY = Math.max(0, jumpY + jumpVelocity);
      const nextVel = jumpVelocity - delta * 0.45;
      setJumpY(nextY);
      setJumpVelocity(nextY === 0 ? 0 : nextVel);
    }

    // 2. Idle Breathing Sway
    if (!prefersReducedMotion && groupRef.current) {
      const idleSway = Math.sin(time * 1.8) * 0.015;
      groupRef.current.position.y = position[1] + jumpY + idleSway;

      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.x = Math.sin(time * 1.8) * 0.05;
        rightArmRef.current.rotation.x = -Math.sin(time * 1.8) * 0.05 + 0.3; // holding pickaxe forward
      }
    }

    // 3. Head Tracking Cursor Parallax
    if (headRef.current && !prefersReducedMotion) {
      const targetYaw = state.pointer.x * 0.55;
      const targetPitch = -state.pointer.y * 0.35;

      headRef.current.rotation.y = THREE.MathUtils.damp(
        headRef.current.rotation.y,
        targetYaw,
        9,
        delta
      );
      headRef.current.rotation.x = THREE.MathUtils.damp(
        headRef.current.rotation.x,
        targetPitch,
        9,
        delta
      );
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
      onClick={handleClick}
      onPointerOver={() => {
        document.body.style.cursor = 'pointer';
        setHoveredObject({
          id: 'avatar',
          label: 'Developer Thong (LVL 24)',
          action: 'Talk / Say Hello',
          icon: '🧙‍♂️',
        });
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
        setHoveredObject(null);
      }}
    >
      {/* 1. HEAD (8x8x8 px = 0.28m, centered on neck pivot) */}
      <group ref={headRef} position={[0, 0.44, 0]}>
        <mesh material={materials.headMaterials} castShadow receiveShadow>
          <boxGeometry args={[0.26, 0.26, 0.26]} />
        </mesh>
      </group>

      {/* 2. TORSO (8x12x4 px = 0.26m x 0.38m x 0.14m) */}
      <mesh
        position={[0, 0.16, 0]}
        material={materials.bodyMaterial}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.26, 0.34, 0.14]} />
      </mesh>

      {/* 3. LEFT ARM (4x12x4 px = 0.12m x 0.34m x 0.12m) */}
      <group ref={leftArmRef} position={[-0.19, 0.28, 0]}>
        <mesh
          position={[0, -0.13, 0]}
          material={materials.armMaterial}
          castShadow
        >
          <boxGeometry args={[0.11, 0.33, 0.12]} />
        </mesh>
      </group>

      {/* 4. RIGHT ARM (Holding Diamond Pickaxe) */}
      <group ref={rightArmRef} position={[0.19, 0.28, 0]}>
        <mesh
          position={[0, -0.13, 0]}
          material={materials.armMaterial}
          castShadow
        >
          <boxGeometry args={[0.11, 0.33, 0.12]} />
        </mesh>

        {/* Diamond Pickaxe in Hand */}
        <mesh position={[0.02, -0.22, 0.12]} rotation={[0.4, 0.2, -0.3]}>
          <planeGeometry args={[0.24, 0.24]} />
          <meshStandardMaterial
            map={textures.pickaxe}
            transparent
            alphaTest={0.5}
            side={THREE.DoubleSide}
            roughness={0.4}
            metalness={0.2}
          />
        </mesh>
      </group>

      {/* 5. LEGS (Sitting or Standing Base) */}
      <mesh
        position={[-0.07, -0.17, 0]}
        material={materials.legMaterial}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.12, 0.34, 0.13]} />
      </mesh>
      <mesh
        position={[0.07, -0.17, 0]}
        material={materials.legMaterial}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.12, 0.34, 0.13]} />
      </mesh>

      {/* Floating 3D Nametag */}
      <Html
        center
        distanceFactor={7}
        position={[0, 0.72, 0]}
        style={{ pointerEvents: activeModal === 'none' ? 'auto' : 'none' }}
      >
        <button
          type="button"
          onClick={handleClick}
          className="mc-nametag mc-nametag-gold"
          title="Click or press 8 to accept Quest (Hire Steve/Thong)"
        >
          <span>🧙‍♂️</span>
          <span>Steve / Thong (Quest)</span>
        </button>
      </Html>

      {/* 6. INTERACTIVE HEART & XP SPARKLES on Click */}
      {showHearts && (
        <Sparkles
          count={18}
          scale={[0.8, 0.9, 0.8]}
          position={[0, 0.65, 0]}
          size={3.5}
          speed={0.8}
          color="#ff4757" // Minecraft affection hearts
        />
      )}
    </group>
  );
}

export default VoxelAvatar;
