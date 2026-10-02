import { cookies } from 'next/headers';

import ContactHeader from '@/components/contacts/ContactsHeader';
import ContactsContent from '@/components/contacts/ContactsContent';
import ButtonTop from '@/components/shared/ButtonTop';
import Footer from '@/components/shared/Footer';
import Header from '@/components/shared/header/HeaderWrapper';
import HyperdriveHero from '@/components/ui/hiperdrive-hero';
import { contactLinks } from '@/constants/contacts';
import { getDictionary, type Locale } from '@/lib/i18n';

type ContactType = 'linkedin' | 'github' | 'instagram' | 'whatsapp';

export default async function ContactPage() {
  const cookieStore = await cookies();
  const locale: Locale = cookieStore.get('locale')?.value === 'EN' ? 'EN' : 'PT';
  const dictionary = getDictionary(locale);

  const contacts = dictionary.contacts.items.map((item, index) => ({
    ...item,
    type: item.type as ContactType,
    href: contactLinks[index],
  }));

  return (
    <main className="relative min-h-screen min-w-screen overflow-hidden">
      <HyperdriveHero />
      <ButtonTop />
      <div className="relative z-10">
        <Header language={locale} dictionary={dictionary} />
        <section className="px-6 pb-24 pt-24 md:px-10 lg:px-14">
          <div className="mx-auto w-full max-w-7xl">
            <ContactHeader dictionary={dictionary} />
            <ContactsContent contacts={contacts} />
          </div>
        </section>
        <Footer language={locale} dictionary={dictionary} />
      </div>
    </main>
  );
}