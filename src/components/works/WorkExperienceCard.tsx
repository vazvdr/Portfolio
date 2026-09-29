import Image from 'next/image';

import { getDictionary } from '@/lib/i18n';

interface WorkExperienceCardProps {
  experience: ReturnType<typeof getDictionary>['works']['experiences'][number];
  website?: string;
  stacks: {
    name: string;
    icon: string;
  }[];
  dictionary: ReturnType<typeof getDictionary>;
}

export default function WorkExperienceCard({
  experience,
  website,
  stacks,
  dictionary,
}: WorkExperienceCardProps) {
  return (
    <article
      className="content-background group relative mx-auto w-[90%] overflow-hidden rounded-2xl border border-zinc-700 p-6 
      backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-zinc-400 md:w-[75%] 
      md:p-10 lg:w-[65%]"
    >
      <div className="relative z-10">
        <div className="mb-10 flex items-start justify-between">
          <span className="font-medium tracking-[0.2em] opacity-60">
            {experience.number}
          </span>
          {website && (
            <a
              href={website}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium uppercase tracking-[0.15em] opacity-0 transition-all duration-500 
              hover:text-lime-600 group-hover:translate-x-0 group-hover:opacity-40 dark:hover:text-lime-400 
              md:translate-x-3">
              {dictionary.works.viewExperience} ↗
            </a>
          )}
        </div>
        <div className="max-w-5xl">
          <h2 className="text-4xl font-semibold tracking-[-0.05em] transition-transform duration-500 
          group-hover:translate-x-2 md:text-6xl lg:text-7xl">
            {experience.company}
          </h2>
          <p className="mt-3 font-medium opacity-60 md:text-base">
            {experience.role}
          </p>
          <p className="mt-6 text-[10px] font-medium uppercase tracking-[0.15em] opacity-40">
            {experience.period}
          </p>
          <p className="work-description mt-6 max-w-3xl font-medium leading-relaxed md:text-base">
            {experience.description.map((part, partIndex) =>
              'highlight' in part ? (<strong key={partIndex} className="work-description-highlights">
                  {part.highlight}
                </strong>
              ) : (
                <span key={partIndex}>{part.text}</span>
              ),
            )}
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          {stacks.map((technology) => (
            <div
              key={technology.name}
              className="group/icon relative flex h-9 w-9 items-center justify-center transition-transform duration-300 hover:-translate-y-1"
            >
              <Image
                src={technology.icon}
                alt={technology.name}
                title={technology.name}
                width={40}
                height={40}
                className="h-10 w-10 object-contain transition-transform duration-300 group-hover/icon:scale-125"
              />
            </div>
          ))}
        </div>
      </div>
      <div className="work-hover-background pointer-events-none absolute -bottom-32 -right-20 h-72 w-72 
      rounded-full blur-3xl transition-all duration-700 group-hover:scale-150" />
    </article>
  );
}