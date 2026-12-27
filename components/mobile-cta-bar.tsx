'use client';

import {useLocale, useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import {ctaLang, demoWhatsappMessage} from '@/lib/cta';
import {whatsappHref} from '@/lib/site';

export function MobileCtaBar() {
  const t = useTranslations('MobileCta');
  const locale = useLocale();
  const lang = ctaLang(locale);

  return (
    <div className="mobile-cta-bar" role="region" aria-label={t('label')}>
      <a
        className="mobile-cta-bar-primary"
        href={whatsappHref(demoWhatsappMessage[lang])}
        target="_blank"
        rel="noreferrer"
        data-aip-event="cta_whatsapp_click"
        data-aip-placement="mobile-sticky-demo"
      >
        {t('demo')}
      </a>
      <Link
        className="mobile-cta-bar-secondary"
        href="/diagnostico"
        data-aip-placement="mobile-sticky-diagnostico"
      >
        {t('diagnostico')}
      </Link>
    </div>
  );
}
