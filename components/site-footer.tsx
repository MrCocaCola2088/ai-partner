'use client';

import {useTranslations} from 'next-intl';
import {siteConfig} from '@/lib/site';

export function SiteFooter() {
  const t = useTranslations('Footer');

  return (
    <footer className="consulting-footer consulting-wrap">
      <span className="consulting-brand notranslate" translate="no">
        AI Partner<span className="consulting-dot">.</span>
      </span>
      <span>
        {t('tagline')} · {siteConfig.city}
      </span>
      <span>
        <a href={siteConfig.whatsappUrl}>WhatsApp {siteConfig.phoneDisplay}</a>
        {' · '}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
      </span>
    </footer>
  );
}
