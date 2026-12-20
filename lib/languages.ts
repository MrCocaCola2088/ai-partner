export const LANGUAGE_STORAGE_KEY = 'ai-partner-language';

export const primaryLanguages = ['es', 'en'] as const;

export const otherLanguages = [
  {code: 'zh-CN', name: '中文', english: 'Chinese'},
  {code: 'hi', name: 'हिन्दी', english: 'Hindi'},
  {code: 'pt', name: 'Português', english: 'Portuguese'},
  {code: 'ru', name: 'Русский', english: 'Russian'},
  {code: 'fr', name: 'Français', english: 'French'},
  {code: 'ar', name: 'العربية', english: 'Arabic'},
  {code: 'ja', name: '日本語', english: 'Japanese'},
  {code: 'de', name: 'Deutsch', english: 'German'},
  {code: 'ko', name: '한국어', english: 'Korean'},
  {code: 'qu', name: 'Quechua', english: 'Quechua'},
  {code: 'ay', name: 'Aymara', english: 'Aymara'},
] as const;

export type PrimaryLanguage = (typeof primaryLanguages)[number];
export type OtherLanguage = (typeof otherLanguages)[number]['code'];
export type SiteLanguage = PrimaryLanguage | OtherLanguage;

const otherCodes = new Set<string>(otherLanguages.map((language) => language.code));

export function isPrimaryLanguage(value: string): value is PrimaryLanguage {
  return value === 'es' || value === 'en';
}

export function isOtherLanguage(value: string): value is OtherLanguage {
  return otherCodes.has(value);
}

export function isSiteLanguage(value: string): value is SiteLanguage {
  return isPrimaryLanguage(value) || isOtherLanguage(value);
}

export function languageLabel(code: SiteLanguage) {
  if (code === 'es') return 'Español';
  if (code === 'en') return 'English';
  return otherLanguages.find((language) => language.code === code)?.name ?? code;
}

export function mapBrowserLanguage(tag: string): SiteLanguage | null {
  const normalized = tag.trim().toLowerCase();
  if (!normalized) return null;
  if (normalized === 'es' || normalized.startsWith('es-')) return 'es';
  if (normalized === 'en' || normalized.startsWith('en-')) return 'en';
  if (normalized === 'zh' || normalized.startsWith('zh-cn') || normalized.startsWith('zh-hans') || normalized === 'zh-sg') {
    return 'zh-CN';
  }
  if (normalized.startsWith('zh-tw') || normalized.startsWith('zh-hk') || normalized.startsWith('zh-hant')) return 'zh-CN';
  if (normalized === 'pt' || normalized.startsWith('pt-')) return 'pt';
  if (normalized === 'qu' || normalized.startsWith('qu-') || normalized.startsWith('quz')) return 'qu';
  if (normalized === 'ay' || normalized.startsWith('ay-')) return 'ay';

  const base = normalized.split('-')[0];
  return isOtherLanguage(base) ? base : null;
}

const timeZoneLanguages: Record<string, SiteLanguage> = {
  'America/La_Paz': 'es',
  'America/Lima': 'es',
  'America/Bogota': 'es',
  'America/Guayaquil': 'es',
  'America/Caracas': 'es',
  'America/Santiago': 'es',
  'America/Argentina/Buenos_Aires': 'es',
  'America/Mexico_City': 'es',
  'America/Montevideo': 'es',
  'America/Asuncion': 'es',
  'Europe/Madrid': 'es',
  'America/Sao_Paulo': 'pt',
  'America/Fortaleza': 'pt',
  'Europe/Lisbon': 'pt',
  'Europe/Moscow': 'ru',
  'Asia/Shanghai': 'zh-CN',
  'Asia/Chongqing': 'zh-CN',
  'Asia/Harbin': 'zh-CN',
  'Asia/Urumqi': 'zh-CN',
  'Asia/Taipei': 'zh-CN',
  'Asia/Hong_Kong': 'zh-CN',
  'Asia/Kolkata': 'hi',
  'Asia/Calcutta': 'hi',
  'Asia/Tokyo': 'ja',
  'Asia/Seoul': 'ko',
  'Europe/Paris': 'fr',
  'Europe/Berlin': 'de',
  'Asia/Riyadh': 'ar',
  'Africa/Cairo': 'ar',
  'America/New_York': 'en',
  'America/Chicago': 'en',
  'America/Denver': 'en',
  'America/Los_Angeles': 'en',
  'Europe/London': 'en',
};

export function languageFromTimeZone(timeZone: string | undefined): SiteLanguage | null {
  if (!timeZone) return null;
  return timeZoneLanguages[timeZone] ?? null;
}

export function detectPreferredLanguage(): SiteLanguage {
  if (typeof window === 'undefined') return 'es';

  const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  if (saved && isSiteLanguage(saved)) return saved;

  const browserLanguages = window.navigator.languages?.length
    ? window.navigator.languages
    : [window.navigator.language];

  for (const tag of browserLanguages) {
    const mapped = mapBrowserLanguage(tag);
    if (mapped) return mapped;
  }

  return languageFromTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone) ?? 'es';
}

export function localePath(locale: PrimaryLanguage, pathname: string) {
  const path = pathname === '/' ? '/' : pathname.endsWith('/') ? pathname : `${pathname}/`;
  if (locale === 'es') return path;
  return path === '/' ? '/en/' : `/en${path}`;
}
