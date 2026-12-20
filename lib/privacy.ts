export function privacyPath(locale: string): '/privacy' | '/privacidad' {
  return locale === 'en' ? '/privacy' : '/privacidad';
}
