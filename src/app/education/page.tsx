import EducationTimeline from '@/components/education/EducationTimeline';
import Footer from '@/components/shared/Footer';
import Header from '@/components/shared/header/HeaderWrapper';
import ButtonTop from '@/components/shared/ButtonTop';
import { cookies } from 'next/headers';
import { getDictionary, type Locale } from '@/lib/i18n';

export default async function EducationPage() {
  const cookieStore = await cookies();
  const locale: Locale = cookieStore.get('locale')?.value === 'EN' ? 'EN' : 'PT';
  const dictionary = getDictionary(locale);

  return (
    <main className="relative min-h-screen min-w-screen overflow-hidden">
      <div className="relative z-10">
        <Header language={locale} dictionary={dictionary} />
        <EducationTimeline />
        <ButtonTop/>
        <Footer language={locale} dictionary={dictionary} />
      </div>
    </main>
  );
}