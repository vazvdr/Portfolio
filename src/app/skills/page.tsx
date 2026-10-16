import { cookies } from 'next/headers';

import SkillsContent from '@/components/skills/SkillsContent';
import SkillsHeader from '@/components/skills/SkillsHeader';
import ButtonTop from '@/components/shared/ButtonTop';
import HyperdriveHero from '@/components/ui/hiperdrive-hero';
import { skillImages } from '@/constants/skills';
import { getDictionary, type Locale } from '@/lib/i18n';

export default async function SkillsPage() {
  const cookieStore = await cookies();
  const locale: Locale = cookieStore.get('locale')?.value === 'EN' ? 'EN' : 'PT';
  const dictionary = getDictionary(locale);

  const skills = dictionary.skills.items.map((item, index) => ({...item, image: skillImages[index]}));

  return (
    <main className="relative min-h-screen min-w-screen overflow-hidden">
      <HyperdriveHero />
      <ButtonTop />
      <div className="relative z-10">
        <section className="px-6 pb-2 pt-24 md:px-10 lg:px-2">
          <div className="mx-auto w-full max-w-7xl">
            <SkillsHeader dictionary={dictionary} />
            <SkillsContent skills={skills} />
          </div>
        </section>
      </div>
    </main>
  );
}