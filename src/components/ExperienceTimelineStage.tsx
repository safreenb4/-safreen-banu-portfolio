import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Briefcase, ChevronDown, X } from 'lucide-react';
import {
  EXPERIENCE_CHAPTERS,
  EXPERIENCE_META,
  SKILL_PANELS,
} from '../data/portfolioData';
import { SplitText } from './SplitText';
import { TiltCard } from './TiltCard';

interface ExperienceTimelineStageProps {
  onJumpToSkillPanel: (panelId: string) => void;
}

export function ExperienceTimelineStage({
  onJumpToSkillPanel,
}: ExperienceTimelineStageProps) {
  const [activeChapterId, setActiveChapterId] = useState<string | null>(null);

  const activeChapter =
    EXPERIENCE_CHAPTERS.find((c) => c.id === activeChapterId) ?? null;

  const resolveSkillPanel = (techName: string): string | null => {
    const norm = techName.toLowerCase();
    const found = SKILL_PANELS.find((panel) =>
      panel.items.some(
        (item) =>
          item.name.toLowerCase().includes(norm) ||
          norm.includes(item.name.toLowerCase()),
      ),
    );
    return found ? found.id : null;
  };

  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-center px-5 sm:px-8 pt-24 pb-24 sm:pb-16 pointer-events-none">
      <div
        className="relative max-w-[1220px] w-full mx-auto space-y-10 pointer-events-auto"
        data-interactive-ui
      >
        <div
          aria-hidden="true"
          className="hidden lg:block dot-matrix-pattern absolute -bottom-8 -left-6 w-28 h-24 opacity-55 pointer-events-none"
        />
        {/* Focused Career Role Banner */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-7 border-b border-slate-800/80">
          <div className="space-y-2">
            <p className="text-xs font-mono text-blue-400">
              04 · Career Timeline
            </p>
            <SplitText
              as="h2"
              text="Professional Experience"
              trigger="mount"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-tight"
              charClassName="gradient-heading"
            />
          </div>

          <div className="flex items-center gap-4 rounded-2xl bg-[#090D16]/94 border border-slate-800/90 px-5 py-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#11192C] border border-slate-700/70 flex items-center justify-center text-blue-400 shrink-0">
              <Briefcase className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="space-y-0.5">
              <p className="font-display text-base font-semibold text-slate-100">
                {EXPERIENCE_META.role} ·{' '}
                <span className="text-blue-400">{EXPERIENCE_META.company}</span>
              </p>
              <p className="text-xs font-mono text-slate-400 tabular-nums">
                {EXPERIENCE_META.period} · {EXPERIENCE_META.location}
              </p>
            </div>
          </div>
        </div>

        {/* Horizontal Interactive Contribution Track */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-0 right-0 top-[22px] h-[1px] bg-gradient-to-r from-blue-500/80 via-slate-600/60 to-slate-800/30"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {EXPERIENCE_CHAPTERS.map((chapter, idx) => {
              const isOpen = activeChapterId === chapter.id;
              return (
                <motion.div
                  key={chapter.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {/* Square Architectural Timeline Marker (Non-circular) */}
                  <div className="hidden md:flex items-center mb-4">
                    <div
                      className={`w-3 h-3 rotate-45 border transition-all duration-200 ${
                        isOpen
                          ? 'bg-blue-400 border-blue-200 shadow-[0_0_16px_rgba(96,165,250,0.95)]'
                          : 'bg-[#060910] border-blue-400/70'
                      }`}
                    />
                  </div>

                  <TiltCard
                    maxTilt={4}
                    onClick={() => setActiveChapterId(isOpen ? null : chapter.id)}
                    className={`h-full rounded-2xl p-5 cursor-pointer transition-all duration-200 border ${
                      isOpen
                        ? 'bg-[#0E1627]/96 border-blue-400/60 shadow-[0_20px_48px_-16px_rgba(37,99,235,0.45)]'
                        : 'bg-[#090D16]/90 border-slate-800/90 hover:border-slate-600/80'
                    }`}
                  >
                    <div className="space-y-4">
                      <span className="text-xs font-mono text-blue-400 tabular-nums">
                        {chapter.index}
                      </span>

                      <div className="space-y-1">
                        <h3 className="font-display text-lg font-semibold text-slate-100">
                          {chapter.title}
                        </h3>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          {chapter.brief}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-800/70 flex items-center justify-between text-xs font-medium text-blue-400">
                        <span>{isOpen ? 'Close' : 'View Responsibilities'}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Click-Revealed Responsibilities & Interactive Stack */}
        <AnimatePresence mode="wait">
          {activeChapter ? (
            <motion.div
              key={activeChapter.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl bg-[#090D16]/96 border border-blue-400/35 p-6 sm:p-7 space-y-5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-mono text-blue-400">
                    {activeChapter.index} · {EXPERIENCE_META.role} ({EXPERIENCE_META.period})
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-100">
                    {activeChapter.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveChapterId(null)}
                  aria-label="Close responsibilities"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <ul className="space-y-2.5">
                {activeChapter.responsibilities.map((line, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm sm:text-[15px] text-slate-300 leading-relaxed"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 w-2 h-[1px] bg-blue-400 shrink-0"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-slate-500 mr-1">
                  Technologies:
                </span>
                {activeChapter.technologies.map((tech) => {
                  const targetPanel = resolveSkillPanel(tech);
                  return targetPanel ? (
                    <button
                      key={tech}
                      type="button"
                      onClick={() => onJumpToSkillPanel(targetPanel)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-mono text-blue-300 hover:text-white bg-[#111A2E] hover:bg-[#192846] border border-blue-500/30 rounded-lg transition-colors cursor-pointer"
                    >
                      <span>{tech}</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </button>
                  ) : (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs font-mono text-slate-400"
                    >
                      {tech}
                    </span>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <motion.p
              key="prompt"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-xs font-mono text-slate-500 text-center"
            >
              Select a milestone chapter to inspect responsibilities and stack
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
