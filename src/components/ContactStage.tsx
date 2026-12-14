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
import { PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { SplitText } from './SplitText';
import { TiltCard } from './TiltCard';

export function ContactStage() {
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
    <section className="relative min-h-[100dvh] flex items-center justify-center px-5 sm:px-8 pt-24 pb-28 pointer-events-none">
      <div
        className="max-w-3xl w-full mx-auto text-center space-y-10 pointer-events-auto"
        data-interactive-ui
      >
        <div className="space-y-3">
          <p className="text-xs font-mono text-blue-400">06 · Connect</p>
          <SplitText
            as="h2"
            text="Let's Build Together"
            trigger="mount"
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05] justify-center"
            charClassName="metallic-text"
          />
          <p className="text-xs font-mono text-slate-400">
            {PROFILE.name} · {PROFILE.role} · {PROFILE.location}
          </p>
        </div>

        {/* Centerpiece Magnetic Contact & Resume Actions */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton strength={0.28}>
            <a
              href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                'Backend Engineer Opportunity — Safreen Banu S',
              )}`}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#3B82F6] shadow-[0_14px_40px_-10px_rgba(37,99,235,0.85)] rounded-xl transition-all duration-200 whitespace-nowrap"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </MagneticButton>

          <MagneticButton strength={0.24}>
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFileName}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-slate-100 bg-[#0A0E18]/94 border border-slate-700/80 hover:border-blue-400/60 rounded-xl transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4 text-blue-400" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </MagneticButton>
        </motion.div>

        {/* Three Interactive 3D Channel Pedestals */}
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
                    <Check className="w-3 h-3 text-blue-400" aria-hidden="true" />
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
      </div>
    </section>
  );
}
