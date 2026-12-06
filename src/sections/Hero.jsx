import { profile } from '../data/profile';
import { useWorkspace } from '../hooks/useWorkspace';
import { playMinecraftClickSound } from '../utils/soundEffects';
import Container from '../components/layout/Container';

export function Hero() {
  const { soundEnabled } = useWorkspace();

  const handleActionClick = () => {
    if (soundEnabled) {
      playMinecraftClickSound();
    }
  };

  const quickStats = [
    { index: '01', name: 'Production Web Systems', meta: '4+ Deployed' },
    { index: '02', name: 'Core Ecosystem', meta: 'React 19 · Java' },
    { index: '03', name: 'Architecture', meta: 'Microservices & REST' },
    { index: '04', name: 'Engineering Rigor', meta: '100% CI/CD Tested' },
  ];

  return (
    <section
      id="hero"
      className="min-h-[100svh] min-h-[100dvh] flex flex-col justify-center py-16 sm:py-24"
    >
      <Container>
        {/* Main Hero Panel */}
        <div className="w-full max-w-3xl lg:max-w-2xl lg:mr-auto p-6 sm:p-10 md:p-12 mc-panel pointer-events-auto transition-all duration-300 mb-8">
          {/* Section Kicker */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <p className="mc-kicker">
              <span>01</span>
              <span>Java &amp; React Ecosystem · Web Systems</span>
            </p>

            {/* Status Beacon Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#136336]/20 border-2 border-[#45c27a] text-[#45c27a] text-xs font-mono font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
              <span className="w-2 h-2 bg-[#45c27a] animate-pulse motion-reduce:animate-none" />
              <span>Available for roles</span>
            </div>
          </div>

          {/* Large Minecraft / PlayHorizon Display Heading */}
          <h1 className="text-[clamp(2.4rem,5.5vw+1rem,4.5rem)] font-pixel font-bold text-text tracking-normal leading-[1.05] mb-3">
            {profile.name}
          </h1>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <p className="text-xl sm:text-2xl font-pixel font-semibold text-accent">
              {profile.title}
            </p>
            <span className="text-muted/60 font-mono hidden sm:inline">•</span>
            <div className="mc-slot px-3 py-1 text-xs font-mono text-muted">
              React 19 • Next.js • Spring Boot • PostgreSQL
            </div>
          </div>

          <p className="text-base sm:text-lg font-body text-muted leading-relaxed mb-8 max-w-2xl">
            {profile.tagline}
          </p>

          {/* Minecraft 3D Beveled Action Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              onClick={handleActionClick}
              className="mc-button mc-button-primary px-6 py-3.5 text-sm sm:text-base"
            >
              <span>Explore Projects</span>
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="#contact"
              onClick={handleActionClick}
              className="mc-button mc-button-secondary px-6 py-3.5 text-sm sm:text-base"
            >
              <span>Contact</span>
            </a>
            {profile.resume && (
              <a
                href={profile.resume}
                download="Truong_Tam_Thong_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                onClick={handleActionClick}
                className="mc-button mc-button-secondary px-6 py-3.5 text-sm sm:text-base border-accent/40"
              >
                <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="square" strokeLinejoin="miter" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>
                <span>Download Resume</span>
              </a>
            )}
          </div>
        </div>

        {/* PlayHorizon "At a Glance" Stats Index */}
        <div className="w-full max-w-3xl lg:max-w-2xl lg:mr-auto pointer-events-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {quickStats.map((stat) => (
              <div
                key={stat.index}
                className="mc-panel p-3.5 flex flex-col justify-between gap-2 transition-transform duration-100 hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-pixel text-accent font-bold">{stat.index}</span>
                  <span className="font-mono text-muted text-[11px]">{stat.meta}</span>
                </div>
                <span className="font-pixel text-xs sm:text-sm text-text font-medium leading-snug">
                  {stat.name}
                </span>
              </div>
            ))}
          </div>
          <p className="text-[11px] font-mono text-muted/60 mt-3 uppercase tracking-wider">
            Engineered with React 19, Three.js, and Java backend microservices.
          </p>
        </div>
      </Container>
    </section>
  );
}

export default Hero;
