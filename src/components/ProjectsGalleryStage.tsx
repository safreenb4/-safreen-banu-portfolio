import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { SplitText } from './SplitText';
import { TiltCard } from './TiltCard';

export function ProjectsGalleryStage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedProject, setExpandedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!expandedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpandedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [expandedProject]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % PROJECTS.length);
  };

  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-center px-5 sm:px-8 pt-24 pb-24 sm:pb-16 pointer-events-none overflow-hidden">
      <div
        className="relative max-w-[1220px] w-full mx-auto space-y-8 pointer-events-auto"
        data-interactive-ui
      >
        <div
          aria-hidden="true"
          className="hidden lg:block dot-matrix-pattern absolute -top-6 -left-6 w-28 h-24 opacity-55 pointer-events-none"
        />
        {/* Header + Gallery Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-mono text-blue-400">
              05 · Selected Work
            </p>
            <SplitText
              as="h2"
              text="Featured Projects"
              trigger="mount"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-tight"
              charClassName="gradient-heading"
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-slate-400 tabular-nums mr-1">
              0{activeIndex + 1} / 0{PROJECTS.length}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous project"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#0A0E18]/92 border border-slate-700/70 hover:border-blue-400/60 text-slate-200 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next project"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#0A0E18]/92 border border-slate-700/70 hover:border-blue-400/60 text-slate-200 transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Immersive 3D Perspective Product Stage */}
        <div
          className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
          style={{ perspective: '1400px' }}
        >
          {PROJECTS.map((project, idx) => {
            const isCenter = idx === activeIndex;
            const offset = idx - activeIndex;
            const rotateY = isCenter ? 0 : offset < 0 ? 12 : -12;

            return (
              <motion.div
                key={project.id}
                animate={{
                  scale: isCenter ? 1 : 0.92,
                  opacity: isCenter ? 1 : 0.68,
                  rotateY,
                }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => {
                  if (!isCenter) setActiveIndex(idx);
                }}
                className={`${
                  isCenter ? 'lg:col-span-6 z-20' : 'lg:col-span-3 z-10 cursor-pointer'
                }`}
              >
                <TiltCard
                  maxTilt={isCenter ? 5 : 2.5}
                  className={`group/card rounded-2xl overflow-hidden transition-colors duration-200 border ${
                    isCenter
                      ? 'bg-[#0A0E18]/96 border-blue-400/45 shadow-[0_28px_70px_-20px_rgba(37,99,235,0.42)]'
                      : 'bg-[#090C14]/88 border-slate-800/85 hover:border-slate-600/80'
                  }`}
                >
                  {/* Preview Image */}
                  <div
                    className={`relative w-full overflow-hidden bg-[#06080E] ${
                      isCenter ? 'h-56 sm:h-68' : 'h-44 sm:h-48'
                    }`}
                  >
                    {!failedImages[project.id] ? (
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover/card:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs font-mono text-slate-400">
                        {project.title}
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0E18] via-[#0A0E18]/20 to-transparent"
                    />
                  </div>

                  {/* Concise Minimal Footer */}
                  <div className="p-5 sm:p-6 space-y-3.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-400 tabular-nums">
                      <span className="text-blue-400 truncate">{project.category}</span>
                      <span className="shrink-0">{project.date}</span>
                    </div>

                    <h3
                      className={`font-display font-semibold text-slate-100 leading-snug ${
                        isCenter ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
                      }`}
                    >
                      {project.title}
                    </h3>

                    {isCenter && (
                      <>
                        <p className="text-sm text-slate-400 leading-relaxed">
                          {project.tagline}
                        </p>

                        <p className="text-xs font-mono text-slate-300 pt-1">
                          {project.technologies.join(' · ')}
                        </p>

                        <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-4">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setExpandedProject(project);
                            }}
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
                          >
                            <span>Expand Project</span>
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                          </button>

                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                          >
                            <span>GitHub</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </>
                    )}
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Expanded Project Modal */}
      <AnimatePresence>
        {expandedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setExpandedProject(null)}
            data-interactive-ui
            className="pointer-events-auto fixed inset-0 z-50 bg-black/82 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl bg-[#0A0E18]/98 border border-blue-400/35 p-6 sm:p-8 space-y-6 my-auto shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-mono text-blue-400">
                    {expandedProject.category} · {expandedProject.date}
                  </p>
                  <h3
                    id="gallery-modal-title"
                    className="font-display text-2xl font-semibold text-slate-100"
                  >
                    {expandedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setExpandedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="w-full h-56 sm:h-68 rounded-xl overflow-hidden border border-slate-800 bg-[#06080E]">
                <img
                  src={expandedProject.imageUrl}
                  alt={expandedProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <p className="text-sm sm:text-[15px] leading-relaxed text-slate-300">
                {expandedProject.description}
              </p>

              <ul className="space-y-2">
                {expandedProject.keyFeatures.map((feat, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-[1px] bg-blue-400 shrink-0"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs font-mono text-slate-400">
                  {expandedProject.technologies.join(' · ')}
                </p>
                <a
                  href={expandedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>View on GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
