
import { cookies } from 'next/headers';

import ProjectsGrid from '@/components/projects/ProjectsGrid';
import ProjectsHeader from '@/components/projects/ProjectsHeader';
import ButtonTop from '@/components/shared/ButtonTop';
import HyperdriveHero from '@/components/ui/hiperdrive-hero';
import { projectAssets } from '@/constants/projects';
import { getDictionary, type Locale } from '@/lib/i18n';

export default async function ProjectPage() {
  const cookieStore = await cookies();
  const locale: Locale =
    cookieStore.get('locale')?.value === 'EN' ? 'EN' : 'PT';

  const dictionary = getDictionary(locale);

  const projects = projectAssets.map((asset) => {
    const project = dictionary.projects.items.find(
      (item) => item.title === asset.title,
    );

    if (!project) {
      throw new Error(`Project translation not found: ${asset.title}`);
    }

    return {
      ...project,
      ...asset,
    };
  });

  return (
    <main className="relative min-h-screen min-w-screen overflow-hidden">
      <HyperdriveHero />
      <ButtonTop />
      <div className="relative z-10">
        <section className="px-6 pb-20 pt-32 md:px-10 lg:px-14">
          <div className="mx-auto w-full max-w-7xl">
            <ProjectsHeader dictionary={dictionary} />
            <ProjectsGrid
              projects={projects}
              dictionary={dictionary}
            />
          </div>
        </section>
      </div>
    </main>
  );
}