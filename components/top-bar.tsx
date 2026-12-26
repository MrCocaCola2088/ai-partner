'use client';

import {useLocale, useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import {ctaLang, existingDemoWhatsappMessage} from '@/lib/cta';
import {whatsappHref} from '@/lib/site';

export function TopBar() {
  const t = useTranslations('TopBar');
  const locale = useLocale();
  const lang = ctaLang(locale);

  return (
    <div className="border-b border-white/10 bg-slate-950/80">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-3 text-sm text-slate-200 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p>{t('text')}</p>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <a
            className="font-medium text-cyan-200 hover:text-white"
            href={whatsappHref(existingDemoWhatsappMessage[lang])}
            target="_blank"
            rel="noreferrer"
            data-aip-event="cta_whatsapp_click"
            data-aip-placement="top-bar-demo"
          >
            {t('cta')}
          </a>
          <Link className="font-medium text-cyan-200 hover:text-white" href="/diagnostico">
            {t('diagnostico')}
          </Link>
        </p>
      </div>
    </div>
  );
}
