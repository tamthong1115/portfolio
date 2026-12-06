import * as THREE from 'three';

/**
 * Creates a THREE.CanvasTexture from a 16x16 pixel rendering function.
 * Uses NearestFilter to preserve sharp, uncompressed Minecraft pixel art.
 */
function makePixelTexture(drawFn) {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  drawFn(ctx);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.generateMipmaps = false;
  return texture;
}

// Deterministic pseudo-random number for consistent texture generation
function pseudoRandom(seed) {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

/**
 * Oak Wood Planks (16x16)
 */
export function createOakPlankTexture() {
  return makePixelTexture((ctx) => {
    const baseColors = ['#b88748', '#b18042', '#a6773a', '#c49354'];
    const seamColor = '#6c4b22';
    const knotColor = '#8a5c2b';

    // 4 horizontal boards, each 4px high
    for (let y = 0; y < 16; y++) {
      const isSeam = y % 4 === 3;
      for (let x = 0; x < 16; x++) {
        if (isSeam) {
          ctx.fillStyle = seamColor;
        } else {
          const rand = Math.floor(pseudoRandom(x * 17 + y * 31) * baseColors.length);
          ctx.fillStyle = baseColors[rand];
        }
        ctx.fillRect(x, y, 1, 1);
      }
    }

    // Add vertical board joints and nail dots
    const verticalJoints = [
      { x: 7, yStart: 0, yEnd: 3 },
      { x: 12, yStart: 4, yEnd: 7 },
      { x: 4, yStart: 8, yEnd: 11 },
      { x: 10, yStart: 12, yEnd: 15 },
    ];
    ctx.fillStyle = seamColor;
    verticalJoints.forEach(({ x, yStart, yEnd }) => {
      for (let y = yStart; y <= yEnd; y++) {
        ctx.fillRect(x, y, 1, 1);
      }
    });

    // Subtle nail dots
    ctx.fillStyle = knotColor;
    ctx.fillRect(1, 1, 1, 1);
    ctx.fillRect(14, 1, 1, 1);
    ctx.fillRect(1, 5, 1, 1);
    ctx.fillRect(14, 9, 1, 1);
  });
}

/**
 * Dirt Texture (16x16)
 */
export function createDirtTexture() {
  return makePixelTexture((ctx) => {
    const shades = ['#866043', '#795438', '#6d4a30', '#956b4c', '#5f3e26'];
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const rand = Math.floor(pseudoRandom(x * 23 + y * 47) * shades.length);
        ctx.fillStyle = shades[rand];
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });
}

/**
 * Grass Top Texture (16x16)
 */
export function createGrassTopTexture() {
  return makePixelTexture((ctx) => {
    const greens = ['#5e9e34', '#558f2f', '#6cb03c', '#4b7e28', '#77be43'];
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const rand = Math.floor(pseudoRandom(x * 19 + y * 29) * greens.length);
        ctx.fillStyle = greens[rand];
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });
}

/**
 * Grass Side Texture (16x16)
 */
export function createGrassSideTexture() {
  return makePixelTexture((ctx) => {
    // Fill with dirt base first
    const dirtShades = ['#866043', '#795438', '#6d4a30', '#956b4c'];
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const rand = Math.floor(pseudoRandom(x * 23 + y * 47) * dirtShades.length);
        ctx.fillStyle = dirtShades[rand];
        ctx.fillRect(x, y, 1, 1);
      }
    }

    // Grass fringe overhang on top 2-4 pixels
    const greens = ['#5e9e34', '#558f2f', '#6cb03c', '#4b7e28'];
    const hangHeights = [3, 2, 4, 3, 2, 4, 3, 2, 3, 4, 2, 3, 4, 3, 2, 3];
    for (let x = 0; x < 16; x++) {
      const h = hangHeights[x];
      for (let y = 0; y < h; y++) {
        const rand = Math.floor(pseudoRandom(x * 13 + y * 7) * greens.length);
        ctx.fillStyle = greens[rand];
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });
}

/**
 * Crafting Table Top Texture (16x16)
 */
export function createCraftingTableTopTexture() {
  return makePixelTexture((ctx) => {
    // Base wood
    ctx.fillStyle = '#b88748';
    ctx.fillRect(0, 0, 16, 16);

    // Dark grid frame (3x3 grid)
    ctx.fillStyle = '#4c3016';
    ctx.strokeRect(1, 1, 14, 14);
    ctx.fillRect(5, 1, 1, 14);
    ctx.fillRect(10, 1, 1, 14);
    ctx.fillRect(1, 5, 14, 1);
    ctx.fillRect(1, 10, 14, 1);

    // Subtle warm highlights inside cells
    ctx.fillStyle = '#c79857';
    ctx.fillRect(2, 2, 3, 3);
    ctx.fillRect(7, 7, 3, 3);
    ctx.fillRect(12, 12, 3, 3);
  });
}

/**
 * Crafting Table Side Texture (16x16)
 */
export function createCraftingTableSideTexture() {
  return makePixelTexture((ctx) => {
    // Wood plank background
    const baseColors = ['#b88748', '#a6773a'];
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        ctx.fillStyle = baseColors[(x + y) % 2];
        ctx.fillRect(x, y, 1, 1);
      }
    }

    // Darker corner frames
    ctx.fillStyle = '#5c3917';
    ctx.fillRect(0, 0, 16, 2);
    ctx.fillRect(0, 14, 16, 2);
    ctx.fillRect(0, 0, 2, 16);
    ctx.fillRect(14, 0, 2, 16);

    // Tools silhouette (Hammer & Saw)
    ctx.fillStyle = '#d6d6d6'; // iron tool head
    ctx.fillRect(4, 5, 3, 2);
    ctx.fillRect(5, 4, 1, 4);
    ctx.fillStyle = '#613917'; // wooden handle
    ctx.fillRect(6, 7, 1, 4);

    ctx.fillStyle = '#9c9c9c'; // saw blade
    ctx.fillRect(10, 4, 1, 6);
    ctx.fillRect(11, 5, 1, 1);
    ctx.fillRect(11, 7, 1, 1);
    ctx.fillStyle = '#78461b'; // saw handle
    ctx.fillRect(10, 10, 2, 2);
  });
}

