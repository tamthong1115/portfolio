import { useState, useEffect, useRef } from 'react';
import { useProgress } from '@react-three/drei';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useDeviceTier } from '../../hooks/useDeviceTier';

export function Loader({ onLoaded }) {
  const { progress, active } = useProgress();
  const prefersReducedMotion = useReducedMotion();
  const tier = useDeviceTier();
  const [isDismissed, setIsDismissed] = useState(false);
  const [isExited, setIsExited] = useState(false);
  const [minTimeElapsed, setMinTimeElapsed] = useState(false);
  const startTimeRef = useRef(0);

  // If low tier device, bypass loader immediately as 3D canvas is not rendered
  useEffect(() => {
    if (tier === 'low' && onLoaded) {
      onLoaded();
    }
  }, [tier, onLoaded]);

  // Enforce minimum 400ms display time to prevent jarring flash on fast networks
  useEffect(() => {
    startTimeRef.current = Date.now();
    const timer = setTimeout(
      () => {
        setMinTimeElapsed(true);
      },
      prefersReducedMotion ? 0 : 400
    );

    return () => clearTimeout(timer);
  }, [prefersReducedMotion]);

  // When loading is finished AND minTimeElapsed is true
  useEffect(() => {
    if ((progress >= 100 || !active) && minTimeElapsed && !isDismissed) {
      const delay = prefersReducedMotion ? 0 : 150;
      const fadeTimer = setTimeout(() => {
        setIsDismissed(true);
        if (prefersReducedMotion) {
          setIsExited(true);
          if (onLoaded) onLoaded();
        }
      }, delay);
      return () => clearTimeout(fadeTimer);
    }
  }, [progress, active, minTimeElapsed, isDismissed, prefersReducedMotion, onLoaded]);

  // Handle CSS transition completion to remove element from DOM
  useEffect(() => {
    if (isDismissed && !isExited && !prefersReducedMotion) {
      const exitTimer = setTimeout(() => {
        setIsExited(true);
        if (onLoaded) {
          onLoaded();
        }
      }, 500); // matches transition duration
      return () => clearTimeout(exitTimer);
    }
  }, [isDismissed, isExited, prefersReducedMotion, onLoaded]);

  const handleSkip = () => {
    setIsDismissed(true);
    if (prefersReducedMotion) {
      setIsExited(true);
      if (onLoaded) onLoaded();
    }
  };

  if (isExited || tier === 'low') {
    return null;
  }

  const displayPercent = Math.min(100, Math.round(progress));

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading 3D workspace"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--color-bg)] ${
        prefersReducedMotion ? '' : 'transition-opacity duration-500 ease-out'
      } ${isDismissed ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
    >
      {/* Skip Button - Always accessible in top right */}
      <div className="absolute top-6 right-6">
        <button
          type="button"
          onClick={handleSkip}
          className="mc-button mc-button-secondary px-3 py-1.5 text-xs font-pixel"
        >
          Skip 3D Intro &rarr;
        </button>
      </div>

      <div className="w-full max-w-xs px-6 flex flex-col items-center text-center mc-panel p-6">
        {/* Terminal/Workspace Branding */}
        <div className="mb-4 flex items-center gap-2">
          <span
            className={`inline-block w-2.5 h-2.5 bg-accent border border-outline ${
              prefersReducedMotion ? '' : 'animate-pulse'
            }`}
          />
          <span className="font-pixel font-bold text-sm tracking-wider uppercase text-text">
            Loading Workspace
          </span>
        </div>

        {/* Minecraft Style Progress Bar Container */}
        <div
          className="w-full h-3 mc-slot p-0.5 overflow-hidden"
          role="progressbar"
          aria-label="3D asset loading progress"
          aria-valuenow={displayPercent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className={`h-full bg-face ${
              prefersReducedMotion ? '' : 'transition-all duration-200 ease-out'
            } shadow-[inset_0_1px_0_#8a74ff,inset_0_-1px_0_#3a2694]`}
            style={{ width: `${displayPercent}%` }}
          />
        </div>

        {/* Percentage Counter */}
        <div className="mt-3 flex justify-between w-full text-xs text-muted font-pixel">
          <span>Loading Chunks</span>
          <span className="text-text font-bold">{displayPercent}%</span>
        </div>
      </div>
    </div>
  );
}

export default Loader;
