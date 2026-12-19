'use client';

import {useLocale, useTranslations} from 'next-intl';
import {usePathname} from '@/i18n/navigation';
import {useEffect, useId, useRef, useState} from 'react';
import {
  LANGUAGE_STORAGE_KEY,
  detectPreferredLanguage,
  isOtherLanguage,
  languageLabel,
  localePath,
  otherLanguages,
  type OtherLanguage,
  type SiteLanguage,
} from '@/lib/languages';
import {clearTranslateCookie, translatePage} from '@/lib/translate-page';

export function LocaleSwitcher() {
  const t = useTranslations('Language');
  const locale = useLocale();
  const pathname = usePathname();
  const pageLocale = locale === 'en' ? 'en' : 'es';
  const [active, setActive] = useState<SiteLanguage>(pageLocale);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    setActive(detectPreferredLanguage());
  }, [pageLocale]);

  useEffect(() => {
    if (!open) return;

    function onPointer(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }

    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }

    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  function choosePrimary(next: 'es' | 'en') {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    clearTranslateCookie();
    setOpen(false);
    window.location.assign(localePath(next, pathname));
  }

  function chooseOther(next: OtherLanguage) {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    setActive(next);
    setOpen(false);
    translatePage(pageLocale, next);
  }

  const otherActive = isOtherLanguage(active);

  return (
    <div className="language-switch notranslate" translate="no" ref={rootRef}>
      <div className="language-toggle" role="group" aria-label={t('label')}>
        <button type="button" className={active === 'es' ? 'is-active' : ''} onClick={() => choosePrimary('es')}>
          Español
        </button>
        <button type="button" className={active === 'en' ? 'is-active' : ''} onClick={() => choosePrimary('en')}>
          English
        </button>
        <button
          type="button"
          className={otherActive ? 'is-active' : ''}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
        >
          {otherActive ? languageLabel(active) : t('other')}
        </button>
      </div>
      {open && (
        <ul className="language-menu" id={menuId} role="listbox" aria-label={t('other')}>
          {otherLanguages.map((language) => (
            <li key={language.code}>
              <button
                type="button"
                role="option"
                aria-selected={active === language.code}
                onClick={() => chooseOther(language.code)}
              >
                <span>{language.name}</span>
                <span>{language.english}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
