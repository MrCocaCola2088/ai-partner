import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {PricingTable} from '@/components/pricing-table';
import {pageMetadata, routeSeo} from '@/lib/seo';
import {siteConfig, whatsappHref} from '@/lib/site';

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params;
  const copy = locale === 'en' ? routeSeo.precios.en : routeSeo.precios.es;
  return pageMetadata(locale, '/precios', copy);
}

export default async function PricingPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  setRequestLocale(locale);
  const t = await getTranslations({locale});
  const lang = locale === 'en' ? 'en' : 'es';
  const message = lang === 'es' ? 'Hola, quiero mi agente de WhatsApp.' : 'Hi, I want my WhatsApp agent.';

  return (
    <main className="consulting-inner">
      <section className="consulting-wrap consulting-inner-hero">
        <div className="consulting-eyebrow">
          <span className="consulting-line" />
          {t('Pricing.eyebrow')}
        </div>
        <h1>{t('Pricing.title')}</h1>
        <p className="consulting-intro">{t('Pricing.description')}</p>
      </section>
      <section className="consulting-plans consulting-wrap">
        <PricingTable locale={locale} />
        <p className="consulting-inner-note">{t('Pricing.note')}</p>
      </section>
      <section className="consulting-wrap consulting-inner-cta">
        <h2>{t('FinalCta.title')}</h2>
        <p>{t('FinalCta.description')}</p>
        <a className="consulting-button" href={whatsappHref(message)} target="_blank" rel="noreferrer">
          {t('FinalCta.primaryCta')} → {siteConfig.phoneDisplay} <span>↗</span>
        </a>
      </section>
    </main>
  );
}
