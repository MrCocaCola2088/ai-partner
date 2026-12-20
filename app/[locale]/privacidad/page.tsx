import type {Metadata} from 'next';
import {setRequestLocale} from 'next-intl/server';
import {PrivacyContent} from '@/components/privacy-content';
import {privacyMetadata} from '@/lib/seo';

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params;
  return privacyMetadata(locale);
}

export default async function PrivacySpanishRoute({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  setRequestLocale(locale);
  return <PrivacyContent locale={locale} />;
}
