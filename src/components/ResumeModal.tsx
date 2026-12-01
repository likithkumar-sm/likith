import { useEffect, useState } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [iframeFailed, setIframeFailed] = useState(false);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#04040E]/88 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="cosmic-panel rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileText className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <h3
              id="resume-modal-title"
              className="font-display text-base font-bold text-slate-100 truncate"
            >
              {PROFILE.name} — Resume
            </h3>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={PROFILE.resumeDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs btn-gold-primary whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              Download
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/15 flex items-center justify-center text-slate-300 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 min-h-0 bg-[#060714]">
          {!iframeFailed ? (
            <iframe
              title={`${PROFILE.name} Resume`}
              src={PROFILE.resumePreviewUrl}
              allow="autoplay"
              onError={() => setIframeFailed(true)}
              className="w-full h-[68vh] border-0 block"
            />
          ) : (
            <div className="p-10 text-center space-y-4">
              <FileText className="w-10 h-10 text-[#D4AF37] mx-auto" />
              <p className="text-sm text-slate-300 max-w-md mx-auto">
                Preview could not load in the embedded viewer. Open or download
                the PDF directly below.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={PROFILE.resumeViewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold btn-gold-outline"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Open in Drive
                </a>
                <a
                  href={PROFILE.resumeDownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs btn-gold-primary"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download PDF
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
