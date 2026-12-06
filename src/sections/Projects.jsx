import { projects } from '../data/projects';
import { sections } from '../data/sections';
import Container from '../components/layout/Container';
import ProjectCard from '../components/ui/ProjectCard';

export function Projects() {
  const section = sections.find((s) => s.id === 'projects');

  return (
    <section
      id="projects"
      className="min-h-[100svh] min-h-[100dvh] flex flex-col justify-center py-20 sm:py-24"
    >
      <Container>
        {/* Section Header */}
        <div className="mb-8 sm:mb-12 pointer-events-auto">
          <p className="mc-kicker mb-3">
            <span>03</span>
            <span>{section?.label || 'Projects'} · Production Systems &amp; Builds</span>
          </p>
          <h2 className="text-2xl sm:text-4xl font-pixel font-bold text-text tracking-tight mb-2">
            Selected Engineering Projects
          </h2>
          <p className="text-sm sm:text-base font-body text-muted max-w-xl">
            Real-world web architectures, microservices, and distributed systems built with modern stacks.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index + 1} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Projects;
