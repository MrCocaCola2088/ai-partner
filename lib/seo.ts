import type {Metadata} from 'next';
import {subscriptionPlans} from '@/lib/plans';
import {absoluteUrl, siteConfig} from '@/lib/site';

export const homeTitle = 'AI Partner Bolivia | Socio de IA en Santa Cruz | Agentes de IA';

export const routeSeo = {
  home: {
    es: {
      title: homeTitle,
      description:
        'AI Partner, tu socio de IA en Bolivia. Agentes de IA e implementación práctica desde Santa Cruz de la Sierra para pymes.',
      ogTitle: homeTitle,
      ogDescription:
        'AI Partner, tu socio de IA en Bolivia. Implementación de agentes de IA desde Santa Cruz de la Sierra.',
      twitterTitle: 'AI Partner Bolivia | Socio de IA en Santa Cruz',
      twitterDescription:
        'AI Partner, tu socio de IA en Bolivia. Agentes de IA e implementación desde Santa Cruz.',
    },
    en: {
      title: 'AI Partner Bolivia | AI partner in Santa Cruz | AI agents',
      description:
        'AI Partner, your AI partner in Bolivia. Practical AI agents and implementation from Santa Cruz de la Sierra for small businesses.',
      ogTitle: 'AI Partner Bolivia | AI partner in Santa Cruz | AI agents',
      ogDescription:
        'AI Partner, your AI partner in Bolivia. AI agent implementation from Santa Cruz de la Sierra.',
      twitterTitle: 'AI Partner Bolivia | AI partner in Santa Cruz',
      twitterDescription: 'AI Partner, your AI partner in Bolivia. AI agents and implementation from Santa Cruz.',
    },
  },
  precios: {
    es: {
      title: 'Planes y precios: USD 300, 600 y 1000 al mes | AI Partner',
      description:
        'Básico, FDE y Completo. Los tres planes incluyen agentes ilimitados. Suscripción mensual de AI Partner, tu socio de IA en Bolivia. Se factura en bolivianos al tipo de cambio del día.',
    },
    en: {
      title: 'Plans and prices: USD 300, 600 and 1000 per month | AI Partner',
      description:
        'Basic, FDE and Full. All three plans include unlimited agents. Monthly AI Partner subscription. Billed in bolivianos at the day’s exchange rate.',
    },
  },
  tecnologias: {
    es: {
      title: 'Funciona sobre WhatsApp Business | AI Partner',
      description:
        'Los agentes de AI Partner atienden por WhatsApp Business. En el plan Completo se conectan con el sistema que ya usás.',
    },
    en: {
      title: 'Runs on WhatsApp Business | AI Partner',
      description:
        'AI Partner agents work on WhatsApp Business. The Full plan connects them to the system you already use.',
    },
  },
  blog: {
    es: {
      title: 'Blog de agentes de IA para pymes | AI Partner',
      description:
        'Notas para pymes de Bolivia que quieren un socio de IA: agentes prácticos, implementación y planes publicados.',
    },
    en: {
      title: 'Blog: AI agents for small businesses | AI Partner',
      description:
        'Notes for small businesses in Bolivia that want an AI partner: practical agents, implementation and published plans.',
    },
  },
  diagnostico: {
    es: {
      title: 'Quiero mi agente de WhatsApp | AI Partner',
      description:
        'Escribinos y te mostramos cómo funcionaría un agente de IA en tu negocio. AI Partner, tu socio de IA en Bolivia.',
    },
    en: {
      title: 'I want my WhatsApp agent | AI Partner',
      description:
        'Message us and we will show you how an AI agent would work in your business. AI Partner, your AI partner in Bolivia.',
    },
  },
  privacidad: {
    es: {
      title: 'Política de privacidad | AI Partner',
      description:
        'Cómo AI Partner trata los datos del sitio, los formularios, WhatsApp y las preferencias del navegador. Santa Cruz, Bolivia.',
    },
    en: {
      title: 'Privacy policy | AI Partner',
      description:
        'How AI Partner handles site data, forms, WhatsApp messages and browser preferences. Santa Cruz, Bolivia.',
    },
  },
} as const;

type SeoCopy = {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  twitterTitle?: string;
  twitterDescription?: string;
};

export function pageMetadata(locale: string, path: string, copy: SeoCopy): Metadata {
  const url = absoluteUrl(locale, path);
  const image = `${siteConfig.siteUrl}${siteConfig.ogImagePath}`;
  const ogTitle = copy.ogTitle ?? copy.title;
  const ogDescription = copy.ogDescription ?? copy.description;
  // Next's metadata renderer drops the trailing slash on the site root.
  // The homepage emits that canonical and og:url tag directly instead.
  const manualRootUrl = path === '/' && locale !== 'en';

  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      ...(manualRootUrl ? {} : {canonical: url}),
      languages: {
        'es-BO': absoluteUrl('es', path),
        en: absoluteUrl('en', path),
        'x-default': absoluteUrl('es', path),
      },
    },
    openGraph: {
      type: 'website',
      locale: locale === 'es' ? 'es_BO' : 'en_US',
      ...(manualRootUrl ? {} : {url}),
      siteName: siteConfig.name,
      title: ogTitle,
      description: ogDescription,
      images: [{url: image, width: 1200, height: 630, alt: 'AI Partner — socio de IA en Bolivia, Santa Cruz de la Sierra'}],
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.twitterTitle ?? ogTitle,
      description: copy.twitterDescription ?? ogDescription,
      images: [image],
    },
    robots: {index: true, follow: true},
  };
}

