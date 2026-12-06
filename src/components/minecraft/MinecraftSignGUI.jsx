import { useState } from 'react';
import { useWorkspace } from '../../hooks/useWorkspace';
import { profile } from '../../data/profile';
import { playMinecraftClickSound, playXpOrbSound } from '../../utils/soundEffects';

export function MinecraftSignGUI() {
  const { activeModal, closeAllModals, soundEnabled, showToast } = useWorkspace();
  const [copied, setCopied] = useState(false);

  if (activeModal !== 'sign') return null;

  const handleCopy = () => {
    if (soundEnabled) playXpOrbSound();
    if (typeof navigator !== 'undefined' && navigator.clipboard && profile.email) {
      navigator.clipboard.writeText(profile.email);
      setCopied(true);
      if (showToast) {
        showToast('📋 Copied: ' + profile.email);
      }
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleClose = () => {
    if (soundEnabled) playMinecraftClickSound();
    closeAllModals();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Wooden Signpost Contact"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm pointer-events-auto"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-md bg-[#b88748] text-[#2c1909] border-8 border-[#633b17] shadow-[inset_3px_3px_0_#d8a86c,inset_-3px_-3px_0_#4a290d,0_25px_50px_rgba(0,0,0,0.9)] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Ribbon */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-[#825022]">
          <div className="flex items-center gap-2">
            <span className="text-xl">📜</span>
            <span className="font-pixel text-xs font-bold uppercase tracking-wider text-[#3d230d]">
              Oak Signpost · Direct Contact
            </span>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="w-7 h-7 bg-[#825022] border-2 border-[#3d230d] hover:bg-[#965c27] active:translate-y-0.5 text-xs font-pixel font-bold flex items-center justify-center text-white cursor-pointer"
            aria-label="Close signpost"
          >
            ✕
          </button>
        </div>

        {/* Oak Sign Face */}
        <div className="p-4 bg-[#9c6f37] border-4 border-[#633b17] shadow-[inset_2px_2px_0_#4a290d,inset_-2px_-2px_0_#c49457] text-center mb-6">
          <p className="font-pixel text-sm font-bold text-[#201104] tracking-wide mb-1">
            -- TRUONG TAM THONG --
          </p>
          <p className="font-pixel text-xs text-[#201104] mb-2">
            Fullstack Web &amp; Distributed Systems
          </p>
          <div className="inline-block px-3 py-1 bg-[#201104] text-[#55ff55] font-mono text-xs font-bold my-1 border border-[#3d230d]">
            {profile.email}
          </div>
          <p className="font-pixel text-[11px] text-[#201104] mt-2">
            Open for Full-time &amp; Contract Missions
          </p>
        </div>

        {/* Contact Action Buttons */}
        <div className="space-y-2.5">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="flex-1 py-2.5 px-3 bg-[#45c27a] text-black border-2 border-[#15803d] shadow-[inset_0_2px_0_#86efac,inset_0_-3px_0_#15803d] font-pixel text-xs font-bold uppercase hover:brightness-110 active:translate-y-0.5 cursor-pointer flex items-center justify-center gap-1.5"
            >
              <span>📋</span>
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Email Address'}</span>
            </button>
            <a
              href={`mailto:${profile.email}`}
              className="py-2.5 px-3 bg-[#2d1f4d] text-white border-2 border-[#07060b] shadow-[inset_0_2px_0_#8a74ff,inset_0_-3px_0_#1f1438] font-pixel text-xs font-bold uppercase hover:brightness-110 active:translate-y-0.5 cursor-pointer flex items-center justify-center"
              title="Open default email client"
            >
              ✉️
            </a>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {profile.socials.github && (
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                className="py-2 px-3 bg-[#3d230d] text-white border-2 border-[#201104] shadow-[inset_0_2px_0_#633b17,inset_0_-2px_0_#100802] font-pixel text-xs font-bold uppercase hover:bg-[#523012] flex items-center justify-center gap-1.5"
              >
                <span>💻</span>
                <span>GitHub</span>
              </a>
            )}
            {profile.socials.linkedin && (
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="py-2 px-3 bg-[#1d4ed8] text-white border-2 border-[#1e3a8a] shadow-[inset_0_2px_0_#60a5fa,inset_0_-2px_0_#172554] font-pixel text-xs font-bold uppercase hover:brightness-110 flex items-center justify-center gap-1.5"
              >
                <span>💼</span>
                <span>LinkedIn</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MinecraftSignGUI;
