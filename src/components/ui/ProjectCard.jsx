import { useWorkspace } from '../../hooks/useWorkspace';
import { playMinecraftClickSound } from '../../utils/soundEffects';

export function ProjectCard({ project, index = 1 }) {
  const hasLiveLink = Boolean(project.links?.live && project.links.live.trim() !== '');
  const hasRepoLink = Boolean(project.links?.repo && project.links.repo.trim() !== '');
  const { soundEnabled } = useWorkspace();

  const handleLinkClick = () => {
    if (soundEnabled) {
      playMinecraftClickSound();
    }
  };

  const formattedIndex = index < 10 ? `0${index}` : `${index}`;

  return (
    <article className="group mc-panel flex flex-col justify-between transition-all duration-200 pointer-events-auto hover:border-accent hover:-translate-y-1">
      <div>
        {/* Project Image Frame */}
        <div className="relative aspect-video w-full overflow-hidden bg-[#0c0a16] border-b-2 border-outline">
          {project.image ? (
            <>
              <img
                src={project.image}
                alt={`${project.title} screenshot`}
                width={640}
                height={360}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:group-hover:transform-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e0b26]/90 via-transparent to-transparent pointer-events-none opacity-60" />
            </>
          ) : (
            <div
              className="w-full h-full flex flex-col items-center justify-center bg-[#120f26] p-6 text-center select-none"
              aria-label={`${project.title} placeholder visual`}
            >
              <div className="w-12 h-12 mc-slot flex items-center justify-center text-accent mb-3">
                <span className="font-pixel text-xl font-bold">#</span>
              </div>
              <span className="text-xs font-pixel text-muted tracking-wide uppercase">
                Preview coming soon
              </span>
            </div>
          )}

          {/* Top-Right Index Pill */}
          <div className="absolute top-3 right-3 mc-slot px-2 py-0.5 text-[11px] font-pixel text-accent font-bold">
            {formattedIndex}
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3 className="text-lg sm:text-xl font-pixel font-bold text-text group-hover:text-accent transition-colors duration-150">
              {project.title}
            </h3>
            {project.role && (
              <span className="mc-slot px-2.5 py-1 text-[10px] font-pixel font-bold text-accent shrink-0 uppercase tracking-wider">
                {project.role}
              </span>
            )}
          </div>

          <p className="text-sm font-body text-muted leading-relaxed mb-5">
            {project.summary}
          </p>

          {/* Tech Stack Tags as Minecraft Inventory Item Badges */}
          {project.stack && project.stack.length > 0 && (
            <ul className="flex flex-wrap gap-1.5 mb-2" aria-label="Technologies used">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="mc-slot text-[11px] font-mono text-muted px-2 py-0.5"
                >
                  {tech}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Card Footer / Links */}
      {(hasLiveLink || hasRepoLink) && (
        <div className="px-6 py-4 bg-[#120f26] border-t-2 border-outline flex items-center gap-3">
          {hasLiveLink && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noreferrer"
              onClick={handleLinkClick}
              className="mc-button mc-button-primary px-3.5 py-1.5 text-xs font-pixel"
            >
              <span>Live Demo</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
          {hasRepoLink && (
            <a
              href={project.links.repo}
              target="_blank"
              rel="noreferrer"
              onClick={handleLinkClick}
              className="mc-button mc-button-secondary px-3.5 py-1.5 text-xs font-pixel"
            >
              <span>Source Code</span>
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export default ProjectCard;
