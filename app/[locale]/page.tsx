import {ArrowRight, Boxes, FileSpreadsheet, Mail, MapPin, MessageCircle, Package, Phone, Receipt, Repeat} from 'lucide-react';
import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {ContactForm} from '@/components/contact-form';
import {FaqList} from '@/components/faq-list';
import {PricingTable} from '@/components/pricing-table';
import {Badge} from '@/components/ui/badge';
import {Button} from '@/components/ui/button';
import {Card, CardContent} from '@/components/ui/card';
import {Link} from '@/i18n/navigation';
import {blogPosts} from '@/lib/blog-posts';
import {industryNav} from '@/lib/industry-nav';
import {pageMetadata, routeSeo} from '@/lib/seo';
import {ctaLang, demoWhatsappMessage, existingDemoWhatsappMessage} from '@/lib/cta';
import {siteConfig, whatsappHref} from '@/lib/site';

const problemIcons = [MessageCircle, Repeat, FileSpreadsheet, Phone, Receipt];
const agentIcons = [MessageCircle, FileSpreadsheet, Repeat, Receipt, Package, Boxes];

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
  const lang = ctaLang(locale);
  const faqItems = [0, 1, 2, 3, 4, 5, 6].map((index) => ({
    question: t(`Faq.items.${index}.question`),
    answer: t(`Faq.items.${index}.answer`),
  }));
  const featuredPosts = blogPosts.slice(0, 3);

  return (
    <main>
      {locale !== 'en' && (
        <>
          <link rel="canonical" href="https://ai-partner.website/" />
          <meta property="og:url" content="https://ai-partner.website/" />
        </>
      )}

      <section className="mx-auto max-w-7xl px-4 pb-16 pt-3 sm:px-6 sm:pt-10 lg:px-8 lg:pb-24 lg:pt-12">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <Badge>{t('Hero.badge')}</Badge>
            <h1 className="mt-2 max-w-4xl text-3xl font-semibold tracking-tight text-balance text-slate-950 dark:text-white sm:mt-6 sm:text-5xl lg:text-6xl">
              {t('Hero.title')}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300 sm:mt-6 sm:text-lg sm:leading-8">{t('Hero.description')}</p>
            <div className="mt-3 flex flex-col gap-2 sm:mt-6 sm:flex-row sm:flex-wrap sm:gap-3">
              <Button size="lg" asChild className="h-auto min-h-12 whitespace-normal px-5 py-3 text-center">
                <a
                  href={whatsappHref(demoWhatsappMessage[lang])}
                  target="_blank"
                  rel="noreferrer"
                  data-aip-event="cta_whatsapp_click"
                  data-aip-placement="hero-primary"
                >
                  {t('Hero.primaryCta')} <ArrowRight className="size-4" />
                </a>
              </Button>
              <Button size="lg" variant="secondary" asChild className="h-auto min-h-12 whitespace-normal px-5 py-3 text-center">
                <Link href="/diagnostico">{t('Hero.agentCta')}</Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/precios">{t('Hero.secondaryCta')}</Link>
              </Button>
            </div>
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
              WhatsApp {siteConfig.phoneDisplay}
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {[0, 1, 2, 3].map((index) => (
                <div key={index} className="rounded-2xl border border-white/10 bg-white/8 p-4 backdrop-blur dark:bg-white/6">
                  <p className="text-sm font-medium text-slate-950 dark:text-white">{t(`Hero.seals.${index}`)}</p>
                </div>
              ))}
            </div>
          </div>
          <Card className="relative overflow-hidden border-cyan-400/20 bg-slate-950 text-white">
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">{t('Hero.panel.eyebrow')}</p>
                <p className="mt-2 text-lg font-semibold">{t('Hero.panel.title')}</p>
              </div>
              <div className="space-y-3">
                {[0, 1, 2, 3].map((index) => (
                  <div key={index} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-cyan-200">{t(`Hero.panel.messages.${index}.from`)}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-200">{t(`Hero.panel.messages.${index}.text`)}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-cyan-100">{t('Hero.panel.footer')}</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8" id="problema">
        <div className="max-w-3xl">
          <Badge>{t('Problem.eyebrow')}</Badge>
          <h2 className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white md:text-4xl">{t('Problem.title')}</h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{t('Problem.description')}</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {problemIcons.map((Icon, index) => (
            <Card key={index}>
              <CardContent className="space-y-4">
                <Icon className="size-6 text-cyan-300" />
                <h3 className="text-xl font-semibold text-slate-950 dark:text-white">{t(`Problem.items.${index}.title`)}</h3>
                <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{t(`Problem.items.${index}.description`)}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-lg text-slate-700 dark:text-slate-200">{t('Problem.close')}</p>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8" id="proceso">
        <div className="max-w-3xl">
          <Badge>{t('Process.eyebrow')}</Badge>
          <h2 className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white md:text-4xl">{t('Process.title')}</h2>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {[0, 1, 2].map((index) => (
            <Card key={index}>
              <CardContent>
                <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">0{index + 1}</p>
                <h3 className="mt-3 text-xl font-semibold text-slate-950 dark:text-white">{t(`Process.items.${index}.title`)}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{t(`Process.items.${index}.description`)}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8" id="agentes">
        <div className="max-w-3xl">
          <Badge>{t('Agents.eyebrow')}</Badge>
          <h2 className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white md:text-4xl">{t('Agents.title')}</h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {agentIcons.map((Icon, index) => (
            <Card key={index}>
              <CardContent className="space-y-4">
                <Icon className="size-6 text-cyan-300" />
                <h3 className="text-xl font-semibold text-slate-950 dark:text-white">{t(`Agents.items.${index}.title`)}</h3>
                <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{t(`Agents.items.${index}.description`)}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="mt-8 text-base leading-7 text-slate-600 dark:text-slate-300">{t('Agents.audience')}</p>
        <p className="mt-4">
          <Link className="text-cyan-200 underline" href="/tecnologias">
            {lang === 'es' ? 'Cómo funciona sobre WhatsApp Business' : 'How it runs on WhatsApp Business'}
          </Link>
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8" id="rubros">
        <div className="max-w-3xl">
          <Badge>{t('Nav.industries')}</Badge>
          <h2 className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white md:text-4xl">
            {lang === 'es' ? 'Un agente pensado para tu rubro.' : 'An agent shaped around your industry.'}
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            {lang === 'es'
              ? 'Cada página explica el flujo de WhatsApp de ese negocio, con los mismos planes de USD 300, 600 y 1000.'
              : 'Each page explains that business’s WhatsApp flow, with the same USD 300, 600 and 1000 plans.'}
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {industryNav.map((item) => (
            <Card key={item.href}>
              <CardContent>
                <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
                  <Link href={item.href} className="hover:text-cyan-200">
                    {footer(item.label)}
                  </Link>
                </h3>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="mt-6 flex flex-wrap gap-4 text-sm">
          <Link className="text-cyan-200 underline" href="/socio-de-ia-bolivia">
            {lang === 'es' ? 'Socio de IA en Bolivia' : 'AI partner in Bolivia'}
          </Link>
          <Link className="text-cyan-200 underline" href="/ai-partner-bolivia">
            AI Partner Bolivia
          </Link>
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8" id="planes">
        <div className="max-w-3xl">
          <Badge>{t('Pricing.eyebrow')}</Badge>
          <h2 className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white md:text-4xl">{t('Pricing.title')}</h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{t('Pricing.description')}</p>
        </div>
        <div className="mt-10">
          <PricingTable locale={locale} />
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-300">{t('Pricing.note')}</p>
        <p className="mt-4">
          <Link className="text-cyan-200 underline" href="/precios">
            {lang === 'es' ? 'Ver la página de planes y precios' : 'See the plans and prices page'}
          </Link>
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8" id="nosotros">
        <div className="max-w-3xl">
          <Badge>{t('Why.eyebrow')}</Badge>
          <h2 className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white md:text-4xl">{t('Why.title')}</h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {[0, 1, 2, 3].map((index) => (
            <Card key={index}>
              <CardContent className="space-y-3">
                <h3 className="text-xl font-semibold text-slate-950 dark:text-white">{t(`Why.items.${index}.title`)}</h3>
                <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{t(`Why.items.${index}.description`)}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <Card className="mt-4">
          <CardContent className="space-y-3">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">{t('Why.founderEyebrow')}</p>
            <p className="text-base leading-8 text-slate-600 dark:text-slate-300">{t('Why.founder')}</p>
          </CardContent>
        </Card>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8" id="preguntas">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Badge>{t('Faq.eyebrow')}</Badge>
            <h2 className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white md:text-4xl">{t('Faq.title')}</h2>
          </div>
          <FaqList items={faqItems} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8" id="blog">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            <Badge>{t('Blog.eyebrow')}</Badge>
            <h2 className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white md:text-4xl">{t('Blog.title')}</h2>
          </div>
          <Link className="text-cyan-200 underline" href="/blog">
            {lang === 'es' ? 'Ver todas las notas' : 'See all posts'}
          </Link>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {featuredPosts.map((post) => (
            <Card key={post.slug}>
              <CardContent className="space-y-4">
                <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">{post.category[lang]}</p>
                <h3 className="text-xl font-semibold text-slate-950 dark:text-white">
                  <Link href={`/blog/${post.slug}`} className="hover:text-cyan-200">
                    {post.title[lang]}
                  </Link>
                </h3>
                <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{post.description[lang]}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8" id="contacto">
        <Card className="border-cyan-400/20 bg-cyan-400/10">
          <CardContent className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <Badge>{t('Contact.eyebrow')}</Badge>
              <h2 className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white md:text-4xl">{t('FinalCta.title')}</h2>
              <p className="mt-4 text-lg text-slate-700 dark:text-slate-200">{t('FinalCta.description')}</p>
              <div className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                <p className="flex items-center gap-2">
                  <MapPin className="size-4 text-cyan-700 dark:text-cyan-200" /> {siteConfig.city}
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="size-4 text-cyan-700 dark:text-cyan-200" />
                  <a
                    className="hover:underline"
                    href={whatsappHref(existingDemoWhatsappMessage[lang])}
                    target="_blank"
                    rel="noreferrer"
                    data-aip-event="cta_whatsapp_click"
                    data-aip-placement="contact-phone"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="size-4 text-cyan-700 dark:text-cyan-200" />
                  <a className="hover:underline" href={`mailto:${siteConfig.email}`}>
                    {siteConfig.email}
                  </a>
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild className="h-auto min-h-11 whitespace-normal px-4 py-2 text-center">
                <a
                  href={whatsappHref(demoWhatsappMessage[lang])}
                  target="_blank"
                  rel="noreferrer"
                  data-aip-event="cta_whatsapp_click"
                  data-aip-placement="contact-whatsapp"
                >
                  {t('TopBar.cta')} → {siteConfig.phoneDisplay}
                </a>
              </Button>
              <Button variant="secondary" asChild>
                <Link href="/diagnostico">{t('Nav.diagnostico')}</Link>
              </Button>
              <Button variant="secondary" asChild className="h-auto min-h-11 whitespace-normal px-4 py-2 text-center">
                <a href={siteConfig.bookingUrl} target="_blank" rel="noreferrer">
                  {t('Hero.bookingCta')}
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
        <div className="mt-10 max-w-3xl">
          <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">
            {lang === 'es' ? 'O dejanos tus datos' : 'Or leave your details'}
          </h2>
          <p className="mt-3 text-base leading-7 text-slate-600 dark:text-slate-300">{t('Contact.description')}</p>
          <ContactForm locale={locale} />
        </div>
      </section>
    </main>
  );
}
