import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PROFILE, type SectionId } from '../data/portfolioData';
import { SplitText } from './SplitText';

interface AboutStageProps {
  onNavigate: (section: SectionId) => void;
}

const FOCUS_HIGHLIGHTS = [
  {
    label: 'Backend Systems',
    detail: 'Python, FastAPI, REST & CRUD APIs with filtering, search, and pagination.',
  },
  {
    label: 'Authentication & Data',
    detail: 'JWT authentication, email verification, password reset flows, SQL & MySQL.',
  },
  {
    label: 'Applied AI & Evaluation',
    detail: 'Deep Learning, Computer Vision, NLP, OCR, IDP, and LLM-based technologies.',
  },
] as const;

export function AboutStage({ onNavigate }: AboutStageProps) {
  return (
    <section className="relative min-h-[100dvh] flex items-center px-6 sm:px-8 pt-24 pb-28">
      <div className="max-w-[1100px] w-full mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Clean Editorial Section Heading */}
          <div className="lg:col-span-4 space-y-5">
            <div className="space-y-2.5">
              <p className="text-xs font-mono tracking-wide text-blue-400">
                02 · About
              </p>
              <SplitText
                as="h2"
                text="About Me"
                trigger="mount"
                className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08]"
                charClassName="gradient-heading"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="pt-4 border-t border-slate-800/80 space-y-1"
            >
              <p className="font-display text-base font-medium text-slate-100">
                {PROFILE.name}
              </p>
              <p className="text-sm text-slate-400">
                {PROFILE.role} · {PROFILE.location}
              </p>
            </motion.div>
          </div>

          {/* Right Column: Restored Professional Introduction & Clean Typography */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 space-y-8"
          >
            <div className="space-y-5 text-base sm:text-[17px] leading-[1.85] text-slate-300 font-normal">
              <p>
                Backend Engineer with a Bachelor’s degree in Computer Science and
                Engineering and hands-on experience in Python, Java, FastAPI, REST
                APIs, SQL, authentication, and AI/ML development.
              </p>
              <p className="text-slate-400">
                Experienced in developing backend APIs, implementing user management
                and authentication workflows, and working with machine learning and
                deep learning concepts. Strong interest in AI model evaluation, code
                generation, data analysis, and LLM-based technologies.
              </p>
            </div>

            <div className="pt-7 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {FOCUS_HIGHLIGHTS.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-blue-400">
                    {item.label}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('skills')}
                className="group inline-flex items-center gap-2 text-sm font-medium text-slate-200 hover:text-blue-400 transition-colors cursor-pointer"
              >
                <span>View Technical Skills</span>
                <ArrowRight
                  className="w-4 h-4 text-blue-400 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
