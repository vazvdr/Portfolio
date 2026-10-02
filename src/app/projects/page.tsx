import { cookies } from 'next/headers';

import ProjectsGrid from '@/components/projects/ProjectsGrid';
import ProjectsHeader from '@/components/projects/ProjectsHeader';
import ButtonTop from '@/components/shared/ButtonTop';
import Footer from '@/components/shared/Footer';
import Header from '@/components/shared/header/HeaderWrapper';
import HyperdriveHero from '@/components/ui/hiperdrive-hero';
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
            <ProjectsHeader dictionary={dictionary} />
            <ProjectsGrid
              projects={projects}
              dictionary={dictionary}
            />
          </div>
        </section>
        <Footer language={locale} dictionary={dictionary} />
      </div>
    </main>
  );
}