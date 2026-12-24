import {whatsappHref} from '@/lib/site';

export type PlanLang = 'es' | 'en';

export type SubscriptionPlan = {
  id: 'basico' | 'fde' | 'completo';
  priceUsd: 300 | 600 | 1000;
  name: Record<PlanLang, string>;
  cta: Record<PlanLang, string>;
  message: Record<PlanLang, string>;
  summary: Record<PlanLang, string>;
  items: Record<PlanLang, string[]>;
  support: Record<PlanLang, string>;
};

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'basico',
    priceUsd: 300,
    name: {es: 'Básico', en: 'Basic'},
    cta: {es: 'Empezar con Básico', en: 'Start with Basic'},
    message: {
      es: 'Hola, quiero empezar con el plan Básico.',
      en: 'Hi, I want to start with the Basic plan.',
    },
    summary: {
      es: 'Consultoría, CRM y chatbot.',
      en: 'Consulting, CRM, and chatbot.',
    },
    items: {
      es: ['Acceso a consultoría', 'CRM básico para 5 usuarios', 'Chatbot de IA'],
      en: ['Access to consulting', 'Basic CRM for 5 users', 'AI chatbot'],
    },
    support: {es: 'Por WhatsApp', en: 'On WhatsApp'},
  },
  {
    id: 'fde',
    priceUsd: 600,
    name: {es: 'FDE', en: 'FDE'},
    cta: {es: 'Empezar con FDE', en: 'Start with FDE'},
    message: {
      es: 'Hola, quiero empezar con el plan FDE.',
      en: 'Hi, I want to start with the FDE plan.',
    },
    summary: {
      es: 'Implementación y marketing conectado.',
      en: 'Implementation and connected marketing.',
    },
    items: {
      es: ['Trabajo de FDE', 'Optimización de soluciones', 'Marketing conectado al negocio'],
      en: ['FDE work', 'Solution optimization', 'Marketing connected to the business'],
    },
    support: {es: 'Por WhatsApp', en: 'On WhatsApp'},
  },
  {
    id: 'completo',
    priceUsd: 1000,
    name: {es: 'Completo', en: 'Full'},
    cta: {es: 'Hablar sobre Completo', en: 'Talk about Full'},
    message: {
      es: 'Hola, quiero hablar sobre el plan Completo.',
      en: 'Hi, I want to talk about the Full plan.',
    },
    summary: {
      es: 'Todo lo anterior y un equipo propio.',
      en: 'Everything above, plus your own team.',
    },
    items: {
      es: [
        'Los planes de USD 300 y USD 600',
        'Equipo de agentes propio',
        'Cobertura por 30 días de vacaciones o licencia',
      ],
      en: [
        'The USD 300 and USD 600 plans',
        'Your own agent team',
        'Cover for 30 days of vacation or sick leave',
      ],
    },
    support: {es: 'Prioritario', en: 'Priority'},
  },
];

export function planWhatsappHref(plan: SubscriptionPlan, lang: PlanLang) {
  return whatsappHref(plan.message[lang]);
}
