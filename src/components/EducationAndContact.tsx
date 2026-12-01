import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

export function EducationAndContact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = subject.trim() || 'Portfolio Contact';
    const body = `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
    window.setTimeout(() => {
      setSubmitted(false);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }, 5000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* EDUCATION */}
      <section
        id="education"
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
              Education
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-100 mb-3">
              Academic Background
            </h2>
            <p className="text-slate-400 text-base max-w-2xl">
              Building strong fundamentals in Computer Science and Engineering.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <TiltCard
              intensity={4}
              className="cosmic-panel cosmic-panel-hover rounded-2xl p-7 sm:p-9"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-7 border-b border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#9E7B1C] flex items-center justify-center font-display font-extrabold text-lg text-[#080817]">
                    {EDUCATION.badge}
                  </div>
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-100">
                      {EDUCATION.degree}
                    </h3>
                    <p className="text-sm text-slate-300">{EDUCATION.field}</p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-mono-tabular uppercase tracking-wider text-[#38BDF8]">
                  <GraduationCap className="w-4 h-4" />
                  {EDUCATION.status}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {EDUCATION.details.map((detail) => (
                  <div key={detail.label}>
                    <p className="text-xs font-mono-tabular uppercase tracking-wider text-slate-400 mb-1">
                      {detail.label}
                    </p>
                    <p className="text-sm font-medium text-slate-100 font-mono-tabular">
                      {detail.value}
                    </p>
                  </div>
                ))}
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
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
              Contact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-100 mb-3">
              Let&apos;s Collaborate
            </h2>
            <p className="text-slate-400 text-base max-w-2xl">
              Open to internships, collaborations, and conversations about
              technology.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Info & Links */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 space-y-4"
            >
              <div className="cosmic-panel rounded-2xl p-6 mb-5">
                <p className="text-xs font-mono-tabular uppercase tracking-wider text-emerald-300 mb-2">
                  Open to Internship Opportunities
                </p>
                <h3 className="font-display text-xl font-bold text-slate-100 mb-2">
                  Get in Touch
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Currently looking for internship opportunities and open to
                  collaborating on interesting projects.
                </p>
              </div>

              <a
                href={`mailto:${PROFILE.email}`}
                className="cosmic-panel cosmic-panel-hover rounded-2xl p-4 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#F4E19C] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono-tabular uppercase text-slate-400">
                      Email
                    </p>
                    <p className="text-sm font-medium text-slate-100 truncate">
                      {PROFILE.email}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#F4E19C] group-hover:translate-x-1 transition-all shrink-0" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cosmic-panel cosmic-panel-hover rounded-2xl p-4 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#F4E19C] shrink-0">
                    <Github className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono-tabular uppercase text-slate-400">
                      GitHub
                    </p>
                    <p className="text-sm font-medium text-slate-100 truncate">
                      {PROFILE.githubLabel}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#F4E19C] group-hover:translate-x-1 transition-all shrink-0" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cosmic-panel cosmic-panel-hover rounded-2xl p-4 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#F4E19C] shrink-0">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono-tabular uppercase text-slate-400">
                      LinkedIn
                    </p>
                    <p className="text-sm font-medium text-slate-100 truncate">
                      {PROFILE.linkedinLabel}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#F4E19C] group-hover:translate-x-1 transition-all shrink-0" />
              </a>
            </motion.div>

            {/* Right Interactive Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 cosmic-panel rounded-2xl p-7 sm:p-8"
            >
              {submitted ? (
                <div className="py-16 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                  <h3 className="font-display text-xl font-bold text-slate-100">
                    Message Ready
                  </h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto">
                    Your email client opened with your message addressed to{' '}
                    {PROFILE.email}. Looking forward to connecting.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-mono-tabular uppercase tracking-wider text-slate-400 mb-2"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-xl bg-[#060714] border border-white/10 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-[#D4AF37] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-mono-tabular uppercase tracking-wider text-slate-400 mb-2"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="w-full rounded-xl bg-[#060714] border border-white/10 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-[#D4AF37] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-mono-tabular uppercase tracking-wider text-slate-400 mb-2"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="What is this about?"
                      className="w-full rounded-xl bg-[#060714] border border-white/10 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-[#D4AF37] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-mono-tabular uppercase tracking-wider text-slate-400 mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Your message…"
                      className="w-full rounded-xl bg-[#060714] border border-white/10 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-[#D4AF37] focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl text-sm btn-gold-primary inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-[#D4AF37]/15 bg-[#060714]/90">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
            <div>
              <span className="font-display text-xl font-bold text-gold-gradient">
                {PROFILE.brand}
              </span>
              <p className="mt-3 text-sm text-slate-400 leading-relaxed max-w-xs">
                CSE student at PESITM, Shivamogga. Passionate about building the
                future with code and AI.
              </p>
            </div>

            <div>
              <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#D4AF37] mb-4">
                Navigate
              </p>
              <div className="grid grid-cols-2 gap-2 text-sm text-slate-400">
                <a href="#hero" className="hover:text-[#F4E19C] transition-colors">
                  Home
                </a>
                <a href="#about" className="hover:text-[#F4E19C] transition-colors">
                  About
                </a>
                <a href="#skills" className="hover:text-[#F4E19C] transition-colors">
                  Skills
                </a>
                <a href="#terminal" className="hover:text-[#F4E19C] transition-colors">
                  Terminal
                </a>
                <a href="#projects" className="hover:text-[#F4E19C] transition-colors">
                  Projects
                </a>
                <a href="#hackathons" className="hover:text-[#F4E19C] transition-colors">
                  Hackathons
                </a>
                <a href="#journey" className="hover:text-[#F4E19C] transition-colors">
                  Journey
                </a>
                <a href="#achievements" className="hover:text-[#F4E19C] transition-colors">
                  Gallery
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between items-start md:items-end gap-4">
              <div>
                <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#D4AF37] mb-3 md:text-right">
                  Connect
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="w-10 h-10 rounded-xl cosmic-panel flex items-center justify-center text-slate-300 hover:text-[#F4E19C] hover:border-[#D4AF37]/50 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-10 h-10 rounded-xl cosmic-panel flex items-center justify-center text-slate-300 hover:text-[#F4E19C] hover:border-[#D4AF37]/50 transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    aria-label="Email"
                    className="w-10 h-10 rounded-xl cosmic-panel flex items-center justify-center text-slate-300 hover:text-[#F4E19C] hover:border-[#D4AF37]/50 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 text-xs font-mono-tabular text-slate-400 hover:text-[#F4E19C] transition-colors cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                Back to top
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs font-mono-tabular text-slate-500">
            <span>
              © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
            </span>
            <span>{PROFILE.institutionShort}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
