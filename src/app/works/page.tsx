import { cookies } from 'next/headers';

import ButtonTop from '@/components/shared/ButtonTop';
import HyperdriveHero from '@/components/ui/hiperdrive-hero';
import WorksHeader from '@/components/works/WorksHeader';
import WorksList from '@/components/works/WorksList';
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
        <section className="px-6 pb-24 pt-32 md:px-10 lg:px-14">
          <div className="mx-auto w-full max-w-7xl">
            <WorksHeader dictionary={dictionary} />
            <WorksList dictionary={dictionary} />
          </div>
        </section>
      </div>
    </main>
  );
}