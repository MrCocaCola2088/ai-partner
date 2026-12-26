'use client';

import {Menu, X} from 'lucide-react';
import {useLocale, useTranslations} from 'next-intl';
import {useState} from 'react';
import {LocaleSwitcher} from '@/components/locale-switcher';
import {Link} from '@/i18n/navigation';
import {ctaLang, existingDemoWhatsappMessage} from '@/lib/cta';
import {whatsappHref} from '@/lib/site';

export function Navbar() {
  const t = useTranslations('Nav');
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const prefix = locale === 'es' ? '' : '/en';
  const lang = ctaLang(locale);

  return (
    <header className="consulting-header consulting-wrap">
      <Link href="/" className="consulting-brand notranslate" translate="no">
        <span className="consulting-mark" aria-hidden="true">
          ✳
        </span>{' '}
        AI Partner<span className="consulting-dot">.</span>
      </Link>
      <nav className="consulting-nav consulting-nav-desktop" aria-label={t('menu')}>
        <a href={`${prefix}/#proceso`}>{t('proceso')}</a>
        <Link href="/precios">{t('pricing')}</Link>
        <a href={`${prefix}/#rubros`}>{t('industries')}</a>
        <Link href="/blog">{t('blog')}</Link>
        <Link href="/diagnostico">{t('diagnostico')}</Link>
        <LocaleSwitcher />
      </nav>
      <a
        className="consulting-nav-cta consulting-nav-desktop-cta"
        href={whatsappHref(existingDemoWhatsappMessage[lang])}
        target="_blank"
        rel="noreferrer"
        data-aip-event="cta_whatsapp_click"
        data-aip-placement="nav-demo"
      >
        {t('cta')} ↗
      </a>
      <button
        type="button"
        className="consulting-nav-toggle"
        onClick={() => setOpen((current) => !current)}
        aria-label={t('toggleMenu')}
        aria-expanded={open}
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>
      {open && (
        <nav className="consulting-nav consulting-nav-mobile" aria-label={t('menu')}>
          <a href={`${prefix}/#proceso`} onClick={() => setOpen(false)}>
            {t('proceso')}
          </a>
          <Link href="/precios" onClick={() => setOpen(false)}>
            {t('pricing')}
          </Link>
          <a href={`${prefix}/#rubros`} onClick={() => setOpen(false)}>
            {t('industries')}
          </a>
          <Link href="/blog" onClick={() => setOpen(false)}>
            {t('blog')}
          </Link>
          <Link href="/diagnostico" onClick={() => setOpen(false)}>
            {t('diagnostico')}
          </Link>
          <LocaleSwitcher />
          <a
            className="consulting-nav-cta"
            href={whatsappHref(existingDemoWhatsappMessage[lang])}
            target="_blank"
            rel="noreferrer"
            data-aip-event="cta_whatsapp_click"
            data-aip-placement="nav-mobile-demo"
            onClick={() => setOpen(false)}
          >
            {t('cta')} ↗
          </a>
        </nav>
      )}
    </header>
  );
}
