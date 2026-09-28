import { cookies } from 'next/headers';

import Header from '@/components/shared/Header';
import Typewriter from '@/components/home/Typewriter';
import HyperdriveHero from '@/components/ui/hiperdrive-hero';
import Footer from '@/components/shared/Footer';
import { calculateExperience } from '@/lib/experience';
import { getDictionary, type Locale } from '@/lib/i18n';

export default async function HomePage() {
  const cookieStore = await cookies();
  const locale: Locale = cookieStore.get('locale')?.value === 'EN' ? 'EN' : 'PT';
  const dictionary = getDictionary(locale);
  const experience = calculateExperience(locale);

  return (
    <main className="relative min-h-screen min-w-full overflow-hidden">
      <HyperdriveHero />

      <div className="relative z-10">
        <Header language={locale} dictionary={dictionary} />

        <section className="flex min-h-screen w-full items-center justify-center px-6">
          <div className="content-background flex w-full max-w-4xl flex-col items-center text-center">
            <h1 className="hero-text-gradient text-4xl font-medium tracking-[-0.05em] md:text-6xl lg:text-7xl">
              {dictionary.hero.greeting}
              <span className="hero-name-gradient ml-4 mr-4 font-semibold">
                {dictionary.hero.name}
              </span>
            </h1>

            <Typewriter />

            <p className="hero-description mt-2 max-w-2xl font-semibold leading-relaxed text-lg">
              {dictionary.hero.experiencePrefix}
              <strong className="hero-description-highlight ml-2 mr-2 font-bold">
                {experience}
              </strong>
              {dictionary.hero.description}
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <a
                href="/projects"
                className="home-action-button rounded-full border px-6 py-3 font-medium uppercase tracking-[0.12em] transition-all hover:scale-105"
              >
                {dictionary.hero.projects}
              </a>

              <a
                href="/Curriculo-Atualizado.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="home-action-button rounded-full border px-6 py-3 font-medium uppercase tracking-[0.12em] 
                transition-all hover:scale-105"
              >
                {dictionary.hero.resume}
              </a>
            </div>

            <div className="mt-8 flex items-center gap-5 uppercase tracking-[0.15em]">
              <a
                href="https://www.linkedin.com/in/vanderson-de-azevedo/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-all hover:scale-105 hover:opacity-60"
              >
                {dictionary.social.linkedin}
              </a>

              <a
                href="https://github.com/vazvdr"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-all hover:scale-105 hover:opacity-60"
              >
                {dictionary.social.github}
              </a>

              <a
                href="https://www.instagram.com/vanderson.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-all hover:scale-105 hover:opacity-60"
              >
                {dictionary.social.instagram}
              </a>
            </div>
            
          </div>
        </section>
        <Footer language={locale} dictionary={dictionary} />
      </div>
    </main>
    
  );
}