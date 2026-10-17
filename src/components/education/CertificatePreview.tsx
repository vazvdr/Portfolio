'use client';
import { X } from 'lucide-react';

interface Certificate {
  id: number;
  year: number;
  title: string;
  institution: string;
  period: string;
  duration: string;
  image: string;
  description: string[];
}

interface CertificatePreviewProps {
  certificate: Certificate | null;
  dialog: boolean;
  onClose: () => void;
}

export default function CertificatePreview({
  certificate,
  dialog,
  onClose,
}: CertificatePreviewProps) {
  if (!certificate) return null;

  if (dialog) {
    return (
      <div
        className="fixed inset-0 z-[60] flex items-start justify-center content-background overflow-y-auto p-4 pt-20 backdrop-blur-sm md:p-8 md:pt-28"
        onClick={onClose}
      >
        <div
          className="relative w-full max-w-3xl overflow-hidden border border-zinc-800 shadow-2xl dark:border-lime-400"
          onClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-all duration-300 hover:rotate-90"
            aria-label="Fechar certificado"
          >
            <X size={17} strokeWidth={1.5} />
          </button>

          <div>
            <div className="relative aspect-[4/3] overflow-hidden border-b border-zinc-800 dark:border-lime-400 md:aspect-[16/9]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={certificate.image}
                alt={certificate.title}
                className="h-full w-full object-contain p-3 md:p-5"
              />
            </div>

            <div className="px-3 pb-4 pt-4 md:px-5 md:pb-6 md:pt-5">
              <div className="mb-2 flex items-center justify-between text-[9px] font-medium uppercase tracking-[0.15em] opacity-50 md:text-[10px]">
                <span>{certificate.institution}</span>
                <span>{certificate.year}</span>
              </div>

              <h2 className="text-lg font-semibold tracking-[-0.03em] md:text-2xl">
                {certificate.title}
              </h2>

              <div className="mt-1 text-[10px] font-medium uppercase tracking-[0.12em] opacity-40">
                {certificate.period}
                {certificate.duration && ` • ${certificate.duration}`}
              </div>

              <ul className="mt-3 space-y-1.5 md:mt-4 md:space-y-2">
                {certificate.description.map((item) => (
                  <li
                    key={item}
                    className="font-medium leading-relaxed opacity-60"
                  >
                    — {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`pointer-events-none fixed right-1 top-14 z-30 w-[70%] max-w-md border border-zinc-800 content-background transition-all duration-500 dark:border-lime-400 md:right-6 md:top-28 md:w-full ${
        certificate ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
      }`}
    >
      <div className="relative overflow-hidden shadow-2xl">
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={certificate.image}
            alt={certificate.title}
            className="h-full w-full object-contain transition-transform duration-700"
          />
          <div className="pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-20" />
        </div>

        <div className="px-3 pb-3 pt-4 md:px-5 md:pb-5 md:pt-5">
          <div className="mb-2 flex items-center justify-between text-[9px] font-medium uppercase tracking-[0.15em] md:text-[10px]">
            <span>{certificate.institution}</span>
            <span>{certificate.year}</span>
          </div>

          <h2 className="text-lg font-semibold tracking-[-0.03em] md:text-2xl">
            {certificate.title}
          </h2>

          <ul className="mt-3 space-y-1.5 md:mt-4 md:space-y-2">
            {certificate.description.map((item) => (
              <li
                key={item}
                className="font-medium leading-relaxed opacity-50"
              >
                — {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}