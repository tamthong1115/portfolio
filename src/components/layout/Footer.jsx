import { profile } from '../../data/profile';
import { sections } from '../../data/sections';
import { useWorkspace } from '../../hooks/useWorkspace';
import { playMinecraftClickSound } from '../../utils/soundEffects';
import Container from './Container';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { soundEnabled } = useWorkspace();

  const handleLinkClick = () => {
    if (soundEnabled) {
      playMinecraftClickSound();
    }
  };

  return (
    <footer className="border-t-2 border-outline bg-[#07060f]/95 py-12 relative z-10 shadow-[0_-2px_0_#07060b]">
      <Container className="flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:items-start items-center text-center sm:text-left gap-1">
          <p className="font-pixel font-bold text-text text-base sm:text-lg uppercase tracking-wider">
            {profile.name}
          </p>
          <p className="text-xs text-muted font-body">
            &copy; {currentYear} {profile.name}. All rights reserved.
          </p>
          <p className="text-[11px] text-muted/60 font-mono mt-1">
            Not an official Minecraft product. Inspired by playhorizon.dev.
          </p>
        </div>

        {/* Section Links */}
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {sections.map((sec) => (
              <li key={sec.id}>
                <a
                  href={`#${sec.id}`}
                  onClick={handleLinkClick}
                  className="text-xs font-pixel uppercase tracking-wider text-muted hover:text-accent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {sec.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* External Links */}
        <div className="flex items-center gap-3">
          {profile.email && (
            <a
              href={`mailto:${profile.email}`}
              onClick={handleLinkClick}
              className="mc-button mc-button-secondary text-xs px-3 py-1 font-pixel"
            >
              Email
            </a>
          )}
          {profile.links.github && (
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              onClick={handleLinkClick}
              className="mc-button mc-button-secondary text-xs px-3 py-1 font-pixel"
            >
              GitHub
            </a>
          )}
          {profile.links.linkedin && (
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              onClick={handleLinkClick}
              className="mc-button mc-button-secondary text-xs px-3 py-1 font-pixel"
            >
              LinkedIn
            </a>
          )}
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
