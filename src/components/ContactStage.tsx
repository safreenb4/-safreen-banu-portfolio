import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  Send,
} from 'lucide-react';
import { NAV_ITEMS, PROFILE, type SectionId } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { SplitText } from './SplitText';
import { TiltCard } from './TiltCard';

interface ContactStageProps {
  onNavigate?: (section: SectionId) => void;
}

export function ContactStage({ onNavigate }: ContactStageProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-between px-5 sm:px-8 pt-24 pb-20 sm:pb-10">
      <div
        className="max-w-[1100px] w-full mx-auto my-auto space-y-10"
        data-interactive-ui
      >
        {/* Reference-Inspired Signature Electric Cobalt CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div
            aria-hidden="true"
            className="hidden sm:block dot-matrix-pattern absolute -top-5 -left-5 w-24 h-24 opacity-60 pointer-events-none"
          />

          <TiltCard
            maxTilt={2.5}
            className="relative cobalt-banner rounded-2xl px-7 py-9 sm:px-12 sm:py-12 overflow-hidden"
          >
            {/* Subtle Architectural Light Beam */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 right-8 w-72 h-72 rounded-full bg-white/15 blur-3xl"
            />

            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="space-y-2.5 max-w-xl">
                <p className="text-xs font-mono tracking-wide text-blue-100/90">
                  07 · Contact Me
                </p>
                <SplitText
                  as="h2"
                  text="Let's Build Together"
                  trigger="mount"
                  className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight leading-[1.08] text-white"
                  charClassName="text-white"
                />
                <p className="text-sm sm:text-[15px] text-blue-100/90 leading-relaxed">
                  Open to international Backend Engineer and Applied AI roles —
                  ready to contribute clean Python, FastAPI, and database
                  engineering.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                <MagneticButton strength={0.26}>
                  <a
                    href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                      'Backend Engineer Opportunity — Safreen Banu S',
                    )}`}
                    className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#1D4ED8] bg-white hover:bg-blue-50 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.45)] rounded-xl transition-colors whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Contact Me</span>
                  </a>
                </MagneticButton>

                <MagneticButton strength={0.22}>
                  <a
                    href={PROFILE.resumePath}
                    download={PROFILE.resumeFileName}
                    className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-white bg-white/12 hover:bg-white/20 border border-white/25 rounded-xl transition-colors whitespace-nowrap"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Resume</span>
                  </a>
                </MagneticButton>
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Preserved Three Interactive 3D Channel Pedestals */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <TiltCard
            maxTilt={5}
            className="rounded-2xl bg-[#090D16]/94 border border-slate-800/90 hover:border-blue-400/50 transition-colors p-5 flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="w-9 h-9 rounded-xl bg-[#11192C] border border-slate-700/70 flex items-center justify-center text-blue-400">
                <Mail className="w-4 h-4" aria-hidden="true" />
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium text-slate-300 hover:text-white bg-[#111828] border border-slate-700/70 rounded-lg transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check
                      className="w-3 h-3 text-blue-400"
                      aria-hidden="true"
                    />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <div className="min-w-0 space-y-0.5">
              <p className="text-[11px] font-mono text-slate-500">Email</p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-sm font-medium text-slate-100 hover:text-blue-400 transition-colors truncate block"
              >
                {PROFILE.email}
              </a>
            </div>
          </TiltCard>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="block group"
          >
            <TiltCard
              maxTilt={5}
              className="h-full rounded-2xl bg-[#090D16]/94 border border-slate-800/90 hover:border-blue-400/50 transition-colors p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="w-9 h-9 rounded-xl bg-[#11192C] border border-slate-700/70 flex items-center justify-center text-xs font-mono text-blue-400">
                  in
                </span>
                <ArrowUpRight
                  className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors"
                  aria-hidden="true"
                />
              </div>
              <div className="min-w-0 space-y-0.5">
                <p className="text-[11px] font-mono text-slate-500">LinkedIn</p>
                <p className="text-sm font-medium text-slate-100 group-hover:text-blue-400 transition-colors truncate">
                  safreensahabudeen
                </p>
              </div>
            </TiltCard>
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="block group"
          >
            <TiltCard
              maxTilt={5}
              className="h-full rounded-2xl bg-[#090D16]/94 border border-slate-800/90 hover:border-blue-400/50 transition-colors p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="w-9 h-9 rounded-xl bg-[#11192C] border border-slate-700/70 flex items-center justify-center text-xs font-mono text-blue-400">
                  gh
                </span>
                <ArrowUpRight
                  className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors"
                  aria-hidden="true"
                />
              </div>
              <div className="min-w-0 space-y-0.5">
                <p className="text-[11px] font-mono text-slate-500">GitHub</p>
                <p className="text-sm font-medium text-slate-100 group-hover:text-blue-400 transition-colors truncate">
                  github.com/safreenb4
                </p>
              </div>
            </TiltCard>
          </a>
        </div>

        {/* Reference-Inspired Quiet Minimal Dark Footer */}
        <footer className="pt-8 border-t border-slate-800/80 flex flex-col md:flex-row md:items-center justify-between gap-6 text-xs text-slate-500">
          <div className="space-y-1">
            <p className="font-display text-sm font-semibold text-slate-200">
              {PROFILE.name}
            </p>
            <p>
              {PROFILE.role} · {PROFILE.location}
            </p>
          </div>

          {onNavigate && (
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {NAV_ITEMS.filter((item) => item.id !== 'contact').map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="text-slate-400 hover:text-slate-100 transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          <p className="font-mono text-[11px] text-slate-500 tabular-nums">
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
        </footer>
      </div>
    </section>
  );
}
