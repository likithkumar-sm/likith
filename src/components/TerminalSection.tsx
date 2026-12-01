import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { TERMINAL_COMMANDS, type TerminalLine } from '../data/portfolioData';

interface HistoryEntry {
  id: number;
  command?: string;
  lines: TerminalLine[];
}

const QUICK_COMMANDS = [
  'help',
  'about',
  'skills',
  'projects',
  'hackathons',
  'contact',
  'education',
  'clear',
];

const INITIAL_HISTORY: HistoryEntry[] = [
  {
    id: 0,
    lines: [
      {
        tone: 'gold',
        text: "Welcome to Likith Kumar S M's Portfolio Terminal",
      },
      {
        tone: 'blue',
        text: 'Type "help" or click any command below to inspect sections.',
      },
    ],
  },
];

function toneClass(tone: TerminalLine['tone']): string {
  switch (tone) {
    case 'gold':
      return 'text-[#F4E19C]';
    case 'blue':
      return 'text-[#38BDF8]';
    case 'emerald':
      return 'text-emerald-300';
    case 'error':
      return 'text-rose-400';
    default:
      return 'text-slate-300';
  }
}

export function TerminalSection() {
  const [history, setHistory] = useState<HistoryEntry[]>(INITIAL_HISTORY);
  const [input, setInput] = useState('');
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const nextId = useRef(1);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([
        {
          id: nextId.current++,
          lines: [{ tone: 'gold', text: 'Terminal cleared.' }],
        },
      ]);
      return;
    }

    const output = TERMINAL_COMMANDS[cmd];
    const lines: TerminalLine[] = output ?? [
      {
        tone: 'error',
        text: `Command not found: "${cmd}". Try "help".`,
      },
    ];

    setHistory((prev) => [
      ...prev,
      { id: nextId.current++, command: raw.trim(), lines },
    ]);

    window.setTimeout(() => {
      if (bodyRef.current) {
        bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
      }
    }, 30);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <section
      id="terminal"
      className="relative z-10 py-24 px-6 border-t border-[#D4AF37]/10"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="text-xs font-mono-tabular tracking-widest uppercase text-[#D4AF37] mb-2">
            Interactive
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-100 mb-3">
            Developer Terminal
          </h2>
          <p className="text-slate-400 text-base">
            Type a command and explore my portfolio in a different way.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="cosmic-panel rounded-2xl overflow-hidden"
        >
          {/* Window Bar */}
          <div className="px-5 py-3.5 border-b border-white/10 bg-[#0A0B1E] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80" />
              <span className="w-3 h-3 rounded-full bg-[#D4AF37]/85" />
              <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
            </div>
            <span className="font-mono-tabular text-xs text-slate-400">
              likith@portfolio ~ %
            </span>
          </div>

          {/* Output History */}
          <div
            ref={bodyRef}
            className="p-5 sm:p-6 h-72 overflow-y-auto font-mono-tabular text-xs sm:text-sm space-y-2.5 bg-[#060714]"
          >
            {history.map((entry) => (
              <div key={entry.id} className="space-y-1">
                {entry.command && (
                  <div className="flex items-center gap-2">
                    <span className="text-[#D4AF37]">likith@portfolio:~$</span>
                    <span className="text-slate-100">{entry.command}</span>
                  </div>
                )}
                {entry.lines.map((line, idx) => (
                  <div
                    key={idx}
                    className={`whitespace-pre-wrap ${toneClass(line.tone)}`}
                  >
                    {line.text}
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Prompt Input & Quick Command Buttons */}
          <div className="px-5 py-4 border-t border-white/10 bg-[#0A0B1E]">
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2.5 mb-3"
            >
              <span className="font-mono-tabular text-xs sm:text-sm text-[#D4AF37] shrink-0">
                likith@portfolio:~$
              </span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="type a command…"
                aria-label="Terminal command input"
                autoComplete="off"
                spellCheck={false}
                className="w-full bg-transparent text-slate-100 placeholder:text-slate-500 font-mono-tabular text-xs sm:text-sm focus:outline-none"
              />
            </form>

            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-slate-400">
              <span>Quick:</span>
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="px-2.5 py-1 rounded-md bg-white/5 hover:bg-[#D4AF37]/15 text-slate-300 hover:text-[#F4E19C] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
