import type {OtherLanguage, PrimaryLanguage} from '@/lib/languages';

const SCRIPT_ID = 'google-translate-script';
const ELEMENT_ID = 'google_translate_element';

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement: new (
          options: {pageLanguage: string; autoDisplay: boolean},
          elementId: string,
        ) => void;
      };
    };
  }
}

function cookieDomains() {
  const host = window.location.hostname;
  return ['', host, `.${host}`];
}

export function clearTranslateCookie() {
  for (const domain of cookieDomains()) {
    const domainPart = domain ? `; domain=${domain}` : '';
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainPart}`;
  }
}

function setTranslateCookie(source: PrimaryLanguage, target: OtherLanguage) {
  clearTranslateCookie();
  document.cookie = `googtrans=/${source}/${target}; path=/`;
}

function combo() {
  return document.querySelector<HTMLSelectElement>('.goog-te-combo');
}

function triggerCombo(target: OtherLanguage) {
  const select = combo();
  if (!select) return false;
  if (select.value !== target) {
    select.value = target;
    select.dispatchEvent(new Event('change'));
  }
  return true;
}

function waitForCombo(target: OtherLanguage) {
  let attempts = 0;
  const timer = window.setInterval(() => {
    attempts += 1;
    if (triggerCombo(target) || attempts > 40) window.clearInterval(timer);
  }, 250);
}

export function translatePage(source: PrimaryLanguage, target: OtherLanguage) {
  setTranslateCookie(source, target);
  document.documentElement.lang = target;
  document.documentElement.dir = target === 'ar' ? 'rtl' : 'ltr';

  if (!document.getElementById(ELEMENT_ID)) {
    const mount = document.createElement('div');
    mount.id = ELEMENT_ID;
    mount.hidden = true;
    document.body.appendChild(mount);
  }

  if (window.google?.translate?.TranslateElement) {
    if (!combo()) {
      new window.google.translate.TranslateElement({pageLanguage: source, autoDisplay: false}, ELEMENT_ID);
    }
    waitForCombo(target);
    return;
  }

  window.googleTranslateElementInit = () => {
    if (!window.google?.translate?.TranslateElement) return;
    new window.google.translate.TranslateElement({pageLanguage: source, autoDisplay: false}, ELEMENT_ID);
    waitForCombo(target);
  };

  if (!document.getElementById(SCRIPT_ID)) {
    const script = document.createElement('script');
    script.id = SCRIPT_ID;
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    document.body.appendChild(script);
  }
}
