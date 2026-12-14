import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award, GraduationCap } from 'lucide-react';
import {
  CERTIFICATION_RECORDS,
  EDUCATION_RECORDS,
} from '../data/portfolioData';
import { SplitText } from './SplitText';
import { TiltCard } from './TiltCard';

export function EducationStage() {
  const [selectedEduId, setSelectedEduId] = useState<string>(
    EDUCATION_RECORDS[0].id,
  );
  const [selectedCertId, setSelectedCertId] = useState<string | null>(null);

  return (
    <section className="relative min-h-[100dvh] flex items-center px-5 sm:px-8 pt-24 pb-32 pointer-events-none">
      <div
        className="max-w-[1220px] w-full mx-auto space-y-12 pointer-events-auto"
        data-interactive-ui
      >
        {/* Header */}
        <div className="space-y-1.5">
          <p className="text-xs font-mono text-blue-400">
            05 · Academic Record &amp; Credentials
          </p>
          <SplitText
            as="h2"
            text="Education & Certifications"
            trigger="mount"
            className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-tight"
            charClassName="gradient-heading"
          />
        </div>

        {/* Distinct Stepped Vertical Academic Timeline + Interactive Credential Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Vertical Stepped Education Timeline */}
          <div className="lg:col-span-7 relative pl-7 sm:pl-9 space-y-4">
            <div
              aria-hidden="true"
              className="absolute left-[6px] top-4 bottom-4 w-[1px] bg-gradient-to-b from-blue-500/80 via-slate-700/70 to-slate-800/20"
            />

            {EDUCATION_RECORDS.map((edu, idx) => {
              const isSelected = selectedEduId === edu.id;
              return (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative"
                >
                  {/* Diamond Marker */}
                  <div
                    aria-hidden="true"
                    className={`absolute -left-7 sm:-left-9 top-7 w-3 h-3 rotate-45 border transition-all duration-200 ${
                      isSelected
                        ? 'bg-blue-400 border-blue-200 shadow-[0_0_14px_rgba(96,165,250,0.9)]'
                        : 'bg-[#05060A] border-blue-400/65'
                    }`}
                  />

                  <TiltCard
                    maxTilt={3}
                    onClick={() => setSelectedEduId(edu.id)}
                    className={`rounded-2xl p-6 cursor-pointer transition-all duration-200 border ${
                      isSelected
                        ? 'bg-[#0C1322]/96 border-blue-400/50 shadow-[0_20px_48px_-18px_rgba(37,99,235,0.4)]'
                        : 'bg-[#090D16]/90 border-slate-800/90 hover:border-slate-600/80'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-[#11192C] border border-slate-700/70 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                          <GraduationCap className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <div className="space-y-1 min-w-0">
                          <p className="text-xs font-mono text-blue-400 tabular-nums">
                            {edu.period}
                          </p>
                          <h3 className="font-display text-lg sm:text-xl font-semibold text-slate-100 leading-snug">
                            {edu.degree}
                          </h3>
                          {edu.field && (
                            <p className="text-sm font-medium text-slate-300">
                              {edu.field}
                            </p>
                          )}
                          <p className="text-xs sm:text-sm text-slate-400">
                            {edu.institution} · {edu.location}
                          </p>
                        </div>
                      </div>

                      <div className="text-right font-mono tabular-nums shrink-0">
                        <p className="text-[11px] text-slate-500">
                          {edu.scoreLabel}
                        </p>
                        <p className="text-lg sm:text-xl font-semibold text-slate-100">
                          {edu.scoreValue}
                        </p>
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.p
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 4 }}
                          transition={{ duration: 0.2 }}
                          className="mt-4 pt-3.5 border-t border-slate-800/80 text-xs sm:text-sm text-slate-300 leading-relaxed"
                        >
                          {edu.note}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>

          {/* Right: Interactive Credentials Column */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-mono text-slate-400">
              Certifications · Click to expand
            </p>
            {CERTIFICATION_RECORDS.map((cert, idx) => {
              const isOpen = selectedCertId === cert.id;
              return (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <TiltCard
                    maxTilt={3.5}
                    onClick={() => setSelectedCertId(isOpen ? null : cert.id)}
                    className={`rounded-2xl p-5 cursor-pointer transition-all duration-200 border ${
                      isOpen
                        ? 'bg-[#0C1322]/96 border-blue-400/50'
                        : 'bg-[#090D16]/90 border-slate-800/90 hover:border-slate-600/80'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="w-9 h-9 rounded-xl bg-[#11192C] border border-slate-700/70 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                        <Award className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="space-y-1 min-w-0">
                        <p className="text-[11px] font-mono text-slate-400">
                          {cert.issuer} ·{' '}
                          <span className="text-blue-400">{cert.domain}</span>
                        </p>
                        <h3 className="font-display text-base sm:text-lg font-semibold text-slate-100">
                          {cert.title}
                        </h3>
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.p
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 4 }}
                          transition={{ duration: 0.2 }}
                          className="mt-3.5 pt-3 border-t border-slate-800/80 text-xs sm:text-sm text-slate-300 leading-relaxed"
                        >
                          {cert.summary}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
