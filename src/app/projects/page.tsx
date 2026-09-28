import Image from 'next/image';
import { cookies } from 'next/headers';

import ButtonTop from '@/components/shared/ButtonTop';
import Footer from '@/components/shared/Footer';
import Header from '@/components/shared/Header';
import HyperdriveHero from '@/components/ui/hiperdrive-hero';
import { EvervaultCard } from '@/components/ui/evervault-card';
import { projectAssets } from '@/constants/projects';
import { getDictionary, type Locale } from '@/lib/i18n';

export default async function ProjectPage() {
  const cookieStore = await cookies();
  const locale: Locale =
    cookieStore.get('locale')?.value === 'EN' ? 'EN' : 'PT';
  const dictionary = getDictionary(locale);

  const projects = dictionary.projects.items.map((project, index) => ({
    ...project,
    ...projectAssets[index],
  }));

  return (
    <main className="relative min-h-screen min-w-screen overflow-hidden">
      <HyperdriveHero />
      <ButtonTop />

      <div className="relative z-10">
        <Header language={locale} dictionary={dictionary} />

        <section className="px-6 pb-20 pt-32 md:px-10 lg:px-14">
          <div className="mx-auto w-full max-w-7xl">
            <div className="mb-14">
              <span className="mb-6 block font-medium uppercase tracking-[0.2em] opacity-50">
                05 — {dictionary.projects.label}
              </span>

              <h1 className="text-5xl font-semibold leading-[0.9] tracking-[-0.06em] md:text-7xl lg:text-8xl">
                {dictionary.projects.title.line1}
                <br />
                <span className="hero-name-gradient">
                  {dictionary.projects.title.line2}
                </span>
              </h1>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {projects.map((project) => (
                <article
                  key={project.number}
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
                        {project.technologies.map((technology) => (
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
              ))}
            </div>
          </div>
        </section>

        <Footer language={locale} dictionary={dictionary} />
      </div>
    </main>
  );
}