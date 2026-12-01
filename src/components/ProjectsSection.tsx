import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, FolderGit2, Layers, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

type FilterType = 'all' | 'hackathon' | 'web';

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterType>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});

  const filteredProjects = PROJECTS.filter(
    (p) => filter === 'all' || p.categories.includes(filter)
  );

  const featured = PROJECTS[0];

  return (
    <>
      <section
        id="projects"
        className="relative z-10 py-24 px-6 border-t border-[#D4AF37]/10"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
          >
            <div>
              <p className="text-xs font-mono-tabular tracking-widest uppercase text-[#D4AF37] mb-2">
                Projects
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-100 mb-3">
                What I&apos;ve Built
              </h2>
              <p className="text-slate-400 text-base max-w-xl">
                Hands-on work that reflects my learning and initiative.
              </p>
            </div>

            {/* Interactive Filter Controls */}
            <div
              role="group"
              aria-label="Filter projects"
              className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-[#0D0E24] border border-[#D4AF37]/20 self-start sm:self-auto"
            >
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'hackathon', label: 'Hackathon' },
                  { id: 'web', label: 'Web' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === tab.id
                      ? 'bg-[#D4AF37] text-[#080817]'
                      : 'text-slate-300 hover:text-[#F4E19C]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* 3D Interactive Project Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="md:col-span-2 lg:col-span-2"
              >
                <TiltCard className="cosmic-panel cosmic-panel-hover rounded-2xl overflow-hidden h-full flex flex-col">
                  <div className="h-1 bg-gradient-to-r from-[#D4AF37] via-[#F4E19C] to-[#38BDF8]" />
                  <div className="p-7 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#F4E19C]">
                        <FolderGit2 className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono-tabular uppercase tracking-wider text-[#F4E19C]">
                        {project.categoryLabel} · {project.subtitle}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-slate-100 mb-3">
                      {project.title}
                    </h3>

                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 flex-1">
                      {project.description}
                    </p>

                    <div className="text-xs text-slate-400 flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-6">
                      {project.tags.map((tag, tIdx) => (
                        <span key={tag} className="inline-flex items-center gap-2.5">
                          <span>{tag}</span>
                          {tIdx < project.tags.length - 1 && (
                            <span aria-hidden="true" className="text-[#D4AF37]/50">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                      <span className="text-xs font-mono-tabular text-slate-400">
                        {project.repoStatus}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F4E19C] hover:text-white transition-colors cursor-pointer"
                      >
                        Inspect Architecture
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>

          {/* Project Spotlight */}
          {featured && (
            <div id="spotlight" className="pt-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
                className="mb-8"
              >
                <p className="text-xs font-mono-tabular tracking-widest uppercase text-[#D4AF37] mb-2">
                  Featured
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-100 mb-2">
                  Project Spotlight
                </h2>
                <p className="text-slate-400 text-base">
                  A deep look at the most impactful project so far.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65 }}
              >
                <TiltCard
                  intensity={4}
                  className="cosmic-panel rounded-2xl overflow-hidden"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center">
                      <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#F4E19C] mb-3">
                        Featured Project · {featured.subtitle}
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-100 mb-4">
                        {featured.title}
                      </h3>
                      <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                        {featured.spotlightDescription}
                      </p>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono-tabular text-[#38BDF8] mb-7">
                        {featured.stack.map((item, idx) => (
                          <span key={item} className="inline-flex items-center gap-3">
                            <span>{item}</span>
                            {idx < featured.stack.length - 1 && (
                              <span aria-hidden="true" className="text-[#D4AF37]/50">
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(featured)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold btn-gold-primary whitespace-nowrap cursor-pointer"
                        >
                          <Layers className="w-4 h-4" />
                          View Case Study
                        </button>
                        <span className="text-xs font-mono-tabular text-slate-400 px-3 py-2">
                          {featured.repoStatus}
                        </span>
                      </div>
                    </div>

                    <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[360px] bg-[#060714] border-t lg:border-t-0 lg:border-l border-white/10">
                      {!imgFailed[featured.id] ? (
                        <img
                          src={featured.image}
                          alt={featured.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setImgFailed((prev) => ({
                              ...prev,
                              [featured.id]: true,
                            }))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#121436] to-[#080817]">
                          <Layers className="w-10 h-10 text-[#D4AF37] mb-3" />
                          <p className="font-display text-lg font-semibold text-slate-200">
                            {featured.title}
                          </p>
                        </div>
                      )}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#080817]/75 via-transparent to-transparent pointer-events-none"
                      />
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            </div>
          )}
        </div>
      </section>

      {/* Project Architecture Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 bg-[#04040E]/85 flex items-center justify-center p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="cosmic-panel rounded-2xl max-w-2xl w-full overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#D4AF37]">
                  {selectedProject.subtitle}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-xl font-bold text-slate-100"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/15 flex items-center justify-center text-slate-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {!imgFailed[selectedProject.id] && (
              <div className="h-56 bg-[#060714] border-b border-white/10">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-6 space-y-4">
              <p className="text-slate-300 text-sm leading-relaxed">
                {selectedProject.spotlightDescription}
              </p>
              <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
                <span>{selectedProject.stack.join(' · ')}</span>
                <span className="font-mono-tabular text-[#F4E19C]">
                  {selectedProject.repoStatus}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