export function privacyMetadata(locale: string): Metadata {
  const copy = locale === 'en' ? routeSeo.privacidad.en : routeSeo.privacidad.es;
  const path = locale === 'en' ? '/privacy' : '/privacidad';
  const metadata = pageMetadata(locale, path, copy);
  return {
    ...metadata,
    alternates: {
      canonical: absoluteUrl(locale, path),
      languages: {
        'es-BO': absoluteUrl('es', '/privacidad'),
        en: absoluteUrl('en', '/privacy'),
        'x-default': absoluteUrl('es', '/privacidad'),
      },
    },
  };
}

const organizationId = `${siteConfig.siteUrl}/#organization`;
const professionalServiceId = `${siteConfig.siteUrl}/#professional-service`;
const websiteId = `${siteConfig.siteUrl}/#website`;
const softwareId = `${siteConfig.siteUrl}/#software`;

const postalAddress = {
  '@type': 'PostalAddress',
  addressLocality: 'Santa Cruz de la Sierra',
  addressRegion: 'Santa Cruz',
  addressCountry: 'BO',
};

const areaServed = [
  {'@type': 'Country', name: 'Bolivia'},
  {'@type': 'City', name: 'Santa Cruz de la Sierra'},
];

const founder = {
  '@type': 'Person',
  name: siteConfig.founderName,
  sameAs: siteConfig.linkedinUrl,
};

const sameAs = [siteConfig.linkedinUrl, siteConfig.instagramUrl];

const offers = subscriptionPlans.map((plan) => ({
  '@type': 'Offer',
  name: plan.name.es,
  description: plan.agents.es,
  price: String(plan.priceUsd),
  priceCurrency: 'USD',
  url: `${siteConfig.siteUrl}/precios/`,
}));

export function businessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: 'AI Partner',
        alternateName: ['AI Partner Bolivia', 'Socio de IA en Bolivia'],
        url: `${siteConfig.siteUrl}/`,
        logo: `${siteConfig.siteUrl}${siteConfig.ogImagePath}`,
        image: `${siteConfig.siteUrl}${siteConfig.ogImagePath}`,
        telephone: siteConfig.phone,
        email: siteConfig.email,
        founder,
        address: postalAddress,
        areaServed,
        sameAs,
      },
      {
        '@type': 'ProfessionalService',
        '@id': professionalServiceId,
        name: 'AI Partner',
        alternateName: ['AI Partner Bolivia', 'Socio de IA en Bolivia'],
        url: `${siteConfig.siteUrl}/`,
        image: `${siteConfig.siteUrl}${siteConfig.ogImagePath}`,
        telephone: siteConfig.phone,
        email: siteConfig.email,
        founder,
        address: postalAddress,
        areaServed,
        sameAs,
        priceRange: 'USD 300–1000/mes',
        parentOrganization: {'@id': organizationId},
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        name: 'AI Partner',
        alternateName: ['AI Partner Bolivia', 'Socio de IA en Bolivia'],
        url: `${siteConfig.siteUrl}/`,
        inLanguage: ['es-BO', 'en'],
        publisher: {'@id': organizationId},
      },
      {
        '@type': 'SoftwareApplication',
        '@id': softwareId,
        name: 'AI Partner',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        description:
          'Socio de IA en Bolivia. Software de agentes de IA e implementación práctica para pymes, con suscripción mensual.',
        url: `${siteConfig.siteUrl}/`,
        image: `${siteConfig.siteUrl}${siteConfig.ogImagePath}`,
        telephone: siteConfig.phone,
        email: siteConfig.email,
        provider: {'@id': organizationId},
        areaServed,
        offers,
      },
    ],
  };
}

export function faqJsonLd(items: Array<{question: string; answer: string}>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function articleJsonLd(input: {
  locale: string;
  path: string;
  title: string;
  description: string;
  datePublished: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: input.title,
    description: input.description,
    datePublished: input.datePublished,
    dateModified: input.datePublished,
    inLanguage: input.locale === 'es' ? 'es-BO' : 'en',
    mainEntityOfPage: absoluteUrl(input.locale, input.path),
    image: `${siteConfig.siteUrl}${siteConfig.ogImagePath}`,
    author: {
      '@type': 'Person',
      name: siteConfig.founderName,
      url: siteConfig.linkedinUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteConfig.siteUrl,
    },
  };
}
