import { useState } from 'react';
import { motion } from 'motion/react';
import { Award, BrainCircuit, Cloud, Code2 } from 'lucide-react';
import {
  CERTIFICATION_RECORDS,
  type CertificationRecord,
} from '../data/portfolioData';
import { SplitText } from './SplitText';
import { TiltCard } from './TiltCard';

const CERT_ICON_MAP: Record<CertificationRecord['icon'], typeof Award> = {
  code: Code2,
  cloud: Cloud,
  brain: BrainCircuit,
};

export function CertificatesStage() {
  const [selectedId, setSelectedId] = useState<string>(
    CERTIFICATION_RECORDS[0].id,
  );

  return (
    <section className="relative min-h-[100dvh] flex items-center px-5 sm:px-8 pt-24 pb-24 sm:pb-16 pointer-events-none">
      <div
        className="relative max-w-[1220px] w-full mx-auto space-y-12 pointer-events-auto"
        data-interactive-ui
      >
        <div
          aria-hidden="true"
          className="hidden lg:block dot-matrix-pattern absolute -top-5 -right-6 w-28 h-24 opacity-55 pointer-events-none"
        />

        {/* Editorial Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-mono text-blue-400">
              06 · Verified Credentials
            </p>
            <SplitText
              as="h2"
              text="Certificates"
              trigger="mount"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-tight"
              charClassName="gradient-heading"
            />
          </div>
          <p className="text-xs font-mono text-slate-500">
            Select a credential to highlight
          </p>
        </div>

        {/* Parallel 3-Column 3D Certificate Showcase */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {CERTIFICATION_RECORDS.map((cert, idx) => {
            const Icon = CERT_ICON_MAP[cert.icon] ?? Award;
            const isSelected = selectedId === cert.id;

            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex"
              >
                <TiltCard
                  maxTilt={4.5}
                  onClick={() => setSelectedId(cert.id)}
                  className={`group w-full h-full rounded-2xl cursor-pointer transition-all duration-200 border flex flex-col justify-between overflow-hidden ${
                    isSelected
                      ? 'bg-[#0C1322]/96 border-blue-400/55 shadow-[0_24px_60px_-20px_rgba(37,99,235,0.42)]'
                      : 'bg-[#090D16]/92 border-slate-800/90 hover:border-blue-400/35'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className={`h-[2px] w-full bg-gradient-to-r transition-opacity duration-200 ${
                      isSelected
                        ? 'from-blue-400 via-blue-500/60 to-transparent opacity-100'
                        : 'from-slate-500/50 via-blue-400/20 to-transparent opacity-70 group-hover:opacity-100'
                    }`}
                  />

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
                    <div className="space-y-5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="w-11 h-11 rounded-xl bg-[#11192C] border border-slate-700/70 group-hover:border-blue-400/45 flex items-center justify-center text-blue-400 transition-colors">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <span className="text-xs font-mono text-slate-500 tabular-nums">
                          {cert.index}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <p className="text-xs font-mono text-slate-400">
                          {cert.issuer} ·{' '}
                          <span className="text-blue-400">{cert.domain}</span>
                        </p>
                        <h3 className="font-display text-xl font-semibold text-slate-100 leading-snug">
                          {cert.title}
                        </h3>
                        <p className="text-sm text-slate-400 leading-relaxed pt-1">
                          {cert.summary}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-800/80">
                      <p className="text-xs font-mono text-slate-300">
                        {cert.focusAreas.join(' · ')}
                      </p>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
