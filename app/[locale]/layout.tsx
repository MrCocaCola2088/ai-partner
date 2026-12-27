import {NextIntlClientProvider, hasLocale} from 'next-intl';
import {getMessages, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {AttributionRuntime} from '@/components/attribution-runtime';
import {BackToTop} from '@/components/back-to-top';
import {CookieBanner} from '@/components/cookie-banner';
import {LanguageRuntime} from '@/components/language-runtime';
import {MobileCtaBar} from '@/components/mobile-cta-bar';
import {Navbar} from '@/components/navbar';
import {ThemeProvider} from '@/components/providers/theme-provider';
import {SiteFooter} from '@/components/site-footer';
import {TopBar} from '@/components/top-bar';
import {routing} from '@/i18n/routing';

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}>) {
  const {locale} = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages}>
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.lang=${JSON.stringify(locale === 'en' ? 'en' : 'es-BO')}`,
        }}
      />
      <ThemeProvider>
        <div className="relative min-h-screen has-mobile-cta">
          <LanguageRuntime />
          <AttributionRuntime />
          <TopBar />
          <Navbar />
          {children}
          <SiteFooter />
          <BackToTop />
          <CookieBanner />
          <MobileCtaBar />
        </div>
      </ThemeProvider>
    </NextIntlClientProvider>
  );
}
