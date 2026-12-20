'use client';

import {useLocale, useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import {industryNav} from '@/lib/industry-nav';
import {siteConfig} from '@/lib/site';

export function SiteFooter() {
  const t = useTranslations('Footer');
  const locale = useLocale();
  const es = locale !== 'en';

  return (
    <footer className="consulting-footer consulting-wrap">
      <div className="consulting-footer-brand">
        <span className="consulting-brand notranslate" translate="no">
          AI Partner<span className="consulting-dot">.</span>
        </span>
        <p className="consulting-footer-line">
          {es
            ? 'AI Partner · Tu socio de IA en Bolivia · Santa Cruz de la Sierra'
            : 'AI Partner · Your AI partner in Bolivia · Santa Cruz de la Sierra'}
        </p>
      </div>

      <nav className="consulting-footer-nav" aria-label={t('navigation')}>
        <Link href="/blog">{t('blog')}</Link>
        <Link href="/diagnostico">{es ? 'Diagnóstico' : 'Assessment'}</Link>
        <Link href="/tecnologias">{es ? 'Tecnologías' : 'Technology'}</Link>
        <Link href="/precios">{t('pricing')}</Link>
        <Link href="/socio-de-ia-bolivia">{es ? 'Socio de IA en Bolivia' : 'AI partner in Bolivia'}</Link>
        <Link href="/ai-partner-bolivia">AI Partner Bolivia</Link>
      </nav>

      <nav className="consulting-footer-nav" aria-label={t('industries')}>
        {industryNav.map((item) => (
          <Link key={item.href} href={item.href}>
            {t(item.label)}
          </Link>
        ))}
      </nav>

      <div className="consulting-footer-contact">
        <a href={siteConfig.whatsappUrl}>WhatsApp {siteConfig.phoneDisplay}</a>
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
      </div>
    </footer>
  );
}
