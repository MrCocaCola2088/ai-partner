import {whatsappHref} from '@/lib/site';

export type PlanLang = 'es' | 'en';

export type SubscriptionPlan = {
  id: 'basico' | 'fde' | 'completo';
  priceUsd: 300 | 600 | 1000;
  name: Record<PlanLang, string>;
  cta: Record<PlanLang, string>;
  message: Record<PlanLang, string>;
  agents: Record<PlanLang, string>;
  whatsapp: boolean;
  quotes: boolean;
  report: boolean;
  billing: boolean;
  integration: boolean;
  support: Record<PlanLang, string>;
};

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'basico',
    priceUsd: 300,
    name: {es: 'Básico', en: 'Basic'},
    cta: {es: 'Empezar con Básico por WhatsApp', en: 'Start with Basic on WhatsApp'},
    message: {
      es: 'Hola, quiero empezar con el plan Básico (USD 300/mes). Mi negocio es: ___',
      en: 'Hi, I want to start with the Basic plan (USD 300/month). My business is: ___',
    },
    agents: {es: 'Agentes ilimitados', en: 'Unlimited agents'},
    whatsapp: true,
    quotes: false,
    report: false,
    billing: false,
    integration: false,
    support: {es: 'Por WhatsApp', en: 'On WhatsApp'},
  },
  {
    id: 'fde',
    priceUsd: 600,
    name: {es: 'FDE', en: 'FDE'},
    cta: {es: 'Empezar con FDE por WhatsApp', en: 'Start with FDE on WhatsApp'},
    message: {
      es: 'Hola, quiero empezar con el plan FDE (USD 600/mes). Mi negocio es: ___',
      en: 'Hi, I want to start with the FDE plan (USD 600/month). My business is: ___',
    },
    agents: {es: 'Agentes ilimitados', en: 'Unlimited agents'},
    whatsapp: true,
    quotes: true,
    report: true,
    billing: false,
    integration: false,
    support: {es: 'Por WhatsApp', en: 'On WhatsApp'},
  },
  {
    id: 'completo',
    priceUsd: 1000,
    name: {es: 'Completo', en: 'Full'},
    cta: {es: 'Hablar sobre Completo por WhatsApp', en: 'Talk about Full on WhatsApp'},
    message: {
      es: 'Hola, quiero hablar sobre el plan Completo (USD 1000/mes). Mi negocio es: ___',
      en: 'Hi, I want to talk about the Full plan (USD 1000/month). My business is: ___',
    },
    agents: {es: 'Agentes ilimitados', en: 'Unlimited agents'},
    whatsapp: true,
    quotes: true,
    report: true,
    billing: true,
    integration: true,
    support: {es: 'Prioritario', en: 'Priority'},
  },
];

export function planWhatsappHref(plan: SubscriptionPlan, lang: PlanLang) {
  return whatsappHref(plan.message[lang]);
}
