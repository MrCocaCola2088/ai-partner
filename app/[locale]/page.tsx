import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {ContactForm} from '@/components/contact-form';
import {Link} from '@/i18n/navigation';
import {industryNav} from '@/lib/industry-nav';
import {pageMetadata, routeSeo} from '@/lib/seo';
import {homeHashHref, siteConfig} from '@/lib/site';

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params;
  const copy = locale === 'en' ? routeSeo.home.en : routeSeo.home.es;
  return pageMetadata(locale, '/', copy);
}

export default async function HomePage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  setRequestLocale(locale);
  const t = await getTranslations({locale});
  const footer = await getTranslations({locale, namespace: 'Footer'});
  const es = locale !== 'en';

  return (
    <main>
      {locale !== 'en' && (
        <>
          <link rel="canonical" href="https://ai-partner.website/" />
          <meta property="og:url" content="https://ai-partner.website/" />
        </>
      )}

      <section className="consulting-hero consulting-wrap">
        <div className="consulting-eyebrow">
          <span className="consulting-line" />
          {t('Consulting.heroEyebrow')}
        </div>
        <h1>
          {t('Consulting.heroTitle')}
          <br />
          <em>{t('Consulting.heroTitleEm')}</em>
        </h1>
        <p className="consulting-intro">{t('Consulting.heroIntro')}</p>
        <a className="consulting-button" href={homeHashHref(locale, 'capacidades')}>
          {t('Consulting.heroCta')} <span>↗</span>
        </a>
      </section>

      <section className="consulting-feature-grid consulting-wrap" id="perspectivas" aria-label={t('Consulting.insightsLabel')}>
        <article className="consulting-feature consulting-lead">
          <img src="/design/strategy.svg" alt={t('Consulting.leadAlt')} />
          <div className="consulting-overlay">
            <span className="consulting-tag">{t('Consulting.leadTag')}</span>
            <h2>{t('Consulting.leadTitle')}</h2>
            <p>{t('Consulting.leadText')}</p>
            <a className="consulting-text-link" href={homeHashHref(locale, 'capacidades')}>
              {t('Consulting.leadLink')} →
            </a>
          </div>
        </article>
        <article className="consulting-feature">
          <img src="/design/signals.svg" alt={t('Consulting.signalsAlt')} />
          <div className="consulting-overlay">
            <span className="consulting-tag">{t('Consulting.signalsTag')}</span>
            <h3>{t('Consulting.signalsTitle')}</h3>
          </div>
        </article>
        <article className="consulting-feature">
          <img src="/design/innovation.svg" alt={t('Consulting.innovationAlt')} />
          <div className="consulting-overlay">
            <span className="consulting-tag">{t('Consulting.innovationTag')}</span>
            <h3>{t('Consulting.innovationTitle')}</h3>
          </div>
        </article>
      </section>

      <section className="consulting-services" id="capacidades">
        <div className="consulting-wrap">
          <div className="consulting-eyebrow">
            <span className="consulting-line" />
            {t('Consulting.servicesEyebrow')}
          </div>
          <h2>{t('Consulting.servicesTitle')}</h2>
          <div className="consulting-cards">
            {[
              {image: '/design/strategy.svg', number: '01'},
              {image: '/design/innovation.svg', number: '02'},
              {image: '/design/operations.svg', number: '03'},
            ].map((card, index) => (
              <article className="consulting-card" key={card.number}>
                <img src={card.image} alt="" />
                <div className="consulting-card-body">
                  <span className="consulting-number">{card.number}</span>
                  <h3>{t(`Consulting.cards.${index}.title`)}</h3>
                  <p>{t(`Consulting.cards.${index}.text`)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="consulting-plans consulting-wrap" id="planes">
        <div className="consulting-eyebrow">
          <span className="consulting-line" />
          {t('Consulting.plansEyebrow')}
        </div>
        <h2>{t('Consulting.plansTitle')}</h2>
        <div className="consulting-plan-grid">
          {[0, 1, 2].map((index) => (
            <article className="consulting-plan" key={index}>
              <span className="consulting-number">{t(`Consulting.plans.${index}.name`)}</span>
              <strong>{t(`Consulting.plans.${index}.price`)}</strong>
              <p>{t(`Consulting.plans.${index}.summary`)}</p>
              <ul>
                {[0, 1, 2].map((item) => (
                  <li key={item}>{t(`Consulting.plans.${index}.items.${item}`)}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="consulting-intro" style={{marginTop: 24}}>
          <Link className="consulting-text-link" href="/precios">
            {t('Consulting.plansLink')} →
          </Link>
        </p>
      </section>

      <section className="consulting-explore consulting-wrap" id="explorar">
        <div className="consulting-eyebrow">
          <span className="consulting-line" />
          {es ? 'SEGUÍ EXPLORANDO' : 'KEEP EXPLORING'}
        </div>
        <h2>{es ? 'Todo el sitio, desde un solo lugar.' : 'The whole site, from one place.'}</h2>
        <p className="consulting-intro">
          {es
            ? 'AI Partner es tu socio de IA en Bolivia. Estas páginas explican planes, diagnóstico, tecnología y casos por rubro.'
            : 'AI Partner is your AI partner in Bolivia. These pages cover plans, assessment, technology and industry uses.'}
        </p>
        <div className="consulting-explore-grid">
          <Link href="/blog">{es ? 'Blog' : 'Blog'}</Link>
          <Link href="/diagnostico">{es ? 'Diagnóstico' : 'Assessment'}</Link>
          <Link href="/tecnologias">{es ? 'Tecnologías' : 'Technology'}</Link>
          <Link href="/precios">{es ? 'Planes y precios' : 'Plans and prices'}</Link>
          <Link href="/socio-de-ia-bolivia">{es ? 'Socio de IA en Bolivia' : 'AI partner in Bolivia'}</Link>
          <Link href="/ai-partner-bolivia">AI Partner Bolivia</Link>
          {industryNav.map((item) => (
            <Link key={item.href} href={item.href}>
              {footer(item.label)}
            </Link>
          ))}
        </div>
      </section>

      <section className="consulting-contact consulting-wrap" id="contacto">
        <div className="consulting-eyebrow">
          <span className="consulting-line" />
          {t('Consulting.contactEyebrow')}
        </div>
        <h2>{t('Consulting.contactTitle')}</h2>
        <p>{t('Consulting.contactText')}</p>
        <ContactForm locale={locale} />
        <small>
          {siteConfig.email} · {siteConfig.phoneDisplay} · {siteConfig.city}
        </small>
      </section>
    </main>
  );
}
