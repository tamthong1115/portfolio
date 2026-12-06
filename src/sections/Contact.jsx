import { useState } from 'react';
import { profile } from '../data/profile';
import { sections } from '../data/sections';
import { useWorkspace } from '../hooks/useWorkspace';
import { playMinecraftClickSound } from '../utils/soundEffects';
import Container from '../components/layout/Container';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const section = sections.find((s) => s.id === 'contact');
  const { soundEnabled } = useWorkspace();

  const handleSound = () => {
    if (soundEnabled) {
      playMinecraftClickSound();
    }
  };

  const handleCopyEmail = () => {
    handleSound();
    if (typeof navigator !== 'undefined' && navigator.clipboard && profile.email) {
      navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section
      id="contact"
      className="min-h-[100svh] min-h-[100dvh] flex items-center justify-center py-20 sm:py-24"
    >
      <Container>
        <div className="max-w-3xl p-6 sm:p-10 md:p-12 mc-panel pointer-events-auto transition-all duration-300">
          {/* Section Kicker */}
          <div className="mb-4">
            <p className="mc-kicker">
              <span>04</span>
              <span>{section?.label || 'Contact'} · Direct Frequency</span>
            </p>
          </div>

          <h2 className="text-2xl sm:text-4xl font-pixel font-bold text-text mb-4 sm:mb-6">
            Initiate Contact
          </h2>

          <p className="text-base font-body text-muted leading-relaxed mb-6">
            Currently open to fullstack engineering opportunities, distributed systems challenges, and collaborative ventures.
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-8">
            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                onClick={handleSound}
                className="text-xl sm:text-2xl lg:text-3xl font-pixel font-bold text-accent hover:text-white transition-colors duration-150 break-all"
              >
                {profile.email}
              </a>
            )}
            <button
              type="button"
              onClick={handleCopyEmail}
              title="Copy email to clipboard"
              aria-label="Copy email address to clipboard"
              className="mc-button mc-button-secondary px-3 py-1.5 text-xs font-pixel"
            >
              <span>{copied ? '✓ Copied' : '📋 Copy'}</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-4 pt-6 border-t-2 border-outline">
            {profile.links?.github && (
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                onClick={handleSound}
                className="mc-button mc-button-secondary px-5 py-3 text-xs sm:text-sm font-pixel"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                <span>GitHub Profile</span>
              </a>
            )}

            {profile.links?.linkedin && (
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                onClick={handleSound}
                className="mc-button mc-button-secondary px-5 py-3 text-xs sm:text-sm font-pixel"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
                <span>LinkedIn Connect</span>
              </a>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Contact;
