import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Award, CheckCircle2, Sparkles, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  GALLERY_ITEMS,
  type GalleryItem,
} from '../data/portfolioData';
import { TiltCard } from './TiltCard';

type GalleryFilter = 'all' | 'cert' | 'hackathon';

export function AchievementsSection() {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  const filteredGallery = GALLERY_ITEMS.filter(
    (item) => filter === 'all' || item.category === filter
  );

  return (
    <>
      {/* ACHIEVEMENT GALLERY */}
      <section
        id="achievements"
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
                Gallery
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-100 mb-3">
                Achievement Gallery
              </h2>
              <p className="text-slate-400 text-base max-w-xl">
                Certifications, hackathon participation, and milestones.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter gallery items"
              className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-[#0D0E24] border border-[#D4AF37]/20 self-start sm:self-auto"
            >
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'cert', label: 'Certifications' },
                  { id: 'hackathon', label: 'Hackathons' },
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredGallery.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
              >
                <TiltCard className="cosmic-panel cosmic-panel-hover rounded-2xl overflow-hidden h-full">
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="w-full text-left flex flex-col h-full cursor-pointer"
                  >
                    <div className="relative aspect-[4/3] w-full bg-[#060714] overflow-hidden">
                      {!imgErrors[item.id] ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setImgErrors((prev) => ({
                              ...prev,
                              [item.id]: true,
                            }))
                          }
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#121436] to-[#080817]">
                          <Award className="w-10 h-10 text-[#D4AF37]" />
                        </div>
                      )}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#080817] via-transparent to-transparent"
                      />
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-mono-tabular text-[#F4E19C] mb-1.5">
                          {item.categoryLabel} · {item.date}
                        </p>
                        <h3 className="font-display text-lg font-bold text-slate-100 mb-2">
                          {item.title}
                        </h3>
                        <p className="text-sm text-slate-300 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </button>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section
        id="certifications"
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
              Certifications
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-100 mb-3">
              Credentials Earned
            </h2>
            <p className="text-slate-400 text-base max-w-2xl">
              Courses and programs that expanded my technical knowledge.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
              >
                <TiltCard className="cosmic-panel cosmic-panel-hover rounded-2xl p-7 h-full">
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#F4E19C]">
                      {idx === 0 ? (
                        <Award className="w-5 h-5" />
                      ) : (
                        <Sparkles className="w-5 h-5" />
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
                      <CheckCircle2 className="w-4 h-4" />
                      {cert.status}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-slate-100 mb-2">
                    {cert.title}
                  </h3>

                  <p className="text-xs font-mono-tabular text-[#F4E19C]/85 mb-4">
                    {cert.issuer} · {cert.date}
                  </p>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {cert.description}
                  </p>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-[#04040E]/90 flex items-center justify-center p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="cosmic-panel rounded-2xl max-w-xl w-full overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between gap-4">
              <h3
                id="lightbox-title"
                className="font-display text-lg font-bold text-slate-100"
              >
                {lightboxItem.title}
              </h3>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/15 flex items-center justify-center text-slate-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="aspect-[16/10] bg-[#060714] border-b border-white/10">
              {!imgErrors[lightboxItem.id] ? (
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Award className="w-12 h-12 text-[#D4AF37]" />
                </div>
              )}
            </div>

            <div className="p-6 space-y-2">
              <p className="text-sm text-slate-200 leading-relaxed">
                {lightboxItem.description}
              </p>
              <p className="text-xs font-mono-tabular text-[#F4E19C]">
                {lightboxItem.meta}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
