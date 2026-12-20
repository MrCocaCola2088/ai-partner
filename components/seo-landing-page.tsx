import {FaqList} from '@/components/faq-list';
import {Link} from '@/i18n/navigation';
import type {SeoLanding} from '@/lib/seo-landings';
import {siteConfig, whatsappHref} from '@/lib/site';

export function SeoLandingPage({page, locale}: {page: SeoLanding; locale: string}) {
  const lang = locale === 'en' ? 'en' : 'es';
  const message =
    lang === 'es'
      ? 'Hola, quiero hablar con AI Partner, mi socio de IA en Bolivia.'
      : 'Hi, I want to talk with AI Partner, my AI partner in Bolivia.';

  return (
    <main className="consulting-inner">
      <section className="consulting-wrap consulting-inner-hero">
        <div className="consulting-eyebrow">
          <span className="consulting-line" />
          {page.eyebrow[lang]}
        </div>
        <h1>{page.h1[lang]}</h1>
        {page.intro.map((paragraph) => (
          <p className="consulting-inner-copy" key={paragraph.es}>
            {paragraph[lang]}
          </p>
        ))}
      </section>

      {page.sections.map((section) => (
        <section className="consulting-wrap consulting-inner-section" key={section.heading.es}>
          <h2>{section.heading[lang]}</h2>
          {section.paragraphs.map((paragraph) => (
            <p className="consulting-inner-copy" key={paragraph.es}>
              {paragraph[lang]}
            </p>
          ))}
        </section>
      ))}

      <section className="consulting-wrap consulting-inner-section">
        <h2>{lang === 'es' ? 'Seguí por acá' : 'Continue here'}</h2>
        <p className="consulting-inner-copy">
          {lang === 'es' ? (
            <>
              Mirá los <Link href="/precios">planes y precios</Link>, pedí un{' '}
              <Link href="/diagnostico">diagnóstico</Link> o leé el <Link href="/blog">blog</Link>.
            </>
          ) : (
            <>
              See <Link href="/precios">plans and prices</Link>, request an{' '}
              <Link href="/diagnostico">assessment</Link> or read the <Link href="/blog">blog</Link>.
            </>
          )}
        </p>
      </section>

      <section className="consulting-wrap consulting-inner-section">
        <h2>{lang === 'es' ? 'Preguntas frecuentes' : 'Frequently asked questions'}</h2>
        <div className="consulting-faq">
          <FaqList
            items={page.faqs.map((item) => ({
              question: item.question[lang],
              answer: item.answer[lang],
            }))}
          />
        </div>
      </section>

      <section className="consulting-wrap consulting-inner-cta">
        <h2>{lang === 'es' ? 'Hablemos por WhatsApp' : 'Let’s talk on WhatsApp'}</h2>
        <p>
          {lang === 'es'
            ? 'AI Partner, tu socio de IA en Bolivia. Santa Cruz de la Sierra y atención remota en todo el país.'
            : 'AI Partner, your AI partner in Bolivia. Santa Cruz de la Sierra and remote support nationwide.'}
        </p>
        <a className="consulting-button" href={whatsappHref(message)} target="_blank" rel="noreferrer">
          WhatsApp {siteConfig.phoneDisplay} <span>↗</span>
        </a>
      </section>
    </main>
  );
}
