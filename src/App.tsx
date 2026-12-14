import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { NAV_ITEMS, type SectionId } from './data/portfolioData';
import { AmbientBackground } from './components/AmbientBackground';
import { CustomCursor } from './components/CustomCursor';
import { LoadingScreen } from './components/LoadingScreen';
import { FloatingNav } from './components/FloatingNav';
import { HomeStage } from './components/HomeStage';
import { AboutStage } from './components/AboutStage';
import { SkillsUniverseStage } from './components/SkillsUniverseStage';
import { ExperienceTimelineStage } from './components/ExperienceTimelineStage';
import { ProjectsGalleryStage } from './components/ProjectsGalleryStage';
import { CertificatesStage } from './components/CertificatesStage';
import { ContactStage } from './components/ContactStage';

const SECTION_ORDER: SectionId[] = NAV_ITEMS.map((n) => n.id);

export default function App() {
  const [ready, setReady] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [focusedSkillPanelId, setFocusedSkillPanelId] = useState<string | null>(
    null,
  );
  const wheelLockRef = useRef(0);

  const handleLoadingComplete = useCallback(() => {
    setReady(true);
  }, []);

  const handleNavigate = useCallback((section: SectionId) => {
    setActiveSection(section);
    if (section !== 'skills') {
      setFocusedSkillPanelId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleJumpToSkillPanel = useCallback((panelId: string) => {
    setFocusedSkillPanelId(panelId);
    setActiveSection('skills');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Keyboard navigation (ArrowLeft / ArrowRight and 1-7)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        setActiveSection((prev) => {
          const next =
            SECTION_ORDER[
              (SECTION_ORDER.indexOf(prev) + 1) % SECTION_ORDER.length
            ];
          if (next !== 'skills') setFocusedSkillPanelId(null);
          return next;
        });
      } else if (e.key === 'ArrowLeft') {
        setActiveSection((prev) => {
          const next =
            SECTION_ORDER[
              (SECTION_ORDER.indexOf(prev) - 1 + SECTION_ORDER.length) %
                SECTION_ORDER.length
            ];
          if (next !== 'skills') setFocusedSkillPanelId(null);
          return next;
        });
      } else if (/^[1-7]$/.test(e.key)) {
        const target = SECTION_ORDER[Number(e.key) - 1];
        if (target) handleNavigate(target);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNavigate]);

  // Smooth debounced wheel transition between spatial rooms on desktop
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (window.innerWidth < 1024) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('[role="dialog"]')) return;
      if (Math.abs(e.deltaY) < 42 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        return;
      }

      // Only trigger section change at top/bottom edge of page content
      const atTop = window.scrollY <= 4;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;

      const now = performance.now();
      if (now - wheelLockRef.current < 850) return;

      const idx = SECTION_ORDER.indexOf(activeSection);
      if (e.deltaY > 0 && atBottom && idx < SECTION_ORDER.length - 1) {
        wheelLockRef.current = now;
        handleNavigate(SECTION_ORDER[idx + 1]);
      } else if (e.deltaY < 0 && atTop && idx > 0) {
        wheelLockRef.current = now;
        handleNavigate(SECTION_ORDER[idx - 1]);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    return () => window.removeEventListener('wheel', onWheel);
  }, [activeSection, handleNavigate]);

  return (
    <MotionConfig reducedMotion="user">
      <LoadingScreen onComplete={handleLoadingComplete} />
      <CustomCursor />
      <AmbientBackground />

      {/* Minimal Top Edge & Floating Bottom Spatial Navigation */}
      <FloatingNav activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Cinematic Section Transitions with Distinct Visual Identities */}
      <main className="relative z-10 min-h-[100dvh]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 18, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.99 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeSection === 'home' && (
              <HomeStage ready={ready} onExplore={handleNavigate} />
            )}
            {activeSection === 'about' && (
              <AboutStage onNavigate={handleNavigate} />
            )}
            {activeSection === 'skills' && (
              <SkillsUniverseStage initialExpandedId={focusedSkillPanelId} />
            )}
            {activeSection === 'experience' && (
              <ExperienceTimelineStage
                onJumpToSkillPanel={handleJumpToSkillPanel}
              />
            )}
            {activeSection === 'projects' && <ProjectsGalleryStage />}
            {activeSection === 'certificates' && <CertificatesStage />}
            {activeSection === 'contact' && (
              <ContactStage onNavigate={handleNavigate} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}
