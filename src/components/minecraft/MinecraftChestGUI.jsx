import { useState } from 'react';
import { useWorkspace } from '../../hooks/useWorkspace';
import { projects } from '../../data/projects';
import { playMinecraftClickSound, playCraftingPopSound } from '../../utils/soundEffects';

const ITEM_ICONS = ['🗡️', '📖', '🧭', '🪙', '🧪', '🛡️', '📦', '📜'];

export function MinecraftChestGUI() {
  const { activeModal, closeAllModals, soundEnabled } = useWorkspace();
  const [selectedProject, setSelectedProject] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  if (activeModal !== 'chest') return null;

  const handleItemClick = (project) => {
    if (soundEnabled) playCraftingPopSound();
    setSelectedProject(project);
  };

  const handleClose = () => {
    if (soundEnabled) playMinecraftClickSound();
    closeAllModals();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Minecraft Chest Inventory"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm pointer-events-auto"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#c6c6c6] text-[#222222] border-4 border-[#373737] shadow-[inset_2px_2px_0_#ffffff,inset_-2px_-2px_0_#555555,0_20px_40px_rgba(0,0,0,0.9)] p-4 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-[#555555]">
          <div className="flex items-center gap-2">
            <span className="text-xl">📦</span>
            <h2 className="font-pixel text-lg sm:text-xl font-bold tracking-wide text-[#222222]">
              Large Chest Loot · Engineering Projects
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="w-7 h-7 bg-[#8f8f8f] border-2 border-[#373737] shadow-[inset_1px_1px_0_#ffffff,inset_-1px_-1px_0_#555555] hover:bg-[#a0a0a0] active:translate-y-0.5 text-xs font-pixel font-bold flex items-center justify-center text-[#222222] cursor-pointer"
            aria-label="Close chest"
          >
            ✕
          </button>
        </div>

        {/* 9x2 Minecraft Chest Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
          {projects.map((project, idx) => {
            const isHovered = hoveredIndex === idx;
            const isSelected = selectedProject?.id === project.id;
            const icon = ITEM_ICONS[idx % ITEM_ICONS.length];

            return (
              <div
                key={project.id}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => handleItemClick(project)}
                className={`relative p-3 bg-[#8b8b8b] border-2 border-[#373737] shadow-[inset_2px_2px_0_#373737,inset_-2px_-2px_0_#ffffff] cursor-pointer transition-transform hover:-translate-y-0.5 flex flex-col items-center text-center ${
                  isSelected ? 'ring-2 ring-[#55ff55] bg-[#9e9e9e]' : ''
                }`}
              >
                {/* Item Icon */}
                <span className="text-3xl mb-1 filter drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]">
                  {icon}
                </span>

                {/* Item Name */}
                <span className="font-pixel text-xs font-bold leading-tight line-clamp-2 text-[#222222]">
                  {project.title}
                </span>

                {/* Slot Level Pill */}
                <span className="mt-2 text-[10px] font-mono px-1.5 py-0.5 bg-[#373737] text-[#55ff55] font-bold">
                  LVL {idx + 1}
                </span>

                {/* Minecraft Tooltip on Hover */}
                {isHovered && !selectedProject && (
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 w-56 p-2.5 bg-[#100028]/95 border-2 border-[#5b3fd6] text-text text-left pointer-events-none shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
                    <p className="font-pixel text-xs font-bold text-[#55ffff] mb-1">
                      {project.title}
                    </p>
                    <p className="font-mono text-[11px] text-[#aaaaaa] mb-2 leading-relaxed">
                      {project.summary}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {project.stack.slice(0, 3).map((tech) => (
                        <span key={tech} className="px-1 py-0.5 bg-[#2d1f4d] text-[9px] font-mono text-[#ffaa00]">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Selected Project Inspection Panel */}
        {selectedProject ? (
          <div className="p-4 bg-[#8b8b8b] border-2 border-[#373737] shadow-[inset_2px_2px_0_#373737,inset_-2px_-2px_0_#ffffff]">
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              {selectedProject.image && (
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full sm:w-44 h-28 object-cover border-2 border-[#373737] shrink-0"
                />
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-pixel text-base font-bold text-[#222222]">
                    {selectedProject.title}
                  </h3>
                  <span className="text-xs font-mono px-2 py-0.5 bg-[#373737] text-[#55ff55]">
                    {selectedProject.role}
                  </span>
                </div>
                <p className="text-xs font-body text-[#373737] leading-relaxed mb-3">
                  {selectedProject.summary}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {selectedProject.stack.map((tech) => (
                    <span key={tech} className="px-1.5 py-0.5 bg-[#373737] text-[10px] font-mono text-[#ffaa00]">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  {selectedProject.links.repo && (
                    <a
                      href={selectedProject.links.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 bg-[#5b3fd6] text-white border-2 border-[#07060b] shadow-[inset_0_2px_0_#8a74ff,inset_0_-3px_0_#3a2694] font-pixel text-xs font-bold uppercase hover:brightness-110"
                    >
                      GitHub Repo &rarr;
                    </a>
                  )}
                  {selectedProject.links.live && (
                    <a
                      href={selectedProject.links.live}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 bg-[#45c27a] text-black border-2 border-[#07060b] shadow-[inset_0_2px_0_#a7f3d0,inset_0_-3px_0_#15803d] font-pixel text-xs font-bold uppercase hover:brightness-110"
                    >
                      Live Demo &rarr;
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="px-3 py-2 bg-[#c6c6c6] text-[#222222] border-2 border-[#373737] font-pixel text-xs hover:bg-[#d6d6d6]"
                  >
                    Back to Chest
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-center text-xs font-pixel text-[#555555]">
            Click any loot item slot above to inspect engineering architecture & source code.
          </p>
        )}
      </div>
    </div>
  );
}

export default MinecraftChestGUI;
