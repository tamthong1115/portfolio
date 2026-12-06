import { profile } from '../data/profile';
import { sections } from '../data/sections';
import { useWorkspace } from '../hooks/useWorkspace';
import { playMinecraftClickSound } from '../utils/soundEffects';
import Container from '../components/layout/Container';

export function About() {
  const section = sections.find((s) => s.id === 'about');
  const { soundEnabled } = useWorkspace();

  const handleActionClick = () => {
    if (soundEnabled) {
      playMinecraftClickSound();
    }
  };

  const facts = [
    {
      index: '01',
      title: 'Fullstack Core',
      desc: 'Architecting end-to-end web experiences combining reactive, high-performance UIs in React & Next.js with robust distributed backends in Java and Spring Boot.',
    },
    {
      index: '02',
      title: 'Scalable Services',
      desc: 'Designing clean RESTful APIs, decoupled microservices, and database schemas with PostgreSQL and modern persistence layers.',
    },
    {
      index: '03',
      title: 'Automation & Rigor',
      desc: 'Enforcing continuous integration, automated test harnesses, and automated containerized delivery for zero-friction production releases.',
    },
  ];

  return (
    <section
      id="about"
      className="min-h-[100svh] min-h-[100dvh] flex items-center justify-center py-20 sm:py-24"
    >
      <Container>
        <div className="max-w-4xl p-6 sm:p-10 md:p-12 mc-panel pointer-events-auto transition-all duration-300">
          {/* Section Kicker */}
          <div className="mb-4">
            <p className="mc-kicker">
              <span>02</span>
              <span>{section?.label || 'About'} · Background &amp; Philosophy</span>
            </p>
          </div>

          {/* Statement Headline */}
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-pixel font-bold text-text mb-6 leading-tight">
            Building reliable, high-performance software with obsessive attention to speed, stability, and clean engineering.
          </h2>

          <div className={`flex flex-col ${profile.photo ? 'md:flex-row items-center gap-8' : ''}`}>
            {profile.photo && (
              <div className="shrink-0 mb-6 md:mb-0">
                <div className="p-1 border-2 border-outline bg-plate shadow-[inset_0_2px_0_var(--color-bevel)]">
                  <img
                    src={profile.photo}
                    alt={`${profile.name} portrait`}
                    width={240}
                    height={240}
                    loading="lazy"
                    className="w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 object-cover border border-outline"
                  />
                </div>
              </div>
            )}

            <div className="max-w-[65ch]">
              <p className="text-base sm:text-lg font-body text-muted leading-relaxed mb-6">
                {profile.bio}
              </p>

              {/* Minecraft Facts / Ecosystem Rows */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6">
                {facts.map((fact) => (
                  <div key={fact.index} className="mc-slot p-3.5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-pixel text-xs text-accent font-bold">
                          {fact.index}
                        </span>
                        <span className="text-[10px] font-mono text-muted uppercase">
                          Domain
                        </span>
                      </div>
                      <h3 className="font-pixel text-sm font-bold text-text mb-1">
                        {fact.title}
                      </h3>
                      <p className="text-xs font-body text-muted leading-relaxed">
                        {fact.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Engineering Equipment Attributes */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-6 pt-5 border-t-2 border-outline">
                <div className="mc-slot p-2.5">
                  <div className="text-[10px] font-mono text-muted mb-0.5 uppercase">Class / Role</div>
                  <div className="text-xs font-pixel font-bold text-text">Fullstack Eng</div>
                </div>
                <div className="mc-slot p-2.5">
                  <div className="text-[10px] font-mono text-muted mb-0.5 uppercase">Core Stack</div>
                  <div className="text-xs font-pixel font-bold text-accent">React + Java</div>
                </div>
                <div className="mc-slot p-2.5">
                  <div className="text-[10px] font-mono text-muted mb-0.5 uppercase">System Type</div>
                  <div className="text-xs font-pixel font-bold text-text">Microservices</div>
                </div>
                <div className="mc-slot p-2.5">
                  <div className="text-[10px] font-mono text-muted mb-0.5 uppercase">Audit / Tests</div>
                  <div className="text-xs font-pixel font-bold text-[#45c27a]">CI/CD &amp; Tests</div>
                </div>
              </div>

              {profile.resume && (
                <a
                  href={profile.resume}
                  download="Truong_Tam_Thong_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  onClick={handleActionClick}
                  className="mc-button mc-button-secondary px-5 py-2.5 text-xs font-pixel inline-flex"
                >
                  <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="square" strokeLinejoin="miter" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                  </svg>
                  <span>Download Resume (PDF)</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default About;
