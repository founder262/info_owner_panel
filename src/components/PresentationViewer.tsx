import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Download,
  X,
  Maximize2,
  Presentation,
} from 'lucide-react';

interface PresentationViewerProps {
  title: string;
  pdfUrl: string;
}

export default function PresentationViewer({
  title,
  pdfUrl,
}: PresentationViewerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  const downloadPDF = () => {
    const link = document.createElement('a');

    link.href = pdfUrl;
    link.download = pdfUrl.split('/').pop() || 'business-guide.pdf';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const openViewer = () => {
    setIsOpen(true);
    downloadPDF();
  };

  const closeViewer = () => {
    setIsOpen(false);
  };

  const openFullscreen = async () => {
    try {
      if (modalRef.current?.requestFullscreen) {
        await modalRef.current.requestFullscreen();
      }
    } catch (error) {
      console.error('Unable to open fullscreen:', error);
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeViewer();
      }
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  return (
    <>
      {/* VIEW BUSINESS GUIDE BUTTON */}

      <button
        type="button"
        onClick={openViewer}
        className="inline-flex items-center justify-center gap-2 rounded-full border border-espresso px-6 py-3 text-[12px] font-bold uppercase tracking-wider text-espresso transition duration-300 hover:bg-espresso hover:text-white"
      >
        <Presentation size={16} aria-hidden />
        View Business Guide
      </button>

      {/* FULL-SCREEN PRESENTATION VIEWER */}

      {isOpen &&
        createPortal(
          <div
            ref={modalRef}
            className="fixed inset-0 z-[99999] flex h-[100dvh] w-screen flex-col overflow-hidden bg-[#353535]"
            role="dialog"
            aria-modal="true"
            aria-label={title}
          >
            {/* TOOLBAR */}

            <div className="flex min-h-[64px] shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#241C19] px-4 py-3 text-white sm:px-6">

              <div className="min-w-0">
                <h2 className="truncate text-sm font-bold sm:text-base">
                  {title}
                </h2>

                <p className="mt-1 text-[10px] text-white/60 sm:text-xs">
                  REZ1 Business Presentation
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">

                {/* FULLSCREEN */}

                <button
  type="button"
  onClick={openFullscreen}
  title="Full screen"
  aria-label="View presentation in full screen"
  className="hidden h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20 lg:flex"
>
  <Maximize2 size={17} />
</button>

                {/* DOWNLOAD PDF */}

                <a
                  href={pdfUrl}
                  download
                  title="Download PDF"
                  className="flex h-10 items-center justify-center gap-2 rounded-full bg-[#A3AD91] px-4 text-xs font-bold text-[#241C19] transition hover:bg-[#BBC4AA]"
                >
                  <Download size={16} />
                  <span className="hidden sm:inline">
                    Download PDF
                  </span>
                </a>

                {/* CLOSE */}

                <button
                  type="button"
                  onClick={closeViewer}
                  title="Close presentation"
                  aria-label="Close presentation"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-red-500"
                >
                  <X size={19} />
                </button>

              </div>
            </div>

            {/* PDF CONTENT */}

            <div className="min-h-0 flex-1 p-2 sm:p-4">
              <iframe
                src={`${pdfUrl}#toolbar=1&navpanes=1&view=FitH`}
                title={title}
                className="h-full w-full rounded-lg border-0 bg-white"
                allow="fullscreen"
              />
            </div>

          </div>,
          document.body
        )}
    </>
  );
}