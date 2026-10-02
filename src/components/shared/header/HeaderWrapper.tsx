import type { getDictionary, Locale } from '@/lib/i18n';

import { HeaderDesktop } from './HeaderDesktop';
import { HeaderMobile } from './HeaderMobile';

type Dictionary = ReturnType<typeof getDictionary>;

interface HeaderWrapperProps {
  language: Locale;
  dictionary: Dictionary;
}

export function HeaderWrapper({
  language,
  dictionary,
}: HeaderWrapperProps) {
  return (
    <>
      <HeaderMobile
        language={language}
        dictionary={dictionary}
      />

      <HeaderDesktop
        language={language}
        dictionary={dictionary}
      />
    </>
  );
}

export default HeaderWrapper;