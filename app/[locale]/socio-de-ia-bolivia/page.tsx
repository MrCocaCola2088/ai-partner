import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {setRequestLocale} from 'next-intl/server';
import {SeoLandingPage} from '@/components/seo-landing-page';
import {pageMetadata} from '@/lib/seo';
import {getSeoLanding} from '@/lib/seo-landings';

const SLUG = 'socio-de-ia-bolivia';

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params;
  const page = getSeoLanding(SLUG);
  if (!page) return {};
  const lang = locale === 'en' ? 'en' : 'es';
  return pageMetadata(locale, `/${SLUG}`, {
    title: page.metaTitle[lang],
    description: page.metaDescription[lang],
  });
}

export default async function SocioDeIaBoliviaPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  setRequestLocale(locale);
  const page = getSeoLanding(SLUG);
  if (!page) notFound();
  return <SeoLandingPage page={page} locale={locale} />;
}
