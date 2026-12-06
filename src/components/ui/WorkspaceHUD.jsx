import { useWorkspace } from '../../hooks/useWorkspace';
import {
  playMinecraftClickSound,
  playXpOrbSound,
  playLevelUpSound,
} from '../../utils/soundEffects';

export function WorkspaceHUD() {
  const {
    lampOn,
    toggleLamp,
    currentTheme,
    cycleScreenTheme,
    soundEnabled,
    toggleSound,
    toastMessage,
    showToast,
    openTerminal,
    hoveredObject,
    sceneMode,
    openChestModal,
    openBookModal,
    openFurnaceModal,
    openQuestModal,
    openSignModal,
  } = useWorkspace();

  const handleAction = (callback) => {
    if (soundEnabled) {
      playMinecraftClickSound();
    }
    callback();
  };

  const handleXpClick = () => {
    if (soundEnabled) {
      playXpOrbSound();
      setTimeout(playLevelUpSound, 120);
    }
    if (showToast) {
      showToast('✨ +100 XP: Fullstack Engineer Mastery (Level 24)');
    }
  };

  return (
    <>
      {/* Minecraft Advancement / Toast Banner */}
      <div
        aria-live="polite"
        className={`fixed top-18 right-6 z-50 pointer-events-none transition-all duration-200 ease-out transform ${
          toastMessage
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 -translate-y-2 scale-95'
        }`}
      >
        {toastMessage && (
          <div className="mc-panel p-3 border-2 border-accent shadow-[0_4px_12px_rgba(0,0,0,0.8)] flex items-center gap-3">
            <span className="w-6 h-6 bg-accent border border-outline flex items-center justify-center text-xs font-pixel font-bold text-white shadow-[inset_0_1px_0_#ffffff]">
              !
            </span>
            <div>
              <div className="text-[10px] font-pixel text-accent uppercase tracking-wider">
                Workspace Action
              </div>
              <div className="text-xs font-pixel font-bold text-text">
                {toastMessage}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* PlayHorizon Floating Quest Objective Banner */}
      {sceneMode === 'minecraft' && (
        <div className="fixed top-18 left-6 z-30 pointer-events-auto select-none hidden lg:block max-w-xs">
          <div className="mc-panel p-3 border-2 border-accent/60 shadow-[0_6px_20px_rgba(0,0,0,0.8)] backdrop-blur-md">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-5 h-5 bg-[#5b3fd6] border border-outline flex items-center justify-center text-xs font-pixel font-bold text-white shadow-[inset_0_1px_0_#ffffff]">
                ⛏️
              </span>
              <span className="text-xs font-pixel font-bold text-accent uppercase tracking-wider">
                Quest: 3D Workspace
              </span>
            </div>
            <p className="text-[11px] font-pixel text-muted leading-relaxed">
              Drag to orbit 360° • Scroll to zoom • Click blocks, nametags, or press keys <span className="text-accent font-bold">[1-9]</span> to open in-game inventories.
            </p>
          </div>
        </div>
      )}

      {/* Minecraft Item Tooltip Indicator on 3D Object Hover */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-24 left-1/2 -translate-x-1/2 z-40 pointer-events-none select-none transition-all duration-150 ease-out transform ${
          hoveredObject
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 translate-y-2 scale-95 pointer-events-none'
        }`}
      >
        {hoveredObject && (
          <div className="px-3.5 py-2 bg-[#100028]/95 border-2 border-[#5b3fd6] shadow-[0_0_15px_rgba(91,63,214,0.4)] text-xs font-pixel text-text flex items-center gap-2">
            <span className="text-sm">{hoveredObject.icon}</span>
            <span className="font-bold text-[#8a74ff]">{hoveredObject.label}</span>
            <span className="text-muted/60">•</span>
            <span className="text-text">Click to {hoveredObject.action}</span>
          </div>
        )}
      </div>

      {/* Minecraft Player Status HUD (Hearts, Armor, XP Level) */}
      <div className="fixed bottom-19 left-1/2 -translate-x-1/2 sm:left-auto sm:right-6 sm:translate-x-0 z-40 pointer-events-auto select-none flex flex-col items-center sm:items-end gap-1">
        {/* Armor & Hearts Badges */}
        <div className="flex items-center gap-2.5 px-2.5 py-1 mc-panel text-[11px] font-pixel text-text shadow-md">
          {/* Armor Defense (Spring Security, JWT) */}
          <div
            className="flex items-center gap-0.5"
            title="Defense: 10/10 Enterprise Security (Spring Security, JWT, HTTPS)"
          >
            <span className="text-xs">🛡️</span>
            <span className="text-xs">🛡️</span>
            <span className="text-xs">🛡️</span>
            <span className="text-[10px] font-mono ml-0.5 text-muted">10/10</span>
          </div>

          <span className="text-muted/40">•</span>

          {/* Health Hearts (100% System SLA) */}
          <div
            className="flex items-center gap-0.5 text-[#ef4444]"
            title="Health: 100% Production SLA & Resilience"
          >
            <span className="text-xs">❤️</span>
            <span className="text-xs">❤️</span>
            <span className="text-xs">❤️</span>
            <span className="text-[10px] font-mono ml-0.5 text-[#45c27a]">100%</span>
          </div>
        </div>

        {/* Experience Bar & Level 24 Badge */}
        <button
          type="button"
          onClick={handleXpClick}
          title="Level 24 Fullstack Engineer (Click to collect XP)"
          className="relative w-44 sm:w-52 h-2.5 bg-[#0a0814] border border-[#07060b] shadow-[inset_0_1px_2px_rgba(0,0,0,0.8)] cursor-pointer group flex items-center justify-center"
        >
          {/* Green XP Fill Bar */}
          <div className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-[#22c55e] to-[#4ade80] shadow-[0_0_6px_rgba(74,222,128,0.6)] w-[82%]" />

          {/* XP Level Number Badge (Floating Green) */}
          <span className="relative z-10 font-pixel font-bold text-[11px] text-[#55ff55] drop-shadow-[0_1px_1px_#000000] group-hover:scale-110 transition-transform">
            24
          </span>
        </button>
      </div>

      {/* Minecraft Inventory Hotbar HUD (9 Quick Slots synced with 1-9 Keys) */}
      <aside
        aria-label="Minecraft Workspace Hotbar"
        className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 p-1 mc-panel flex items-center gap-1 pointer-events-auto shadow-[0_8px_24px_rgba(0,0,0,0.85)] max-w-[98vw] overflow-x-auto"
      >
        {/* Slot 1: Redstone Lamp */}
        <button
          type="button"
          onClick={() => handleAction(toggleLamp)}
          title={`Redstone Lamp: ${lampOn ? 'ON' : 'OFF'} (Press 1 or click)`}
          aria-label={lampOn ? 'Turn redstone desk lamp off' : 'Turn redstone desk lamp on'}
          className={`relative p-1.5 sm:p-2 mc-slot flex items-center gap-1 cursor-pointer transition-all duration-100 hover:border-accent ${
            lampOn
              ? 'bg-[#2a1e0c] border-[#f0b84f] shadow-[inset_0_0_8px_rgba(240,184,79,0.3)]'
              : 'hover:bg-[#1a1727]'
          }`}
        >
          <span className="text-sm leading-none">{lampOn ? '💡' : '🌑'}</span>
          <span className="hidden xl:inline font-pixel text-xs text-text">Lamp</span>
          <span className="font-pixel text-[10px] text-accent font-bold ml-0.5">1</span>
        </button>

        {/* Slot 2: CRT Screen Theme */}
        <button
          type="button"
          onClick={() => handleAction(cycleScreenTheme)}
          title={`Cycle CRT screen map. Current: ${currentTheme.label} (Press 2 or click)`}
          aria-label={`Cycle CRT terminal theme. Current: ${currentTheme.label}`}
          className="relative p-1.5 sm:p-2 mc-slot flex items-center gap-1 cursor-pointer transition-all duration-100 hover:border-accent hover:bg-[#1a1727]"
        >
          <span
            className="w-3 h-3 border border-outline shrink-0 shadow-[0_0_4px_currentColor]"
            style={{ backgroundColor: currentTheme.emissive, color: currentTheme.emissive }}
          />
          <span className="hidden xl:inline font-pixel text-xs text-text">Theme</span>
          <span className="font-pixel text-[10px] text-accent font-bold ml-0.5">2</span>
        </button>

        {/* Slot 3: Command Block Terminal */}
        <button
          type="button"
          onClick={() => handleAction(openTerminal)}
          title="Command Block CLI: Open Terminal Modal (Press 3, `, or click)"
          aria-label="Open Retro Terminal CLI"
          className="relative p-1.5 sm:p-2 mc-slot flex items-center gap-1 cursor-pointer transition-all duration-100 hover:border-[#45c27a] hover:bg-[#12281c]"
        >
          <span className="font-pixel text-xs font-bold text-[#45c27a] leading-none">&gt;_</span>
          <span className="hidden xl:inline font-pixel text-xs text-[#45c27a]">CLI</span>
          <span className="font-pixel text-[10px] text-accent font-bold ml-0.5">3</span>
        </button>

        {/* Slot 4: Note Block Audio Toggle */}
        <button
          type="button"
          onClick={() => handleAction(toggleSound)}
          title={soundEnabled ? 'Audio SFX: Enabled (Press 4)' : 'Audio SFX: Muted (Press 4)'}
          aria-label={soundEnabled ? 'Mute Minecraft sound effects' : 'Enable Minecraft sound effects'}
          className={`relative p-1.5 sm:p-2 mc-slot flex items-center gap-1 cursor-pointer transition-all duration-100 hover:border-accent ${
            soundEnabled ? 'text-accent hover:bg-[#1a1727]' : 'text-muted/50 hover:bg-[#1a1727]'
          }`}
        >
          <span className="text-sm leading-none">{soundEnabled ? '🔊' : '🔇'}</span>
          <span className="hidden xl:inline font-pixel text-xs text-text">SFX</span>
          <span className="font-pixel text-[10px] text-accent font-bold ml-0.5">4</span>
        </button>

        {/* Slot 5: Projects Chest */}
        <button
          type="button"
          onClick={() => handleAction(openChestModal)}
          title="Loot Chest: View Engineering Projects (Press 5 or click)"
          aria-label="Open Projects Loot Chest"
          className="relative p-1.5 sm:p-2 mc-slot flex items-center gap-1 cursor-pointer transition-all duration-100 hover:border-[#f0b84f] hover:bg-[#2b1f13]"
        >
          <span className="text-sm leading-none">📦</span>
          <span className="hidden md:inline font-pixel text-xs text-[#f0b84f]">Projects</span>
          <span className="font-pixel text-[10px] text-[#f0b84f] font-bold ml-0.5">5</span>
        </button>

        {/* Slot 6: Codex / Book */}
        <button
          type="button"
          onClick={() => handleAction(openBookModal)}
          title="Enchanted Codex: Read About Me & Philosophy (Press 6 or click)"
          aria-label="Open About Me Book"
          className="relative p-1.5 sm:p-2 mc-slot flex items-center gap-1 cursor-pointer transition-all duration-100 hover:border-accent hover:bg-[#1a1727]"
        >
          <span className="text-sm leading-none">📚</span>
          <span className="hidden md:inline font-pixel text-xs text-text">Codex</span>
          <span className="font-pixel text-[10px] text-accent font-bold ml-0.5">6</span>
        </button>

        {/* Slot 7: Tech Stack Furnace */}
        <button
          type="button"
          onClick={() => handleAction(openFurnaceModal)}
          title="Furnace: Smelting Tech Stack & Microservices (Press 7 or click)"
          aria-label="Open Tech Stack Furnace"
          className="relative p-1.5 sm:p-2 mc-slot flex items-center gap-1 cursor-pointer transition-all duration-100 hover:border-[#ff8a78] hover:bg-[#281313]"
        >
          <span className="text-sm leading-none">🔥</span>
          <span className="hidden md:inline font-pixel text-xs text-[#ff8a78]">Furnace</span>
          <span className="font-pixel text-[10px] text-[#ff8a78] font-bold ml-0.5">7</span>
        </button>

        {/* Slot 8: Steve Quest / Hire Me */}
        <button
          type="button"
          onClick={() => handleAction(openQuestModal)}
          title="Steve / Thong NPC Quest: Hire Me & Experience (Press 8 or click)"
          aria-label="Open NPC Quest"
          className="relative p-1.5 sm:p-2 mc-slot flex items-center gap-1 cursor-pointer transition-all duration-100 hover:border-[#f0b84f] hover:bg-[#282210]"
        >
          <span className="text-sm leading-none">🧙‍♂️</span>
          <span className="hidden md:inline font-pixel text-xs text-[#f0b84f]">Quest</span>
          <span className="font-pixel text-[10px] text-[#f0b84f] font-bold ml-0.5">8</span>
        </button>

        {/* Slot 9: Wooden Signpost Contact */}
        <button
          type="button"
          onClick={() => handleAction(openSignModal)}
          title="Signpost: Contact, Email & Socials (Press 9 or click)"
          aria-label="Open Contact Sign"
          className="relative p-1.5 sm:p-2 mc-slot flex items-center gap-1 cursor-pointer transition-all duration-100 hover:border-accent hover:bg-[#1a1727]"
        >
          <span className="text-sm leading-none">📜</span>
          <span className="hidden md:inline font-pixel text-xs text-text">Contact</span>
          <span className="font-pixel text-[10px] text-accent font-bold ml-0.5">9</span>
        </button>
      </aside>
    </>
  );
}

export default WorkspaceHUD;
