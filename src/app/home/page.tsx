import { cookies } from 'next/headers';

import HeroContent from '@/components/home/HeroContent';
import Footer from '@/components/shared/Footer';
import Header from '@/components/shared/header/HeaderWrapper';
import HyperdriveHero from '@/components/ui/hiperdrive-hero';
import { calculateExperience } from '@/lib/experience';
import { getDictionary, type Locale } from '@/lib/i18n';

export default async function HomePage() {
  const cookieStore = await cookies();
  const locale: Locale =
    cookieStore.get('locale')?.value === 'EN' ? 'EN' : 'PT';
  const dictionary = getDictionary(locale);
  const experience = calculateExperience(locale);

  return (
    <main className="relative min-h-screen min-w-full overflow-hidden">
      <HyperdriveHero />
      <div className="relative z-10">
        <Header language={locale} dictionary={dictionary} />
        <section className="flex min-h-screen w-full items-center justify-center px-6">
          <HeroContent dictionary={dictionary} experience={experience} />
        </section>
        <Footer language={locale} dictionary={dictionary} />
      </div>
    </main>
  );
}