import { useState } from 'react';
import { useWorkspace } from '../../hooks/useWorkspace';
import { profile } from '../../data/profile';
import { playMinecraftClickSound, playPageFlipSound } from '../../utils/soundEffects';

export function MinecraftBookGUI() {
  const { activeModal, closeAllModals, soundEnabled } = useWorkspace();
  const [currentPage, setCurrentPage] = useState(0);

  if (activeModal !== 'book') return null;

  const pages = [
    {
      title: 'Chapter I: The Fullstack Odyssey',
      content: [
        `Greetings, traveler! I am ${profile.name}, a Fullstack Engineer dedicated to engineering scalable web architectures and resilient distributed systems.`,
        'My journey blends reactive frontends in React 19 and Next.js with high-throughput Java microservices in Spring Boot.',
        'Whether designing sub-second REST APIs, database schemas in PostgreSQL, or WebGL 3D worlds, I prioritize reliability, speed, and clean code craftsmanship.',
      ],
      footer: 'Author: Truong Tam Thong',
    },
    {
      title: 'Chapter II: The Engineering Codex',
      content: [
        "1. Readable & Maintainable: 'Programs must be written for people to read, and only incidentally for machines to execute.'",
        '2. Decoupled & Resilient: Event-driven microservices, clean hexagonal architecture, and strict contract boundaries.',
        '3. Zero-Regret Automation: 100% automated test coverage, strict type contracts, and reproducible Docker container deployment.',
      ],
      footer: 'Rulebook of Clean Architecture',
    },
    {
      title: 'Chapter III: Production Ecosystem',
      content: [
        '• Frontend: React 19, Next.js, TypeScript, Tailwind CSS, Three.js, GSAP.',
        '• Backend: Java, Spring Boot, Spring Security, Node.js, RESTful APIs, Kafka.',
        '• Data & Infra: PostgreSQL, Prisma, Redis, Docker, GitHub Actions, AWS.',
        '• Status: Open to Full-time and Contract Engineering Opportunities.',
      ],
      footer: 'Ecosystem & Production Systems',
    },
  ];

  const handleNextPage = () => {
    if (currentPage < pages.length - 1) {
      if (soundEnabled) playPageFlipSound();
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      if (soundEnabled) playPageFlipSound();
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleClose = () => {
    if (soundEnabled) playMinecraftClickSound();
    closeAllModals();
  };

  const activePage = pages[currentPage];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Enchanted Book and Quill"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm pointer-events-auto"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-lg bg-[#ebd9b4] text-[#331c0e] border-8 border-[#5b3921] shadow-[inset_3px_3px_0_#fffaeb,inset_-3px_-3px_0_#9a7049,0_25px_50px_rgba(0,0,0,0.9)] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Book Header Ribbon */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-[#b5956f]">
          <div className="flex items-center gap-2">
            <span className="text-xl">📖</span>
            <span className="font-pixel text-xs sm:text-sm font-bold uppercase tracking-wider text-[#734320]">
              Enchanted Developer Codex
            </span>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="w-7 h-7 bg-[#a57a53] border-2 border-[#3b220c] hover:bg-[#ba8d64] active:translate-y-0.5 text-xs font-pixel font-bold flex items-center justify-center text-white cursor-pointer"
            aria-label="Close book"
          >
            ✕
          </button>
        </div>

        {/* Page Content */}
        <div className="min-h-[220px] flex flex-col justify-between mb-6">
          <div>
            <h3 className="font-pixel text-base sm:text-lg font-bold text-[#3b220c] mb-4">
              {activePage.title}
            </h3>
            <div className="space-y-3 font-body text-xs sm:text-sm text-[#4a2e19] leading-relaxed">
              {activePage.content.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>
          <p className="mt-4 text-[11px] font-mono italic text-[#7a5438]">
            {activePage.footer}
          </p>
        </div>

        {/* Page Navigation Controls */}
        <div className="flex items-center justify-between pt-3 border-t-2 border-[#b5956f]">
          <button
            type="button"
            onClick={handlePrevPage}
            disabled={currentPage === 0}
            className={`px-3 py-1.5 font-pixel text-xs font-bold border-2 border-[#5b3921] ${
              currentPage === 0
                ? 'opacity-40 cursor-not-allowed bg-[#cfbc97]'
                : 'bg-[#a57a53] text-white hover:bg-[#ba8d64] cursor-pointer'
            }`}
          >
            &larr; Prev Page
          </button>

          <span className="font-pixel text-xs font-bold text-[#5b3921]">
            Page {currentPage + 1} of {pages.length}
          </span>

          <button
            type="button"
            onClick={handleNextPage}
            disabled={currentPage === pages.length - 1}
            className={`px-3 py-1.5 font-pixel text-xs font-bold border-2 border-[#5b3921] ${
              currentPage === pages.length - 1
                ? 'opacity-40 cursor-not-allowed bg-[#cfbc97]'
                : 'bg-[#a57a53] text-white hover:bg-[#ba8d64] cursor-pointer'
            }`}
          >
            Next Page &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}

export default MinecraftBookGUI;
