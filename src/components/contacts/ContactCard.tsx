import type { ReactNode } from 'react';

interface ContactCardProps {
  number: string;
  name: string;
  description: string;
  href: string;
  icon: ReactNode;
}

export default function ContactCard({
  number,
  name,
  description,
  href,
  icon,
}: ContactCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="contact-card group relative flex min-h-36 w-full items-center justify-between overflow-hidden rounded-2xl p-6 backdrop-blur-sm transition-all duration-500 md:p-8">
      <div className="relative z-10 flex items-center gap-5 md:gap-7">
        <span className="text-xs font-medium tracking-[0.2em] opacity-40">
          {number}
        </span>
        <div className="flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-500">
          <span className="transition-transform duration-500 group-hover:scale-110">
            {icon}
          </span>
        </div>
        <div>
          <h2 className="text-2xl font-semibold tracking-[-0.04em] transition-transform duration-500 group-hover:translate-x-1 md:text-3xl">
            {name}
          </h2>
          <p className="mt-1 text-sm font-medium opacity-50 md:text-base">
            {description}
          </p>
        </div>
      </div>
      <span className="relative z-10 ml-4 text-2xl opacity-30 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100">
        ↗
      </span>
      <div className="pointer-events-none absolute -bottom-24 -right-16 h-52 w-52 rounded-full blur-3xl transition-all duration-700 group-hover:scale-150" />
    </a>
  );
}