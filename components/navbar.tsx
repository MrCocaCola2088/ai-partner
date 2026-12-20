'use client';

import {useLocale, useTranslations} from 'next-intl';
import {LocaleSwitcher} from '@/components/locale-switcher';
import {Link} from '@/i18n/navigation';

export function Navbar() {
  const t = useTranslations('Nav');
  const locale = useLocale();
  const prefix = `/${locale}`;

  return (
    <header className="consulting-header consulting-wrap">
      <Link href="/" className="consulting-brand notranslate" translate="no">
        <span className="consulting-mark" aria-hidden="true">
          ✳
        </span>{' '}
        AI Partner<span className="consulting-dot">.</span>
      </Link>
      <nav className="consulting-nav" aria-label={t('menu')}>
        <a href={`${prefix}/#capacidades`}>{t('capabilities')}</a>
        <a href={`${prefix}/#perspectivas`}>{t('insights')}</a>
        <Link href="/precios">{t('pricing')}</Link>
        <LocaleSwitcher />
        <a className="consulting-nav-cta" href={`${prefix}/#contacto`}>
          {t('cta')} ↗
        </a>
      </nav>
    </header>
  );
}
