import Image from 'next/image';
import { cookies } from 'next/headers';

import punkImage from '@/assets/Foto.webp';
import ButtonTop from '@/components/shared/ButtonTop';
import Footer from '@/components/shared/Footer';
import Header from '@/components/shared/Header';
import HyperdriveHero from '@/components/ui/hiperdrive-hero';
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
            <div className="content-background w-full max-w-3xl">
              <span className="mb-6 block font-medium uppercase tracking-[0.2em]">
                01 — {dictionary.menu.about}
              </span>

              <h1 className="mb-8 text-4xl font-semibold tracking-[-0.05em] md:text-6xl lg:text-6xl">
                {dictionary.about.title}
              </h1>

              <div className="about-description space-y-5 leading-relaxed">
                <p>
                  {dictionary.about.paragraph1.text1}{' '}
                  <strong className="about-highlight">
                    {dictionary.about.paragraph1.highlight1}
                  </strong>{' '}
                  {dictionary.about.paragraph1.text2}{' '}
                  <strong className="about-highlight">
                    {experience}
                  </strong>{' '}
                  {dictionary.about.paragraph1.text3}{' '}
                  <strong className="about-highlight">
                    {dictionary.about.paragraph1.highlight3}
                  </strong>
                  {dictionary.about.paragraph1.text4}{' '}
                  <strong className="about-highlight">
                    {dictionary.about.paragraph1.highlight4}
                  </strong>
                  {dictionary.about.paragraph1.text5}
                </p>

                <p>
                  {dictionary.about.paragraph2.text1}{' '}
                  <strong className="about-highlight">
                    {dictionary.about.paragraph2.highlight1}
                  </strong>{' '}
                  {dictionary.about.paragraph2.text2}{' '}
                  <strong className="about-highlight">
                    {dictionary.about.paragraph2.highlight2}
                  </strong>
                  {dictionary.about.paragraph2.text3}{' '}
                  <strong className="about-highlight">
                    {dictionary.about.paragraph2.highlight3}
                  </strong>{' '}
                  {dictionary.about.paragraph2.text4}{' '}
                  <strong className="about-highlight">
                    {dictionary.about.paragraph2.highlight4}
                  </strong>{' '}
                  {dictionary.about.paragraph2.text5}
                </p>

                <p>
                  {dictionary.about.paragraph3.text1}{' '}
                  <strong className="about-highlight">
                    {dictionary.about.paragraph3.highlight1}
                  </strong>
                  {dictionary.about.paragraph3.text2}{' '}
                  <strong className="about-highlight">
                    {dictionary.about.paragraph3.highlight2}
                  </strong>
                  {dictionary.about.paragraph3.text3}
                </p>
              </div>
            </div>
          </div>

          <div className="relative flex h-[520px] w-full items-center justify-center px-6 pb-16 pt-4 md:h-[calc(75vh)] md:w-[35%] md:items-start md:px-0 md:pb-0 md:pt-20 lg:pt-28">
            <div className="relative max-h-full max-w-full overflow-hidden rounded-lg">
              <Image
                src={punkImage}
                alt="Vanderson, desenvolvedor FullStack e Mobile"
                priority
                className="h-auto max-h-[520px] w-auto max-w-full rounded-lg object-contain"
              />
            </div>
          </div>
        </section>

        <Footer language={locale} dictionary={dictionary} />
      </div>
    </main>
  );
}