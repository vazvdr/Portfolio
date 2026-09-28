import { cookies } from 'next/headers';

import CreateConsumeAPI from '@/assets/CreateConsumeAPI.webp';
import Deployment from '@/assets/Deployment.webp';
import Fullstack from '@/assets/Fullstack.webp';
import IA from '@/assets/IA.webp';
import LandingPage from '@/assets/LandingPage.webp';
import Mobile3 from '@/assets/Mobile3.webp';
import Test from '@/assets/Test.webp';
import ButtonTop from '@/components/shared/ButtonTop';
import Footer from '@/components/shared/Footer';
import Header from '@/components/shared/Header';
import { HoverEffect } from '@/components/ui/card-hover-effect';
import HyperdriveHero from '@/components/ui/hiperdrive-hero';
import { getDictionary, type Locale } from '@/lib/i18n';

const skillImages = [
  LandingPage,
  CreateConsumeAPI,
  Fullstack,
  IA,
  Mobile3,
  Test,
  Deployment,
];

export default async function SkillsPage() {
  const cookieStore = await cookies();
  const locale: Locale =
    cookieStore.get('locale')?.value === 'EN' ? 'EN' : 'PT';
  const dictionary = getDictionary(locale);

  const skills = dictionary.skills.items.map((item, index) => ({
    ...item,
    image: skillImages[index],
  }));

  return (
    <main className="relative min-h-screen min-w-screen overflow-hidden">
      <HyperdriveHero />
      <ButtonTop />

      <div className="relative z-10">
        <Header language={locale} dictionary={dictionary} />

        <section className="px-6 pb-2 pt-24 md:px-10 lg:px-2">
          <div className="mx-auto w-full max-w-7xl">
            <div className="mb-2">
              <span className="mb-6 block font-medium uppercase tracking-[0.2em] opacity-50">
                04 — {dictionary.skills.label}
              </span>

              <h1 className="text-5xl font-semibold leading-[0.9] tracking-[-0.06em] md:text-7xl lg:text-8xl">
                {dictionary.skills.title.line1}
                <br />
                <span className="hero-name-gradient">
                  {dictionary.skills.title.line2}
                </span>
              </h1>
            </div>

            <HoverEffect items={skills} className='skills-card-text'/>
          </div>
        </section>

        <Footer language={locale} dictionary={dictionary} />
      </div>
    </main>
  );
}