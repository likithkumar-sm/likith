import { motion } from 'motion/react';
import { BookOpen, Code2 } from 'lucide-react';
import { SKILL_GROUPS, TECH_STACK } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

export function SkillsSection() {
  return (
    <section
      id="skills"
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
            Technical Skills
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-100 mb-3">
            What I Know
          </h2>
          <p className="text-slate-400 text-base max-w-2xl">
            Core programming languages and areas I am actively developing.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {SKILL_GROUPS.map((group, groupIdx) => {
            const Icon = groupIdx === 0 ? Code2 : BookOpen;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: groupIdx * 0.1 }}
              >
                <TiltCard className="cosmic-panel cosmic-panel-hover rounded-2xl p-7 h-full">
                  <div className="flex items-center gap-3.5 mb-7">
                    <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#F4E19C]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-100">
                      {group.title}
                    </h3>
                  </div>

                  <div className="space-y-5">
                    {group.items.map((skill) => (
                      <div key={skill.name}>
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="font-medium text-slate-200">
                            {skill.name}
                          </span>
                          <span className="font-mono-tabular text-xs text-[#F4E19C]">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-white/8 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{
                              duration: 0.9,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="h-full rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F4E19C] to-[#6366F1]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* Clean Unboxed Tech Stack Index */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="cosmic-panel rounded-2xl px-6 py-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-slate-300"
        >
          <span className="text-xs font-mono-tabular uppercase tracking-widest text-[#D4AF37] mr-2">
            Core Toolkit
          </span>
          {TECH_STACK.map((tech, idx) => (
            <span key={tech} className="inline-flex items-center gap-4">
              <span className="font-medium text-slate-200">{tech}</span>
              {idx < TECH_STACK.length - 1 && (
                <span aria-hidden="true" className="text-[#D4AF37]/45">
                  ·
                </span>
              )}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