/**
 * Bookshelf Texture (16x16)
 */
export function createBookshelfTexture() {
  return makePixelTexture((ctx) => {
    // Wood frame
    ctx.fillStyle = '#a6773a';
    ctx.fillRect(0, 0, 16, 16);
    ctx.fillStyle = '#5c3917';
    ctx.strokeRect(0, 0, 16, 16);
    ctx.fillRect(0, 7, 16, 2); // Middle wooden shelf

    // Top shelf books
    const bookColorsTop = [
      '#992c2c', '#992c2c', // red book
      '#2a5b99', '#2a5b99', // blue book
      '#2a8838',            // green book
      '#883888', '#883888', // purple book
      '#c29c38',            // gold book
      '#992c2c', '#2a5b99',
    ];
    for (let x = 2; x < 14; x++) {
      ctx.fillStyle = bookColorsTop[x - 2] || '#992c2c';
      ctx.fillRect(x, 2, 1, 5);
      // Gold/white page accents on top
      ctx.fillStyle = '#e8d8b8';
      ctx.fillRect(x, 2, 1, 1);
    }

    // Bottom shelf books
    const bookColorsBottom = [
      '#2a8838', '#2a8838',
      '#992c2c',
      '#c29c38', '#c29c38',
      '#2a5b99',
      '#883888', '#883888',
      '#2a8838', '#992c2c',
    ];
    for (let x = 2; x < 14; x++) {
      ctx.fillStyle = bookColorsBottom[x - 2] || '#2a5b99';
      ctx.fillRect(x, 9, 1, 5);
      ctx.fillStyle = '#e8d8b8';
      ctx.fillRect(x, 9, 1, 1);
    }
  });
}

/**
 * Redstone Lamp (Off & On)
 */
export function createRedstoneLampTexture(isOn = false) {
  return makePixelTexture((ctx) => {
    if (isOn) {
      // Radiant Glowing Lamp
      ctx.fillStyle = '#ff9900';
      ctx.fillRect(0, 0, 16, 16);

      // Bright glowing center core
      ctx.fillStyle = '#ffeb66';
      ctx.fillRect(4, 4, 8, 8);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(6, 6, 4, 4);

      // Darker border lattice
      ctx.fillStyle = '#994d00';
      ctx.strokeRect(0, 0, 16, 16);
      ctx.fillRect(0, 7, 16, 2);
      ctx.fillRect(7, 0, 2, 16);
    } else {
      // Dormant Redstone Lamp
      ctx.fillStyle = '#422413';
      ctx.fillRect(0, 0, 16, 16);

      // Dark brown lattice grid
      ctx.fillStyle = '#261408';
      ctx.strokeRect(0, 0, 16, 16);
      ctx.fillRect(0, 7, 16, 2);
      ctx.fillRect(7, 0, 2, 16);

      // Subtle dark reddish glow hint inside inactive filaments
      ctx.fillStyle = '#5c2d13';
      ctx.fillRect(3, 3, 3, 3);
      ctx.fillRect(10, 3, 3, 3);
      ctx.fillRect(3, 10, 3, 3);
      ctx.fillRect(10, 10, 3, 3);
    }
  });
}

/**
 * Chest Texture (Top, Side, Front)
 */
