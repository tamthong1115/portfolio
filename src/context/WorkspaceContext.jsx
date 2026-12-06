import { useState, useCallback, useMemo, useRef } from 'react';
import {
  playLampClickSound,
  playTerminalChirp,
  playKeyboardClickSound,
  playDiskDriveSound,
  playMouseClickSound,
  playPageFlipSound,
  playPenClinkSound,
  playChairSwivelSound,
  playChestCreakSound,
  playCraftingPopSound,
  playVillagerSound,
  playMinecraftClickSound,
} from '../utils/soundEffects';
import { SCREEN_THEMES } from '../data/screenThemes';
import { WorkspaceContext } from './WorkspaceContextInstance';

export function WorkspaceProvider({ children }) {
  const [lampOn, setLampOn] = useState(true);
  const [themeIndex, setThemeIndex] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [toastMessage, setToastMessage] = useState(null);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [hoveredObject, setHoveredObject] = useState(null);
  const [activeInteraction, setActiveInteraction] = useState(null);
  const [isChestOpen, setIsChestOpen] = useState(false);
  const [sceneMode, setSceneMode] = useState('minecraft'); // 'minecraft' | 'desk'
  const [activeModal, setActiveModal] = useState('none'); // 'none' | 'chest' | 'book' | 'furnace' | 'quest' | 'sign' | 'terminal'

  const toastTimeoutRef = useRef(null);
  const interactionTimeoutRef = useRef(null);

  const showToast = useCallback((msg) => {
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }
    setToastMessage(msg);
    toastTimeoutRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  }, []);

  const closeAllModals = useCallback(() => {
    setActiveModal('none');
    setIsTerminalOpen(false);
    setIsChestOpen(false);
  }, []);

  const openChestModal = useCallback(() => {
    setActiveModal('chest');
    setIsChestOpen(true);
    if (soundEnabled) {
      playChestCreakSound(true);
    }
  }, [soundEnabled]);

  const openBookModal = useCallback(() => {
    setActiveModal('book');
    if (soundEnabled) {
      playPageFlipSound();
    }
  }, [soundEnabled]);

  const openFurnaceModal = useCallback(() => {
    setActiveModal('furnace');
    if (soundEnabled) {
      playCraftingPopSound();
    }
  }, [soundEnabled]);

  const openQuestModal = useCallback(() => {
    setActiveModal('quest');
    if (soundEnabled) {
      playVillagerSound();
    }
  }, [soundEnabled]);

  const openSignModal = useCallback(() => {
    setActiveModal('sign');
    if (soundEnabled) {
      playMinecraftClickSound();
    }
  }, [soundEnabled]);

  const toggleLamp = useCallback(() => {
    setLampOn((prev) => {
      const next = !prev;
      if (soundEnabled) {
        playLampClickSound(next);
      }
      showToast(next ? '💡 Redstone Lamp: ON' : '💡 Redstone Lamp: OFF');
      return next;
    });
  }, [soundEnabled, showToast]);

  const setLampState = useCallback(
    (isOn) => {
      setLampOn(isOn);
      if (soundEnabled) {
        playLampClickSound(isOn);
      }
      showToast(isOn ? '💡 Redstone Lamp: ON' : '💡 Redstone Lamp: OFF');
    },
    [soundEnabled, showToast]
  );

  const toggleChest = useCallback(() => {
    setIsChestOpen((prev) => {
      const next = !prev;
      if (soundEnabled) {
        playChestCreakSound(next);
      }
      showToast(
        next
          ? '📦 Chest Opened: 4x Production Systems & 1x Clean Architecture Codex'
          : '📦 Chest Closed'
      );
      return next;
    });
  }, [soundEnabled, showToast]);

  const toggleSceneMode = useCallback(() => {
    setSceneMode((prev) => {
      const next = prev === 'minecraft' ? 'desk' : 'minecraft';
      showToast(
        next === 'minecraft'
          ? '⛏️ 3D World: Minecraft Voxel Diorama'
          : '🖥️ 3D World: Classic Retro Desk'
      );
      return next;
    });
  }, [showToast]);

  const cycleScreenTheme = useCallback(() => {
    setThemeIndex((prev) => {
      const next = (prev + 1) % SCREEN_THEMES.length;
      if (soundEnabled) {
        playTerminalChirp(next);
      }
      const newTheme = SCREEN_THEMES[next];
      showToast(`🖥️ Terminal: ${newTheme.label} (${newTheme.prompt})`);
      return next;
    });
  }, [soundEnabled, showToast]);

  const setThemeById = useCallback(
    (id) => {
      const idx = SCREEN_THEMES.findIndex((t) => t.id === id);
      if (idx !== -1) {
        setThemeIndex(idx);
        if (soundEnabled) {
          playTerminalChirp(idx);
        }
        const newTheme = SCREEN_THEMES[idx];
        showToast(`🖥️ Terminal: ${newTheme.label} (${newTheme.prompt})`);
      }
    },
    [soundEnabled, showToast]
  );

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      showToast(next ? '🔊 Audio FX: Enabled' : '🔇 Audio FX: Muted');
      return next;
    });
  }, [showToast]);

  const openTerminal = useCallback(() => {
    setIsTerminalOpen(true);
    setActiveModal('terminal');
    if (soundEnabled) {
      playTerminalChirp(themeIndex);
    }
  }, [soundEnabled, themeIndex]);

  const closeTerminal = useCallback(() => {
    setIsTerminalOpen(false);
    setActiveModal('none');
  }, []);

  const toggleTerminal = useCallback(() => {
    setIsTerminalOpen((prev) => {
      const next = !prev;
      setActiveModal(next ? 'terminal' : 'none');
      if (next && soundEnabled) {
        playTerminalChirp(themeIndex);
      }
      return next;
    });
  }, [soundEnabled, themeIndex]);

  // Global Minecraft hotkey shortcuts: 1-9 & Escape to close GUIs
  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = document.activeElement?.tagName?.toLowerCase();
      const isInput = tag === 'input' || tag === 'textarea';

      if (e.key === 'Escape') {
        closeAllModals();
        return;
      }

      if (isInput) return;

      switch (e.key) {
        case '1':
          toggleLamp();
          break;
        case '2':
          cycleScreenTheme();
          break;
        case '3':
          openTerminal();
          break;
        case '4':
          toggleSound();
          break;
        case '5':
          openChestModal();
          break;
        case '6':
          openBookModal();
          break;
        case '7':
          openFurnaceModal();
          break;
        case '8':
          openQuestModal();
          break;
        case '9':
          openSignModal();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    closeAllModals,
    toggleLamp,
    cycleScreenTheme,
    openTerminal,
    toggleSound,
    openChestModal,
    openBookModal,
    openFurnaceModal,
    openQuestModal,
    openSignModal,
  ]);

  const triggerInteraction = useCallback((objectId) => {
    if (interactionTimeoutRef.current) {
      clearTimeout(interactionTimeoutRef.current);
    }
    setActiveInteraction(objectId);
    interactionTimeoutRef.current = setTimeout(() => {
      setActiveInteraction(null);
    }, 600);
  }, []);

  const interactWithObject = useCallback(
    (item) => {
      if (!item) return;
      triggerInteraction(item.id);

      switch (item.id) {
        case 'lamp':
          toggleLamp();
          break;
        case 'chest':
          openChestModal();
          break;
        case 'bookshelf':
          openBookModal();
          break;
        case 'furnace':
          openFurnaceModal();
          break;
        case 'avatar':
          openQuestModal();
          break;
        case 'sign':
        case 'signpost':
          openSignModal();
          break;
        case 'crafting_table': {
          openFurnaceModal();
          break;
        }
        case 'terminal':
        case 'command_block':
          openTerminal();
          break;
        case 'keyboard': {
          if (soundEnabled) playKeyboardClickSound();
          const keyboardQuotes = [
            '⌨️ Mechanical Keyboard: typing 120 WPM [Cherry MX Blue]',
            "⌨️ Mechanical Keyboard: git commit -m 'feat: clean architecture'",
            '⌨️ Mechanical Keyboard: npm test — all suites passing',
            '⌨️ Mechanical Keyboard: while(coding) { optimize(); }',
          ];
          const quote = keyboardQuotes[Math.floor(Math.random() * keyboardQuotes.length)];
          showToast(quote);
          break;
        }
        case 'cpu': {
          if (soundEnabled) playDiskDriveSound();
          const cpuQuotes = [
            '💾 Floppy Disk Drive: Reading disk A:/ (1.44MB)',
            '💾 CPU Tower: Intel 486 DX2-66MHz / 16MB RAM active',
            '💾 System Bus: DMA transfer complete',
          ];
          const quote = cpuQuotes[Math.floor(Math.random() * cpuQuotes.length)];
          showToast(quote);
          break;
        }
        case 'mouse': {
          if (soundEnabled) playMouseClickSound();
          showToast('🖱️ Vintage Mouse: Microswitch click registered');
          break;
        }
        case 'book': {
          if (soundEnabled) playPageFlipSound();
          const notes = [
            "📖 Developer Notes: 'Clean code, resilient architectures, and strong coffee.'",
            '📖 Tech Stack: React 19, Three.js, Java Spring Boot, PostgreSQL, Docker.',
            '📖 Principle: Write code that humans can read and machines can execute.',
          ];
          const note = notes[Math.floor(Math.random() * notes.length)];
          showToast(note);
          break;
        }
        case 'pen_holder': {
          if (soundEnabled) playPenClinkSound();
          showToast('✏️ Stationery Holder: Ready for whiteboard system design');
          break;
        }
        case 'chair': {
          if (soundEnabled) playChairSwivelSound();
          showToast('🪑 Ergonomic Swivel Chair: Smooth 360° workstation rotation');
          break;
        }
        default:
          break;
      }
    },
    [
      soundEnabled,
      toggleLamp,
      openChestModal,
      openBookModal,
      openFurnaceModal,
      openQuestModal,
      openSignModal,
      openTerminal,
      showToast,
      triggerInteraction,
    ]
  );

  const currentTheme = SCREEN_THEMES[themeIndex];

  const value = useMemo(
    () => ({
      lampOn,
      toggleLamp,
      setLampState,
      currentTheme,
      themeIndex,
      cycleScreenTheme,
      setThemeById,
      soundEnabled,
      toggleSound,
      toastMessage,
      showToast,
      isTerminalOpen,
      openTerminal,
      closeTerminal,
      toggleTerminal,
      hoveredObject,
      setHoveredObject,
      activeInteraction,
      interactWithObject,
      isChestOpen,
      toggleChest,
      sceneMode,
      toggleSceneMode,
      activeModal,
      setActiveModal,
      openChestModal,
      openBookModal,
      openFurnaceModal,
      openQuestModal,
      openSignModal,
      closeAllModals,
    }),
    [
      lampOn,
      toggleLamp,
      setLampState,
      currentTheme,
      themeIndex,
      cycleScreenTheme,
      setThemeById,
      soundEnabled,
      toggleSound,
      toastMessage,
      showToast,
      isTerminalOpen,
      openTerminal,
      closeTerminal,
      toggleTerminal,
      hoveredObject,
      activeInteraction,
      interactWithObject,
      isChestOpen,
      toggleChest,
      sceneMode,
      toggleSceneMode,
      activeModal,
      openChestModal,
      openBookModal,
      openFurnaceModal,
      openQuestModal,
      openSignModal,
      closeAllModals,
    ]
  );

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export default WorkspaceProvider;
