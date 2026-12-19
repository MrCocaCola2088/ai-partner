'use client';

import {useLocale} from 'next-intl';
import {usePathname} from '@/i18n/navigation';
import {useEffect} from 'react';
import {
  detectPreferredLanguage,
  isOtherLanguage,
  isPrimaryLanguage,
  localePath,
} from '@/lib/languages';
import {translatePage} from '@/lib/translate-page';

export function LanguageRuntime() {
  const locale = useLocale();
  const pathname = usePathname();

  useEffect(() => {
    const preferred = detectPreferredLanguage();
    const pageLocale = locale === 'en' ? 'en' : 'es';

    if (isPrimaryLanguage(preferred) && preferred !== pageLocale) {
      window.location.replace(localePath(preferred, pathname));
      return;
    }

    if (isOtherLanguage(preferred)) {
      translatePage(pageLocale, preferred);
    }
  }, [locale, pathname]);

  return null;
}