export function createChestTexture(type = 'front') {
  return makePixelTexture((ctx) => {
    // Oak base
    ctx.fillStyle = '#a6773a';
    ctx.fillRect(0, 0, 16, 16);

    // Dark metal border outline
    ctx.fillStyle = '#312316';
    ctx.strokeRect(0, 0, 16, 16);
    ctx.fillRect(0, 6, 16, 1); // Split seam between lid and base

    // Inner plank gradient
    ctx.fillStyle = '#b88748';
    ctx.fillRect(2, 2, 12, 3);
    ctx.fillRect(2, 8, 12, 6);

    // Iron latch clasp on front
    if (type === 'front') {
      ctx.fillStyle = '#222222';
      ctx.fillRect(7, 5, 2, 4);
      ctx.fillStyle = '#dcdcdc';
      ctx.fillRect(7, 6, 2, 2);
    }
  });
}

/**
 * Command Block Texture (16x16)
 */
export function createCommandBlockTexture() {
  return makePixelTexture((ctx) => {
    // Amethyst/Tech Purple Base
    ctx.fillStyle = '#7a4f78';
    ctx.fillRect(0, 0, 16, 16);

    // Outer cyber-stone bevel
    ctx.fillStyle = '#533452';
    ctx.strokeRect(0, 0, 16, 16);

    // Concentric glowing rune rings
    ctx.fillStyle = '#b87bb5';
    ctx.fillRect(3, 3, 10, 10);
    ctx.fillStyle = '#412840';
    ctx.fillRect(5, 5, 6, 6);

    // Glowing core crystal
    ctx.fillStyle = '#8affd0';
    ctx.fillRect(6, 6, 4, 4);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(7, 7, 2, 2);
  });
}

/**
 * Stone / Deepslate Texture (16x16)
 */
export function createStoneTexture() {
  return makePixelTexture((ctx) => {
    const shades = ['#666666', '#595959', '#737373', '#4d4d4d', '#7d7d7d'];
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const rand = Math.floor(pseudoRandom(x * 37 + y * 53) * shades.length);
        ctx.fillStyle = shades[rand];
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });
}

/**
 * Diamond Ore Texture (16x16)
 */
export function createDiamondOreTexture() {
  return makePixelTexture((ctx) => {
    // Stone base
    const shades = ['#595959', '#666666', '#4d4d4d', '#737373'];
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const rand = Math.floor(pseudoRandom(x * 31 + y * 43) * shades.length);
        ctx.fillStyle = shades[rand];
        ctx.fillRect(x, y, 1, 1);
      }
    }
    // Luminous cyan diamond flecks
    const gemPixels = [
      { x: 3, y: 3, c: '#4dedf4' }, { x: 4, y: 3, c: '#2cc9d1' }, { x: 3, y: 4, c: '#8cf7fc' },
      { x: 10, y: 5, c: '#4dedf4' }, { x: 11, y: 5, c: '#8cf7fc' }, { x: 10, y: 6, c: '#1c9ca3' },
      { x: 5, y: 10, c: '#8cf7fc' }, { x: 6, y: 10, c: '#4dedf4' }, { x: 6, y: 11, c: '#1c9ca3' },
      { x: 12, y: 11, c: '#4dedf4' }, { x: 13, y: 12, c: '#8cf7fc' },
    ];
    gemPixels.forEach(({ x, y, c }) => {
      ctx.fillStyle = c;
      ctx.fillRect(x, y, 1, 1);
    });
  });
}

/**
 * Redstone Ore Texture (16x16)
 */
export function createRedstoneOreTexture(isGlowing = false) {
  return makePixelTexture((ctx) => {
    const shades = ['#4d4d4d', '#595959', '#3e3e3e', '#666666'];
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const rand = Math.floor(pseudoRandom(x * 29 + y * 41) * shades.length);
        ctx.fillStyle = shades[rand];
        ctx.fillRect(x, y, 1, 1);
      }
    }
    const flecks = [
      { x: 4, y: 4 }, { x: 5, y: 4 }, { x: 4, y: 5 },
      { x: 11, y: 4 }, { x: 12, y: 5 },
      { x: 3, y: 11 }, { x: 4, y: 12 },
      { x: 10, y: 10 }, { x: 11, y: 10 }, { x: 10, y: 11 },
    ];
    flecks.forEach(({ x, y }) => {
      ctx.fillStyle = isGlowing ? '#ff3b30' : '#991111';
      ctx.fillRect(x, y, 1, 1);
    });
    if (isGlowing) {
      // Radiant core pixels
      ctx.fillStyle = '#ff9999';
      ctx.fillRect(4, 4, 1, 1);
      ctx.fillRect(10, 10, 1, 1);
    }
  });
}

/**
 * Furnace Front Texture (16x16)
 */
