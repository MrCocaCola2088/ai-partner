'use client';

import {useLocale, useTranslations} from 'next-intl';
import {LocaleSwitcher} from '@/components/locale-switcher';
import {Link} from '@/i18n/navigation';
import {homeHashHref} from '@/lib/site';

export function Navbar() {
  const t = useTranslations('Nav');
  const locale = useLocale();

  return (
    <header className="consulting-header consulting-wrap">
      <Link href="/" className="consulting-brand notranslate" translate="no">
        <span className="consulting-mark" aria-hidden="true">
          ✳
        </span>{' '}
        AI Partner<span className="consulting-dot">.</span>
      </Link>
      <nav className="consulting-nav" aria-label={t('menu')}>
        <a href={homeHashHref(locale, 'capacidades')}>{t('capabilities')}</a>
        <a href={homeHashHref(locale, 'perspectivas')}>{t('insights')}</a>
        <Link href="/precios">{t('pricing')}</Link>
        <LocaleSwitcher />
        <a className="consulting-nav-cta" href={homeHashHref(locale, 'contacto')}>
          {t('cta')} ↗
        </a>
      </nav>
    </header>
  );
}
