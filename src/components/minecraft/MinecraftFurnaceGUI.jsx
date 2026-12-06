import { useState } from 'react';
import { useWorkspace } from '../../hooks/useWorkspace';
import { playMinecraftClickSound, playCraftingPopSound } from '../../utils/soundEffects';

const INGREDIENTS = [
  {
    name: 'Java & Spring Boot',
    icon: '☕',
    tier: 'Backend Core',
    desc: 'Enterprise REST microservices, Spring Security, JPA/Hibernate, and scalable transaction boundaries.',
  },
  {
    name: 'React 19 & Next.js',
    icon: '⚛️',
    tier: 'Frontend Architecture',
    desc: 'Server components, reactive client state, Three.js WebGL rendering, and zero-layout-shift UI.',
  },
  {
    name: 'PostgreSQL & Redis',
    icon: '🐘',
    tier: 'Persistence & Cache',
    desc: 'Normalized relational schemas, ACID transactions, sub-millisecond in-memory caching.',
  },
  {
    name: 'Docker & Microservices',
    icon: '🐳',
    tier: 'Cloud & Infrastructure',
    desc: 'Containerized multi-service deployment, automated CI/CD pipelines, and zero-downtime releases.',
  },
];

export function MinecraftFurnaceGUI() {
  const { activeModal, closeAllModals, soundEnabled } = useWorkspace();
  const [selectedIngredient, setSelectedIngredient] = useState(INGREDIENTS[0]);

  if (activeModal !== 'furnace') return null;

  const handleSelect = (item) => {
    if (soundEnabled) playCraftingPopSound();
    setSelectedIngredient(item);
  };

  const handleClose = () => {
    if (soundEnabled) playMinecraftClickSound();
    closeAllModals();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cobblestone Furnace Smelter"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm pointer-events-auto"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-xl bg-[#c6c6c6] text-[#222222] border-4 border-[#373737] shadow-[inset_2px_2px_0_#ffffff,inset_-2px_-2px_0_#555555,0_20px_40px_rgba(0,0,0,0.9)] p-5 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-[#555555]">
          <div className="flex items-center gap-2">
            <span className="text-xl">🔥</span>
            <h2 className="font-pixel text-lg font-bold text-[#222222]">
              Cobblestone Furnace · Tech Smelter
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="w-7 h-7 bg-[#8f8f8f] border-2 border-[#373737] hover:bg-[#a0a0a0] active:translate-y-0.5 text-xs font-pixel font-bold flex items-center justify-center text-[#222222] cursor-pointer"
            aria-label="Close furnace"
          >
            ✕
          </button>
        </div>

        {/* Minecraft Smelting Core Layout */}
        <div className="p-4 bg-[#8b8b8b] border-2 border-[#373737] shadow-[inset_2px_2px_0_#373737,inset_-2px_-2px_0_#ffffff] mb-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Input & Fuel Column */}
            <div className="flex flex-col items-center gap-2">
              <span className="text-[10px] font-pixel text-[#373737] uppercase font-bold">
                Smelted Skill
              </span>
              <div className="w-16 h-16 bg-[#8b8b8b] border-2 border-[#373737] shadow-[inset_2px_2px_0_#373737,inset_-2px_-2px_0_#ffffff] flex items-center justify-center text-3xl">
                {selectedIngredient.icon}
              </div>

              {/* Animated Fire Flame */}
              <div className="text-xl animate-pulse my-0.5 select-none" aria-hidden="true">
                🔥
              </div>

              {/* Fuel Slot */}
              <div className="w-12 h-12 bg-[#8b8b8b] border-2 border-[#373737] shadow-[inset_2px_2px_0_#373737,inset_-2px_-2px_0_#ffffff] flex items-center justify-center text-xl" title="Fuel: Infinite Coffee & Passion">
                ☕
              </div>
              <span className="text-[9px] font-mono text-[#444444]">
                Fuel: 100%
              </span>
            </div>

            {/* Smelting Arrow */}
            <div className="flex flex-col items-center">
              <span className="font-pixel text-xl sm:text-2xl font-bold text-[#373737]">
                ====&gt;
              </span>
              <span className="font-pixel text-[10px] text-[#22c55e] font-bold">
                ACTIVE
              </span>
            </div>

            {/* Output Product Slot */}
            <div className="flex flex-col items-center gap-2">
              <span className="text-[10px] font-pixel text-[#373737] uppercase font-bold">
                Output Product
              </span>
              <div className="w-20 h-20 bg-[#9e9e9e] border-2 border-[#373737] shadow-[inset_2px_2px_0_#373737,inset_-2px_-2px_0_#ffffff] flex flex-col items-center justify-center p-1 text-center">
                <span className="text-2xl mb-0.5">🚀</span>
                <span className="font-pixel text-[9px] font-bold leading-tight text-[#222222]">
                  Production System
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Selected Skill Description */}
        <div className="p-3 bg-[#e2e2e2] border-2 border-[#373737] mb-4">
          <div className="flex items-center justify-between mb-1">
            <span className="font-pixel text-sm font-bold text-[#222222]">
              {selectedIngredient.name}
            </span>
            <span className="font-mono text-xs px-2 py-0.5 bg-[#373737] text-[#55ff55]">
              {selectedIngredient.tier}
            </span>
          </div>
          <p className="font-body text-xs text-[#373737] leading-relaxed">
            {selectedIngredient.desc}
          </p>
        </div>

        {/* Select Ingredient Slots */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {INGREDIENTS.map((ing) => {
            const isSelected = selectedIngredient.name === ing.name;
            return (
              <button
                key={ing.name}
                type="button"
                onClick={() => handleSelect(ing)}
                className={`p-2 border-2 border-[#373737] flex items-center gap-2 cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-[#55ff55]/20 border-[#22c55e]'
                    : 'bg-[#8b8b8b] hover:bg-[#999999]'
                }`}
              >
                <span className="text-xl">{ing.icon}</span>
                <span className="font-pixel text-[11px] font-bold text-[#222222] truncate text-left">
                  {ing.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default MinecraftFurnaceGUI;
