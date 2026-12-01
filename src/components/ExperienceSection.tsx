import { motion } from 'motion/react';
import { Award, CheckCircle2, Compass, Cpu, Globe, Trophy } from 'lucide-react';
import {
  EXPLORING_ITEMS,
  HACKATHONS,
  JOURNEY_MILESTONES,
} from '../data/portfolioData';
import { TiltCard } from './TiltCard';

const EXPLORE_ICONS = [Cpu, Globe, Award, Compass];

export function ExperienceSection() {
  return (
    <>
      {/* HACKATHON ARENA / EXPERIENCE */}
      <section
        id="hackathons"
        className="relative z-10 py-24 px-6 border-t border-[#D4AF37]/10"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <p className="text-xs font-mono-tabular tracking-widest uppercase text-[#D4AF37] mb-2">
              Hackathons &amp; Experience
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-100 mb-3">
              Hackathon Arena
            </h2>
            <p className="text-slate-400 text-base max-w-2xl">
              Building solutions under pressure, learning fast, shipping real
              work.
            </p>
          </motion.div>

          <div className="space-y-6">
            {HACKATHONS.map((hack) => (
              <motion.div
                key={hack.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65 }}
              >
                <TiltCard
                  intensity={4}
                  className="cosmic-panel cosmic-panel-hover rounded-2xl p-7 sm:p-9"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-white/10">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#F4E19C]">
                        <Trophy className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-100">
                          {hack.name}
                        </h3>
                        <p className="text-xs font-mono-tabular text-[#F4E19C]">
                          {hack.year} · {hack.status}
                        </p>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-300">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{hack.outcome}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <h4 className="text-xs font-mono-tabular uppercase tracking-wider text-[#D4AF37] mb-2">
                        Problem Statement
                      </h4>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {hack.problemStatement}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-xs font-mono-tabular uppercase tracking-wider text-[#D4AF37] mb-2">
                        My Role &amp; Contribution
                      </h4>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {hack.contribution}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-xs font-mono-tabular uppercase tracking-wider text-[#D4AF37] mb-2">
                        Solution
                      </h4>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {hack.solution}
                      </p>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MY JOURNEY / DIGITAL TIMELINE */}
      <section
        id="journey"
        className="relative z-10 py-24 px-6 border-t border-[#D4AF37]/10"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="mb-14"
          >
            <p className="text-xs font-mono-tabular tracking-widest uppercase text-[#D4AF37] mb-2">
              My Journey
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-100 mb-3">
              Digital Timeline
            </h2>
            <p className="text-slate-400 text-base max-w-2xl">
              From writing the first line of code to participating in national
              hackathons.
            </p>
          </motion.div>

          <div className="relative space-y-6">
            {/* Vertical Golden Spine on Desktop */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-[#D4AF37]/50 via-[#6366F1]/40 to-transparent"
            />

            {JOURNEY_MILESTONES.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.06 }}
                  className="grid grid-cols-1 md:grid-cols-9 items-center gap-4"
                >
                  <div
                    className={`md:col-span-4 ${
                      isLeft ? 'md:text-right' : 'md:order-3 md:text-left'
                    }`}
                  >
                    <div className="cosmic-panel cosmic-panel-hover rounded-2xl p-6">
                      <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#F4E19C] mb-1.5">
                        {item.year}
                      </p>
                      <h3 className="font-display text-lg font-bold text-slate-100 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="hidden md:flex md:col-span-1 md:order-2 justify-center">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#D4AF37] ring-4 ring-[#080817] shadow-[0_0_16px_rgba(212,175,55,0.75)]" />
                  </div>

                  <div
                    className={`hidden md:block md:col-span-4 ${
                      isLeft ? 'md:order-3' : 'md:order-1'
                    }`}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CURRENTLY EXPLORING */}
      <section
        id="exploring"
        className="relative z-10 py-24 px-6 border-t border-[#D4AF37]/10"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <p className="text-xs font-mono-tabular tracking-widest uppercase text-[#D4AF37] mb-2">
              In Progress
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-100 mb-3">
              Currently Exploring
            </h2>
            <p className="text-slate-400 text-base max-w-2xl">
              Technologies and topics on my active learning radar.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EXPLORING_ITEMS.map((item, idx) => {
              const Icon = EXPLORE_ICONS[idx % EXPLORE_ICONS.length];
              return (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                >
                  <TiltCard className="cosmic-panel cosmic-panel-hover rounded-2xl p-6 h-full">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/12 border border-[#D4AF37]/25 flex items-center justify-center text-[#F4E19C]">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-bold text-slate-100">
                            {item.name}
                          </h3>
                          <p className="text-xs text-slate-400">
                            {item.status}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono-tabular text-xs font-semibold text-[#F4E19C]">
                        {item.progress}%
                      </span>
                    </div>

                    <div className="h-1.5 rounded-full bg-white/8 overflow-hidden mb-4">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.progress}%` }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#38BDF8]"
                      />
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed">
                      {item.note}
                    </p>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
