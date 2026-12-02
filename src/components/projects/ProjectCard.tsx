import Image from 'next/image';

interface ProjectCardProps {
  project: any;
  dictionary: any;
}

export default function ProjectCard({ project, dictionary }: ProjectCardProps) {
  return (
    <div className="relative p-2">
      <article className="project-card-content content-background group relative flex h-full min-h-[420px] flex-col overflow-hidden rounded-2xl transition-all duration-300">
        <div className="pointer-events-none absolute inset-0 z-[1] transition-colors duration-700" />
        <div className="pointer-events-none relative z-10 flex h-full min-h-[420px] flex-col p-6 md:p-7">
          <div className="project-card-header flex items-start justify-between">
            <span className="text-sm font-semibold opacity-50 transition-opacity duration-300 group-hover:opacity-100">{project.number}</span>
            <span className="max-w-[55%] text-right text-[10px] font-semibold uppercase tracking-[0.15em] opacity-50 transition-opacity duration-300 group-hover:opacity-100">{project.type}</span>
          </div>
          <div className="project-card-main mt-6">
            <h2 className="text-3xl font-semibold leading-none tracking-[-0.04em]">{project.title}</h2>
            <p className="project-description mt-3 text-md font-semibold leading-relaxed">{project.description}</p>
            <span className="mb-4 mt-8 block font-semibold uppercase tracking-[0.2em]">{dictionary.projects.technologies}</span>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((technology: any) => (
                <div key={technology.name} title={technology.name} className="project-technologies pointer-events-auto flex items-center gap-2 rounded-full border px-3 py-2 font-semibold transition-all duration-300">
                  <Image src={technology.icon} alt="" aria-hidden="true" width={16} height={16} sizes="16px" className="h-4 w-4 object-contain transition-transform duration-300 group-hover:scale-110" />
                  <span>{technology.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="project-card-footer pointer-events-auto mt-auto flex flex-wrap gap-2 pt-8">
            {project.github !== '#' ? (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="rounded-full px-4 py-2 font-semibold transition-all duration-300">{dictionary.projects.actions.github}</a>
            ) : (
              <span className="rounded-full px-4 py-2 font-semibold opacity-70 dark:opacity-30">{dictionary.projects.actions.github}</span>
            )}
            {project.documentation !== '#' ? (
              <a href={project.documentation} target="_blank" rel="noopener noreferrer" className="rounded-full px-4 py-2 font-semibold transition-all duration-300">{dictionary.projects.actions.documentation}</a>
            ) : (
              <span className="rounded-full px-4 py-2 font-semibold opacity-70 dark:opacity-30">{dictionary.projects.actions.documentation}</span>
            )}
            <a href={project.website} target="_blank" rel="noopener noreferrer" className="rounded-full px-4 py-2 font-semibold transition-all duration-300">{dictionary.projects.actions.website}</a>
          </div>
        </div>
      </article>
    </div>
  );
}
