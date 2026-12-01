import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Download, Eye, FolderGit2, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [portraitTilt, setPortraitTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    const roles = PROFILE.typingRoles;
    const currentRole = roles[roleIndex];

    const delay = isDeleting
      ? 35
      : charCount === currentRole.length
      ? 2200
      : 65;

    const timer = window.setTimeout(() => {
      if (!isDeleting && charCount < currentRole.length) {
        setCharCount((c) => c + 1);
      } else if (!isDeleting && charCount === currentRole.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else if (isDeleting && charCount === 0) {
        setIsDeleting(false);
        setRoleIndex((i) => (i + 1) % roles.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting, roleIndex]);

  const handlePortraitMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setPortraitTilt({
      rx: Number((-py * 16).toFixed(2)),
      ry: Number((px * 16).toFixed(2)),
    });
  };

  const resetPortraitTilt = () => setPortraitTilt({ rx: 0, ry: 0 });

  const typedText = PROFILE.typingRoles[roleIndex].slice(0, charCount);

  return (
    <section
      id="hero"
      className="relative z-10 min-h-screen flex flex-col justify-center pt-24 pb-12 px-6"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Typographic Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            <p className="text-sm font-medium tracking-wide text-[#F4E19C] mb-4">
              {PROFILE.availability} · {PROFILE.institutionShort}
            </p>

            <h1
              className="font-display font-extrabold tracking-tight leading-[1.05] mb-5"
              style={{
                fontSize: 'clamp(2.5rem, 5.4vw, 4.75rem)',
                textShadow: '0 14px 45px rgba(212, 175, 55, 0.16)',
              }}
            >
              <span className="text-slate-100">{PROFILE.firstName} </span>
              <span className="text-gold-gradient">{PROFILE.lastName}</span>
            </h1>

            {/* Dynamic Typing Role Line */}
            <div className="min-h-[2.25rem] flex items-center justify-center lg:justify-start mb-5">
              <p className="font-display text-xl sm:text-2xl font-medium text-indigo-200">
                <span>{typedText}</span>
                <span
                  aria-hidden="true"
                  className="inline-block w-[2px] h-6 ml-1 align-middle bg-[#D4AF37]"
                />
              </p>
            </div>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-8">
              {PROFILE.tagline}. Crafting scalable software, exploring artificial
              intelligence, and shipping real-world web systems from PESITM,
              Shivamogga.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm btn-gold-primary whitespace-nowrap shrink-0"
              >
                <FolderGit2 className="w-4 h-4" />
                View Projects
              </a>

              <a
                href={PROFILE.resumeDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold btn-gold-outline whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-slate-200 border border-indigo-400/30 bg-[#0D0E24]/80 hover:border-[#38BDF8]/60 hover:text-white transition-all duration-200 whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4 text-[#38BDF8]" />
                Contact Me
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-[#F4E19C]/85 hover:text-[#F4E19C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                Preview Resume
              </button>
            </div>
          </motion.div>

          {/* Right Circular 3D Portrait Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="lg:col-span-5 flex flex-col items-center justify-center"
          >
            <div
              onPointerMove={handlePortraitMove}
              onPointerLeave={resetPortraitTilt}
              className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center transition-transform duration-300 ease-out"
              style={{
                transform: `perspective(1000px) rotateX(${portraitTilt.rx}deg) rotateY(${portraitTilt.ry}deg)`,
              }}
            >
              {/* Soft Cosmic Ambient Aura */}
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-full opacity-60 blur-2xl pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(212,175,55,0.34) 0%, rgba(99,102,241,0.22) 55%, transparent 75%)',
                }}
              />

              {/* Subtle 3D Orbital Outer Ring */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-3 rounded-full border border-dashed border-[#D4AF37]/35 pointer-events-none"
              />

              <motion.div
                aria-hidden="true"
                animate={{ rotate: -360 }}
                transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-6 rounded-full border border-[#38BDF8]/20 pointer-events-none"
              />

              {/* Glowing Golden Bezel */}
              <div className="relative w-full h-full rounded-full p-[3px] gold-shimmer-ring shadow-[0_24px_70px_rgba(212,175,55,0.28)]">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#080817] border-2 border-[#080817] relative">
                  {!imgError ? (
                    <img
                      src={PROFILE.profileImage}
                      alt={PROFILE.name}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-[40%_15%] transition-transform duration-500 hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#121436] to-[#080817]">
                      <span className="font-display text-5xl font-extrabold text-gold-gradient">
                        {PROFILE.brand}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <p className="mt-6 text-xs font-mono-tabular tracking-widest uppercase text-[#F4E19C]/80">
              {PROFILE.openStatus} · B.E. CSE
            </p>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Key Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {PROFILE.stats.map((stat) => (
            <div
              key={stat.label}
              className="cosmic-panel cosmic-panel-hover rounded-2xl px-6 py-5 flex flex-col items-center text-center"
            >
              <span className="font-display font-mono-tabular text-3xl sm:text-4xl font-extrabold text-gold-gradient mb-1">
                {stat.value}
              </span>
              <span className="text-xs font-medium tracking-wider uppercase text-slate-400">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <div className="mt-10 flex justify-center">
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="inline-flex flex-col items-center gap-1.5 text-xs tracking-widest uppercase text-slate-400 hover:text-[#F4E19C] transition-colors"
          >
            <span>Explore</span>
            <ArrowDown className="w-4 h-4 text-[#D4AF37]" />
          </a>
        </div>
      </div>
    </section>
  );
}
