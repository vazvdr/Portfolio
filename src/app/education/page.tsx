import EducationTimeline from '@/components/education/EducationTimeline';
import ButtonTop from '@/components/shared/ButtonTop';
import { cookies } from 'next/headers';
import { getDictionary, type Locale } from '@/lib/i18n';

export default async function EducationPage() {
  const cookieStore = await cookies();
  const locale: Locale = cookieStore.get('locale')?.value === 'EN' ? 'EN' : 'PT';

  return (
    <main className="relative min-h-screen min-w-screen overflow-hidden">
      <ButtonTop/>
      <div className="relative z-10">
        <EducationTimeline />
      </div>
    </main>
  );
}