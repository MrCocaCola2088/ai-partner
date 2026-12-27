'use client';

import {useLocale, useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import {industryNav} from '@/lib/industry-nav';
import {privacyPath} from '@/lib/privacy';
import {ctaLang, demoWhatsappMessage} from '@/lib/cta';
import {siteConfig, whatsappHref} from '@/lib/site';

export function SiteFooter() {
  const t = useTranslations('Footer');
  const locale = useLocale();
  const prefix = locale === 'es' ? '' : '/en';
  const lang = ctaLang(locale);

  return (
    <footer className="border-t border-white/10">
      <div className="consulting-wrap grid gap-8 py-10 pb-56 text-sm text-slate-300 lg:grid-cols-4">
        <div>
          <p className="consulting-brand notranslate text-white" translate="no">
            AI Partner<span className="consulting-dot">.</span>
          </p>
          <p className="mt-3 max-w-md leading-7">{t('description')}</p>
          <p className="mt-3 leading-7">
            {locale === 'en'
              ? 'AI Partner · Your AI partner in Bolivia · Santa Cruz de la Sierra'
              : 'AI Partner · Tu socio de IA en Bolivia · Santa Cruz de la Sierra'}
          </p>
          <p className="mt-3 leading-7">{siteConfig.city}</p>
          <p className="mt-4 leading-7">
            <a
              className="hover:text-white"
              href={whatsappHref(demoWhatsappMessage[lang])}
              target="_blank"
              rel="noreferrer"
              data-aip-event="cta_whatsapp_click"
              data-aip-placement="footer-whatsapp"
            >
              {t('whatsappCta')}
            </a>
            <br />
            <a className="hover:text-white" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
          </p>
        </div>
        <div>
          <p className="font-semibold text-white">{t('navigation')}</p>
          <div className="mt-3 flex flex-col gap-2">
            <Link href="/" className="hover:text-white">
              {t('home')}
            </Link>
            <a href={`${prefix}/#proceso`} className="hover:text-white">
              {t('process')}
            </a>
            <a href={`${prefix}/#agentes`} className="hover:text-white">
              {t('agents')}
            </a>
            <Link href="/precios" className="hover:text-white">
              {t('pricing')}
            </Link>
            <Link href="/diagnostico" className="hover:text-white">
              {t('diagnostico')}
            </Link>
            <Link href="/tecnologias" className="hover:text-white">
              {t('tecnologias')}
            </Link>
            <Link href="/blog" className="hover:text-white">
              {t('blog')}
            </Link>
            <Link href="/socio-de-ia-bolivia" className="hover:text-white">
              {locale === 'en' ? 'AI partner in Bolivia' : 'Socio de IA en Bolivia'}
            </Link>
            <Link href="/ai-partner-bolivia" className="hover:text-white">
              AI Partner Bolivia
            </Link>
            <a href={`${prefix}/#preguntas`} className="hover:text-white">
              {t('faq')}
            </a>
            <a href={`${prefix}/#contacto`} className="hover:text-white">
              {t('contact')}
            </a>
            <Link href={privacyPath(locale)} className="hover:text-white">
              {t('privacy')}
            </Link>
          </div>
        </div>
        <div>
          <p className="font-semibold text-white">{t('industries')}</p>
          <div className="mt-3 flex flex-col gap-2">
            {industryNav.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-white">
                {t(item.label)}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="font-semibold text-white">{t('company')}</p>
          <p className="mt-3 leading-7">{siteConfig.legalLine}</p>
          <p className="mt-3 leading-7">{t('copyright')}</p>
        </div>
      </div>
    </footer>
  );
}
