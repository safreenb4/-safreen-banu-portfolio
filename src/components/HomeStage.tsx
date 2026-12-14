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
    <section className="relative min-h-[100dvh] flex items-center justify-center px-6 sm:px-8 pt-24 pb-28 select-none">
      <div className="max-w-4xl w-full mx-auto flex flex-col items-center text-center space-y-9">
        <div className="space-y-4 flex flex-col items-center">
          {ready ? (
            <SplitText
              as="h1"
              text={PROFILE.displayName}
              trigger="mount"
              delay={0.06}
              stagger={0.03}
              className="font-display font-semibold tracking-[-0.035em] leading-[1.02] text-[clamp(2.9rem,6.5vw,5.8rem)]"
              charClassName="metallic-text"
            />
          ) : (
            <h1 className="font-display font-semibold tracking-[-0.035em] leading-[1.02] text-[clamp(2.9rem,6.5vw,5.8rem)] metallic-text opacity-0">
              {PROFILE.displayName}
            </h1>
          )}

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-blue-400"
          >
            {PROFILE.role}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={ready ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 }}
          transition={{ duration: 0.7, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
          className="h-px w-24 bg-gradient-to-r from-transparent via-blue-400/60 to-transparent"
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.65, delay: 0.56, ease: [0.16, 1, 0.3, 1] }}
          data-interactive-ui
        >
          <MagneticButton strength={0.28}>
            <button
              type="button"
              onClick={() => onExplore('about')}
              className="group inline-flex items-center gap-2.5 px-8 py-3.5 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#3B82F6] shadow-[0_14px_40px_-10px_rgba(37,99,235,0.85)] rounded-xl transition-all duration-200 whitespace-nowrap cursor-pointer"
            >
              <span>Explore Portfolio</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
