import { useWorkspace } from '../../hooks/useWorkspace';
import { profile } from '../../data/profile';
import { playVillagerSound, playXpOrbSound } from '../../utils/soundEffects';

export function MinecraftQuestGUI() {
  const { activeModal, closeAllModals, openSignModal, soundEnabled } = useWorkspace();

  if (activeModal !== 'quest') return null;

  const handleAcceptQuest = () => {
    if (soundEnabled) {
      playXpOrbSound();
    }
    openSignModal();
  };

  const handleDownloadResume = () => {
    if (soundEnabled) {
      playXpOrbSound();
    }
  };

  const handleClose = () => {
    if (soundEnabled) {
      playVillagerSound();
    }
    closeAllModals();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Developer Quest Dialogue"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm pointer-events-auto"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-lg bg-[#c6c6c6] text-[#222222] border-4 border-[#373737] shadow-[inset_2px_2px_0_#ffffff,inset_-2px_-2px_0_#555555,0_20px_40px_rgba(0,0,0,0.9)] p-5 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Ribbon */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-[#555555]">
          <div className="flex items-center gap-2">
            <span className="text-xl">🧙‍♂️</span>
            <div>
              <h2 className="font-pixel text-base sm:text-lg font-bold text-[#222222]">
                {profile.name}
              </h2>
              <p className="text-[10px] font-mono text-[#55ff55] bg-[#373737] px-1.5 py-0.2 inline-block">
                Level 24 Fullstack Engineer · Quest Giver
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="w-7 h-7 bg-[#8f8f8f] border-2 border-[#373737] hover:bg-[#a0a0a0] active:translate-y-0.5 text-xs font-pixel font-bold flex items-center justify-center text-[#222222] cursor-pointer"
            aria-label="Close dialogue"
          >
            ✕
          </button>
        </div>

        {/* NPC Dialogue Box */}
        <div className="p-4 bg-[#8b8b8b] border-2 border-[#373737] shadow-[inset_2px_2px_0_#373737,inset_-2px_-2px_0_#ffffff] mb-5">
          <p className="font-pixel text-xs sm:text-sm text-[#222222] leading-relaxed mb-3">
            &ldquo;Greetings, traveler! I architect fullstack web experiences combining reactive, high-performance UIs in React 19 with robust, decoupled microservices in Java Spring Boot.&rdquo;
          </p>
          <div className="p-2.5 bg-[#e2e2e2] border-2 border-[#373737] text-xs font-body text-[#373737] space-y-1">
            <p className="font-pixel font-bold text-[11px] text-[#222222] uppercase">
              Active Quest Objectives:
            </p>
            <p className="flex items-center gap-2">
              <span className="text-[#22c55e] font-bold">✔</span> Architect end-to-end web platforms (React 19, Next.js, Three.js)
            </p>
            <p className="flex items-center gap-2">
              <span className="text-[#22c55e] font-bold">✔</span> Engineer high-throughput microservices (Java, Spring Boot, PostgreSQL)
            </p>
            <p className="flex items-center gap-2">
              <span className="text-[#22c55e] font-bold">✔</span> Ship containerized code with 100% CI/CD automated test rigor
            </p>
          </div>
        </div>

        {/* Quest Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <button
            type="button"
            onClick={handleAcceptQuest}
            className="w-full sm:w-auto flex-1 px-5 py-3 bg-[#5b3fd6] text-white border-2 border-[#07060b] shadow-[inset_0_2px_0_#8a74ff,inset_0_-3px_0_#3a2694] font-pixel text-xs font-bold uppercase tracking-wider hover:brightness-110 active:translate-y-0.5 cursor-pointer flex items-center justify-center gap-2"
          >
            <span>⚔️</span>
            <span>Accept Quest: Hire Me</span>
          </button>

          {profile.resume && (
            <a
              href={profile.resume}
              download="Truong_Tam_Thong_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              onClick={handleDownloadResume}
              className="w-full sm:w-auto px-5 py-3 bg-[#2b2641] text-[#f4f2ff] border-2 border-[#07060b] shadow-[inset_0_2px_0_#3d3560,inset_0_-3px_0_#07060b] font-pixel text-xs font-bold uppercase tracking-wider hover:brightness-115 active:translate-y-0.5 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>📜</span>
              <span>Claim Reward: Resume</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default MinecraftQuestGUI;
