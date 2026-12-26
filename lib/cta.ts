export type CtaLang = 'es' | 'en';

export const demoWhatsappMessage: Record<CtaLang, string> = {
  es: 'Hola, quiero probar la demo del agente de IA para mi negocio.',
  en: 'Hi, I want to try the AI agent demo for my business.',
};

export const existingDemoWhatsappMessage: Record<CtaLang, string> = {
  es: 'Hola, quiero ver cómo responde un agente de IA en WhatsApp.',
  en: 'Hi, I want to see how an AI agent replies on WhatsApp.',
};

export function ctaLang(locale: string): CtaLang {
  return locale === 'en' ? 'en' : 'es';
}
