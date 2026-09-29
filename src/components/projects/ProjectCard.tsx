import Image from 'next/image';

import { EvervaultCard } from '@/components/ui/evervault-card';

interface ProjectCardProps {
  project: any;
  dictionary: any;
}

export default function ProjectCard({
  project,
  dictionary,
}: ProjectCardProps) {
  return (
    <article
      className="project-card relative flex h-full min-h-[420px] flex-col overflow-hidden rounded-2xl border border-zinc-200/60 bg-white dark:border-zinc-800/60 dark:bg-black md:p-7"
    >
      <Image
        src={project.image}
        alt={project.title}
        fill
        priority={project.number === '01'}
        sizes="(max-width: 767px) 100vw, 50vw"
        className="absolute inset-0 z-0 object-cover"
      />

      <div className="absolute inset-0 z-0 bg-black/80" />

      <EvervaultCard className="rounded-2xl" />

      <div className="project-card-content pointer-events-none relative z-10 flex h-full flex-col p-6 md:p-0">
        <div className="flex items-start justify-between">
          <span className="text-sm font-semibold opacity-50">
            {project.number}
          </span>

          <span className="max-w-[55%] text-right text-[10px] font-semibold uppercase tracking-[0.15em] opacity-50">
            {project.type}
          </span>
        </div>

        <div className="mt-4">
          <h2 className="text-3xl font-semibold leading-none tracking-[-0.04em]">
            {project.title}
          </h2>

          <p className="mt-6 text-md font-semibold leading-relaxed">
            {project.description}
          </p>
        </div>

        <div className="mt-auto pt-8">
          <span className="mb-4 block font-semibold uppercase tracking-[0.2em]">
            {dictionary.projects.technologies}
          </span>

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((technology: any) => (
              <div
                key={technology.name}
                className="pointer-events-auto flex items-center gap-2 rounded-full border border-current/15 px-3 py-2 font-semibold"
                title={technology.name}
              >
                <img
                  src={technology.icon}
                  alt={technology.name}
                  className="h-4 w-4 object-contain"
                />
                <span>{technology.name}</span>
              </div>
            ))}
          </div>

          <div className="pointer-events-auto mt-3 flex flex-wrap gap-2">
            {project.github !== '#' ? (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="header-button rounded-full px-4 py-2 font-semibold transition-opacity hover:opacity-60"
              >
                {dictionary.projects.actions.github}
              </a>
            ) : (
              <span className="rounded-full px-4 py-2 font-semibold opacity-60">
                {dictionary.projects.actions.github}
              </span>
            )}

            {project.documentation !== '#' ? (
              <a
                href={project.documentation}
                target="_blank"
                rel="noreferrer"
                className="header-button rounded-full px-4 py-2 font-semibold transition-opacity hover:opacity-60"
              >
                {dictionary.projects.actions.documentation}
              </a>
            ) : (
              <span className="rounded-full px-4 py-2 font-semibold opacity-60">
                {dictionary.projects.actions.documentation}
              </span>
            )}

            <a
              href={project.website}
              target="_blank"
              rel="noreferrer"
              className="home-action-button rounded-full border border-white px-4 py-2 font-semibold"
            >
              {dictionary.projects.actions.website}
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}