export function createFurnaceTexture(isBurning = true) {
  return makePixelTexture((ctx) => {
    // Cobblestone border
    const shades = ['#686868', '#585858', '#787878', '#484848'];
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const rand = Math.floor(pseudoRandom(x * 19 + y * 37) * shades.length);
        ctx.fillStyle = shades[rand];
        ctx.fillRect(x, y, 1, 1);
      }
    }
    // Dark opening
    ctx.fillStyle = '#222222';
    ctx.fillRect(4, 3, 8, 4);  // top slot
    ctx.fillRect(4, 9, 8, 5);  // fire grate

    if (isBurning) {
      // Vibrant fire embers inside grate
      ctx.fillStyle = '#ff6600';
      ctx.fillRect(5, 10, 6, 4);
      ctx.fillStyle = '#ffcc00';
      ctx.fillRect(6, 11, 4, 2);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(7, 12, 2, 1);
    }
  });
}

/**
 * Minecraft Square Moon Texture (16x16)
 */
export function createMoonTexture() {
  return makePixelTexture((ctx) => {
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(0, 0, 16, 16);
    // Crater shadows
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(2, 2, 4, 3);
    ctx.fillRect(8, 4, 5, 4);
    ctx.fillRect(3, 9, 5, 4);
    ctx.fillRect(10, 11, 3, 3);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(3, 3, 2, 2);
    ctx.fillRect(9, 5, 3, 2);
    ctx.fillRect(4, 10, 2, 2);
  });
}

/**
 * Voxel Developer Face (8x8 rendered on 16x16)
 */
export function createSteveFaceTexture() {
  return makePixelTexture((ctx) => {
    // Skin tone base
    ctx.fillStyle = '#d29662';
    ctx.fillRect(0, 0, 16, 16);

    // Dark brown hair on top and sides
    ctx.fillStyle = '#3a2010';
    ctx.fillRect(0, 0, 16, 4);
    ctx.fillRect(0, 4, 2, 4);
    ctx.fillRect(14, 4, 2, 4);
    // Hair bangs
    ctx.fillRect(2, 4, 3, 1);
    ctx.fillRect(11, 4, 3, 1);

    // Pixel eyes (white + blue/cyan developer eyes)
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(3, 6, 3, 2);
    ctx.fillRect(10, 6, 3, 2);
    ctx.fillStyle = '#2563eb'; // blue iris
    ctx.fillRect(4, 6, 2, 2);
    ctx.fillRect(10, 6, 2, 2);

    // Nose
    ctx.fillStyle = '#b77949';
    ctx.fillRect(7, 8, 2, 2);

    // Developer goatee / friendly smile
    ctx.fillStyle = '#542d13';
    ctx.fillRect(6, 11, 4, 2);
    ctx.fillRect(5, 12, 6, 2);
  });
}

/**
 * Voxel Developer Hoodie / Torso Texture (16x16)
 */
export function createSteveBodyTexture() {
  return makePixelTexture((ctx) => {
    // Deep purple / obsidian developer hoodie
    ctx.fillStyle = '#2d1f4d';
    ctx.fillRect(0, 0, 16, 16);

    // Hoodie collar / neck opening with skin
    ctx.fillStyle = '#d29662';
    ctx.fillRect(6, 0, 4, 3);

    // Accent zipper / trim
    ctx.fillStyle = '#8a74ff';
    ctx.fillRect(7, 3, 2, 13);

    // Java cup / React atom pixel emblem on chest
    ctx.fillStyle = '#45c27a';
    ctx.fillRect(3, 5, 3, 3);
    ctx.fillStyle = '#8a74ff';
    ctx.fillRect(4, 6, 1, 1);
  });
}

/**
 * Standard Skin Material (arms/hands)
 */
export function createSteveSkinTexture() {
  return makePixelTexture((ctx) => {
    ctx.fillStyle = '#d29662';
    ctx.fillRect(0, 0, 16, 16);
    // Sleeve at top
    ctx.fillStyle = '#2d1f4d';
    ctx.fillRect(0, 0, 16, 5);
  });
}

/**
 * Diamond Pickaxe Sprite Texture (16x16)
 */
export function createPickaxeTexture() {
  return makePixelTexture((ctx) => {
    ctx.clearRect(0, 0, 16, 16);
    // Wooden handle (diagonal)
    ctx.fillStyle = '#5c3917';
    for (let i = 2; i <= 10; i++) {
      ctx.fillRect(i, 16 - i, 1, 1);
    }
    // Diamond head
    ctx.fillStyle = '#4dedf4';
    ctx.fillRect(10, 3, 4, 1);
    ctx.fillRect(11, 4, 3, 1);
    ctx.fillRect(13, 2, 1, 4);
    ctx.fillRect(7, 2, 3, 1);
    ctx.fillRect(6, 1, 2, 2);
    // Highlight
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(12, 3, 1, 1);
  });
}
