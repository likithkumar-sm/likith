import { useState } from 'react';
import { motion } from 'motion/react';
import { Download, Eye, GraduationCap, Lightbulb, Mail, MapPin, Rocket } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

interface AboutSectionProps {
  onOpenResume: () => void;
}

const HIGHLIGHT_ICONS = [GraduationCap, Lightbulb, Rocket, MapPin];

export function AboutSection({ onOpenResume }: AboutSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="relative z-10 py-24 px-6 border-t border-[#D4AF37]/10"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="text-xs font-mono-tabular tracking-widest uppercase text-[#D4AF37] mb-2">
            About Me
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-100 mb-3">
            Who I Am
          </h2>
          <p className="text-slate-400 text-base max-w-2xl">
            A passionate learner building the foundation of a software
            engineering career.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Profile Photo Frame */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-4 flex justify-center"
          >
            <TiltCard className="rounded-full p-[3px] gold-shimmer-ring w-56 h-56 sm:w-64 sm:h-64">
              <div className="w-full h-full rounded-full overflow-hidden bg-[#080817] border-2 border-[#080817]">
                {!imgError ? (
                  <img
                    src={PROFILE.profileImage}
                    alt={PROFILE.name}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-[40%_15%]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#0D0E24]">
                    <span className="font-display text-4xl font-extrabold text-gold-gradient">
                      {PROFILE.brand}
                    </span>
                  </div>
                )}
              </div>
            </TiltCard>
          </motion.div>

          {/* Narrative & Key Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-8 cosmic-panel rounded-2xl p-7 sm:p-9"
          >
            <p className="text-slate-300 text-base leading-relaxed mb-6">
              {PROFILE.aboutBio}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-7">
              {PROFILE.aboutHighlights.map((point, index) => {
                const Icon = HIGHLIGHT_ICONS[index] || Rocket;
                return (
                  <div
                    key={point}
                    className="flex items-start gap-3 text-sm text-slate-300"
                  >
                    <Icon className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                );
              })}
            </div>

            <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 text-sm font-mono-tabular text-[#38BDF8] hover:text-[#F4E19C] transition-colors"
              >
                <Mail className="w-4 h-4" />
                {PROFILE.email}
              </a>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold btn-gold-outline whitespace-nowrap cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  View Resume
                </button>
                <a
                  href={PROFILE.resumeDownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs btn-gold-primary whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download Resume
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
