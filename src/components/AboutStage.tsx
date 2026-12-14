import { motion } from 'motion/react';
import { ArrowRight, Download } from 'lucide-react';
import { PROFILE, type SectionId } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { SplitText } from './SplitText';
import { TiltCard } from './TiltCard';

interface AboutStageProps {
  onNavigate: (section: SectionId) => void;
}

const PROFILE_LEDGER = [
  { label: 'Role', value: 'Backend Engineer · Stackly' },
  { label: 'Degree', value: 'B.E. Computer Science & Engineering' },
  { label: 'Academic Score', value: '8.48 CGPA · Kings College of Engineering' },
  { label: 'Location', value: 'Thanjavur, India' },
] as const;

export function AboutStage({ onNavigate }: AboutStageProps) {
  return (
    <section className="relative min-h-[100dvh] flex items-center px-6 sm:px-8 pt-24 pb-28">
      <div className="max-w-[1140px] w-full mx-auto space-y-12">
        {/* Reference-Inspired Centered Editorial Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <p className="text-xs font-mono tracking-wide text-blue-400">
            02 · About
          </p>
          <SplitText
            as="h2"
            text="About Me"
            trigger="mount"
            className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] justify-center"
            charClassName="gradient-heading"
          />
        </div>

        {/* Parallel Side-by-Side Architectural Split */}
        <div className="relative grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Subtle Architectural Dot-Matrix Accent Behind Left Anchor */}
          <div
            aria-hidden="true"
            className="hidden lg:block dot-matrix-pattern absolute -top-6 -left-6 w-28 h-28 opacity-70 pointer-events-none"
          />

          {/* Left Parallel Column: Engineering Profile */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-5 relative z-10 flex"
            data-interactive-ui
          >
            <TiltCard
              maxTilt={3.5}
              className="w-full h-full rounded-2xl bg-[#0B101D]/92 border border-slate-800/90 p-7 sm:p-8 flex flex-col justify-between gap-6 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]"
            >
              <div className="space-y-1.5 pb-5 border-b border-slate-800/80">
                <p className="text-xs font-mono text-blue-400">
                  Engineering Profile
                </p>
                <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-slate-100">
                  {PROFILE.name}
                </h3>
                <p className="text-sm text-slate-400">{PROFILE.role}</p>
              </div>

              <dl className="divide-y divide-slate-800/75 my-auto">
                {PROFILE_LEDGER.map((row) => (
                  <div
                    key={row.label}
                    className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
                  >
                    <dt className="text-xs font-mono text-slate-500 shrink-0">
                      {row.label}
                    </dt>
                    <dd className="text-sm font-medium text-slate-200 sm:text-right">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </TiltCard>
          </motion.div>

          {/* Right Parallel Column: Professional Introduction & Actions */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.58, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-7 relative z-10 flex"
            data-interactive-ui
          >
            <TiltCard
              maxTilt={3}
              className="w-full h-full rounded-2xl bg-[#0D1526]/96 border border-blue-400/30 p-7 sm:p-9 flex flex-col justify-between gap-6 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.95)]"
            >
              <div className="space-y-5">
                <div
                  aria-hidden="true"
                  className="h-[2px] w-16 bg-gradient-to-r from-blue-400 to-blue-600/20"
                />

                <h3 className="font-display text-2xl sm:text-[28px] font-semibold tracking-tight text-white leading-snug">
                  I engineer scalable backend systems and applied AI workflows.
                </h3>

                <div className="space-y-4 text-sm sm:text-[15px] leading-[1.8] text-slate-300">
                  <p>
                    Backend Engineer with a Bachelor’s degree in Computer Science
                    and Engineering and hands-on experience in Python, Java,
                    FastAPI, REST APIs, SQL, authentication, and AI/ML development.
                  </p>
                  <p className="text-slate-400">
                    Experienced in developing backend APIs, implementing user
                    management and authentication workflows, and working with
                    machine learning and deep learning concepts — with a strong
                    interest in AI model evaluation, code generation, data
                    analysis, and LLM-based technologies.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <MagneticButton strength={0.22}>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-medium text-white bg-[#2563EB] hover:bg-[#3B82F6] shadow-[0_12px_30px_-8px_rgba(37,99,235,0.85)] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Hire Me</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </MagneticButton>

                <MagneticButton strength={0.2}>
                  <a
                    href={PROFILE.resumePath}
                    download={PROFILE.resumeFileName}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-medium text-slate-200 hover:text-white bg-[#090E1A] border border-slate-700/80 hover:border-blue-400/50 rounded-xl transition-colors whitespace-nowrap"
                  >
                    <Download
                      className="w-3.5 h-3.5 text-blue-400"
                      aria-hidden="true"
                    />
                    <span>Download CV</span>
                  </a>
                </MagneticButton>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
