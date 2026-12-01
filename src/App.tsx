import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { GoldenCosmosCanvas } from './components/GoldenCosmosCanvas';
import { GlowingCursor } from './components/GlowingCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { TerminalSection } from './components/TerminalSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { AchievementsSection } from './components/AchievementsSection';
import { EducationAndContact } from './components/EducationAndContact';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080817] text-slate-100">
        {/* Three.js 3D Golden Particle & Geometric Cosmos */}
        <GoldenCosmosCanvas />

        {/* Subtle Ambient Gradient Overlay */}
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none z-[1]"
          style={{
            background:
              'radial-gradient(ellipse 75% 55% at 85% 15%, rgba(99,102,241,0.12), transparent 60%), radial-gradient(ellipse 60% 45% at 15% 85%, rgba(212,175,55,0.08), transparent 60%)',
          }}
        />

        {/* Interactive Glowing Cursor */}
        <GlowingCursor />

        {/* Top Navigation */}
        <Navbar onOpenResume={() => setResumeOpen(true)} />

        {/* Main Content Sections */}
        <main className="relative z-10">
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <AboutSection onOpenResume={() => setResumeOpen(true)} />
          <SkillsSection />
          <TerminalSection />
          <ProjectsSection />
          <ExperienceSection />
          <AchievementsSection />
          <EducationAndContact />
        </main>

        {/* Floating Back to Top Control */}
        {showBackTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll back to top"
            className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full btn-gold-primary flex items-center justify-center shadow-lg cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        {/* Resume Preview Modal */}
        <ResumeModal
          open={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
