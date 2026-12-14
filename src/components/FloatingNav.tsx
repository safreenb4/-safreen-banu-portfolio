import { motion } from 'motion/react';
import { Download } from 'lucide-react';
import { NAV_ITEMS, PROFILE, type SectionId } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

interface FloatingNavProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
}

export function FloatingNav({ activeSection, onNavigate }: FloatingNavProps) {
  return (
    <>
      {/* Minimal Top Edge Bar */}
      <header className="fixed top-0 inset-x-0 z-40 pointer-events-none">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            data-interactive-ui
            className="pointer-events-auto font-display text-base sm:text-[17px] font-semibold tracking-tight text-slate-100 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {PROFILE.name}
          </button>

          <div className="pointer-events-auto" data-interactive-ui>
            <MagneticButton strength={0.2}>
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-200 hover:text-white bg-[#0A0E17]/92 border border-slate-700/70 hover:border-blue-400/50 rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                <span>Resume</span>
              </a>
            </MagneticButton>
          </div>
        </div>
      </header>

      {/* Floating Bottom-Center Spatial Navigation Dock */}
      <nav
        aria-label="Spatial portfolio navigation"
        data-interactive-ui
        className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-[94vw]"
      >
        <div className="flex items-center gap-1 p-1.5 rounded-2xl bg-[#080B13]/94 border border-slate-700/60 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.9)] overflow-x-auto no-scrollbar">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-3.5 sm:px-4 py-2 text-xs sm:text-[13px] font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="spatial-nav-active"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#16233B] border border-blue-400/35"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
