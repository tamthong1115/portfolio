import { useRef, useMemo, useEffect, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Sparkles, Html } from '@react-three/drei';
import { useWorkspace } from '../../hooks/useWorkspace';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { createScreenCanvasTexture } from './screenTexture';
import VoxelAvatar from './VoxelAvatar';
import MinecraftSky from './MinecraftSky';
import { playXpOrbSound } from '../../utils/soundEffects';
import {
  createOakPlankTexture,
  createGrassTopTexture,
  createGrassSideTexture,
  createDirtTexture,
  createCraftingTableTopTexture,
  createCraftingTableSideTexture,
  createBookshelfTexture,
  createRedstoneLampTexture,
  createChestTexture,
  createStoneTexture,
  createCommandBlockTexture,
  createDiamondOreTexture,
  createRedstoneOreTexture,
  createFurnaceTexture,
} from '../../utils/minecraftTextures';

const B = 0.55; // Standard Minecraft voxel block size

export function MinecraftDiorama() {
  const groupRef = useRef(null);
  const chestLidRef = useRef(null);
  const screenMeshRef = useRef(null);
  const screenTextureManagerRef = useRef(null);
  const furnaceLightRef = useRef(null);

  const [isRedstoneGlowing, setIsRedstoneGlowing] = useState(false);
  const [diamondSparkle, setDiamondSparkle] = useState(false);

  const {
    lampOn,
    toggleLamp,
    currentTheme,
    interactWithObject,
    setHoveredObject,
    isChestOpen,
    soundEnabled,
    openChestModal,
    openBookModal,
    openFurnaceModal,
    openSignModal,
    openTerminal,
    activeModal,
  } = useWorkspace();

  const prefersReducedMotion = useReducedMotion();

  // Generate procedural 16x16 pixel textures once with NearestFilter
  const textures = useMemo(() => {
    const oak = createOakPlankTexture();
    const grassTop = createGrassTopTexture();
    const grassSide = createGrassSideTexture();
    const dirt = createDirtTexture();
    const craftTop = createCraftingTableTopTexture();
    const craftSide = createCraftingTableSideTexture();
    const book = createBookshelfTexture();
    const lampOff = createRedstoneLampTexture(false);
    const lampOnTex = createRedstoneLampTexture(true);
    const chestSide = createChestTexture('side');
    const chestFront = createChestTexture('front');
    const stone = createStoneTexture();
    const command = createCommandBlockTexture();
    const diamond = createDiamondOreTexture();
    const redstoneOff = createRedstoneOreTexture(false);
    const redstoneOn = createRedstoneOreTexture(true);
    const furnace = createFurnaceTexture(true);

    return {
      oak,
      grassTop,
      grassSide,
      dirt,
      craftTop,
      craftSide,
      book,
      lampOff,
      lampOn: lampOnTex,
      chestSide,
      chestFront,
      stone,
      command,
      diamond,
      redstoneOff,
      redstoneOn,
      furnace,
    };
  }, []);

  // Material sets
  const materials = useMemo(() => {
    // Grass block: [right, left, top, bottom, front, back]
    const grassMaterials = [
      new THREE.MeshStandardMaterial({ map: textures.grassSide, roughness: 0.9 }),
      new THREE.MeshStandardMaterial({ map: textures.grassSide, roughness: 0.9 }),
      new THREE.MeshStandardMaterial({ map: textures.grassTop, roughness: 0.8 }),
      new THREE.MeshStandardMaterial({ map: textures.dirt, roughness: 1.0 }),
      new THREE.MeshStandardMaterial({ map: textures.grassSide, roughness: 0.9 }),
      new THREE.MeshStandardMaterial({ map: textures.grassSide, roughness: 0.9 }),
    ];

    const dirtMaterial = new THREE.MeshStandardMaterial({
      map: textures.dirt,
      roughness: 1.0,
    });

    const stoneMaterial = new THREE.MeshStandardMaterial({
      map: textures.stone,
      roughness: 0.9,
    });

    const oakMaterial = new THREE.MeshStandardMaterial({
      map: textures.oak,
      roughness: 0.7,
    });

    // Crafting table: [right, left, top, bottom, front, back]
    const craftingMaterials = [
      new THREE.MeshStandardMaterial({ map: textures.craftSide, roughness: 0.8 }),
      new THREE.MeshStandardMaterial({ map: textures.craftSide, roughness: 0.8 }),
      new THREE.MeshStandardMaterial({ map: textures.craftTop, roughness: 0.7 }),
      new THREE.MeshStandardMaterial({ map: textures.oak, roughness: 0.8 }),
      new THREE.MeshStandardMaterial({ map: textures.craftSide, roughness: 0.8 }),
      new THREE.MeshStandardMaterial({ map: textures.craftSide, roughness: 0.8 }),
    ];

    // Bookshelf: [right, left, top, bottom, front, back]
    const bookshelfMaterials = [
      new THREE.MeshStandardMaterial({ map: textures.book, roughness: 0.8 }),
      new THREE.MeshStandardMaterial({ map: textures.book, roughness: 0.8 }),
      new THREE.MeshStandardMaterial({ map: textures.oak, roughness: 0.8 }),
      new THREE.MeshStandardMaterial({ map: textures.oak, roughness: 0.8 }),
      new THREE.MeshStandardMaterial({ map: textures.book, roughness: 0.8 }),
      new THREE.MeshStandardMaterial({ map: textures.book, roughness: 0.8 }),
    ];

    const commandMaterial = new THREE.MeshStandardMaterial({
      map: textures.command,
      roughness: 0.6,
      emissive: new THREE.Color('#3a1836'),
      emissiveIntensity: 0.4,
    });

    const diamondMaterial = new THREE.MeshStandardMaterial({
      map: textures.diamond,
      roughness: 0.75,
      emissive: new THREE.Color('#1c9ca3'),
      emissiveIntensity: 0.35,
    });

    const redstoneMaterial = new THREE.MeshStandardMaterial({
      map: isRedstoneGlowing ? textures.redstoneOn : textures.redstoneOff,
      roughness: 0.8,
      emissive: isRedstoneGlowing ? new THREE.Color('#ff2200') : new THREE.Color('#330000'),
      emissiveIntensity: isRedstoneGlowing ? 0.95 : 0.15,
    });

    // Furnace: [right, left, top, bottom, front, back]
    const furnaceMaterials = [
      stoneMaterial,
      stoneMaterial,
      stoneMaterial,
      stoneMaterial,
      new THREE.MeshStandardMaterial({ map: textures.furnace, roughness: 0.8 }),
      stoneMaterial,
    ];

    return {
      grassMaterials,
      dirtMaterial,
      stoneMaterial,
      oakMaterial,
      craftingMaterials,
      bookshelfMaterials,
      commandMaterial,
      diamondMaterial,
      redstoneMaterial,
      furnaceMaterials,
    };
  }, [textures, isRedstoneGlowing]);

  // Setup dynamic CRT screen texture on the voxel monitor face
  useEffect(() => {
    const manager = createScreenCanvasTexture(currentTheme.emissive, currentTheme.label);
    screenTextureManagerRef.current = manager;

    if (screenMeshRef.current) {
      screenMeshRef.current.material = new THREE.MeshBasicMaterial({
        map: manager.texture,
        toneMapped: false,
      });
    }

    return () => {
      manager.dispose();
      screenTextureManagerRef.current = null;
    };
  }, [currentTheme]);

  // Frame tick: update CRT scanlines and animate chest lid smoothly
  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    // Subtle gentle floating bob for the floating island diorama
    if (groupRef.current && !prefersReducedMotion) {
      groupRef.current.position.y = Math.sin(time * 0.9) * 0.035;
    }

    // Dynamic terminal scanlines tick
    if (screenTextureManagerRef.current) {
      screenTextureManagerRef.current.render(time, prefersReducedMotion);
    }

    // Smooth chest lid opening/closing rotation
    if (chestLidRef.current) {
      const targetAngle = isChestOpen ? -1.1 : 0;
      chestLidRef.current.rotation.x = THREE.MathUtils.damp(
        chestLidRef.current.rotation.x,
        targetAngle,
        14,
        delta
      );
    }

    // Furnace flame subtle organic flicker
    if (furnaceLightRef.current && !prefersReducedMotion) {
      furnaceLightRef.current.intensity =
        2.5 + Math.sin(time * 14) * 0.45 + Math.cos(time * 26) * 0.25;
    }
  });

  // Floating island voxel coordinates
  const terrainBlocks = useMemo(() => {
    const blocks = [];
    // Upper Grass Layer (3x3 center + jagged outer blocks)
    for (let x = -1; x <= 1; x++) {
      for (let z = -1; z <= 1; z++) {
        blocks.push({ pos: [x * B, -B, z * B], type: 'grass' });
      }
    }
    // Jagged extra perimeter grass blocks
    blocks.push({ pos: [-2 * B, -B, 0], type: 'grass' });
    blocks.push({ pos: [2 * B, -B, 0], type: 'grass' });
    blocks.push({ pos: [0, -B, -2 * B], type: 'grass' });
    blocks.push({ pos: [1 * B, -B, 2 * B], type: 'grass' });
    blocks.push({ pos: [-1 * B, -B, 1 * B], type: 'grass' });

    // Middle Dirt Layer
    for (let x = -1; x <= 1; x++) {
      for (let z = -1; z <= 1; z++) {
        blocks.push({ pos: [x * B, -2 * B, z * B], type: 'dirt' });
      }
    }
    blocks.push({ pos: [-1.5 * B, -2 * B, 0], type: 'dirt' });
    blocks.push({ pos: [0, -2 * B, 1.5 * B], type: 'dirt' });

    // Lower Stone Stalactite Layer
    blocks.push({ pos: [0, -3 * B, 0], type: 'stone' });
    blocks.push({ pos: [-0.5 * B, -3 * B, -0.5 * B], type: 'stone' });
    blocks.push({ pos: [0.5 * B, -3.5 * B, 0], type: 'stone' });

    return blocks;
  }, []);

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* ======================================================== */}
      {/* 1. FLOATING VOXEL ISLAND BASE (Grass, Dirt, Stone)       */}
      {/* ======================================================== */}
      <group>
        {terrainBlocks.map((b, i) => (
          <mesh
            key={i}
            position={b.pos}
            material={
              b.type === 'grass'
                ? materials.grassMaterials
                : b.type === 'dirt'
                  ? materials.dirtMaterial
                  : materials.stoneMaterial
            }
            castShadow
            receiveShadow
          >
            <boxGeometry args={[B, B, B]} />
          </mesh>
        ))}
      </group>

      {/* ======================================================== */}
      {/* 2. DEVELOPER WORKSTATION TABLE (Oak Wood Planks)         */}
      {/* ======================================================== */}
      <group position={[0, -0.1, -0.1]}>
        {/* Tabletop: 3 blocks wide */}
        <mesh position={[-B, 0, 0]} material={materials.oakMaterial} castShadow receiveShadow>
          <boxGeometry args={[B, 0.12, B * 1.3]} />
        </mesh>
        <mesh position={[0, 0, 0]} material={materials.oakMaterial} castShadow receiveShadow>
          <boxGeometry args={[B, 0.12, B * 1.3]} />
        </mesh>
        <mesh position={[B, 0, 0]} material={materials.oakMaterial} castShadow receiveShadow>
          <boxGeometry args={[B, 0.12, B * 1.3]} />
        </mesh>

        {/* Sturdy Table Legs */}
        <mesh position={[-B * 1.35, -B * 0.45, -B * 0.5]} material={materials.oakMaterial} castShadow>
          <boxGeometry args={[0.1, B * 0.9, 0.1]} />
        </mesh>
        <mesh position={[-B * 1.35, -B * 0.45, B * 0.5]} material={materials.oakMaterial} castShadow>
          <boxGeometry args={[0.1, B * 0.9, 0.1]} />
        </mesh>
        <mesh position={[B * 1.35, -B * 0.45, -B * 0.5]} material={materials.oakMaterial} castShadow>
          <boxGeometry args={[0.1, B * 0.9, 0.1]} />
        </mesh>
        <mesh position={[B * 1.35, -B * 0.45, B * 0.5]} material={materials.oakMaterial} castShadow>
          <boxGeometry args={[0.1, B * 0.9, 0.1]} />
        </mesh>
      </group>

      {/* ======================================================== */}
      {/* 3. INTERACTIVE REDSTONE LAMP BLOCK                      */}
      {/* ======================================================== */}
      <group position={[-B * 1.3, B * 0.5, 0.15]}>
        {/* Redstone Lamp Post */}
        <mesh position={[0, -B * 0.55, 0]} material={materials.oakMaterial}>
          <boxGeometry args={[0.14, B * 0.8, 0.14]} />
        </mesh>

        {/* Redstone Lamp Cube */}
        <mesh
          position={[0, 0, 0]}
          onClick={(e) => {
            e.stopPropagation();
            toggleLamp();
          }}
          onPointerOver={() => {
            document.body.style.cursor = 'pointer';
            setHoveredObject({
              id: 'lamp',
              label: 'Redstone Lamp',
              action: lampOn ? 'Turn Off' : 'Turn On',
              icon: '💡',
            });
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'auto';
            setHoveredObject(null);
          }}
          castShadow
        >
          <boxGeometry args={[B * 0.85, B * 0.85, B * 0.85]} />
          <meshStandardMaterial
            map={lampOn ? textures.lampOn : textures.lampOff}
            emissive={lampOn ? new THREE.Color('#ffaa22') : new THREE.Color('#000000')}
            emissiveIntensity={lampOn ? 0.95 : 0}
            roughness={0.5}
          />
        </mesh>

        {/* Floating Nametag */}
        <Html
          center
          distanceFactor={7}
          position={[0, B * 0.7, 0]}
          style={{ pointerEvents: activeModal === 'none' ? 'auto' : 'none' }}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleLamp();
            }}
            className="mc-nametag"
            title="Click or press 1 to toggle lamp"
          >
            <span>💡</span>
            <span>Lamp: {lampOn ? 'ON' : 'OFF'}</span>
          </button>
        </Html>

        {/* Dynamic Warm Lamp Point Light */}
        <pointLight
          position={[0, 0.1, 0.2]}
          color="#ffaa33"
          intensity={lampOn ? 9.5 : 0.2}
          distance={6}
          decay={2}
          castShadow={lampOn}
        />
      </group>

      {/* ======================================================== */}
      {/* 4. INTERACTIVE CHEST (Base + Animated Hinged Lid)        */}
      {/* ======================================================== */}
      <group
        position={[B * 1.4, -B * 0.55, B * 0.7]}
        rotation={[0, -0.4, 0]}
        onClick={(e) => {
          e.stopPropagation();
          openChestModal();
        }}
        onPointerOver={() => {
          document.body.style.cursor = 'pointer';
          setHoveredObject({
            id: 'chest',
            label: 'Interactive Chest',
            action: isChestOpen ? 'Close Inventory' : 'Open Projects Inventory',
            icon: '📦',
          });
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
          setHoveredObject(null);
        }}
      >
        {/* Chest Base Box */}
        <mesh position={[0, B * 0.22, 0]} castShadow receiveShadow>
          <boxGeometry args={[B * 0.85, B * 0.44, B * 0.85]} />
          <meshStandardMaterial map={textures.chestFront} roughness={0.8} />
        </mesh>

        {/* Chest Animated Lid (Hinged at back Z) */}
        <group ref={chestLidRef} position={[0, B * 0.44, -B * 0.42]}>
          <mesh position={[0, B * 0.11, B * 0.42]} castShadow>
            <boxGeometry args={[B * 0.88, B * 0.22, B * 0.88]} />
            <meshStandardMaterial map={textures.chestSide} roughness={0.8} />
          </mesh>
          {/* Iron Lock Latch */}
          <mesh position={[0, B * 0.04, B * 0.88]}>
            <boxGeometry args={[0.08, 0.12, 0.05]} />
            <meshStandardMaterial color="#d4d4d4" metalness={0.8} roughness={0.3} />
          </mesh>
        </group>

        {/* Floating Nametag */}
        <Html
          center
          distanceFactor={7}
          position={[0, B * 0.85, 0]}
          style={{ pointerEvents: activeModal === 'none' ? 'auto' : 'none' }}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openChestModal();
            }}
            className="mc-nametag mc-nametag-gold"
            title="Click or press 5 to open Projects Chest"
          >
            <span>📦</span>
            <span>Chest: Projects</span>
          </button>
        </Html>
      </group>

      {/* ======================================================== */}
      {/* 5. INTERACTIVE CRAFTING TABLE                            */}
      {/* ======================================================== */}
      <mesh
        position={[B * 1.1, B * 0.2, -0.2]}
        material={materials.craftingMaterials}
        onClick={(e) => {
          e.stopPropagation();
          openFurnaceModal();
        }}
        onPointerOver={() => {
          document.body.style.cursor = 'pointer';
          setHoveredObject({
            id: 'crafting_table',
            label: 'Crafting Table',
            action: 'View Tech Stack & Systems',
            icon: '🛠️',
          });
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
          setHoveredObject(null);
        }}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[B * 0.8, B * 0.8, B * 0.8]} />
      </mesh>

      {/* ======================================================== */}
      {/* 6. INTERACTIVE BOOKSHELVES                               */}
      {/* ======================================================== */}
      <group position={[-B * 1.05, B * 0.5, -B * 0.8]}>
        <mesh
          position={[0, 0, 0]}
          material={materials.bookshelfMaterials}
          onClick={(e) => {
            e.stopPropagation();
            openBookModal();
          }}
          onPointerOver={() => {
            document.body.style.cursor = 'pointer';
            setHoveredObject({
              id: 'bookshelf',
              label: 'Enchanted Bookshelf',
              action: 'Read Codex (About Me)',
              icon: '📚',
            });
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'auto';
            setHoveredObject(null);
          }}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[B * 0.85, B * 0.85, B * 0.85]} />
        </mesh>

        {/* Stacked top bookshelf */}
        <mesh
          position={[0, B * 0.85, 0]}
          material={materials.bookshelfMaterials}
          onClick={(e) => {
            e.stopPropagation();
            openBookModal();
          }}
          onPointerOver={() => {
            document.body.style.cursor = 'pointer';
            setHoveredObject({
              id: 'bookshelf',
              label: 'Enchanted Bookshelf',
              action: 'Read Codex (About Me)',
              icon: '📚',
            });
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'auto';
            setHoveredObject(null);
          }}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[B * 0.85, B * 0.85, B * 0.85]} />
        </mesh>

        {/* Floating Nametag */}
        <Html
          center
          distanceFactor={7}
          position={[0, B * 1.55, 0]}
          style={{ pointerEvents: activeModal === 'none' ? 'auto' : 'none' }}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openBookModal();
            }}
            className="mc-nametag"
            title="Click or press 6 to read Engineering Codex"
          >
            <span>📚</span>
            <span>Codex: About Me</span>
          </button>
        </Html>
      </group>

      {/* ======================================================== */}
      {/* 7. VOXEL CRT MONITOR (Command Block Station)             */}
      {/* ======================================================== */}
      <group position={[0, B * 0.45, -0.15]}>
        {/* Monitor Base Pedestal */}
        <mesh position={[0, -B * 0.38, 0]} material={materials.commandMaterial}>
          <boxGeometry args={[0.22, 0.08, 0.22]} />
        </mesh>
        <mesh position={[0, -B * 0.25, 0]} material={materials.commandMaterial}>
          <boxGeometry args={[0.08, 0.2, 0.08]} />
        </mesh>

        {/* Monitor Cabinet Housing */}
        <mesh position={[0, 0, 0]} material={materials.commandMaterial} castShadow>
          <boxGeometry args={[B * 1.35, B * 0.95, 0.28]} />
        </mesh>

        {/* Live CRT Screen Face with Canvas Texture */}
        <mesh
          ref={screenMeshRef}
          position={[0, 0, 0.145]}
          onClick={(e) => {
            e.stopPropagation();
            openTerminal();
          }}
          onPointerOver={() => {
            document.body.style.cursor = 'pointer';
            setHoveredObject({
              id: 'command_block',
              label: 'Command Block Terminal',
              action: 'Open CLI (` or 3)',
              icon: '🖥️',
            });
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'auto';
            setHoveredObject(null);
          }}
        >
          <planeGeometry args={[B * 1.25, B * 0.85]} />
          <meshBasicMaterial color="#050a12" />
        </mesh>

        {/* Floating Nametag */}
        <Html
          center
          distanceFactor={7}
          position={[0, B * 0.75, 0]}
          style={{ pointerEvents: activeModal === 'none' ? 'auto' : 'none' }}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openTerminal();
            }}
            className="mc-nametag mc-nametag-diamond"
            title="Click or press 3 / ` to open CLI Terminal"
          >
            <span>🖥️</span>
            <span>CLI: Terminal</span>
          </button>
        </Html>

        {/* Monitor Emissive Screen Glow */}
        <pointLight
          position={[0, 0, 0.35]}
          color={currentTheme.glow}
          intensity={5.5}
          distance={3.5}
          decay={2}
        />
      </group>

      {/* ======================================================== */}
      {/* 8. 3D VOXEL DEVELOPER AVATAR (STEVE / THONG)            */}
      {/* ======================================================== */}
      <VoxelAvatar position={[-0.15, -0.05, 0.45]} rotation={[0, 0.28, 0]} />

      {/* ======================================================== */}
      {/* 9. INTERACTIVE SMELTING FURNACE                         */}
      {/* ======================================================== */}
      <group position={[-B * 1.5, -B * 0.45, -B * 0.15]}>
        <mesh
          material={materials.furnaceMaterials}
          onClick={(e) => {
            e.stopPropagation();
            openFurnaceModal();
          }}
          onPointerOver={() => {
            document.body.style.cursor = 'pointer';
            setHoveredObject({
              id: 'furnace',
              label: 'Cobblestone Furnace',
              action: 'Inspect Tech Stack Smelting',
              icon: '🔥',
            });
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'auto';
            setHoveredObject(null);
          }}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[B * 0.85, B * 0.85, B * 0.85]} />
        </mesh>

        {/* Floating Nametag */}
        <Html
          center
          distanceFactor={7}
          position={[0, B * 0.75, 0]}
          style={{ pointerEvents: activeModal === 'none' ? 'auto' : 'none' }}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openFurnaceModal();
            }}
            className="mc-nametag mc-nametag-redstone"
            title="Click or press 7 to view Tech Stack"
          >
            <span>🔥</span>
            <span>Furnace: Tech Stack</span>
          </button>
        </Html>

        <pointLight
          ref={furnaceLightRef}
          position={[0, -0.05, 0.4]}
          color="#ff7700"
          intensity={2.5}
          distance={3}
          decay={2}
        />
      </group>

      {/* ======================================================== */}
      {/* 10. INTERACTIVE DIAMOND ORE BLOCK                       */}
      {/* ======================================================== */}
      <group position={[-1.2 * B, -2.1 * B, 0.8 * B]}>
        <mesh
          material={materials.diamondMaterial}
          onClick={(e) => {
            e.stopPropagation();
            if (soundEnabled) playXpOrbSound();
            setDiamondSparkle(true);
            setTimeout(() => setDiamondSparkle(false), 2400);
            interactWithObject({
              id: 'diamond_ore',
              label: 'Diamond Ore Block',
              action: 'Mined Clean Architecture (+100 XP)',
              icon: '💎',
            });
          }}
          onPointerOver={() => {
            document.body.style.cursor = 'pointer';
            setHoveredObject({
              id: 'diamond_ore',
              label: 'Diamond Ore Block',
              action: 'Click to Mine (+100 XP)',
              icon: '💎',
            });
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'auto';
            setHoveredObject(null);
          }}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[B, B, B]} />
        </mesh>

        {/* Floating Nametag */}
        <Html
          center
          distanceFactor={8}
          position={[0, B * 0.75, 0]}
          style={{ pointerEvents: activeModal === 'none' ? 'auto' : 'none' }}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (soundEnabled) playXpOrbSound();
              setDiamondSparkle(true);
              setTimeout(() => setDiamondSparkle(false), 2400);
              interactWithObject({
                id: 'diamond_ore',
                label: 'Diamond Ore Block',
                action: 'Mined Clean Architecture (+100 XP)',
                icon: '💎',
              });
            }}
            className="mc-nametag mc-nametag-diamond"
            title="Click to mine Diamond Ore (+XP)"
          >
            <span>💎</span>
            <span>Diamond (+XP)</span>
          </button>
        </Html>

        {diamondSparkle && (
          <Sparkles
            count={24}
            scale={[0.9, 0.9, 0.9]}
            position={[0, 0, 0]}
            size={3.5}
            speed={0.6}
            color="#4dedf4"
          />
        )}
      </group>

      {/* ======================================================== */}
      {/* 11. INTERACTIVE REDSTONE ORE BLOCK                      */}
      {/* ======================================================== */}
      <group position={[1.3 * B, -2.1 * B, -0.6 * B]}>
        <mesh
          material={materials.redstoneMaterial}
          onClick={(e) => {
            e.stopPropagation();
            if (soundEnabled) playXpOrbSound();
            setIsRedstoneGlowing((prev) => !prev);
            interactWithObject({
              id: 'redstone_ore',
              label: 'Redstone Ore Block',
              action: isRedstoneGlowing ? 'Deactivated' : 'Powered Kafka Event Stream',
              icon: '🔴',
            });
          }}
          onPointerOver={() => {
            document.body.style.cursor = 'pointer';
            setHoveredObject({
              id: 'redstone_ore',
              label: 'Redstone Ore Block',
              action: isRedstoneGlowing ? 'Turn Off' : 'Click to Power On',
              icon: '🔴',
            });
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'auto';
            setHoveredObject(null);
          }}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[B, B, B]} />
        </mesh>

        {/* Floating Nametag */}
        <Html
          center
          distanceFactor={8}
          position={[0, B * 0.75, 0]}
          style={{ pointerEvents: activeModal === 'none' ? 'auto' : 'none' }}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (soundEnabled) playXpOrbSound();
              setIsRedstoneGlowing((prev) => !prev);
              interactWithObject({
                id: 'redstone_ore',
                label: 'Redstone Ore Block',
                action: isRedstoneGlowing ? 'Deactivated' : 'Powered Kafka Event Stream',
                icon: '🔴',
              });
            }}
            className="mc-nametag mc-nametag-redstone"
            title="Click to toggle Redstone Power"
          >
            <span>🔴</span>
            <span>Redstone ({isRedstoneGlowing ? 'ON' : 'OFF'})</span>
          </button>
        </Html>

        {isRedstoneGlowing && (
          <pointLight
            position={[0, 0, 0.4]}
            color="#ff2200"
            intensity={3.5}
            distance={3}
            decay={2}
          />
        )}
      </group>

      {/* ======================================================== */}
      {/* 12. INTERACTIVE WOODEN SIGNPOST (CONTACT & SOCIALS)     */}
      {/* ======================================================== */}
      <group
        position={[B * 1.55, -B * 0.45, -B * 0.8]}
        rotation={[0, -0.35, 0]}
        onClick={(e) => {
          e.stopPropagation();
          openSignModal();
        }}
        onPointerOver={() => {
          document.body.style.cursor = 'pointer';
          setHoveredObject({
            id: 'signpost',
            label: 'Oak Signpost',
            action: 'View Contact & Socials',
            icon: '📜',
          });
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
          setHoveredObject(null);
        }}
      >
        {/* Wooden Fence Post */}
        <mesh position={[0, B * 0.4, 0]} material={materials.oakMaterial} castShadow>
          <boxGeometry args={[0.08, B * 0.8, 0.08]} />
        </mesh>
        {/* Sign Plank Board */}
        <mesh position={[0, B * 0.72, 0.03]} material={materials.oakMaterial} castShadow>
          <boxGeometry args={[B * 0.95, B * 0.46, 0.06]} />
        </mesh>
        {/* Floating Nametag */}
        <Html
          center
          distanceFactor={7}
          position={[0, B * 1.15, 0]}
          style={{ pointerEvents: activeModal === 'none' ? 'auto' : 'none' }}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openSignModal();
            }}
            className="mc-nametag"
            title="Click or press 9 to view Contact & Socials"
          >
            <span>📜</span>
            <span>Sign: Contact</span>
          </button>
        </Html>
      </group>

      {/* ======================================================== */}
      {/* 12. MINECRAFT SKY (Moon + Drifting Voxel Clouds)         */}
      {/* ======================================================== */}
      <MinecraftSky />

      {/* ======================================================== */}
      {/* 13. AMBIENT PORTAL & ENCHANTMENT SPARKLES + NIGHT STARS */}
      {/* ======================================================== */}
      {!prefersReducedMotion && (
        <>
          {/* Distant Minecraft night sky stars */}
          <Sparkles
            count={64}
            scale={[18, 14, 12]}
            position={[0, 4, -5]}
            size={2.8}
            speed={0.15}
            opacity={0.75}
            color="#f1f5f9"
          />
          <Sparkles
            count={28}
            scale={[3.2, 2.5, 3.2]}
            position={[0, 0.5, 0]}
            size={2.4}
            speed={0.4}
            opacity={0.65}
            color="#a855f7" // Nether/Amethyst portal purple
          />
          <Sparkles
            count={16}
            scale={[2.2, 1.8, 2.2]}
            position={[0, 0.2, 0]}
            size={2.0}
            speed={0.3}
            opacity={0.5}
            color="#fbbf24" // Enchantment gold
          />
        </>
      )}
    </group>
  );
}

export default MinecraftDiorama;
