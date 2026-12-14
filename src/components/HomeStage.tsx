import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PROFILE, type SectionId } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { SplitText } from './SplitText';

interface HomeStageProps {
  ready: boolean;
  onExplore: (section: SectionId) => void;
}

export function HomeStage({ ready, onExplore }: HomeStageProps) {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center px-6 sm:px-8 pt-24 pb-24 sm:pb-16">
      <div className="max-w-3xl w-full mx-auto flex flex-col items-center text-center space-y-8 select-none">
        <div className="space-y-4 flex flex-col items-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs font-mono tracking-wide text-blue-400"
          >
            Hello, I am
          </motion.p>

          {ready ? (
            <SplitText
              as="h1"
              text={PROFILE.displayName}
              trigger="mount"
              delay={0.08}
              stagger={0.028}
              className="font-display font-semibold tracking-[-0.03em] leading-[1.03] text-[clamp(2.75rem,6vw,5.4rem)] justify-center"
              charClassName="metallic-text"
            />
          ) : (
            <h1 className="font-display font-semibold tracking-[-0.03em] leading-[1.03] text-[clamp(2.75rem,6vw,5.4rem)] metallic-text opacity-0">
              {PROFILE.displayName}
            </h1>
          )}

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.55, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-2xl sm:text-[30px] font-medium tracking-tight text-blue-400"
          >
            {PROFILE.role}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.55, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl text-sm sm:text-base leading-relaxed text-slate-400"
          >
            Engineering clean Python and FastAPI services, reliable relational
            data workflows, and applied machine learning systems.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.6, delay: 0.54, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-center gap-4 pt-1"
          data-interactive-ui
        >
          <MagneticButton strength={0.26}>
            <button
              type="button"
              onClick={() => onExplore('about')}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#3B82F6] shadow-[0_14px_40px_-10px_rgba(37,99,235,0.85)] rounded-xl transition-all duration-200 whitespace-nowrap cursor-pointer"
            >
              <span>Explore Portfolio</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </MagneticButton>

          <MagneticButton strength={0.2}>
            <button
              type="button"
              onClick={() => onExplore('contact')}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-slate-200 hover:text-white bg-[#0A0E18]/90 border border-slate-800 hover:border-blue-400/50 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Contact Me</span>
            </button>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
