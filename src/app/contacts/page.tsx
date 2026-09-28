import { cookies } from "next/headers";
import Header from "@/components/shared/Header";
import { getDictionary, type Locale } from "@/lib/i18n";
import Footer from "@/components/shared/Footer";

export default async function ContactPage(){
    const cookieStore = await cookies();
    const locale: Locale = cookieStore.get('locale')?.value === 'EN' ? 'PT': 'PT';
    const dictionary = getDictionary(locale);
    
    return (
        <section>
        <div className="flex items-center justify-center h-screen">
            <Header language={locale} dictionary={dictionary} />
            Página de contato do meu portfólio
        </div>
        <Footer language={locale} dictionary={dictionary} />
       </section> 
    )
}