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
      {/* Reference-Inspired Clean 3-Zone Top Bar */}
      <header className="fixed top-0 inset-x-0 z-40 bg-[#05060A]/80 backdrop-blur-md border-b border-slate-800/60">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark with Minimal Geometric Mark */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            data-interactive-ui
            className="inline-flex items-center gap-2.5 font-display text-base sm:text-[17px] font-semibold tracking-tight text-slate-100 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="w-6 h-6 rounded-md bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8] flex items-center justify-center text-[11px] font-mono font-semibold text-white shadow-[0_6px_16px_-4px_rgba(37,99,235,0.75)]"
            >
              S
            </span>
            <span>{PROFILE.name}</span>
          </button>

          {/* Zone 2: Clean Single-Line Text Navigation with Animated Electric Blue Underline */}
          <nav
            aria-label="Primary portfolio navigation"
            data-interactive-ui
            className="hidden md:flex items-center gap-6 lg:gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="top-nav-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute left-0 right-0 -bottom-[2px] h-[2px] rounded-full bg-gradient-to-r from-blue-400 via-blue-500 to-blue-300"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Electric Blue Action */}
          <div className="shrink-0" data-interactive-ui>
            <MagneticButton strength={0.2}>
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#2563EB] hover:bg-[#3B82F6] shadow-[0_10px_28px_-8px_rgba(37,99,235,0.85)] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Resume</span>
              </a>
            </MagneticButton>
          </div>
        </div>
      </header>

      {/* Compact Mobile Bottom Dock (only visible below md so mobile navigation stays effortless) */}
      <nav
        aria-label="Mobile portfolio navigation"
        data-interactive-ui
        className="md:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-40 max-w-[94vw]"
      >
        <div className="flex items-center gap-1 p-1 rounded-2xl bg-[#080B13]/95 border border-slate-700/60 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.9)] overflow-x-auto no-scrollbar">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-3 py-2 text-xs font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-active"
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
