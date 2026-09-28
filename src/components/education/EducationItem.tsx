'use client';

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

interface EducationItemProps {
  certificate: Certificate;
  index: number;
  active: boolean;
  onHover: () => void;
  onLeave: () => void;
  onClick: () => void;
}

export default function EducationItem({
  certificate,
  index,
  active,
  onHover,
  onLeave,
  onClick,
}: EducationItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onFocus={onHover}
      onBlur={onLeave}
      className={`group flex w-full cursor-pointer items-center py-5 text-left transition-all duration-300 ${
        active ? 'opacity-100' : 'opacity-70 hover:opacity-100'
      }`}
    >
      <span className="w-10 shrink-0 text-[10px] font-medium opacity-50 md:w-16">
        {String(index + 1).padStart(2, '0')}
      </span>

      <span
        className={`mr-5 h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-300 ${
          active
            ? 'scale-150 bg-lime-400'
            : 'bg-current opacity-30 group-hover:bg-lime-400'
        }`}
      />

      <div className="min-w-0 flex-1">
        <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-4">
          <span
            className={`text-2xl font-semibold tracking-[-0.04em] transition-transform duration-300 md:text-4xl ${
              active ? 'md:translate-x-2' : ''
            }`}
          >
            {certificate.title}
          </span>

          <span className="text-[10px] font-medium uppercase tracking-[0.15em] opacity-40">
            {certificate.institution}
          </span>
        </div>

        <div className="mt-2 flex items-center gap-3 text-[10px] uppercase tracking-[0.12em] opacity-40">
          <span>{certificate.period}</span>

          {certificate.duration && (
            <>
              <span>•</span>
              <span>{certificate.duration}</span>
            </>
          )}
        </div>
      </div>

      <span
        className={`hidden transition-all duration-300 md:block ${
          active
            ? 'translate-x-0 opacity-100'
            : '-translate-x-2 opacity-0'
        }`}
      >
        ↗
      </span>
    </button>
  );
}