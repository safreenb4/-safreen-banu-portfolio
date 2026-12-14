import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BrainCircuit,
  Code2,
  Database,
  Layers,
  Minus,
  Plus,
  Server,
  Wrench,
} from 'lucide-react';
import { SKILL_PANELS, type SkillPanelCategory } from '../data/portfolioData';
import { SplitText } from './SplitText';
import { TiltCard } from './TiltCard';

const ICON_MAP: Record<SkillPanelCategory['icon'], typeof Code2> = {
  server: Server,
  code: Code2,
  database: Database,
  brain: BrainCircuit,
  layers: Layers,
  wrench: Wrench,
};

interface SkillsUniverseStageProps {
  initialExpandedId?: string | null;
}

export function SkillsUniverseStage({
  initialExpandedId = null,
}: SkillsUniverseStageProps) {
  const [expandedId, setExpandedId] = useState<string | null>(initialExpandedId);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    if (initialExpandedId) {
      setExpandedId(initialExpandedId);
    }
  }, [initialExpandedId]);

  const togglePanel = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="relative min-h-[100dvh] flex items-center px-5 sm:px-8 pt-24 pb-24 sm:pb-16 pointer-events-none">
      <div
        className="relative max-w-[1220px] w-full mx-auto space-y-9 pointer-events-auto"
        data-interactive-ui
      >
        <div
          aria-hidden="true"
          className="hidden lg:block dot-matrix-pattern absolute -top-5 -right-7 w-28 h-24 opacity-60 pointer-events-none"
        />

        {/* Editorial Workspace Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-mono text-blue-400">
              03 · Editorial Technology Workspace
            </p>
            <SplitText
              as="h2"
              text="Technical Skills"
              trigger="mount"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-tight"
              charClassName="gradient-heading"
            />
          </div>
          <p className="text-xs font-mono text-slate-500">
            Hover to preview · Click any panel to expand
          </p>
        </div>

        {/* 6 Independent Expandable Rectangular Panels */}
        <motion.div
          layout
          className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-start"
        >
          {SKILL_PANELS.map((panel, idx) => {
            const Icon = ICON_MAP[panel.icon];
            const isExpanded = expandedId === panel.id;
            const isHovered = hoveredId === panel.id;

            return (
              <motion.div
                key={panel.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  layout: { duration: 0.34, ease: [0.16, 1, 0.3, 1] },
                  opacity: { duration: 0.42, delay: idx * 0.05 },
                  y: { duration: 0.42, delay: idx * 0.05 },
                }}
                className={isExpanded ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <TiltCard
                  maxTilt={isExpanded ? 2 : 4.5}
                  onClick={() => togglePanel(panel.id)}
                  className={`group rounded-2xl cursor-pointer transition-colors duration-200 border ${
                    isExpanded
                      ? 'bg-[#0C1220]/96 border-blue-400/55 shadow-[0_24px_64px_-20px_rgba(37,99,235,0.42)]'
                      : 'bg-[#090D16]/92 border-slate-800/90 hover:border-blue-400/40'
                  }`}
                >
                  {/* Distinct Top Hairline Bar per Category */}
                  <div
                    aria-hidden="true"
                    className={`h-[2px] w-full bg-gradient-to-r ${panel.accentTone}`}
                  />

                  <div
                    onMouseEnter={() => setHoveredId(panel.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className="p-6 space-y-5"
                  >
                    {/* Panel Header */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <motion.div
                          animate={
                            isHovered || isExpanded
                              ? { scale: 1.08, rotate: -4 }
                              : { scale: 1, rotate: 0 }
                          }
                          transition={{ duration: 0.2 }}
                          className="w-10 h-10 rounded-xl bg-[#11192C] border border-slate-700/70 flex items-center justify-center text-blue-400 shrink-0"
                        >
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </motion.div>
                        <div className="min-w-0">
                          <p className="text-[11px] font-mono text-slate-500 tabular-nums">
                            {panel.index} · {panel.items.length} technologies
                          </p>
                          <h3 className="font-display text-lg font-semibold text-slate-100 truncate">
                            {panel.title}
                          </h3>
                        </div>
                      </div>

                      <span
                        aria-label={isExpanded ? 'Collapse panel' : 'Expand panel'}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#111828] border border-slate-800 text-slate-300 group-hover:text-blue-300 group-hover:border-blue-500/40 transition-colors shrink-0"
                      >
                        {isExpanded ? (
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </span>
                    </div>

                    {/* Clean Compact Technology Index (Unboxed Typography) */}
                    {!isExpanded && (
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm text-slate-200">
                          {panel.items.map((tech, i) => (
                            <span
                              key={tech.name}
                              className="inline-flex items-center gap-2.5"
                            >
                              <span>{tech.name}</span>
                              {i < panel.items.length - 1 && (
                                <span aria-hidden="true" className="text-slate-600">
                                  ·
                                </span>
                              )}
                            </span>
                          ))}
                        </div>

                        {/* Smooth Hover Detail Reveal */}
                        <motion.p
                          initial={false}
                          animate={{
                            opacity: isHovered ? 1 : 0.62,
                            y: isHovered ? 0 : 2,
                          }}
                          transition={{ duration: 0.2 }}
                          className="pt-3 border-t border-slate-800/75 text-xs leading-relaxed text-slate-400"
                        >
                          {panel.hoverPreview}
                        </motion.p>
                      </div>
                    )}

                    {/* Expanded Editorial Panel Breakdown */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          key="expanded"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.24 }}
                          className="space-y-5 pt-2 border-t border-slate-800/80"
                        >
                          <p className="text-sm leading-relaxed text-slate-300">
                            {panel.expandedInsight}
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            {panel.items.map((tech) => (
                              <div
                                key={tech.name}
                                className="rounded-xl bg-[#070B13]/90 border border-slate-800/80 px-4 py-3 space-y-1"
                              >
                                <p className="font-display text-sm font-medium text-slate-100">
                                  {tech.name}
                                </p>
                                <p className="text-xs text-slate-400 leading-relaxed">
                                  {tech.note}
                                </p>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
