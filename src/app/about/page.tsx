import { cookies } from 'next/headers';

import ButtonTop from '@/components/shared/ButtonTop';
import Footer from '@/components/shared/Footer';
import Header from '@/components/shared/header/HeaderWrapper';
import HyperdriveHero from '@/components/ui/hiperdrive-hero';
import AboutContent from '@/components/about/AboutContent';
import AboutImage from '@/components/about/AboutImage';
import { calculateExperience } from '@/lib/experience';
import { getDictionary, type Locale } from '@/lib/i18n';

export default async function AboutPage() {
  const cookieStore = await cookies();
  const locale: Locale = cookieStore.get('locale')?.value === 'EN' ? 'EN' : 'PT';
  const dictionary = getDictionary(locale);
  const experience = calculateExperience(locale);

  return (
    <main className="relative min-h-screen w-screen overflow-hidden">
      <HyperdriveHero />
      <ButtonTop />
      <div className="relative z-10">
        <Header language={locale} dictionary={dictionary} />
          <section className="flex min-h-screen min-w-full flex-col pt-10 md:flex-row md:pt-0">
            <div className="flex w-full flex-1 items-center justify-center px-6 py-16 md:px-12 lg:px-20">
              <AboutContent dictionary={dictionary} experience={experience} />
            </div>
            <AboutImage />
          </section>
        <Footer language={locale} dictionary={dictionary} />
      </div>
    </main>
  );
}