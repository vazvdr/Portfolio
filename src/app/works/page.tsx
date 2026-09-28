import { cookies } from 'next/headers';
import Image from 'next/image';

import ButtonTop from '@/components/shared/ButtonTop';
import Footer from '@/components/shared/Footer';
import Header from '@/components/shared/Header';
import HyperdriveHero from '@/components/ui/hiperdrive-hero';
import { worksStacks, worksWebsites } from '@/constants/works';
import { getDictionary, type Locale } from '@/lib/i18n';

export default async function WorksPage() {
  const cookieStore = await cookies();
  const locale: Locale = cookieStore.get('locale')?.value === 'EN' ? 'EN' : 'PT';
  const dictionary = getDictionary(locale);

  return (
    <main className="relative min-h-screen min-w-screen overflow-hidden">
      <HyperdriveHero />
      <ButtonTop />

      <div className="relative z-10">
        <Header language={locale} dictionary={dictionary} />

        <section className="px-6 pb-24 pt-32 md:px-10 lg:px-14">
          <div className="mx-auto w-full max-w-7xl">
            <div className="mb-20 max-w-4xl">
              <span className="mb-6 block font-medium uppercase tracking-[0.2em] opacity-50">
                03 — {dictionary.works.label}
              </span>

              <h1 className="text-5xl font-semibold leading-[0.9] tracking-[-0.06em] md:text-7xl lg:text-8xl">
                {dictionary.works.title.line1}
                <br />
                <span className="hero-name-gradient">
                  {dictionary.works.title.line2}
                </span>
              </h1>
            </div>

            <div className="flex flex-col gap-2">
              {dictionary.works.experiences.map((experience, index) => (
                <article
                  key={experience.number}
                  className="content-background group relative w-[90%] md:w-[75%] lg:w-[45%} mx-auto overflow-hidden rounded-2xl 
                  border border-zinc-700 p-6 backdrop-blur-sm transition-all duration-500 
                  hover:-translate-y-1 hover:border-zinc-400 md:p-10"
                >
                  <div className="relative z-10">
                    <div className="mb-10 flex items-start justify-between">
                      <span className="font-medium tracking-[0.2em] opacity-60">
                        {experience.number}
                      </span>

                      {worksWebsites[index] && (
                        <a
                          href={worksWebsites[index]}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium uppercase tracking-[0.15em] opacity-0 transition-all duration-500 hover:text-lime-600 group-hover:translate-x-0 group-hover:opacity-40 dark:hover:text-lime-400 md:translate-x-3"
                        >
                          {dictionary.works.viewExperience} ↗
                        </a>
                      )}
                    </div>

                    <div className="max-w-5xl">
                      <h2 className="text-4xl font-semibold tracking-[-0.05em] transition-transform duration-500 group-hover:translate-x-2 md:text-6xl lg:text-7xl">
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
                          'highlight' in part ? (
                            <strong
                              key={partIndex}
                              className="work-description-highlights"
                            >
                              {part.highlight}
                            </strong>
                          ) : (
                            <span key={partIndex}>{part.text}</span>
                          ),
                        )}
                      </p>
                    </div>

                    <div className="mt-10 flex flex-wrap items-center gap-4">
                      {worksStacks[index].map((technology) => (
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
                  <div className="work-hover-background pointer-events-none absolute -right-20 -bottom-32 h-72 w-72 rounded-full blur-3xl transition-all duration-700 group-hover:scale-150" />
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