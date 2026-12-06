import { useState, useEffect } from 'react';
import { profile } from '../../data/profile';
import { sections } from '../../data/sections';
import { useWorkspace } from '../../hooks/useWorkspace';
import { playMinecraftClickSound } from '../../utils/soundEffects';
import Container from './Container';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(sections[0]?.id || 'hero');
  const {
    soundEnabled,
    sceneMode,
    openChestModal,
    openBookModal,
    openSignModal,
    closeAllModals,
  } = useWorkspace();

  const handleNavClick = (sectionId) => {
    if (soundEnabled) {
      playMinecraftClickSound();
    }
    if (sceneMode === 'minecraft') {
      if (sectionId === 'projects') {
        openChestModal();
      } else if (sectionId === 'about') {
        openBookModal();
      } else if (sectionId === 'contact') {
        openSignModal();
      } else if (sectionId === 'hero') {
        closeAllModals();
      }
    }
  };

  // Handle active section detection via IntersectionObserver
  useEffect(() => {
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      root: null,
      rootMargin: '-25% 0px -45% 0px',
      threshold: 0.1,
    });

    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Close mobile menu on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Lock background scroll when mobile drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const closeMenu = (sectionId) => {
    handleNavClick(sectionId);
    setIsOpen(false);
  };

  return (
    <>
      {/* Skip to content link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-face focus:text-white focus:font-pixel focus:border-2 focus:border-outline focus:shadow-lg focus:outline-none"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 bg-[#0e0b26]/95 backdrop-blur-md border-b-2 border-outline shadow-[0_2px_0_#07060b] transition-colors duration-200">
        <Container className="flex items-center justify-between py-3">
          {/* Logo / Brand with blocky pixel mark and server status */}
          <div className="flex items-center gap-3">
            <a
              href={`#${sections[0]?.id || 'hero'}`}
              onClick={() => handleNavClick('hero')}
              className="flex items-center gap-2.5 font-pixel font-bold text-lg sm:text-xl text-text tracking-wide uppercase hover:text-accent transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span className="w-5 h-5 bg-face border border-outline shadow-[inset_0_1px_0_#8a74ff,inset_0_-2px_0_#3a2694] flex items-center justify-center shrink-0">
                <span className="w-2 h-2 bg-text shadow-[0_0_2px_#ffffff]" />
              </span>
              <span>{profile.name}</span>
            </a>

            <div className="hidden sm:flex items-center gap-1.5 px-2 py-0.5 bg-[#120f26] border border-outline text-[10px] font-pixel text-accent">
              <span className="w-2 h-2 rounded-full bg-[#45c27a] animate-pulse" />
              <span>20.0 TPS • PLAYHORIZON</span>
            </div>
          </div>

          {/* Desktop Navigation & Resume */}
          <div className="hidden md:flex items-center gap-4">
            <nav aria-label="Primary navigation">
              <ul className="flex items-center gap-1 lg:gap-2">
                {sections.map((section) => {
                  const isActive = activeSection === section.id;
                  return (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        onClick={() => handleNavClick(section.id)}
                        className={`relative px-3.5 py-1.5 font-pixel text-sm uppercase tracking-wider transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                          isActive
                            ? 'text-white font-bold bg-surface shadow-[inset_0_-3px_0_var(--color-accent)]'
                            : 'text-muted hover:text-text hover:bg-surface/60'
                        }`}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        {section.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {profile.resume && (
              <a
                href={profile.resume}
                download="Truong_Tam_Thong_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                onClick={() => handleNavClick('resume')}
                className="mc-button mc-button-primary px-3 py-1.5 text-xs font-pixel"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="square" strokeLinejoin="miter" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>
                <span>Resume</span>
              </a>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden mc-button mc-button-secondary p-2 text-muted hover:text-text"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => {
              handleNavClick();
              setIsOpen((prev) => !prev);
            }}
          >
            <span className="sr-only">
              {isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            </span>
            {isOpen ? (
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2.5"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="square" strokeLinejoin="miter" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2.5"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="square" strokeLinejoin="miter" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            )}
          </button>
        </Container>
      </header>

      {/* Mobile Drawer Navigation */}
      {isOpen && (
        <div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 top-[53px] z-30 bg-[#0e0b26]/98 border-b-2 border-outline md:hidden flex flex-col justify-start p-6"
        >
          <nav aria-label="Mobile primary navigation" className="w-full">
            <ul className="flex flex-col gap-2.5">
              {sections.map((section) => {
                const isActive = activeSection === section.id;
                return (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      onClick={() => closeMenu(section.id)}
                      className={`block py-3 px-4 text-base font-pixel uppercase tracking-wider transition-colors border-2 ${
                        isActive
                          ? 'bg-surface border-accent text-white font-bold shadow-[inset_0_2px_0_var(--color-bevel)]'
                          : 'bg-surface/40 border-outline text-muted hover:text-text hover:bg-surface/70'
                      }`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {section.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {profile.resume && (
            <div className="mt-6 pt-4 border-t-2 border-outline w-full">
              <a
                href={profile.resume}
                download="Truong_Tam_Thong_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                onClick={closeMenu}
                className="mc-button mc-button-primary w-full py-3.5 text-sm font-pixel"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="square" strokeLinejoin="miter" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          )}
        </div>
      )}
    </>
  );
}

export default Header;
